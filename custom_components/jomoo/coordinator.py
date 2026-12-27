"""Coordinator for JOMOO toilets.

The toilet only accepts one BLE central at a time, so the integration never
keeps the link open on its own: it connects when an entity is used, releases the
link after :data:`DEFAULT_IDLE_DISCONNECT` seconds without traffic, and relies on
the device notifications for state updates (no polling).
"""

from __future__ import annotations

import asyncio
import logging
import time
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.device_registry import format_mac
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .ble_client import JomooBleClient, JomooConnectionError
from .const import (
    CONF_CONNECT_TIMEOUT,
    CONF_IDLE_DISCONNECT,
    CONF_POLL_INTERVAL,
    POLL_DISABLED,
    DEFAULT_CONNECT_TIMEOUT,
    DEFAULT_IDLE_DISCONNECT,
    DOMAIN,
    PROTOCOL_XIAOMU,
)
from .model import DeviceProfile, ToiletState
from .protocol import get_handler, protocol_id
from .protocol.fc_frame import decode_fc_frames
from .protocol.frame import decode_frames, encode_frame
from .protocol.toilet import build_full_param_frame, clean_mode_name

_LOGGER = logging.getLogger(__name__)

FRAME_GAP = 0.6
# The toilet drops action frames that arrive right after another frame; keep
# the link quiet for this long before sending one.
ACTION_GAP = 2.0
# The toilet only listens while it is awake (shortly after someone uses it).
# Keep re-sending an action until the device echoes it back.
ACTION_RETRY_INTERVAL = 0.8
ACTION_QUEUE_WINDOW = 180.0
# Any non-broadcast reply means the toilet is awake and listening.
AWAKE_FRESH = 1.5
# Replies that prove the toilet processed a frame (not the idle broadcasts).
ACK_COMMANDS = frozenset({0xFA, 0xEC, 0x20})
# How long a "refresh state" request waits for the device to answer.
REFRESH_TIMEOUT = 6.0
# How long to keep listening for the toilet's (slow) replies.
REPLY_WINDOW = 12.0
# Seconds to wait before retrying a dropped link in keep-alive mode.
RECONNECT_DELAY = 15.0
# Settings mirrored into every action frame; remembered across restarts so an
# action sent right after a restart still carries a valid bitmap.
SETTINGS_FIELDS = (
    "water_temp_level",
    "seat_temp_level",
    "air_temp_level",
    "hipwash_nozzle_position",
    "woman_nozzle_position",
    "hipwash_water_pressure",
    "woman_water_pressure",
    "wide_wash_level",
    "wind_speed_level",
    "auto_cover",
    "gesture",
    "auto_flush",
    "night_light",
    "light_sensor",
    "smart_power_save",
)

# Numeric state field -> (0xFC handler setter, extra leading args ...)
_LEVEL_SETTERS: dict[str, tuple[str, ...]] = {
    "seat_temp_level": ("set_seat_temp",),
    "water_temp_level": ("set_water_temp",),
    "wind_speed_level": ("set_wind_speed",),
    "hipwash_water_pressure": ("set_nozzle_pressure", 0),
    "woman_water_pressure": ("set_nozzle_pressure", 1),
    "hipwash_nozzle_position": ("set_nozzle_position", 0),
    "woman_nozzle_position": ("set_nozzle_position", 1),
}

# Boolean state field -> 0xFC protocol handler setter.  Used for the switches
# that have no dedicated sub action.
_PARAM_SETTERS: dict[str, str] = {
    "auto_flush": "set_auto_flush",
    "auto_cover": "set_auto_cover",
    "night_light": "set_night_light",
    "light_sensor": "set_light_sensor",
    "smart_power_save": "set_smart_power_save",
    "auto_bubble": "set_auto_bubble",
    "auto_deodorization": "set_auto_deodorization",
    "uv_disinfect": "set_uv_water_disinfect",
    "season_temp": "set_auto_temp",
    "atmosphere_light": "set_atmosphere_light",
}


class JomooCoordinator(DataUpdateCoordinator[ToiletState]):
    """Own the BLE client and keep :class:`ToiletState` in sync."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        address: str,
        profile: DeviceProfile,
    ) -> None:
        connect_timeout = entry.options.get(
            CONF_CONNECT_TIMEOUT,
            entry.data.get(CONF_CONNECT_TIMEOUT, DEFAULT_CONNECT_TIMEOUT),
        )
        idle = entry.options.get(
            CONF_IDLE_DISCONNECT,
            entry.data.get(CONF_IDLE_DISCONNECT, DEFAULT_IDLE_DISCONNECT),
        )
        # No periodic updates: ``update_interval=None`` plus an on-demand link.
        # A stale ``poll_interval`` in old entries is simply ignored.
        super().__init__(
            hass,
            _LOGGER,
            name=f"{DOMAIN} {address}",
            update_interval=None,
        )
        self.entry = entry
        self.address = format_mac(address)
        self.profile = profile
        self.protocol_id = protocol_id(profile)
        self.protocol = get_handler(profile)
        if hasattr(self.protocol, "address"):
            self.protocol.address = self.address
        self.data = ToiletState()
        self._settings_store = Store(hass, 1, f"jomoo_{entry.entry_id}_settings")
        self._settings_snapshot: dict[str, Any] = {}
        self._last_tx = 0.0
        self._last_ack = 0.0
        self._last_awake = 0.0
        self._pending_actions: list[tuple[object, bytes, float]] = []
        self._action_task: asyncio.Task | None = None
        if hasattr(self.protocol, "state"):
            self.protocol.state = self.data
        self.available = False
        self.idle_timeout = max(float(idle), 0.0)
        poll = entry.options.get(
            CONF_POLL_INTERVAL,
            entry.data.get(CONF_POLL_INTERVAL, POLL_DISABLED),
        )
        # 0 disables polling; a positive value keeps the link alive by querying
        # the toilet every N seconds so automations see fresh state.
        self.poll_interval = max(float(poll), 0.0)
        self._poll_task: asyncio.Task | None = None
        self._reconnect_handle = None
        self.last_activity: float | None = None
        self._pending: asyncio.Task | None = None
        self._last_seen_event: asyncio.Event = asyncio.Event()
        self._idle_handle: asyncio.TimerHandle | None = None
        self._link_listeners: list[CALLBACK_TYPE] = []
        self.client = JomooBleClient(
            hass,
            self.address,
            self._async_handle_notification,
            self._async_handle_disconnect,
            connect_timeout=float(connect_timeout),
            on_connected=self._async_mark_connected,
        )

    # --- coordinator API ------------------------------------------------
    async def _async_load_settings(self) -> None:
        stored = await self._settings_store.async_load() or {}
        for key in SETTINGS_FIELDS:
            if key in stored and getattr(self.data, key, None) is None:
                setattr(self.data, key, stored[key])

    @callback
    def _async_save_settings(self) -> None:
        snapshot = {
            key: getattr(self.data, key)
            for key in SETTINGS_FIELDS
            if getattr(self.data, key) is not None
        }
        if snapshot and snapshot != self._settings_snapshot:
            self._settings_snapshot = snapshot
            self.hass.async_create_task(self._settings_store.async_save(snapshot))

    async def async_setup(self) -> None:
        """Register the reconnect callback without opening a connection.

        The link is opened on the first user action (or the "connect" button)
        so that the toilet stays free for the phone app while HA idles.
        """
        self.client.async_register_reconnect()
        await self._async_load_settings()
        self.async_set_updated_data(self.data)

    async def async_shutdown(self) -> None:
        """Release the connection and callbacks."""
        self._async_cancel_idle()
        if self._pending is not None and not self._pending.done():
            self._pending.cancel()
        self.client.async_unregister_reconnect()
        await self.client.async_disconnect()
        self.available = False
        await super().async_shutdown()

    async def async_update_data(self) -> ToiletState:
        """Return the cached state; the device pushes its state on its own."""
        return self.data

    @property
    def connected(self) -> bool:
        """Return True while the GATT link is up."""
        return self.client.connected

    async def async_connect(self) -> bool:
        """Open the link on demand and request a first state report."""
        if self.client.connected:
            # The link may already be up (e.g. reconnected by the transport):
            # make sure availability, the first query and polling are armed.
            if not self.available:
                self._async_mark_connected()
            self._async_schedule_idle()
            return True
        try:
            await self.client.async_connect()
        except JomooConnectionError as err:
            self.available = False
            _LOGGER.debug("Cannot connect to %s: %s", self.address, err)
            self.async_set_update_error(UpdateFailed(f"cannot connect to {self.address}: {err}"))
            return False
        self._async_mark_connected()
        return True

    async def async_disconnect(self) -> None:
        """Drop the link immediately, freeing it for the phone app."""
        self._async_cancel_idle()
        if self._reconnect_handle is not None:
            self._reconnect_handle.cancel()
            self._reconnect_handle = None
        await self.client.async_disconnect()
        self._async_mark_disconnected()

    async def async_refresh_state(self) -> bool:
        """Send the query frames and wait up to 2 s for a device report."""
        if not await self.async_connect():
            return False
        self._last_seen_event.clear()
        for frame in self.protocol.poll_frames():
            await self.async_send_raw(frame)
            await asyncio.sleep(FRAME_GAP)
        self._async_touch()
        try:
            await asyncio.wait_for(self._last_seen_event.wait(), REFRESH_TIMEOUT)
        except TimeoutError:
            _LOGGER.debug("No state report from %s within %.0fs", self.address, REFRESH_TIMEOUT)
            return False
        return True

    @callback
    def async_add_link_listener(self, listener: CALLBACK_TYPE) -> CALLBACK_TYPE:
        """Notify *listener* whenever the link goes up or down."""
        if listener not in self._link_listeners:
            self._link_listeners.append(listener)

        @callback
        def _remove() -> None:
            if listener in self._link_listeners:
                self._link_listeners.remove(listener)

        return _remove

    @callback
    def _async_notify_link(self) -> None:
        for listener in list(self._link_listeners):
            listener()

    # --- connection helpers ---------------------------------------------
    @callback
    def _async_mark_connected(self) -> None:
        self.available = True
        self._async_touch()
        self._async_notify_link()
        # Same as the mini program's onDeviceReady(): the handshake frames are
        # sent first, then a full state query right after the link comes up.
        self._async_schedule_refresh(0.0, initial=True)
        self._async_start_poll()

    @callback
    def _async_mark_disconnected(self) -> None:
        if self._poll_task is not None:
            self._poll_task.cancel()
            self._poll_task = None
        was_available = self.available
        self.available = False
        self.last_activity = None
        if was_available:
            self.async_set_update_error(UpdateFailed("device disconnected"))
        self._async_notify_link()
        if self.idle_timeout <= 0 and self.client.wanted:
            # Keep-alive mode: a dropped link is re-established automatically.
            self._async_schedule_reconnect()

    @callback
    def _async_schedule_reconnect(self) -> None:
        if self._reconnect_handle is not None:
            return
        self._reconnect_handle = self.hass.loop.call_later(
            RECONNECT_DELAY, self._async_reconnect_tick
        )

    @callback
    def _async_reconnect_tick(self) -> None:
        self._reconnect_handle = None
        if self.client.connected or not self.client.wanted or self.idle_timeout > 0:
            return
        self.hass.async_create_background_task(
            self._async_reconnect(), "jomoo reconnect"
        )

    async def _async_reconnect(self) -> None:
        while (
            not self.client.connected
            and self.client.wanted
            and self.idle_timeout <= 0
        ):
            if await self.async_connect():
                return
            await asyncio.sleep(RECONNECT_DELAY)

    @callback
    def _async_touch(self) -> None:
        """Reset the idle timer after any traffic."""
        self.last_activity = time.time()
        self._async_schedule_idle()

    @callback
    def _async_schedule_idle(self) -> None:
        """Arm the idle timer; it is cleared again when the link has no right to live."""
        self._async_cancel_idle()
        if self.idle_timeout <= 0 or not self.client.connected:
            return
        self._idle_handle = self.hass.loop.call_later(self.idle_timeout, self._async_idle_expired)

    @callback
    def _async_cancel_idle(self) -> None:
        if self._idle_handle is not None:
            self._idle_handle.cancel()
            self._idle_handle = None

    @callback
    def _async_idle_expired(self) -> None:
        """Release the link once no traffic happened for ``idle_timeout``."""
        self._idle_handle = None
        if not self.client.connected or self.last_activity is None:
            return
        remaining = self.last_activity + self.idle_timeout - time.time()
        if remaining > 0:
            self._idle_handle = self.hass.loop.call_later(remaining, self._async_idle_expired)
            return
        _LOGGER.debug("Releasing idle connection to %s", self.address)
        self.hass.async_create_task(self.async_disconnect(), "jomoo idle disconnect")

    @callback
    def _async_start_poll(self) -> None:
        """Keep querying the toilet while a poll interval is configured."""
        if self.poll_interval <= 0:
            return
        if self._poll_task is not None and not self._poll_task.done():
            return
        self._poll_task = self.hass.async_create_background_task(
            self._async_poll_loop(), "jomoo poll"
        )

    async def _async_poll_loop(self) -> None:
        while self.client.connected and self.poll_interval > 0:
            if self._action_task is not None and not self._action_task.done():
                # Keep the link quiet while an action is being delivered.
                await asyncio.sleep(0.5)
                continue
            await asyncio.sleep(self.poll_interval)
            if not self.client.connected:
                break
            try:
                for frame in self.protocol.poll_frames():
                    await self.async_send_raw(frame)
                    await asyncio.sleep(FRAME_GAP)
            except asyncio.CancelledError:
                break
            except JomooConnectionError:
                break
            except Exception as err:  # noqa: BLE001 - polling must never die
                _LOGGER.debug("Poll failed for %s: %s", self.address, err)
                await asyncio.sleep(self.poll_interval)

    def decode(self, data: bytes) -> list[tuple[int, bytes]]:
        """Split a notification into ``(cmd, payload)`` pairs."""
        if self.protocol_id == PROTOCOL_XIAOMU:
            return decode_frames(data)
        return decode_fc_frames(data, self.protocol_id)

    # --- inbound --------------------------------------------------------
    @callback
    def _async_handle_notification(self, data: bytes) -> None:
        self._last_seen_event.set()
        for cmd, _payload in self.decode(data):
            if cmd not in (0xE7, 0xEA):
                self._last_awake = time.monotonic()
            if cmd in ACK_COMMANDS:
                self._last_ack = time.monotonic()
        self._async_touch()
        # Any report proves the link is alive: recover from an earlier write
        # error instead of staying unavailable until the next reconnect.
        self.available = True
        changed = False
        for cmd, payload in self.decode(data):
            kind = self.protocol.apply(self.data, cmd, payload)
            if kind is not None:
                changed = True
                _LOGGER.debug("Handled %s: %s", kind, payload.hex(" "))
        if changed:
            self.data.last_seen = time.time()
            self.data.resolve_optimistic()
            self.async_set_updated_data(self.data)
            self._async_notify_link()
            self._async_save_settings()

    @callback
    def _async_handle_disconnect(self) -> None:
        self._async_cancel_idle()
        self._async_mark_disconnected()

    # --- outbound -------------------------------------------------------
    async def async_send_raw(self, frame: bytes) -> None:
        """Write a raw frame, converting transport errors."""
        try:
            await self.client.async_write(frame)
        except JomooConnectionError as err:
            self.available = False
            self.async_set_update_error(UpdateFailed(str(err)))
            raise
        self._async_touch()
        self._last_tx = time.monotonic()

    async def _async_wait_quiet(self) -> None:
        if self._last_tx:
            wait = ACTION_GAP - (time.monotonic() - self._last_tx)
            if wait > 0:
                await asyncio.sleep(wait)

    def action_frame(self, action: str) -> bytes:
        """Build the frame for a named action in the device's protocol."""
        handler = self.protocol
        builders = {
            "cover": getattr(handler, "start_cover", None),
            "ring": getattr(handler, "start_ring", None),
            "cover_close": getattr(handler, "close_cover", None),
            "ring_close": getattr(handler, "close_ring", None),
            "flush_large": lambda: handler.start_flush(large=True),
            "flush_small": lambda: handler.start_flush(large=False),
            "hip_wash": getattr(handler, "start_hip_wash", None),
            "woman_wash": getattr(handler, "start_woman_wash", None),
            "dry": getattr(handler, "start_dry", None),
            "stop": getattr(handler, "stop_clean", None),
            "self_clean": getattr(handler, "start_self_clean", None),
            "self_clean_stop": getattr(handler, "stop_self_clean", None),
            "bubble": getattr(handler, "bubble_frame", None),
            "deodorization": getattr(handler, "deodorize", None),
        }
        builder = builders.get(action)
        if builder is None:
            raise ValueError(f"action {action!r} not supported by {self.protocol_id}")
        return builder()

    def _action_frame(self, cmd: int | str) -> bytes:
        if isinstance(cmd, str):
            return self.action_frame(cmd)
        if self.protocol_id == PROTOCOL_XIAOMU:
            return encode_frame(cmd)
        return self.protocol.build(cmd)  # type: ignore[attr-defined]

    async def async_send_action(self, cmd: int | str) -> None:
        """Queue an action frame; it is delivered as soon as the toilet listens."""
        frame = self._action_frame(cmd)
        if any(p[1] == frame for p in self._pending_actions):
            return
        self._pending_actions.append((cmd, frame, time.monotonic() + ACTION_QUEUE_WINDOW))
        if self._action_task is None or self._action_task.done():
            self._action_task = self.hass.async_create_task(self._async_action_worker())

    def _toilet_idle(self) -> bool:
        """True when the lid and the ring are not moving."""
        return not (getattr(self.data, "cover_run", 0) or getattr(self.data, "ring_run", 0))

    async def _async_action_worker(self) -> None:
        """Deliver queued actions by re-opening the link like the phone app does."""
        while self._pending_actions:
            cmd, frame, deadline = self._pending_actions[0]
            delivered = False
            attempt = 0
            while time.monotonic() < deadline and not delivered:
                attempt += 1
                # The app opens a fresh link before acting; the toilet only
                # listens for the first seconds of a connection.
                if self.client.connected:
                    await self.async_disconnect()
                    await asyncio.sleep(0.4)
                await self.async_connect()
                await asyncio.sleep(1.2)
                sent_at = time.monotonic()
                await self.async_send_raw(frame)
                while time.monotonic() - sent_at < 2.5:
                    if self._last_ack > sent_at:
                        delivered = True
                        break
                    await asyncio.sleep(0.05)
                if not delivered:
                    _LOGGER.debug("Action %s attempt %s not acknowledged", cmd, attempt)
                    await asyncio.sleep(1.5)
            if delivered:
                _LOGGER.debug("Action %s acknowledged by the toilet", cmd)
            else:
                _LOGGER.debug("Action %s timed out waiting for the toilet", cmd)
            self._pending_actions.pop(0)
        self._async_schedule_refresh()

    async def async_send_sub_action(self, sub: int, value: int) -> None:
        """Send a 0xF3F4 sub action, mapped when the protocol supports it."""
        builder = getattr(self.protocol, "sub_action_frame", None)
        if builder is None:
            _LOGGER.debug(
                "Protocol %s has no sub action support, ignoring 0x%02X",
                self.protocol_id,
                sub,
            )
            return
        await self.async_send_frame(builder(sub, value))

    async def async_send_frame(self, frame: bytes) -> None:
        """Send a pre-built frame (bubbling, sub actions ...)."""
        await self._async_wait_quiet()
        await self.async_send_raw(frame)
        self._async_schedule_refresh()

    @callback
    def async_apply_local(self, **values: Any) -> None:
        """Apply values locally so the UI reacts before the device answers."""
        for key, value in values.items():
            self.data.set_optimistic(key, value)
        self.async_set_updated_data(self.data)

    async def async_send_param_update(self, **values: Any) -> None:
        """Apply *values*, send the matching write, then refresh."""
        self.async_apply_local(**values)
        if self.protocol_id == PROTOCOL_XIAOMU:
            frames = [build_full_param_frame(self.data)]
        else:
            frames = self._param_frames(values)
        if not frames:
            _LOGGER.debug(
                "Protocol %s cannot write %s, skipping",
                self.protocol_id,
                values,
            )
            return
        for frame in frames:
            _LOGGER.debug("Parameter update %s -> %s", values, frame.hex(" "))
            await self.async_send_raw(frame)
        self._async_schedule_refresh()

    def _param_frames(self, values: dict[str, Any]) -> list[bytes]:
        """Build the per-field write frames of the 0xFC protocol families."""
        handler = self.protocol
        frames: list[bytes] = []
        pending = dict(values)
        for key, (method, *channel) in _LEVEL_SETTERS.items():
            if key not in pending:
                continue
            setter = getattr(handler, method, None)
            if setter is None:
                continue
            frame = setter(*channel, int(pending.pop(key)))
            if frame is not None:
                frames.append(frame)
        for key, value in pending.items():
            setter_name = _PARAM_SETTERS.get(key)
            setter = getattr(handler, setter_name, None) if setter_name else None
            if setter is None:
                continue
            frames.append(setter(bool(value)))
        return frames

    def _async_schedule_refresh(self, delay: float = 1.5, *, initial: bool = False) -> None:
        """Ask the device for fresh state shortly after an action.

        ``initial`` is used right after the link comes up: the handshake frames
        of :meth:`Protocol.initial_frames` are sent first, then the query.
        """
        if self._pending is not None and not self._pending.done():
            return
        self._pending = self.hass.async_create_task(
            self._async_delayed_refresh(delay, initial), "jomoo refresh"
        )

    async def _async_delayed_refresh(self, delay: float, initial: bool = False) -> None:
        if delay > 0:
            await asyncio.sleep(delay)
        if not self.client.connected:
            return
        frames = list(self.protocol.initial_frames() if initial else ())
        frames.extend(self.protocol.poll_frames())
        try:
            self._last_seen_event.clear()
            for frame in frames:
                await self.async_send_raw(frame)
                await asyncio.sleep(FRAME_GAP)
            # The toilet answers slowly (several seconds) and sometimes drops
            # the first burst, so keep listening for a while and repeat the
            # queries if nothing came back.
            deadline = time.monotonic() + REPLY_WINDOW
            while not self._last_seen_event.is_set() and time.monotonic() < deadline:
                try:
                    await asyncio.wait_for(self._last_seen_event.wait(), 2.0)
                except TimeoutError:
                    pass
                if self._last_seen_event.is_set():
                    break
                if time.monotonic() < deadline:
                    _LOGGER.debug("No reply from %s, resending queries", self.address)
                    for frame in frames:
                        await self.async_send_raw(frame)
                        await asyncio.sleep(FRAME_GAP)
        except JomooConnectionError:
            _LOGGER.debug("State refresh failed for %s", self.address)

    # --- convenience for entities --------------------------------------
    @property
    def mode_name(self) -> str | None:
        """Return the currently running wash mode."""
        if self.data.clean_mode_id:
            return clean_mode_name(self.data.clean_mode_id)
        return None


__all__ = ["JomooCoordinator"]
