"""Buttons for JOMOO toilets."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from dataclasses import dataclass

from homeassistant.components.button import ButtonEntity, ButtonEntityDescription
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import (
    SUB_FILTER_RESET,
    SUB_FILTER_RESET_ENABLE,
    SUB_FORCE_FLUSH,
)
from .coordinator import JomooCoordinator
from .entity import JomooEntity
from .model import DeviceProfile


@dataclass(frozen=True, kw_only=True)
class JomooButtonDescription(ButtonEntityDescription):
    """Describe a toilet button."""

    action_name: str | None = None
    action: Callable[[JomooCoordinator], Awaitable[None]] | None = None
    feature: str | None = None


async def _send_action(coordinator: JomooCoordinator, action: str) -> None:
    """Send a named action using the device's own protocol."""
    await coordinator.async_send_action(action)


async def _open_cover(coordinator: JomooCoordinator) -> None:
    action = "ring" if coordinator.data.ring_on else "cover"
    await _send_action(coordinator, action)


async def _open_ring(coordinator: JomooCoordinator) -> None:
    await _send_action(coordinator, "ring")


async def _bubble(coordinator: JomooCoordinator) -> None:
    await _send_action(coordinator, "bubble")


async def _massage(coordinator: JomooCoordinator) -> None:
    await coordinator.async_send_sub_action(0x29, 0x80)


async def _unblock(coordinator: JomooCoordinator) -> None:
    await coordinator.async_send_sub_action(SUB_FORCE_FLUSH, 2)


async def _reset_filter(coordinator: JomooCoordinator) -> None:
    """Reset the filter counter (``resetFilter`` sends sub 0xC7 with 1)."""
    await coordinator.async_send_sub_action(SUB_FILTER_RESET, SUB_FILTER_RESET_ENABLE)


async def _connect(coordinator: JomooCoordinator) -> None:
    """Open the link and keep it open until the idle timeout expires."""
    await coordinator.async_connect()


async def _disconnect(coordinator: JomooCoordinator) -> None:
    """Release the link right away so the phone app can use the toilet."""
    await coordinator.async_disconnect()


async def _refresh_state(coordinator: JomooCoordinator) -> None:
    """Ask the device for a full state report."""
    await coordinator.async_refresh_state()


BUTTONS: tuple[JomooButtonDescription, ...] = (
    JomooButtonDescription(
        key="connect",
        translation_key="connect",
        action=_connect,
        icon="mdi:bluetooth-connect",
        entity_category=EntityCategory.CONFIG,
    ),
    JomooButtonDescription(
        key="disconnect",
        translation_key="disconnect",
        action=_disconnect,
        icon="mdi:bluetooth-off",
        entity_category=EntityCategory.CONFIG,
    ),
    JomooButtonDescription(
        key="refresh_state",
        translation_key="refresh_state",
        action=_refresh_state,
        icon="mdi:refresh",
        entity_category=EntityCategory.CONFIG,
    ),
    JomooButtonDescription(
        key="flush_large",
        translation_key="flush_large",
        action_name="flush_large",
        icon="mdi:toilet",
        feature="has_big_flush",
    ),
    JomooButtonDescription(
        key="flush_small",
        translation_key="flush_small",
        action_name="flush_small",
        icon="mdi:toilet",
        feature="has_small_flush",
    ),
    JomooButtonDescription(
        key="hip_wash",
        translation_key="hip_wash",
        action_name="hip_wash",
        icon="mdi:water",
    ),
    JomooButtonDescription(
        key="woman_wash",
        translation_key="woman_wash",
        action_name="woman_wash",
        icon="mdi:water-outline",
    ),
    JomooButtonDescription(
        key="dry",
        translation_key="dry",
        action_name="dry",
        icon="mdi:hair-dryer",
    ),
    JomooButtonDescription(
        key="dry_move",
        translation_key="dry_move",
        action_name="dry",
        icon="mdi:hair-dryer-outline",
    ),
    JomooButtonDescription(
        key="massage_wash",
        translation_key="massage_wash",
        action=_massage,
        icon="mdi:vibrate",
        feature="has_massage_wash",
    ),
    JomooButtonDescription(
        key="stop",
        translation_key="stop",
        action_name="stop",
        icon="mdi:stop",
    ),
    JomooButtonDescription(
        key="cover_open",
        translation_key="cover_open",
        action=_open_cover,
        icon="mdi:arrow-up-bold-box-outline",
        feature="has_flip_cover_control",
    ),
    JomooButtonDescription(
        key="cover_close",
        translation_key="cover_close",
        action_name="cover_close",
        icon="mdi:arrow-down-bold-box-outline",
        feature="has_flip_cover_control",
    ),
    JomooButtonDescription(
        key="ring_open",
        translation_key="ring_open",
        action=_open_ring,
        icon="mdi:seat-outline",
        feature="has_flip_cover_control",
    ),
    JomooButtonDescription(
        key="deodorization",
        translation_key="deodorization",
        action_name="deodorization",
        icon="mdi:air-filter",
        feature="has_auto_deodorization",
    ),
    JomooButtonDescription(
        key="bubble",
        translation_key="bubble",
        action=_bubble,
        icon="mdi:blur",
        feature="has_bubble",
    ),
    JomooButtonDescription(
        key="unblock",
        translation_key="unblock",
        action=_unblock,
        icon="mdi:pipe-valve",
        entity_category=EntityCategory.CONFIG,
    ),
    JomooButtonDescription(
        key="filter_reset",
        translation_key="filter_reset",
        action=_reset_filter,
        icon="mdi:filter-remove-outline",
        feature="has_filter_alarm",
        entity_category=EntityCategory.CONFIG,
    ),
)


def _supported(profile: DeviceProfile, description: JomooButtonDescription) -> bool:
    if description.feature is None:
        return True
    return bool(getattr(profile, description.feature, False))


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up the toilet buttons."""
    coordinator: JomooCoordinator = entry.runtime_data
    profile = coordinator.profile
    async_add_entities(
        JomooButton(coordinator, entry, description)
        for description in BUTTONS
        if _supported(profile, description)
    )


class JomooButton(JomooEntity, ButtonEntity):
    """A button that sends one protocol command.

    The BLE link is opened on demand before the command is sent.
    """

    entity_description: JomooButtonDescription

    async def async_press(self) -> None:
        """Connect if needed, then send the command bound to this button."""
        description = self.entity_description

        async def _send() -> None:
            if description.action is not None:
                await description.action(self.coordinator)
            elif description.action_name is not None:
                await _send_action(self.coordinator, description.action_name)

        await self._async_run(_send)
