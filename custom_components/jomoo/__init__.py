"""The JOMOO (九牧) BLE integration."""

from __future__ import annotations

import asyncio
import logging

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_ADDRESS, Platform
from homeassistant.core import HomeAssistant, ServiceCall, SupportsResponse
from homeassistant.exceptions import ConfigEntryNotReady
import homeassistant.helpers.config_validation as cv

from .const import DOMAIN, SUPPORTED_PROTOCOLS
from .coordinator import JomooCoordinator
from .model import DeviceProfile

_LOGGER = logging.getLogger(__name__)

PLATFORMS: list[Platform] = [
    Platform.BINARY_SENSOR,
    Platform.BUTTON,
    Platform.SELECT,
    Platform.SENSOR,
    Platform.SWITCH,
]

type JomooConfigEntry = ConfigEntry[JomooCoordinator]


async def async_setup_entry(hass: HomeAssistant, entry: JomooConfigEntry) -> bool:
    """Set up a configured toilet."""
    address: str = entry.data[CONF_ADDRESS]
    type_code = entry.data.get("type_code")
    profile = DeviceProfile.from_type_code(type_code)
    if profile.ble_protocol not in SUPPORTED_PROTOCOLS:
        _LOGGER.warning(
            "Model %s (%s) uses BLE protocol %s which is not supported yet",
            profile.title,
            type_code,
            profile.ble_protocol,
        )
        raise ConfigEntryNotReady(
            translation_domain=DOMAIN,
            translation_key="unsupported_protocol",
            translation_placeholders={
                "model": profile.title,
                "protocol": str(profile.ble_protocol),
            },
        )

    coordinator = JomooCoordinator(hass, entry, address, profile)
    # No connection is opened here: the BLE link is created on the first
    # user action and released again after the idle timeout.
    await coordinator.async_setup()

    entry.runtime_data = coordinator
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = coordinator
    _async_register_services(hass)

    if coordinator.idle_timeout <= 0:
        # Keep-alive mode: the link is never released automatically, so open
        # it right away (and reconnect after every restart) for automations.
        async def _auto_connect() -> None:
            if not await coordinator.async_connect():
                coordinator._async_schedule_reconnect()  # noqa: SLF001

        entry.async_create_background_task(hass, _auto_connect(), "jomoo auto connect")

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: JomooConfigEntry) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
    coordinator = getattr(entry, "runtime_data", None)
    if unload_ok and coordinator is not None:
        await coordinator.async_shutdown()
    return unload_ok


async def _async_update_listener(hass: HomeAssistant, entry: JomooConfigEntry) -> None:
    """Reload the entry when the options change."""
    await hass.config_entries.async_reload(entry.entry_id)


SERVICE_SEND_RAW = "send_raw"
SERVICE_PROBE = "probe"

SEND_RAW_SCHEMA = vol.Schema(
    {
        vol.Required("entry_id"): cv.string,
        vol.Required("hex"): cv.string,
        vol.Optional("wait", default=2.0): vol.Coerce(float),
    }
)
PROBE_SCHEMA = vol.Schema(
    {
        vol.Required("entry_id"): cv.string,
        vol.Required("cmds"): vol.All(cv.ensure_list, [cv.string]),
        vol.Optional("wait", default=1.2): vol.Coerce(float),
    }
)


def _frames(coordinator) -> list:
    return [list(item) for item in coordinator.client.recent_frames]


def _async_register_services(hass: HomeAssistant) -> None:
    """Register the low level diagnostic services (once per instance)."""
    if hass.services.has_service(DOMAIN, SERVICE_SEND_RAW):
        return

    async def _async_send_raw(call: ServiceCall) -> dict:
        coordinator = hass.data[DOMAIN][call.data["entry_id"]]
        await coordinator.async_connect()
        frame = bytes.fromhex(call.data["hex"].replace(" ", "").replace("\n", ""))
        await coordinator.async_send_raw(frame)
        await asyncio.sleep(call.data["wait"])
        return {"frames": _frames(coordinator)}

    async def _async_probe(call: ServiceCall) -> dict:
        coordinator = hass.data[DOMAIN][call.data["entry_id"]]
        await coordinator.async_connect()
        for cmd in call.data["cmds"]:
            value = int(cmd, 16) if isinstance(cmd, str) else int(cmd)
            await coordinator.async_send_raw(coordinator.protocol.build(value, bytes(3)))
            await asyncio.sleep(call.data["wait"])
        return {"frames": _frames(coordinator)}

    hass.services.async_register(
        DOMAIN,
        SERVICE_SEND_RAW,
        _async_send_raw,
        schema=SEND_RAW_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_PROBE,
        _async_probe,
        schema=PROBE_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
