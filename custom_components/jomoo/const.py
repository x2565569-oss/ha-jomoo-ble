"""Constants for the JOMOO (九牧) BLE integration."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "jomoo"
MANUFACTURER: Final = "JOMOO"
MODEL_PREFIX: Final = "九牧智能马桶"

# --- BLE -------------------------------------------------------------------
# Main protocol service/characteristic pair. Notifications and writes use the
# same characteristic (0xFFE1) on every toilet model.
SERVICE_UUID: Final = "0000ffe0-0000-1000-8000-00805f9b34fb"
CHARACTERISTIC_UUID: Final = "0000ffe1-0000-1000-8000-00805f9b34fb"

# Advertised names that identify a JOMOO device (see src/utils/bluetooth/bleutil.js).
NAME_PREFIXES: Final = ("JMMO", "JOMOO", "KeMu")
# Fallback when the advertisement does not carry a type code.
GENERIC_TYPE_CODE: Final = "000000"

# --- Frame protocol (0xF3F4) ------------------------------------------------
FRAME_HEADER: Final = (0xF3, 0xF4)
FC_HEADER: Final = 0xFC
FRAME_TAIL: Final = 0xFC
FRAME_ESCAPE: Final = 0xFD
ESCAPE_MAP: Final = {0xFC: 0x01, 0xFD: 0x02}

ADDR_APP: Final = 146  # address constant the mini program puts in its frames
# The toilet answers the peer address 0x22 (the dst of its own reports), so
# frames must be sourced from here or they are silently ignored.
XM_APP_ADDRESS: Final = 146  # 0x92 - the address the mini program uses
ADDR_TOILET: Final = 33
ADDR_BROADCAST: Final = 0
ADDR_FLIP_COVER: Final = 34

CMD_STOP: Final = 0x00
CMD_DRY: Final = 0x04
CMD_DRY_MOVE: Final = 0x05
CMD_STRONG_MASSAGE: Final = 0x06
CMD_HIP_WASH: Final = 0x08
CMD_WOMAN_WASH: Final = 0x0B
CMD_FLUSH_LARGE: Final = 0x0E
CMD_FLUSH_SMALL: Final = 0x0F
CMD_COVER_CLOSE: Final = 0x10
CMD_COVER_OPEN: Final = 0x11
CMD_DEODORIZATION: Final = 0x12
CMD_RING_OPEN: Final = 0x13
CMD_PARAM_FAST: Final = 0x18  # pressure/position only
CMD_PARAM_FULL: Final = 0x19  # full parameter frame (19 bytes)
CMD_ACTION: Final = 0x1F  # sub action: bubbling, foot sensor, unblock ...
CMD_QUERY_COUNTDOWN: Final = 0xC2
CMD_QUERY_STATE: Final = 0xE2
CMD_QUERY_FILTER: Final = 0xE7
CMD_QUERY_ACTIVE: Final = 0xED
CMD_QUERY_SEAT: Final = 0xE9
CMD_QUERY_COVER: Final = 0xEA
CMD_QUERY_PARAMS: Final = 0xFA

SUB_BUBBLE: Final = 0x20
SUB_MASSAGE: Final = 0x29
SUB_FORCE_FLUSH: Final = 0x5E
SUB_AUTO_COVER_SENSITIVE_ON: Final = 0x10
SUB_AUTO_COVER_SENSITIVE_OFF: Final = 0x11
SUB_FLIP_SENSE_DISTANCE: Final = 0x12
SUB_AUTO_CLOSE_COVER_FLUSH: Final = 0x25
SUB_FILTER_RESET: Final = 0xC7

# --- Frame protocol (0xFC family, Techramic / Techramic2) -------------------
# Techramic2 (bleProtocol 2): FC sum 40 src dst user cmd payload.. FC
# Techramic  (bleProtocol 1): FC sum src dst user 00 cmd payload.. FC
# Both are implemented in protocol/fc_frame.py.
PROTOCOL_XIAOMU: Final = 0  # 0xF3F4 frames (toilet/ToiletController.js)
PROTOCOL_FC_V1: Final = 1  # Techramic (toilet/TechramicToiletController.js)
PROTOCOL_FC_V2: Final = 2  # Techramic2 (toilet/TechramicToiletController2.js)
SUPPORTED_PROTOCOLS: Final = frozenset({PROTOCOL_XIAOMU, PROTOCOL_FC_V1, PROTOCOL_FC_V2})
FC_PREFIX: Final = 0x40
FC_CMD_PARAM: Final = 0x19  # write the full parameter block
FC_CMD_SUB: Final = 0x1F  # two byte sub action (sub command + value)
FC_CMD_QUERY_STATE: Final = 0xE2
FC_CMD_QUERY_SEAT: Final = 0xE9
FC_CMD_QUERY_COVER: Final = 0xEA
FC_CMD_QUERY_PARAMS: Final = 0xFA
FC_CMD_QUERY_COUNTDOWN: Final = 0xC2
FC_CMD_QUERY_VERSION: Final = 0x30
FC_CMD_QUERY_INFO: Final = 0x01
FC_CMD_QUERY_STATUS: Final = 0x60

FC_SUB_SELF_CLEAN: Final = 0x20
FC_SUB_PRE_WETTING: Final = 0x30
FC_SUB_UV: Final = 0x24
FC_SUB_SEAT_TOO_LONG: Final = 0x23
FC_SUB_NIGHT_LIGHT: Final = 0x25

# --- Frame protocol (XiaoMu family) -----------------------------------------
# F3 F4 len 92 21 cmd data.. sum FC   (see protocol/xm_frame.py)
XM_OWN_ADDRESS: Final = ADDR_APP  # 0x92
XM_PEER_ADDRESS: Final = ADDR_TOILET  # 0x21
XM_CMD_PARAM: Final = 0x19
XM_CMD_SUB: Final = 0x1F
XM_CMD_QUERY_STATE: Final = 0xE2
XM_CMD_QUERY_SEAT: Final = 0xE9
XM_CMD_QUERY_COVER: Final = 0xEA
XM_CMD_QUERY_COUNTDOWN: Final = 0xEC
XM_CMD_QUERY_PARAMS: Final = 0xFA
XM_CMD_AUTO_BUBBLE_ECHO: Final = 0x20

XM_SUB_BUBBLE: Final = 0x20
XM_SUB_AUTO_BUBBLE: Final = 0x20
XM_SUB_FOOT_SENSOR: Final = 0x24
XM_SUB_PRE_WETTING: Final = 0x30

XM_ACTION_STOP: Final = 0x00
XM_ACTION_AUTO_HIP_WASH: Final = 0x0C
XM_ACTION_FLUSH_LARGE: Final = 0x0E
XM_ACTION_FLUSH_SMALL: Final = 0x0F
XM_ACTION_COVER_CLOSE_RING: Final = 0x10
XM_ACTION_COVER_OPEN: Final = 0x11
XM_ACTION_DEODORIZATION: Final = 0x12
XM_ACTION_COVER_RING_OPEN: Final = 0x13

# The XiaoMu controller refuses to froth again for 30 s after a flush or a
# froth cycle (``bubbleLockTimer`` in XiaoMuToiletController.js).
BUBBLE_LOCK_SECONDS: Final = 30

# 0x1F sub action values (the mini program sends the two states explicitly).
SUB_COVER_FLUSH_ON: Final = 1
SUB_COVER_FLUSH_OFF: Final = 2
SUB_FILTER_RESET_ENABLE: Final = 1

# 0xF3F4 sub action -> 0x40 sub index for the Techramic (bleProtocol 1) family,
# which writes every toggle through ``_set40H(index, value)``.
FC_V1_SUB_ACTION_MAP: Final = {
    SUB_BUBBLE: 12,  # setAutoBubble
    SUB_AUTO_COVER_SENSITIVE_ON: 0,  # setAutoCover
    SUB_AUTO_COVER_SENSITIVE_OFF: 0,
    SUB_AUTO_CLOSE_COVER_FLUSH: 20,  # setAutoCloseCoverWithFlush
}

# Same mapping for the Techramic2 (bleProtocol 2) family.
FC_V2_SUB_ACTION_MAP: Final = {
    SUB_BUBBLE: 12,  # _set40H(12, value)
    SUB_AUTO_CLOSE_COVER_FLUSH: 20,  # _set40H(20, value)
}

# --- Profile / entities -----------------------------------------------------
FILTER_LIFETIME_MINUTES: Final = 13980

# --- Connection policy ------------------------------------------------------
# The toilet accepts one BLE central at a time: the link is opened on demand and
# released again after this many seconds without any traffic, so the phone app
# can take over while Home Assistant idles.
DEFAULT_IDLE_DISCONNECT: Final = 60
MIN_IDLE_DISCONNECT: Final = 0
MAX_IDLE_DISCONNECT: Final = 3600

# Kept so that entries created by older versions still load; polling is gone.
DEFAULT_POLL_INTERVAL: Final = 60
MIN_POLL_INTERVAL: Final = 10
MAX_POLL_INTERVAL: Final = 600
POLL_DISABLED: Final = 0
DEFAULT_CONNECT_TIMEOUT: Final = 20
MIN_CONNECT_TIMEOUT: Final = 5
MAX_CONNECT_TIMEOUT: Final = 60

CONF_POLL_INTERVAL: Final = "poll_interval"
CONF_CONNECT_TIMEOUT: Final = "connect_timeout"
CONF_IDLE_DISCONNECT: Final = "idle_disconnect"

# Local (optimistic) state expires if the device never confirms it.
OPTIMISTIC_TTL: Final = 20

# --- Protocol dispatch ------------------------------------------------------
# XiaoMu controllers are only used for the models listed by the mini program
# app; their advertisements carry no distinguishing mark, so the type codes are
# kept as a safety net when a profile has no ``bleProtocol`` at all.
XIAOMU_TYPE_CODES: Final = frozenset(
    {
        "134341",
        "134342",
        "134343",
        "134344",
        "134345",
        "134346",
    }
)
