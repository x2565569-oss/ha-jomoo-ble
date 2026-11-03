"""State model and device capability profiles."""

from __future__ import annotations

import json
import time
from dataclasses import dataclass, field, fields
from pathlib import Path
from typing import Any

from .const import GENERIC_TYPE_CODE, MODEL_PREFIX, OPTIMISTIC_TTL

PROFILES_PATH = Path(__file__).with_name("device_profiles.json")

# Type code advertised by toilets whose model is not in the registry.
DEFAULT_PROFILE: dict[str, Any] = {
    "title": "九牧智能马桶",
    "showName": "九牧智能马桶",
    # Unknown models keep the historical 0xF3F4 protocol family.
    "bleProtocol": 0,
    "maxWindTempLevel": 3,
    "maxWindSpeedLevel": 5,
    "hasWindSpeed": True,
    "hasBubble": False,
    "hasAutoDeodorization": False,
    "hasFilterAlarm": True,
    "hasFlipCoverControl": True,
    "hasSmallFlush": True,
    "hasBigFlush": True,
    "hasFootControl": False,
    "hasUV": False,
    "hasSelfClean": False,
    "hasNormalNightLight": True,
    "hasAutoNightLight": True,
    "hasSmartEnergySave": False,
    "hasSeasonTemp": False,
    "atmosphereLights": True,
    "hasAtmosphereLightMode": False,
    "useE9Cover": True,
    "useE2CoverRing": False,
    "hasMassageWash": False,
    "hasSoftMistWash": False,
    "hasQuickCleanMode": False,
    "hasWideWashLevel": False,
}


def _as_protocol(value: Any) -> int:
    """Coerce ``bleProtocol`` without turning a valid ``0`` into ``1``."""
    try:
        return int(value)  # type: ignore[arg-type]
    except (TypeError, ValueError):
        return 1


def _load_profiles() -> dict[str, dict[str, Any]]:
    try:
        with PROFILES_PATH.open(encoding="utf-8") as file:
            return json.load(file)
    except (OSError, ValueError):  # pragma: no cover - defensive
        return {}


PROFILES: dict[str, dict[str, Any]] = _load_profiles()


@dataclass(slots=True)
class DeviceProfile:
    """Capability flags of one toilet model."""

    type_code: str
    title: str
    model: str
    ble_protocol: int
    max_wind_temp_level: int
    max_wind_speed_level: int
    has_wind_speed: bool
    has_bubble: bool
    has_auto_deodorization: bool
    has_filter_alarm: bool
    has_flip_cover_control: bool
    has_small_flush: bool
    has_big_flush: bool
    has_foot_control: bool
    has_uv: bool
    has_self_clean: bool
    has_normal_night_light: bool
    has_auto_night_light: bool
    has_smart_energy_save: bool
    has_season_temp: bool
    has_atmosphere_light: bool
    has_atmosphere_light_mode: bool
    use_e9_cover: bool
    use_e2_cover_ring: bool
    has_massage_wash: bool
    has_soft_mist_wash: bool
    has_quick_clean_mode: bool
    has_wide_wash_level: bool
    raw: dict[str, Any] = field(default_factory=dict, repr=False)

    @classmethod
    def from_type_code(cls, type_code: str | None) -> DeviceProfile:
        raw = PROFILES.get(type_code or "") or DEFAULT_PROFILE
        merged = {**DEFAULT_PROFILE, **raw}
        return cls(
            type_code=type_code or GENERIC_TYPE_CODE,
            title=str(merged.get("title") or MODEL_PREFIX),
            model=str(merged.get("model") or type_code or "unknown"),
            ble_protocol=_as_protocol(merged.get("bleProtocol")),
            max_wind_temp_level=int(merged.get("maxWindTempLevel") or 3),
            max_wind_speed_level=int(merged.get("maxWindSpeedLevel") or 5),
            has_wind_speed=bool(merged.get("hasWindSpeed", True)),
            has_bubble=bool(merged.get("hasBubble")),
            has_auto_deodorization=bool(merged.get("hasAutoDeodorization")),
            has_filter_alarm=bool(merged.get("hasFilterAlarm", True)),
            has_flip_cover_control=bool(merged.get("hasFlipCoverControl", True)),
            has_small_flush=bool(merged.get("hasSmallFlush", True)),
            has_big_flush=bool(merged.get("hasBigFlush", True)),
            has_foot_control=bool(merged.get("hasFootControl")),
            has_uv=bool(merged.get("hasUV")),
            has_self_clean=bool(merged.get("hasSelfClean")),
            has_normal_night_light=bool(merged.get("hasNormalNightLight")),
            has_auto_night_light=bool(merged.get("hasAutoNightLight")),
            has_smart_energy_save=bool(merged.get("hasSmartEnergySave")),
            has_season_temp=bool(merged.get("hasSeasonTemp")),
            has_atmosphere_light=bool(merged.get("atmosphereLights")),
            has_atmosphere_light_mode=bool(merged.get("hasAtmosphereLightMode")),
            use_e9_cover=bool(merged.get("useE9Cover", True)),
            use_e2_cover_ring=bool(merged.get("useE2CoverRing")),
            has_massage_wash=bool(merged.get("hasMassageWash")),
            has_soft_mist_wash=bool(merged.get("hasSoftMistWash")),
            has_quick_clean_mode=bool(merged.get("hasQuickCleanMode")),
            has_wide_wash_level=bool(merged.get("hasWideWashLevel")),
            raw=merged,
        )


def _state_field_names() -> frozenset[str]:
    return frozenset(f.name for f in fields(ToiletState) if not f.name.startswith("_"))


@dataclass(slots=True)
class ToiletState:
    """Parsed device state.

    ``None`` means "not reported yet"; entities then show ``unknown``.
    """

    # temperatures / pressure levels
    water_temp_level: int | None = None
    seat_temp_level: int | None = None
    air_temp_level: int | None = None
    wind_speed_level: int | None = None
    hipwash_nozzle_position: int | None = None
    woman_nozzle_position: int | None = None
    hipwash_water_pressure: int | None = None
    woman_water_pressure: int | None = None
    wide_wash_level: int | None = None

    # switches
    auto_flush: int | None = None
    auto_cover: int | None = None
    gesture: int | None = None
    night_light: int | None = None
    light_sensor: int | None = None
    smart_power_save: int | None = None
    deodorization: int | None = None
    auto_deodorization: int | None = None
    auto_bubble: int | None = None
    season_temp: int | None = None
    uv_disinfect: int | None = None
    atmosphere_light: int | None = None
    atmosphere_light_mode: int | None = None
    self_clean: int | None = None

    # mechanism
    cover_on: int | None = None
    ring_on: int | None = None
    is_on_seat: int | None = None

    # auto flip cover settings (0xEA / 0xFA)
    auto_cover_sensitive: int | None = None
    flip_sense_distance: int | None = None
    infinite_sense_distance: int | None = None

    # running mode
    clean_mode_id: int | None = None
    remain_seconds: int | None = None
    is_drying: int | None = None
    is_active: int | None = None
    cover_run: int | None = None
    ring_run: int | None = None

    # 0xFC families only
    foot_sensor: int | None = None
    pre_wetting: int | None = None
    open_loop_bubble: int | None = None
    auto_small_flush: int | None = None
    regular_flush: int | None = None
    seat_too_long: int | None = None

    # flush behaviours (0xFA)
    unblock_switch: int | None = None
    auto_close_cover_with_flush: int | None = None
    flush_small_switch: int | None = None
    flush_large_switch: int | None = None
    filter_life_alarm_enable: int | None = None

    # consumables / faults
    filter_percent: float | None = None
    filter_use_minutes: int | None = None
    filter_insufficient: int | None = None
    water_shortage: int | None = None
    flow_abnormal: int | None = None
    inlet_over_temperature: int | None = None
    outlet_over_temperature: int | None = None
    seat_temp_error: int | None = None
    seat_temp_over: int | None = None
    inlet_sensor_fault: int | None = None
    outlet_sensor_fault: int | None = None
    ambient_sensor_fault: int | None = None

    # bookkeeping (not reported by the device)
    last_seen: float | None = None
    optimistic: dict[str, tuple[Any, float]] = field(default_factory=dict, repr=False)
    _FIELDS: frozenset[str] = field(
        default_factory=lambda: _state_field_names(), init=False, repr=False, compare=False
    )

    def copy(self) -> ToiletState:
        """Return a shallow copy of the state."""
        clone = ToiletState()
        for name in self._FIELDS:
            setattr(clone, name, getattr(self, name))
        clone.optimistic = dict(self.optimistic)
        return clone

    def apply(self, values: dict[str, Any]) -> None:
        """Update fields from *values*, dropping matching optimistic entries."""
        for key, value in values.items():
            if key not in self._FIELDS or value is None:
                continue
            setattr(self, key, value)
            self.optimistic.pop(key, None)

    def set_optimistic(self, key: str, value: Any) -> None:
        """Record a locally applied value that waits for device confirmation."""
        if key in self._FIELDS:
            self.optimistic[key] = (value, time.monotonic())
            setattr(self, key, value)

    def resolve_optimistic(self) -> None:
        """Roll back optimistic values that were never confirmed."""
        now = time.monotonic()
        for key, (_value, stamp) in list(self.optimistic.items()):
            if now - stamp > OPTIMISTIC_TTL:
                self.optimistic.pop(key, None)


# Feature levels exposed as selector options.
def level_options(max_level: int) -> list[int]:
    """Return 0..max_level for the temperature style selectors."""
    return list(range(max_level + 1))
