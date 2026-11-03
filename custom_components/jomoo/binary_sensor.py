"""Binary sensors for JOMOO toilets."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

from homeassistant.components.binary_sensor import (
    BinarySensorDeviceClass,
    BinarySensorEntity,
    BinarySensorEntityDescription,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .coordinator import JomooCoordinator
from .entity import JomooStatusEntity
from .model import ToiletState


@dataclass(frozen=True, kw_only=True)
class JomooBinarySensorDescription(BinarySensorEntityDescription):
    """Describe a boolean status flag."""

    value_fn: Callable[[ToiletState], bool | None] = lambda state: None
    feature: str | None = None


def _flag(name: str) -> Callable[[ToiletState], bool | None]:
    def _getter(state: ToiletState) -> bool | None:
        value = getattr(state, name)
        return None if value is None else bool(value)

    return _getter


def _cover_closed(state: ToiletState) -> bool | None:
    return None if state.cover_on is None else not state.cover_on


BINARY_SENSORS: tuple[JomooBinarySensorDescription, ...] = (
    JomooBinarySensorDescription(
        key="seat_occupied",
        translation_key="seat_occupied",
        value_fn=_flag("is_on_seat"),
        device_class=BinarySensorDeviceClass.OCCUPANCY,
        icon="mdi:seat",
    ),
    JomooBinarySensorDescription(
        key="cover_closed",
        translation_key="cover_closed",
        value_fn=_cover_closed,
        device_class=BinarySensorDeviceClass.OPENING,
        entity_category=EntityCategory.DIAGNOSTIC,
        feature="has_flip_cover_control",
    ),
    JomooBinarySensorDescription(
        key="drying",
        translation_key="drying",
        value_fn=_flag("is_drying"),
        icon="mdi:hair-dryer",
    ),
    JomooBinarySensorDescription(
        key="deodorizing",
        translation_key="deodorizing",
        value_fn=_flag("deodorization"),
        icon="mdi:air-filter",
    ),
    JomooBinarySensorDescription(
        key="water_shortage",
        translation_key="water_shortage",
        value_fn=_flag("water_shortage"),
        device_class=BinarySensorDeviceClass.PROBLEM,
        entity_category=EntityCategory.DIAGNOSTIC,
    ),
    JomooBinarySensorDescription(
        key="filter_exhausted",
        translation_key="filter_exhausted",
        value_fn=_flag("filter_insufficient"),
        device_class=BinarySensorDeviceClass.PROBLEM,
        entity_category=EntityCategory.DIAGNOSTIC,
        feature="has_filter_alarm",
    ),
    JomooBinarySensorDescription(
        key="over_temperature",
        translation_key="over_temperature",
        value_fn=lambda state: (
            None
            if state.outlet_over_temperature is None and state.seat_temp_over is None
            else bool(state.outlet_over_temperature or state.seat_temp_over)
        ),
        device_class=BinarySensorDeviceClass.HEAT,
        entity_category=EntityCategory.DIAGNOSTIC,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up the toilet binary sensors."""
    coordinator: JomooCoordinator = entry.runtime_data
    profile = coordinator.profile
    async_add_entities(
        JomooBinarySensor(coordinator, entry, description)
        for description in BINARY_SENSORS
        if description.feature is None or getattr(profile, description.feature, False)
    )


class JomooBinarySensor(JomooStatusEntity, BinarySensorEntity):
    """Binary sensor backed by one state flag reported by the device."""

    entity_description: JomooBinarySensorDescription

    @property
    def is_on(self) -> bool | None:
        """Return the current flag value."""
        if not self.available:
            return None
        return self.entity_description.value_fn(self.coordinator.data)
