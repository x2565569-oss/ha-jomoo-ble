"""Techramic2 toilet protocol (``bleProtocol == 2``).

Ported from ``src/utils/bluetooth/toilet/TechramicToiletController2.js``.
Outbound frames use the ``0x40`` prefixed layout and escape ``FC``/``FD`` bytes::

    FC sum 40 phone toilet user cmd b0 .. bn FC

Query responses are ``0x30`` (state) and ``0x60`` (settings).  The ``dealWith30``
handler indexes the frame by the command offset (``t``), i.e. ``payload[0]`` is
``frame[t + 1]``, which is what :func:`parse_state` assumes.
"""

from __future__ import annotations

from typing import Any

from ..const import (
    ADDR_APP,
    ADDR_TOILET,
    FC_V2_SUB_ACTION_MAP,
    PROTOCOL_FC_V2,
)
from ..model import ToiletState
from .fc_frame import build_fc_frame

# --- commands ---------------------------------------------------------------
CMD_QUERY_PARAMS = 0x11
CMD_DEVICE_INFO = 0x01
CMD_STATE = 0x30
CMD_SETTINGS = 0x60

CMD_CLEAN_MODE = 0x31
CMD_STOP = 0x32
CMD_COVER = 0x33  # _set33H
CMD_RING = 0x34  # _set34H
CMD_FLUSH = 0x35  # _set35H, 0 = large, 1 = small
CMD_MOVE_WASH = 0x36
CMD_NOZZLE_CLEAN = 0x37
CMD_PRESSURE = 0x39  # _set39H(channel, level - 1)
CMD_NOZZLE_POSITION = 0x3A  # _set3AH(channel, position - 1)
CMD_WATER_TEMP = 0x3B  # _set3BH(level)
CMD_SEAT_TEMP = 0x3C  # _set3CH(level)
CMD_WIND_SPEED = 0x3E  # _set3EH(level - 1)
CMD_SET_40 = 0x40
CMD_SET_41 = 0x41
CMD_SET_46 = 0x46  # _set46H, startBubble1
CMD_SELF_CLEAN = 0x61
CMD_CLEAN_CONFIG = 0x53  # _set53H, startToiletCustomFunction

# 0x31 / 0x53 clean mode ids
CLEAN_HIP = 0
CLEAN_AUTO_HIP = 1
CLEAN_WOMAN = 2
CLEAN_AUTO_WOMAN = 3
CLEAN_DEFECT = 6
CLEAN_DRY = 7
CLEAN_SITZ_BATH = 5

# 0x39 nozzle pressure channel
CHANNEL_HIP = 0
CHANNEL_WOMAN = 1

# 0x40 sub indexes (setXxx -> _set40H(index, value))
SUB_AUTO_COVER = 0
SUB_SMART_POWER_SAVE = 3
SUB_AUTO_FLUSH = 5
SUB_UV_WATER_DISINFECT = 7
SUB_DEODORIZATION = 10
SUB_AUTO_BUBBLE = 12
SUB_FOOT_SENSOR = 14
SUB_AUTO_TEMP = 15
SUB_OPEN_LOOP_BUBBLE = 17
SUB_PRE_WETTING = 18
SUB_AUTO_SMALL_FLUSH = 19
SUB_AUTO_CLOSE_COVER_WITH_FLUSH = 20
SUB_REGULAR_FLUSH = 23
SUB_FLUSH_WITH_CLOSE_COVER = 28

# 0x41 sub indexes
SUB_41_NIGHT_LIGHT = 0
SUB_41_BUBBLE_MOTOR = 9

# 0x30 work state -> clean mode id
_WORK_STATE_MODE = {
    3: 110,  # nozzle clean
    4: CLEAN_DRY,
    5: CLEAN_HIP,
    6: CLEAN_WOMAN,
    7: CLEAN_DEFECT,
    8: CLEAN_SITZ_BATH,
    9: CLEAN_HIP,  # strong/weak massage
    11: CLEAN_HIP,  # hip wash moving
    12: CLEAN_WOMAN,  # woman wash moving
    13: CLEAN_DEFECT,
    14: CLEAN_SITZ_BATH,
    15: CLEAN_DRY,  # dry moving
}

_DRYING_STATES = frozenset({4, 15})


def _byte(data: bytes, index: int) -> int:
    return data[index] if 0 <= index < len(data) else 0


def _bit(value: int, position: int) -> bool:
    return bool((value >> position) & 0x01)


def _as_int(flag: bool) -> int:
    return 1 if flag else 0


def parse_state(payload: bytes) -> dict[str, Any]:
    """Decode the ``0x30`` payload into :class:`ToiletState` field values.

    ``payload[n]`` is ``frame[t + 1 + n]`` where ``t`` is the command offset
    used by ``TechramicToiletController2.dealWith30``, so ``frame[n]`` maps to
    ``payload[n - 1]``.
    """
    values: dict[str, Any] = {}

    # B1: work state / nozzle water flow
    b1 = _byte(payload, 0)
    work_state = b1 & 0x1F
    values["clean_mode_id"] = _WORK_STATE_MODE.get(work_state, 0)
    values["is_active"] = _as_int(work_state not in (0, 1, 2))
    values["is_drying"] = _as_int(work_state in _DRYING_STATES)

    # B5: seat state, foot sensor
    b5 = _byte(payload, 4)
    values["cover_on"] = _as_int(_bit(b5, 4))
    values["ring_on"] = _as_int(_bit(b5, 5))
    values["is_on_seat"] = _as_int(_bit(b5, 7))
    values["foot_sensor"] = _as_int(_bit(b5, 3))

    # B6: flush mode, 四季温感, UV 杀菌
    b6 = _byte(payload, 5)
    flush_mode = b6 & 0x03
    values["flush_large_switch"] = _as_int(flush_mode == 2)
    values["flush_small_switch"] = _as_int(flush_mode == 1)
    values["season_temp"] = _as_int(_bit(b6, 2))
    values["uv_disinfect"] = _as_int(_bit(b6, 5))

    # B7: cover/ring running, pre wetting, auto small flush, close cover flush
    b7 = _byte(payload, 6)
    values["ring_run"] = _as_int(_bit(b7, 0))
    values["cover_run"] = _as_int(_bit(b7, 1))
    values["pre_wetting"] = _as_int(_bit(b7, 2))
    values["auto_small_flush"] = _as_int(_bit(b7, 3))
    values["auto_close_cover_with_flush"] = _as_int(_bit(b7, 4))

    # B9: air/water temperature, gesture, auto cover
    b9 = _byte(payload, 8)
    values["air_temp_level"] = b9 & 0x07
    values["water_temp_level"] = (b9 >> 3) & 0x07
    values["gesture"] = _as_int(_bit(b9, 6))
    values["auto_cover"] = _as_int(_bit(b9, 7))

    # B10: nozzle pressure/position (1 based), night light, light sensor
    b10 = _byte(payload, 9)
    values["hipwash_water_pressure"] = (b10 & 0x07) + 1
    values["hipwash_nozzle_position"] = ((b10 >> 3) & 0x07) + 1
    values["night_light"] = _as_int(_bit(b10, 6))
    values["light_sensor"] = _as_int(_bit(b10, 7))

    # B11: wide wash, seat temperature, smart power save, auto flush
    b11 = _byte(payload, 10)
    values["wide_wash_level"] = (b11 & 0x07) + 1
    values["seat_temp_level"] = (b11 >> 3) & 0x07
    values["smart_power_save"] = _as_int(_bit(b11, 6))
    values["auto_flush"] = _as_int(_bit(b11, 7))

    # B14: open loop bubble, auto bubble
    b14 = _byte(payload, 13)
    values["open_loop_bubble"] = _as_int(_bit(b14, 3))
    values["auto_bubble"] = _as_int(_bit(b14, 4))

    # B15: wind speed (1 based), flip sense distance
    b15 = _byte(payload, 14)
    values["wind_speed_level"] = (b15 & 0x03) + 1
    values["flip_sense_distance"] = (b15 >> 4) & 0x0F

    # B16: atmosphere light, auto cover sensitivity
    b16 = _byte(payload, 15)
    values["atmosphere_light"] = _as_int(((b16 >> 4) & 0x03) != 0)
    values["auto_cover_sensitive"] = _as_int(_bit(b16, 6))

    # B18: auto deodorization (bit 0 platinum, bit 1 catalyst)
    b18 = _byte(payload, 17)
    values["auto_deodorization"] = _as_int(_bit(b18, 0) or _bit(b18, 1))

    # B2..B4: fault bits
    b2 = _byte(payload, 1)
    values["flow_abnormal"] = _as_int(_bit(b2, 6))
    values["outlet_over_temperature"] = _as_int(_bit(b2, 5))
    values["inlet_over_temperature"] = _as_int(_bit(b2, 4))
    values["outlet_sensor_fault"] = _as_int(_bit(b2, 2))
    values["inlet_sensor_fault"] = _as_int(_bit(b2, 0))

    b3 = _byte(payload, 2)
    values["seat_temp_over"] = _as_int(_bit(b3, 5))
    values["ambient_sensor_fault"] = _as_int(_bit(b3, 2))
    values["seat_temp_error"] = _as_int(_bit(b3, 1))
    return values


def parse_settings(payload: bytes) -> dict[str, Any]:
    """Decode the ``0x60`` payload into :class:`ToiletState` field values."""
    values: dict[str, Any] = {}
    # frame[7] -> payload[6]
    b7 = _byte(payload, 6)
    values["seat_too_long"] = _as_int(_bit(b7, 1))
    values["filter_life_alarm_enable"] = _as_int(_bit(b7, 2))
    values["regular_flush"] = _as_int(_bit(b7, 6))
    return values


_PARSERS = {CMD_STATE: parse_state, CMD_SETTINGS: parse_settings}


class FcV2Protocol:
    """Handler wiring the Techramic2 frames to a device profile."""

    protocol_id = PROTOCOL_FC_V2
    name = "techramic2"

    def __init__(self, profile) -> None:
        self.profile = profile
        self.address: str | None = None

    # --- frame helpers ---------------------------------------------------
    def _dst(self) -> int:
        """Device address byte, i.e. the last BLE address byte."""
        address = (self.address or "").replace(":", "")
        try:
            return int(address[-2:], 16)
        except ValueError:
            return ADDR_TOILET

    def build(self, cmd: int, payload: bytes = b"", user: int = 0x00) -> bytes:
        return build_fc_frame(
            cmd,
            payload,
            src=ADDR_APP,
            dst=self._dst(),
            user=user,
            protocol=PROTOCOL_FC_V2,
        )

    # --- polling ---------------------------------------------------------
    def poll_frames(self) -> list[bytes]:
        return [self.build(CMD_QUERY_PARAMS, b"\x00")]

    def initial_frames(self) -> list[bytes]:
        return [
            self.build(CMD_QUERY_PARAMS, b"\x00"),
            self.build(CMD_QUERY_PARAMS, b"\x01"),
        ]

    # --- inbound ---------------------------------------------------------
    def apply(self, state: ToiletState, cmd: int, payload: bytes) -> str | None:
        parser = _PARSERS.get(cmd)
        if parser is None:
            return None
        state.apply(parser(payload))
        return f"fc2-{cmd:#04x}"

    # --- actions ---------------------------------------------------------
    def start_cover(self) -> bytes:
        return self.build(CMD_COVER, b"\x01")

    def close_cover(self) -> bytes:
        return self.build(CMD_COVER, b"\x00")

    def start_ring(self) -> bytes:
        return self.build(CMD_RING, b"\x01")

    def close_ring(self) -> bytes:
        return self.build(CMD_RING, b"\x00")

    def start_flush(self, large: bool = True) -> bytes:
        return self.build(CMD_FLUSH, b"\x00" if large else b"\x01")

    def start_hip_wash(self) -> bytes:
        return self.build(CMD_CLEAN_MODE, bytes((CLEAN_HIP,)))

    def start_woman_wash(self) -> bytes:
        return self.build(CMD_CLEAN_MODE, bytes((CLEAN_WOMAN,)))

    def start_dry(self) -> bytes:
        return self.build(CMD_CLEAN_MODE, bytes((CLEAN_DRY,)))

    def stop_clean(self) -> bytes:
        return self.build(CMD_STOP, b"\x00")

    def start_self_clean(self) -> bytes:
        return self.build(CMD_SELF_CLEAN, b"\x01")

    def stop_self_clean(self) -> bytes:
        return self.build(CMD_SELF_CLEAN, b"\x00")

    def bubble_frame(self) -> bytes:
        """``startBubble`` -> ``startBubble1(true)`` -> ``_set46H(1)``."""
        return self.build(CMD_SET_46, b"\x01")

    def deodorize(self) -> bytes:
        return self.set_auto_deodorization(True)

    # --- settings --------------------------------------------------------
    def set_seat_temp(self, level: int) -> bytes:
        return self.build(CMD_SEAT_TEMP, bytes((level & 0x07,)))

    def set_water_temp(self, level: int) -> bytes:
        return self.build(CMD_WATER_TEMP, bytes((level & 0x07,)))

    def set_wind_speed(self, level: int) -> bytes:
        """``setWindSpeed`` writes ``level - 1`` (1 based on the wire)."""
        return self.build(CMD_WIND_SPEED, bytes((max(level - 1, 0) & 0x03,)))

    def set_nozzle_pressure(self, channel: int, level: int) -> bytes:
        """``setHipwashWaterPressure`` / ``setWomanWaterPressure``."""
        return self.build(CMD_PRESSURE, bytes((channel & 0x01, max(level - 1, 0) & 0x07)))

    def set_nozzle_position(self, channel: int, position: int) -> bytes:
        """``setHipwashNozzlePosition`` / ``setWomanNozzlePosition``."""
        return self.build(CMD_NOZZLE_POSITION, bytes((channel & 0x01, max(position - 1, 0) & 0x07)))

    def set_night_light(self, enabled: bool) -> bytes:
        return self.build(CMD_SET_41, bytes((SUB_41_NIGHT_LIGHT, _as_int(enabled))))

    def set_as_int(self, sub: int, enabled: bool) -> bytes:
        return self.build(CMD_SET_40, bytes((sub & 0xFF, _as_int(enabled))))

    def set_auto_cover(self, enabled: bool) -> bytes:
        """``setAutoCover`` -> ``_set40H(0, value)``."""
        return self.set_as_int(SUB_AUTO_COVER, enabled)

    def set_auto_flush(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_AUTO_FLUSH, enabled)

    def set_smart_power_save(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_SMART_POWER_SAVE, enabled)

    def set_uv_water_disinfect(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_UV_WATER_DISINFECT, enabled)

    def set_auto_bubble(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_AUTO_BUBBLE, enabled)

    def set_open_loop_bubble(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_OPEN_LOOP_BUBBLE, enabled)

    def set_pre_wetting(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_PRE_WETTING, enabled)

    def set_auto_small_flush(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_AUTO_SMALL_FLUSH, enabled)

    def set_close_cover_with_flush(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_AUTO_CLOSE_COVER_WITH_FLUSH, enabled)

    def set_regular_flush(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_REGULAR_FLUSH, enabled)

    def set_auto_temp(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_AUTO_TEMP, enabled)

    def set_foot_sensor(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_FOOT_SENSOR, enabled)

    def set_auto_deodorization(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_DEODORIZATION, enabled)

    def param_frame(self, state: ToiletState) -> bytes:
        """Write the seat temperature, this protocol's ``_set3CH``."""
        level = 0 if state.seat_temp_level is None else int(state.seat_temp_level)
        return self.set_seat_temp(level)

    def sub_action_frame(self, sub: int, value: int = 1) -> bytes:
        """Map a 0xF3F4 sub action onto ``_set40H`` / ``_set41H``."""
        mapped = FC_V2_SUB_ACTION_MAP.get(sub)
        if mapped is None:
            return self.build(CMD_SET_40, bytes((sub & 0xFF, value & 0xFF)))
        return self.build(CMD_SET_40, bytes((mapped, value & 0xFF)))


__all__ = ["FcV2Protocol", "parse_settings", "parse_state"]
