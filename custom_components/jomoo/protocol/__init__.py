"""Protocol registry.

The toilet category (``1``) ships three BLE protocol families, selected by the
``bleProtocol`` field of the device profile:

===  =========================  ===============================  ================
id   mini program controller    frame family                     handler
===  =========================  ===============================  ================
0    ``ToiletController.js``    0xF3F4 frames                    ``ToiletProtocol``
1    ``Techramic...js``         0xFC V1 frames (no 0x40 prefix)  ``FcV1Protocol``
2    ``Techramic...2.js``       0xFC V2 frames (0x40 prefix)     ``FcV2Protocol``
===  =========================  ===============================  ================

Unknown protocols fall back to ``0xF3F4`` so a device whose profile predates the
``bleProtocol`` field keeps working.
"""

from __future__ import annotations

import logging
from typing import Protocol

from ..const import PROTOCOL_FC_V1, PROTOCOL_FC_V2, PROTOCOL_XIAOMU
from ..model import DeviceProfile, ToiletState

_LOGGER = logging.getLogger(__name__)

CATEGORY_TOILET = 1

#: Maps ``bleProtocol`` to the human readable protocol name.
PROTOCOL_NAMES: dict[int, str] = {
    PROTOCOL_XIAOMU: "xiaomu",
    PROTOCOL_FC_V1: "techramic",
    PROTOCOL_FC_V2: "techramic2",
}


class ProtocolHandler(Protocol):
    """Minimal surface a protocol implementation has to provide."""

    def poll_frames(self) -> list[bytes]:
        """Frames sent on every polling cycle."""

    def initial_frames(self) -> list[bytes]:
        """Frames sent once after the GATT connection is established."""

    def apply(self, state: ToiletState, cmd: int, payload: bytes) -> str | None:
        """Merge a notification into *state*, returning the handled kind."""


def protocol_id(profile: DeviceProfile) -> int:
    """Return the effective ``bleProtocol`` of *profile*."""
    return getattr(profile, "ble_protocol", PROTOCOL_XIAOMU) or PROTOCOL_XIAOMU


def protocol_name(profile_or_id) -> str:
    """Return the protocol name for a profile or a raw ``bleProtocol`` id."""
    if isinstance(profile_or_id, int):
        return PROTOCOL_NAMES.get(profile_or_id, "xiaomu")
    return PROTOCOL_NAMES.get(protocol_id(profile_or_id), "xiaomu")


def get_handler(profile: DeviceProfile) -> ProtocolHandler:
    """Return the protocol handler matching the profile's ``bleProtocol``."""
    pid = protocol_id(profile)
    if pid == PROTOCOL_FC_V2:
        from .fc_v2 import FcV2Protocol

        return FcV2Protocol(profile)
    if pid == PROTOCOL_FC_V1:
        from .fc_v1 import FcV1Protocol

        return FcV1Protocol(profile)
    if pid != PROTOCOL_XIAOMU:
        _LOGGER.warning(
            "Unknown bleProtocol %s for %s, falling back to 0xF3F4",
            pid,
            getattr(profile, "address", "?"),
        )
    from .toilet import ToiletProtocol

    return ToiletProtocol(profile)


__all__ = [
    "CATEGORY_TOILET",
    "PROTOCOL_NAMES",
    "ProtocolHandler",
    "get_handler",
    "protocol_id",
    "protocol_name",
]
