"""Shared entity base classes."""

from __future__ import annotations

import logging
from collections.abc import Awaitable, Callable
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.device_registry import CONNECTION_BLUETOOTH, DeviceInfo
from homeassistant.helpers.entity import EntityDescription
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .ble_client import JomooConnectionError
from .const import DOMAIN, MANUFACTURER
from .coordinator import JomooCoordinator

_LOGGER = logging.getLogger(__name__)


def _link_attributes(coordinator: JomooCoordinator) -> dict[str, Any]:
    """Link related attributes shared by every controllable entity."""
    return {
        "connected": coordinator.client.connected,
        "last_activity": coordinator.last_activity,
    }


class JomooEntity(CoordinatorEntity[JomooCoordinator]):
    """Base entity bound to one toilet.

    Controllable entities stay available while the BLE link is idle: pressing
    one opens the connection on demand.  Read-only entities derive their
    availability from :attr:`JomooCoordinator.available`.
    """

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_available = True

    def __init__(
        self,
        coordinator: JomooCoordinator,
        entry: ConfigEntry,
        description: EntityDescription,
    ) -> None:
        super().__init__(coordinator)
        self.entity_description = description
        address = coordinator.address
        self._attr_unique_id = f"{entry.entry_id}_{description.key}"
        device_name = entry.data.get("device_name") or coordinator.profile.title
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, address)},
            connections={(CONNECTION_BLUETOOTH, address)},
            name=device_name,
            manufacturer=MANUFACTURER,
            model=coordinator.profile.title,
            model_id=coordinator.profile.type_code,
            serial_number=address,
        )
        self._remove_link_listener: CALLBACK_TYPE | None = None

    @property
    def available(self) -> bool:
        """Controllable entities never go unavailable because of the link."""
        return True

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Expose the link state so a dashboard can show it."""
        return _link_attributes(self.coordinator)

    async def async_added_to_hass(self) -> None:
        """Subscribe to link changes."""
        await super().async_added_to_hass()
        self._remove_link_listener = self.coordinator.async_add_link_listener(
            self._handle_link_change
        )
        self.async_on_remove(self._remove_listener)

    @callback
    def _remove_listener(self) -> None:
        if self._remove_link_listener is not None:
            self._remove_link_listener()
            self._remove_link_listener = None

    @callback
    def _handle_link_change(self) -> None:
        self.async_write_ha_state()

    async def _async_run(self, send: Callable[[], Awaitable[Any]]) -> bool:
        """Connect on demand, then run *send*.  Returns False when unreachable."""
        if not await self.coordinator.async_connect():
            _LOGGER.debug("Command skipped, %s is out of range", self.coordinator.address)
            return False
        try:
            await send()
        except JomooConnectionError as err:
            self.async_write_ha_state()
            raise HomeAssistantError(str(err)) from err
        self.async_write_ha_state()
        return True


class JomooStatusEntity(JomooEntity):
    """Read-only entity: unavailable until the device has been reached."""

    @property
    def available(self) -> bool:
        """Device reports are only meaningful on a live link."""
        return self.coordinator.available


__all__ = ["JomooEntity", "JomooStatusEntity"]
