"""Switches for JOMOO toilets."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.switch import SwitchEntity, SwitchEntityDescription
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import (
    FC_SUB_PRE_WETTING,
    SUB_AUTO_CLOSE_COVER_FLUSH,
    SUB_BUBBLE,
    SUB_COVER_FLUSH_OFF,
    SUB_COVER_FLUSH_ON,
    SUB_FILTER_RESET,
    SUB_FILTER_RESET_ENABLE,
)
from .coordinator import JomooCoordinator
from .entity import JomooEntity


@dataclass(frozen=True, kw_only=True)
class JomooSwitchDescription(SwitchEntityDescription):
    """Describe a boolean parameter of the toilet.

    ``action`` is set for parameters the device writes through a 0x1F sub
    action instead of the 0x19 parameter frame.
    """

    state_key: str = ""
    feature: str | None = None
    action: Callable[[JomooCoordinator, int], Awaitable[None]] | None = None


async def _set_self_clean(coordinator: JomooCoordinator, value: int) -> None:
    """Start/stop the self clean cycle (``_set61H``/``startSelfClean``)."""
    coordinator.async_apply_local(self_clean=value)
    build = coordinator.action_frame("self_clean" if value else "self_clean_stop")
    await coordinator.async_send_frame(build)


async def _set_pre_wetting(coordinator: JomooCoordinator, value: int) -> None:
    """Set "pre-wetting" through ``setPreWetting`` (0x1F / 0x30, bit 4)."""
    coordinator.async_apply_local(pre_wetting=value)
    await coordinator.async_send_sub_action(FC_SUB_PRE_WETTING, 4 if value else 0)


async def _set_filter_reminder(coordinator: JomooCoordinator, value: int) -> None:
    """Enable/disable the filter reminder (``enableFilter``; on also resets)."""
    coordinator.async_apply_local(filter_life_alarm_enable=value)
    await coordinator.async_send_sub_action(
        SUB_FILTER_RESET, SUB_FILTER_RESET_ENABLE if value else 2
    )


async def _set_auto_bubble(coordinator: JomooCoordinator, value: int) -> None:
    """Set "seat foaming" through ``setAutoBubble`` (0x1F / 0x20, 2=on 4=off)."""
    coordinator.async_apply_local(auto_bubble=value)
    await coordinator.async_send_sub_action(SUB_BUBBLE, 2 if value else 4)


async def _set_close_cover_with_flush(coordinator: JomooCoordinator, value: int) -> None:
    """Set "close cover and flush" through ``setAutoCloseCoverWithFlush``."""
    sub_value = SUB_COVER_FLUSH_ON if value else SUB_COVER_FLUSH_OFF
    coordinator.async_apply_local(auto_close_cover_with_flush=value)
    await coordinator.async_send_sub_action(SUB_AUTO_CLOSE_COVER_FLUSH, sub_value)


SWITCHES: tuple[JomooSwitchDescription, ...] = (
    JomooSwitchDescription(
        key="auto_flush",
        translation_key="auto_flush",
        state_key="auto_flush",
        icon="mdi:toilet",
        feature="has_big_flush",
    ),
    JomooSwitchDescription(
        key="auto_cover",
        translation_key="auto_cover",
        state_key="auto_cover",
        icon="mdi:arrow-up-bold-box-outline",
        feature="has_flip_cover_control",
    ),
    JomooSwitchDescription(
        key="gesture",
        translation_key="gesture",
        state_key="gesture",
        icon="mdi:gesture-tap",
    ),
    JomooSwitchDescription(
        key="night_light",
        translation_key="night_light",
        state_key="night_light",
        icon="mdi:lightbulb-night",
        feature="has_normal_night_light",
    ),
    JomooSwitchDescription(
        key="light_sensor",
        translation_key="light_sensor",
        state_key="light_sensor",
        icon="mdi:brightness-auto",
        feature="has_auto_night_light",
    ),
    JomooSwitchDescription(
        key="auto_deodorization",
        translation_key="auto_deodorization",
        state_key="auto_deodorization",
        icon="mdi:air-filter",
        feature="has_auto_deodorization",
    ),
    JomooSwitchDescription(
        key="auto_bubble",
        translation_key="auto_bubble",
        state_key="auto_bubble",
        icon="mdi:blur",
        feature="has_bubble",
        action=_set_auto_bubble,
    ),
    JomooSwitchDescription(
        key="pre_wetting",
        translation_key="pre_wetting",
        state_key="pre_wetting",
        icon="mdi:water-outline",
        action=_set_pre_wetting,
    ),
    JomooSwitchDescription(
        key="filter_life_alarm",
        translation_key="filter_life_alarm",
        state_key="filter_life_alarm_enable",
        icon="mdi:filter-check-outline",
        action=_set_filter_reminder,
    ),
    JomooSwitchDescription(
        key="smart_power_save",
        translation_key="smart_power_save",
        state_key="smart_power_save",
        icon="mdi:leaf",
        feature="has_smart_energy_save",
    ),
    JomooSwitchDescription(
        key="season_temp",
        translation_key="season_temp",
        state_key="season_temp",
        icon="mdi:calendar-sync",
        feature="has_season_temp",
    ),
    JomooSwitchDescription(
        key="atmosphere_light",
        translation_key="atmosphere_light",
        state_key="atmosphere_light",
        icon="mdi:led-strip-variant",
        feature="has_atmosphere_light",
    ),
    JomooSwitchDescription(
        key="uv_disinfect",
        translation_key="uv_disinfect",
        state_key="uv_disinfect",
        icon="mdi:solar-power-variant",
        feature="has_uv",
    ),
    JomooSwitchDescription(
        key="self_clean",
        translation_key="self_clean",
        state_key="self_clean",
        icon="mdi:auto-fix",
        feature="has_self_clean",
        entity_category=EntityCategory.CONFIG,
        action=_set_self_clean,
    ),
    JomooSwitchDescription(
        key="auto_close_cover_with_flush",
        translation_key="auto_close_cover_with_flush",
        state_key="auto_close_cover_with_flush",
        icon="mdi:toilet",
        feature="has_flip_cover_control",
        action=_set_close_cover_with_flush,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up the toilet switches."""
    coordinator: JomooCoordinator = entry.runtime_data
    profile = coordinator.profile
    async_add_entities(
        JomooSwitch(coordinator, entry, description)
        for description in SWITCHES
        if description.feature is None or getattr(profile, description.feature, False)
    )


class JomooSwitch(JomooEntity, SwitchEntity):
    """Switch toggling one parameter of the full parameter frame."""

    entity_description: JomooSwitchDescription

    @property
    def is_on(self) -> bool | None:
        """Return the current parameter value."""
        value = getattr(self.coordinator.data, self.entity_description.state_key)
        return None if value is None else bool(value)

    async def async_turn_on(self, **kwargs: Any) -> None:
        """Enable the parameter."""
        await self._async_set(1)

    async def async_turn_off(self, **kwargs: Any) -> None:
        """Disable the parameter."""
        await self._async_set(0)

    async def _async_set(self, value: int) -> None:
        description = self.entity_description

        async def _send() -> None:
            if description.action is not None:
                await description.action(self.coordinator, value)
                return
            await self.coordinator.async_send_param_update(**{description.state_key: value})

        await self._async_run(_send)
