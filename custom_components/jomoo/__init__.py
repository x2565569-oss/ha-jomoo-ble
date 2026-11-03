"""The JOMOO (九牧) BLE integration."""

from __future__ import annotations

import logging

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_ADDRESS, Platform
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryNotReady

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

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: JomooConfigEntry) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    coordinator = getattr(entry, "runtime_data", None)
    if unload_ok and coordinator is not None:
        await coordinator.async_shutdown()
    return unload_ok


async def _async_update_listener(hass: HomeAssistant, entry: JomooConfigEntry) -> None:
    """Reload the entry when the options change."""
    await hass.config_entries.async_reload(entry.entry_id)
