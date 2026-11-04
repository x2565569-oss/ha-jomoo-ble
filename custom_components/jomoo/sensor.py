"""Sensors for JOMOO toilets."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import PERCENTAGE, EntityCategory, UnitOfTime
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .coordinator import JomooCoordinator
from .entity import JomooStatusEntity
from .model import ToiletState
from .protocol.toilet import clean_mode_name


@dataclass(frozen=True, kw_only=True)
class JomooSensorDescription(SensorEntityDescription):
    """Describe a read only value of the toilet."""

    value_fn: Callable[[ToiletState], Any] = lambda state: None
    feature: str | None = None


def _fault_names(state: ToiletState) -> str | None:
    faults: list[str] = []
    if state.filter_insufficient:
        faults.append("滤芯耗尽")
    if state.water_shortage:
        faults.append("缺水")
    if state.flow_abnormal:
        faults.append("流量异常")
    if state.inlet_over_temperature:
        faults.append("进水超温")
    if state.outlet_over_temperature:
        faults.append("出水超温")
    if state.seat_temp_error:
        faults.append("座温传感器故障")
    if state.seat_temp_over:
        faults.append("座温超温")
    if state.ambient_sensor_fault:
        faults.append("环境温度传感器故障")
    if state.inlet_sensor_fault:
        faults.append("进水温度传感器故障")
    if state.outlet_sensor_fault:
        faults.append("出水温度传感器故障")
    if not faults:
        return "正常"
    return "、".join(faults)


SENSORS: tuple[JomooSensorDescription, ...] = (
    JomooSensorDescription(
        key="remain_time",
        translation_key="remain_time",
        value_fn=lambda state: state.remain_seconds,
        native_unit_of_measurement=UnitOfTime.SECONDS,
        device_class=SensorDeviceClass.DURATION,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        icon="mdi:timer-outline",
    ),
    JomooSensorDescription(
        key="mode",
        translation_key="mode",
        value_fn=lambda state: clean_mode_name(state.clean_mode_id),
        device_class=SensorDeviceClass.ENUM,
        options=[
            "hip_wash",
            "woman_wash",
            "dry",
            "enema_wash",
            "auto_hip_wash",
            "auto_woman_wash",
            "nozzle_clean",
            "replace_nozzle",
            "comfort_bath",
            "red_blue_light",
            "soft_mist_wash",
            "standby",
        ],
        icon="mdi:water-sync",
    ),
    JomooSensorDescription(
        key="filter_life",
        translation_key="filter_life",
        value_fn=lambda state: state.filter_percent,
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:filter-outline",
        feature="has_filter_alarm",
    ),
    JomooSensorDescription(
        key="fault",
        translation_key="fault",
        value_fn=_fault_names,
        icon="mdi:alert-circle-outline",
        entity_category=EntityCategory.DIAGNOSTIC,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up the toilet sensors."""
    coordinator: JomooCoordinator = entry.runtime_data
    profile = coordinator.profile
    async_add_entities(
        JomooSensor(coordinator, entry, description)
        for description in SENSORS
        if description.feature is None or getattr(profile, description.feature, False)
    )


class JomooSensor(JomooStatusEntity, SensorEntity):
    """Sensor reading one value from the shared state.

    The integration does not poll: the value is whatever the toilet reported
    while the link was up, so the entity is unavailable when it is released.
    """

    entity_description: JomooSensorDescription

    @property
    def native_value(self) -> Any:
        """Return the current value."""
        if not self.available:
            return None
        return self.entity_description.value_fn(self.coordinator.data)
