"""BLE transport for JOMOO devices.

The client owns the GATT connection, serialises writes and forwards inbound
notifications.  Connection setup uses Home Assistant's ``bluetooth`` helpers so
both a local adapter and ESPHome Bluetooth proxies are supported out of the box.
"""

from __future__ import annotations

import asyncio
import logging
import time
from collections import deque
from collections.abc import Callable

from bleak.exc import BleakError
from bleak_retry_connector import (
    BleakClientWithServiceCache,
    close_stale_connections_by_address,
    establish_connection,
)
from homeassistant.components.bluetooth import (
    BluetoothCallbackMatcher,
    BluetoothChange,
    BluetoothScanningMode,
    BluetoothServiceInfoBleak,
    async_ble_device_from_address,
    async_register_callback,
)
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback

from .const import CHARACTERISTIC_UUID, SERVICE_UUID

EXTRA_NOTIFY_UUIDS = (
    "0000f002-0000-1000-8000-00805f9b34fb",
    "00010203-0405-0607-0809-0a0b0c0d2b11",
)

_LOGGER = logging.getLogger(__name__)

WRITE_TIMEOUT = 10.0
MAX_WRITE_ATTEMPTS = 3


class JomooConnectionError(Exception):
    """Raised when the device cannot be reached."""


class JomooBleClient:
    """Manage the BLE link to one toilet."""

    def __init__(
        self,
        hass: HomeAssistant,
        address: str,
        on_notification: Callable[[bytes], None],
        on_disconnect: Callable[[], None],
        connect_timeout: float = 20.0,
        on_connected: Callable[[], None] | None = None,
    ) -> None:
        self.hass = hass
        self.address = address
        # Home Assistant's bluetooth stack keys advertisements by the MAC as
        # reported by the scanner (upper case for BlueZ and ESPHome proxies),
        # while config entries store the lower case form.  Lookups and callback
        # matchers must therefore use the upper case variant.
        self._bt_address = address.upper()
        # Ring buffer of recent GATT traffic, surfaced through diagnostics so
        # unsupported models can be diagnosed without turning on debug logs.
        self.recent_frames: deque[tuple[str, str, float]] = deque(maxlen=200)
        self._on_notification = on_notification
        self._on_disconnect = on_disconnect
        self._on_connected = on_connected
        self._connect_timeout = connect_timeout
        self._client: BleakClientWithServiceCache | None = None
        self._write_lock = asyncio.Lock()
        self._unregister_callback: CALLBACK_TYPE | None = None
        self._connect_lock = asyncio.Lock()
        self._closing = False
        # True only while somebody wants the link up.  An advertisement must
        # never reconnect on its own once the link was released on purpose,
        # otherwise the toilet would be occupied permanently.
        self._wanted = False

    # --- lifecycle ------------------------------------------------------
    @property
    def connected(self) -> bool:
        """Return True when the GATT link is up."""
        return self._client is not None and self._client.is_connected

    @property
    def wanted(self) -> bool:
        """Return True while the link is expected to stay up."""
        return self._wanted

    async def async_connect(self, *, wanted: bool = True) -> None:
        """Connect to the device, raising :class:`JomooConnectionError`.

        ``wanted`` marks the link as requested so that a dropped connection is
        restored as soon as the device advertises again.
        """
        if wanted:
            self._wanted = True
        async with self._connect_lock:
            if self.connected:
                return
            device = async_ble_device_from_address(
                self.hass, self._bt_address, connectable=True
            )
            if device is None:
                raise JomooConnectionError(f"{self.address} is not in range")
            await close_stale_connections_by_address(self._bt_address)
            _LOGGER.debug("Connecting to %s", self.address)
            try:
                client = await establish_connection(
                    BleakClientWithServiceCache,
                    device,
                    self.address,
                    disconnected_callback=self._handle_disconnect,
                    timeout=self._connect_timeout,
                )
            except (BleakError, TimeoutError) as err:
                raise JomooConnectionError(str(err)) from err
            self._client = client
            try:
                await client.start_notify(CHARACTERISTIC_UUID, self._handle_notify)
            except (BleakError, EOFError) as err:
                await self.async_disconnect()
                raise JomooConnectionError(f"notify failed: {err}") from err
            # The mini program also listens on the vendor channels; subscribe
            # best effort so the toilet sees the same setup as the phone app.
            for uuid in EXTRA_NOTIFY_UUIDS:
                try:
                    await client.start_notify(uuid, self._handle_notify)
                except (BleakError, EOFError, ValueError, Exception):
                    pass
            _LOGGER.debug("Connected to %s", self.address)
            if self._on_connected is not None:
                self._on_connected()

    async def async_disconnect(self) -> None:
        """Tear the link down without triggering a reconnect."""
        self._wanted = False
        self._closing = True
        client, self._client = self._client, None
        if client is None:
            return
        try:
            if client.is_connected:
                await client.stop_notify(CHARACTERISTIC_UUID)
            await client.disconnect()
        except (TimeoutError, BleakError, EOFError):
            _LOGGER.debug("Ignoring error while disconnecting %s", self.address)
        finally:
            self._closing = False

    @callback
    def async_register_reconnect(self) -> None:
        """Reconnect as soon as the device advertises again."""
        if self._unregister_callback is not None:
            return

        @callback
        def _on_advertisement(
            service_info: BluetoothServiceInfoBleak, change: BluetoothChange
        ) -> None:
            if self.connected or self._closing or not self._wanted:
                return
            _LOGGER.debug("Advertisement from %s, reconnecting", self.address)
            self.hass.async_create_task(self.async_connect(), f"jomoo reconnect {self.address}")

        self._unregister_callback = async_register_callback(
            self.hass,
            _on_advertisement,
            BluetoothCallbackMatcher(address=self._bt_address, connectable=True),
            BluetoothScanningMode.PASSIVE,
        )

    @callback
    def async_unregister_reconnect(self) -> None:
        if self._unregister_callback is not None:
            self._unregister_callback()
            self._unregister_callback = None

    # --- IO -------------------------------------------------------------
    async def async_write(self, frame: bytes) -> None:
        """Write a frame, raising :class:`JomooConnectionError` on failure."""
        if not self.connected:
            await self.async_connect(wanted=False)
        client = self._client
        if client is None:  # pragma: no cover - defensive
            raise JomooConnectionError("not connected")
        async with self._write_lock:
            last_error: Exception | None = None
            for attempt in range(MAX_WRITE_ATTEMPTS):
                try:
                    # WeChat's mini program writes with an ATT Write Request
                    # (response=True); the toilet seems to only act on those.
                    await client.write_gatt_char(CHARACTERISTIC_UUID, frame, response=True)
                    _LOGGER.debug("TX %s: %s", self.address, frame.hex(" "))
                    self.recent_frames.append(("TX", frame.hex(" "), round(time.time(), 1)))
                    return
                except (TimeoutError, BleakError, EOFError) as err:
                    last_error = err
                    _LOGGER.debug(
                        "Write attempt %s/%s failed: %s",
                        attempt + 1,
                        MAX_WRITE_ATTEMPTS,
                        err,
                    )
                    await asyncio.sleep(0.3 * (attempt + 1))
                    try:
                        await asyncio.wait_for(
                            client.write_gatt_char(CHARACTERISTIC_UUID, frame, response=True),
                            WRITE_TIMEOUT,
                        )
                        return
                    except (TimeoutError, BleakError, EOFError):
                        continue
            raise JomooConnectionError(f"write failed: {last_error}")

    # --- callbacks ------------------------------------------------------
    @callback
    def _handle_notify(self, _sender: object, data: bytearray) -> None:
        _LOGGER.debug("RX %s: %s", self.address, bytes(data).hex(" "))
        self.recent_frames.append(("RX", bytes(data).hex(" "), round(time.time(), 1)))
        self._on_notification(bytes(data))

    @callback
    def _handle_disconnect(self, _client: BleakClientWithServiceCache) -> None:
        if self._closing:
            return
        _LOGGER.debug("Disconnected from %s", self.address)
        self._client = None
        self._on_disconnect()
