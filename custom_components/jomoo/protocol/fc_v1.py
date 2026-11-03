"""Techramic toilet protocol (``bleProtocol == 1``).

Ported from ``src/utils/bluetooth/toilet/TechramicToiletController.js``.  Every
outbound frame is::

    FC sum phone toilet user 00 cmd b0 .. bn FC

``sum`` is the low byte of the sum of bytes 2 .. n (``calculateLightChecksum``)
and the frame is written verbatim: unlike ``Techramic2`` this firmware does not
escape ``FC``/``FD`` inside the body.

Query responses reuse the same ``0x30`` / ``0x60`` command bytes but place the
command at *offset 6*, so ``payload[0]`` is ``frame[7]`` - exactly the indexing
``dealWith30`` / ``dealWith60`` use in the mini program.
"""

from __future__ import annotations

from typing import Any

from ..const import ADDR_APP, ADDR_TOILET, FC_V1_SUB_ACTION_MAP, PROTOCOL_FC_V1
from ..model import ToiletState
from .fc_frame import build_fc_frame

# --- commands ---------------------------------------------------------------
CMD_QUERY_PARAMS = 0x11  # quaryDeviceState / quaryDeviceSettings
CMD_DEVICE_INFO = 0x01
CMD_STATE = 0x30
CMD_SETTINGS = 0x60

# Single byte writes (``_setSingleValue(cmd, value)``).  The firmware does not
# define wash/dry/stop/self clean commands in this protocol family: the mini
# program only exposes cover, ring, flush, seat temperature and the settings
# below.
CMD_COVER = 0x33  # 51
CMD_RING = 0x34  # 52
CMD_FLUSH = 0x35  # 53, 2 = large, 1 = small
CMD_STOP = 0x32  # 50, stopCleanMode
CMD_SPRAY = 0x3A  # 58
CMD_WIND = 0x3B  # 59
CMD_SEAT_TEMP = 0x3C  # 60, setSeatTemp
CMD_BUBBLE = 0x46  # 70, startBubble(_setSwitch)
CMD_SELF_CLEAN = 0x61  # 97, startSelfClean(_set61H)
CMD_HIBERNATE = 0x17  # 23, startHibernate
CMD_RESET = 0x06  # 6, setRestoreFactorySettings

CMD_SET_40 = 0x40  # _set40H(index, value)
CMD_SET_41 = 0x41  # _set41H(index, value)
CMD_SET_47 = 0x47  # _set47H(value)
CMD_SET_48 = 0x48  # _set48H(value)
CMD_SET_72 = 0x72  # _set72H(a, b, value)
CMD_SET_74 = 0x74  # _set74H(a, b, c, value)

# 0x40 sub indexes
SUB_AUTO_COVER = 0
SUB_LIGHT_SENSOR = 2
SUB_SMART_POWER_SAVE = 3
SUB_AUTO_FLUSH = 5
SUB_UV_WATER_DISINFECT = 7
SUB_DEODORIZATION_PLATINUM = 10
SUB_AUTO_BUBBLE = 12
SUB_FOOT_SENSOR = 14
SUB_AUTO_TEMP = 15
SUB_OPEN_LOOP_BUBBLE = 17
SUB_PRE_WETTING = 18
SUB_AUTO_SMALL_FLUSH = 19
SUB_CLOSE_COVER_WITH_FLUSH = 20
SUB_DEODORIZATION_CATALYST = 21
SUB_REGULAR_FLUSH = 23
SUB_SEAT_TOO_LONG = 26

# 0x41 sub indexes
SUB_NIGHT_LIGHT = 0

# 0x72 sub indexes (first argument is always 1 in the mini program)
SUB_ATMOSPHERE_LIGHT = 0
SUB_DEMO_MODE = 13

# 0x30 work state -> clean mode id used by the shared state model
_WORK_STATE_MODE = {
    16: 110,  # 自清洁
    17: 0,  # 预湿润
}


def _byte(data: bytes, index: int) -> int:
    return data[index] if 0 <= index < len(data) else 0


def _bit(value: int, position: int) -> bool:
    return bool((value >> position) & 0x01)


def _as_int(flag: bool) -> int:
    return 1 if flag else 0


def parse_state(payload: bytes) -> dict[str, Any]:
    """Decode the ``0x30`` payload into :class:`ToiletState` field values.

    Every index mirrors ``TechramicToiletController.dealWith30`` exactly:
    ``frame[i]`` is ``payload[i - 7]``.  This firmware reports no water
    temperature, air temperature, wind speed or nozzle settings.
    """
    values: dict[str, Any] = {}

    b0 = _byte(payload, 0)
    work_state = b0 & 0x1F
    values["clean_mode_id"] = _WORK_STATE_MODE.get(work_state, 0)
    values["self_clean"] = _as_int(work_state == 16)
    values["is_active"] = _as_int(work_state not in (0, 1, 2))

    # frame[11]: cover/ring/seat state, foot sensor, smart power save
    b4 = _byte(payload, 4)
    values["cover_on"] = _as_int(_bit(b4, 4))
    values["ring_on"] = _as_int(_bit(b4, 5))
    values["is_on_seat"] = _as_int(_bit(b4, 7))
    smart_power_save = _as_int(_bit(b4, 0))

    # frame[12]: flush mode, 四季温感, UV 杀菌
    b5 = _byte(payload, 5)
    flush_mode = b5 & 0x03
    values["flush_large_switch"] = _as_int(flush_mode == 2)
    values["flush_small_switch"] = _as_int(flush_mode == 1)
    values["season_temp"] = _as_int(_bit(b5, 2))
    values["uv_disinfect"] = _as_int(_bit(b5, 5))

    # frame[13]: cover/ring run, pre wetting, auto small flush,
    # close cover with flush
    b6 = _byte(payload, 6)
    values["cover_run"] = _as_int(_bit(b6, 1))
    values["ring_run"] = _as_int(_bit(b6, 0))
    values["auto_small_flush"] = _as_int(_bit(b6, 3))
    values["auto_close_cover_with_flush"] = _as_int(_bit(b6, 4))

    # frame[15]: auto cover
    values["auto_cover"] = _as_int(_bit(_byte(payload, 8), 7))

    # frame[16]: night light / light sensor
    b9 = _byte(payload, 9)
    values["night_light"] = _as_int(_bit(b9, 6))
    values["light_sensor"] = _as_int(_bit(b9, 7))

    # frame[17]: auto flush, seat temperature, smart power save
    b10 = _byte(payload, 10)
    values["auto_flush"] = _as_int(_bit(b10, 7))
    values["seat_temp_level"] = (b10 >> 3) & 0x07
    if _bit(b10, 6):
        smart_power_save = 1
    values["smart_power_save"] = smart_power_save

    # frame[20]: auto bubble / open loop bubble
    b13 = _byte(payload, 13)
    values["open_loop_bubble"] = _as_int(_bit(b13, 3))
    values["auto_bubble"] = _as_int(_bit(b13, 4))

    # frame[21]: flip sense distance
    values["flip_sense_distance"] = (_byte(payload, 14) >> 4) & 0x0F

    # frame[22]: atmosphere light / auto cover sensitivity
    b15 = _byte(payload, 15)
    values["atmosphere_light"] = _as_int(((b15 >> 4) & 0x03) != 0)
    values["auto_cover_sensitive"] = _as_int(_bit(b15, 6))

    # frame[24]: auto deodorization.  Bit 0 is the platinum module, bit 1 the
    # catalyst module; the firmware selects one by ``deodorizationType``.
    b17 = _byte(payload, 17)
    values["auto_deodorization"] = _as_int(_bit(b17, 0) or _bit(b17, 1))

    # frame[8] / frame[9] / frame[10]: fault bits
    b1 = _byte(payload, 1)
    values["flow_abnormal"] = _as_int(_bit(b1, 6))
    values["outlet_over_temperature"] = _as_int(_bit(b1, 5))
    values["inlet_over_temperature"] = _as_int(_bit(b1, 4))
    values["outlet_sensor_fault"] = _as_int(_bit(b1, 2))
    values["inlet_sensor_fault"] = _as_int(_bit(b1, 0))

    b2 = _byte(payload, 2)
    values["seat_temp_over"] = _as_int(_bit(b2, 5))
    values["ambient_sensor_fault"] = _as_int(_bit(b2, 2))
    values["seat_temp_error"] = _as_int(_bit(b2, 1))
    return values


def parse_settings(payload: bytes) -> dict[str, Any]:
    """Decode the ``0x60`` payload into :class:`ToiletState` field values.

    Mirrors ``dealWith60``: ``frame[13]`` carries 久坐提醒 / 定期冲刷,
    ``frame[15]`` the foam remaining time and ``frame[18]`` the atmosphere
    light brightness.
    """
    values: dict[str, Any] = {}
    b6 = _byte(payload, 6)
    values["seat_too_long"] = _as_int(_bit(b6, 1))
    values["regular_flush"] = _as_int(_bit(b6, 6))
    return values


_PARSERS = {CMD_STATE: parse_state, CMD_SETTINGS: parse_settings}


class FcV1Protocol:
    """Handler wiring the Techramic frames to a device profile."""

    protocol_id = PROTOCOL_FC_V1
    name = "techramic"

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
        """Encode one ``Techramic`` frame."""
        return build_fc_frame(
            cmd,
            payload,
            src=ADDR_APP,
            dst=self._dst(),
            user=user,
            protocol=PROTOCOL_FC_V1,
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
        return f"fc1-{cmd:#04x}"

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
        return self.build(CMD_FLUSH, b"\x02" if large else b"\x01")

    def start_massage(self) -> bytes:
        """助便洗; this protocol family only defines the 0x3A spray command."""
        return self.build(CMD_SPRAY, b"\x01")

    def stop_clean(self) -> bytes:
        return self.build(CMD_STOP, b"\x00")

    def start_self_clean(self) -> bytes:
        """``startSelfClean`` -> ``_set61H(isSelfClean)``."""
        return self.build(CMD_SELF_CLEAN, b"\x01")

    def stop_self_clean(self) -> bytes:
        return self.build(CMD_SELF_CLEAN, b"\x00")

    def bubble_frame(self) -> bytes:
        """``startBubble`` -> ``_setSwitch(70, true)``."""
        return self.build(CMD_BUBBLE, b"\x01")

    def deodorize(self) -> bytes:
        """``setAutoDeodorization(true)`` on the platinum/catalyst module."""
        return self.set_auto_deodorization(True)

    # --- settings --------------------------------------------------------
    def set_seat_temp(self, level: int) -> bytes:
        """``setSeatTemp`` writes the level to command 60."""
        return self.build(CMD_SEAT_TEMP, bytes((level & 0x07,)))

    def set_as_int(self, sub: int, enabled: bool) -> bytes:
        """``_set40H(sub, value)``."""
        return self.build(CMD_SET_40, bytes((sub & 0xFF, _as_int(enabled))))

    def set_night_light(self, enabled: bool) -> bytes:
        """``_set41H(0, value)``."""
        return self.build(CMD_SET_41, bytes((SUB_NIGHT_LIGHT, _as_int(enabled))))

    def set_auto_cover(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_AUTO_COVER, enabled)

    def set_light_sensor(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_LIGHT_SENSOR, enabled)

    def set_smart_power_save(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_SMART_POWER_SAVE, enabled)

    def set_auto_flush(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_AUTO_FLUSH, enabled)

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
        return self.set_as_int(SUB_CLOSE_COVER_WITH_FLUSH, enabled)

    def set_regular_flush(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_REGULAR_FLUSH, enabled)

    def set_auto_temp(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_AUTO_TEMP, enabled)

    def set_foot_sensor(self, enabled: bool) -> bytes:
        return self.set_as_int(SUB_FOOT_SENSOR, enabled)

    def set_auto_deodorization(self, enabled: bool) -> bytes:
        """The firmware picks the sub index from ``deodorizationType``."""
        kind = (self.profile.raw or {}).get("deodorizationType")
        sub = SUB_DEODORIZATION_CATALYST if kind == 2 else SUB_DEODORIZATION_PLATINUM
        return self.set_as_int(sub, enabled)

    def set_atmosphere_light(self, enabled: bool) -> bytes:
        """``_set72H(1, 0, value)``."""
        return self.build(CMD_SET_72, bytes((1, SUB_ATMOSPHERE_LIGHT, _as_int(enabled))))

    def set_auto_cover_sensitive(self, enabled: bool) -> bytes:
        """``_set47H(1/0)``."""
        return self.build(CMD_SET_47, b"\x01" if enabled else b"\x00")

    def set_flip_sense_distance(self, distance: int) -> bytes:
        """``_set48H(distance)``."""
        return self.build(CMD_SET_48, bytes((distance & 0xFF,)))

    def param_frame(self, state: ToiletState) -> bytes:
        """Build the parameter write for the changed selector value.

        This firmware has no "full parameter" frame: every setting is written
        with its own command, so the caller dispatches on ``state.optimistic``.
        ``param_frame`` therefore only handles the seat temperature, the sole
        selector left without a dedicated action.
        """
        level = 0 if state.seat_temp_level is None else int(state.seat_temp_level)
        return self.set_seat_temp(level)

    def sub_action_frame(self, sub: int, value: int = 1) -> bytes:
        """Map a 0xF3F4 sub action onto this firmware's ``_set40H``."""
        mapped = FC_V1_SUB_ACTION_MAP.get(sub)
        if mapped is None:
            return self.build(CMD_SET_40, bytes((sub & 0xFF, value & 0xFF)))
        return self.build(CMD_SET_40, bytes((mapped, value & 0xFF)))


__all__ = ["FcV1Protocol", "parse_settings", "parse_state"]
