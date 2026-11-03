"""Frame codec for the 0xFC frame family (Techramic / Techramic2).

Both Techramic controllers build every outbound frame around a ``0xFC`` header
and a ``0xFC`` tail, but the two firmwares disagree on the header layout:

Techramic2 (``bleProtocol == 2``, ``TechramicToiletController2._setValue``)::

    0xFC  sum  0x40  phone  toilet  user  cmd  b0 .. bn  0xFC

Techramic (``bleProtocol == 1``, ``TechramicToiletController._setValue``)::

    0xFC  sum  phone  toilet  user  0x00  cmd  b0 .. bn  0xFC

``sum`` is the low byte of the sum of every byte from offset 2 up to (but not
including) the trailing ``0xFC``, ``phone`` is ``PHONE_ADDRESS``, ``toilet`` is
``TOILET_ADDRESS`` and ``user`` is the current user id (``0`` unless a private
custom mode is active).

The ``Techramic2`` firmware additionally escapes ``0xFC``/``0xFD`` bytes inside
the frame body (``bleutil.encodeStr``), while the ``Techramic`` firmware writes
frames verbatim.  :func:`build_fc_frame` therefore takes an ``escape`` flag and
:func:`decode_fc_frames` tries the raw layout first and falls back to the
unescaped layout.
"""

from __future__ import annotations

import logging

from ..const import (
    ADDR_APP,
    ADDR_TOILET,
    FC_HEADER,
    FC_PREFIX,
    FRAME_TAIL,
    PROTOCOL_FC_V1,
    PROTOCOL_FC_V2,
)
from .frame import unescape

_LOGGER = logging.getLogger(__name__)

FC_SUM_INDEX = 1
FC_CMD_INDEX = 6
FC_DATA_INDEX = 7
MIN_FRAME_LENGTH = 8  # header + sum + body >= 5 bytes + tail


class FcFrameError(ValueError):
    """Raised when a frame cannot be encoded."""


def fc_checksum(body: bytes | bytearray) -> int:
    """Return the checksum of *body* (offset 2 .. last payload byte)."""
    return sum(body) & 0xFF


def _escape(body: bytes) -> bytes:
    """Escape ``0xFC``/``0xFD`` bytes the way ``encodeStr`` does."""
    out = bytearray()
    for value in body:
        if value in (FC_HEADER, 0xFD):
            out.extend((0xFD, value - 0xFC))
        else:
            out.append(value)
    return bytes(out)


def build_fc_frame(
    cmd: int,
    payload: bytes = b"",
    *,
    src: int = ADDR_APP,
    dst: int = ADDR_TOILET,
    user: int = 0x00,
    protocol: int = PROTOCOL_FC_V2,
) -> bytes:
    """Build an outbound frame for the given FC protocol variant.

    ``protocol == PROTOCOL_FC_V2`` emits the ``0x40`` prefixed, escaped layout;
    ``protocol == PROTOCOL_FC_V1`` emits the historical layout used by
    ``TechramicToiletController``.
    """
    if not 0 <= cmd <= 0xFF:
        raise FcFrameError(f"invalid command byte: {cmd}")
    data = bytes(payload)
    if protocol == PROTOCOL_FC_V1:
        # FC sum phone toilet user 0 cmd ... FC (never escaped)
        body = bytes((src, dst, user, 0x00, cmd)) + data
        return bytes((FC_HEADER, fc_checksum(body))) + body + bytes((FRAME_TAIL,))
    # FC sum 40 phone toilet user cmd ... FC (escapes FC/FD like encodeStr)
    body = bytes((FC_PREFIX, src, dst, user, cmd)) + data
    escaped = _escape(body)
    return bytes((FC_HEADER, fc_checksum(body))) + escaped + bytes((FRAME_TAIL,))


def _walk(data: bytes, protocol: int | None = None) -> list[tuple[int, bytes]]:
    """Find every ``0xFC`` framed command in *data*.

    When *protocol* is ``None`` both header layouts are accepted.
    """
    found: list[tuple[int, bytes]] = []
    index = 0
    length = len(data)
    while index <= length - MIN_FRAME_LENGTH:
        if data[index] != FC_HEADER:
            index += 1
            continue
        end = data.find(bytes((FRAME_TAIL,)), index + MIN_FRAME_LENGTH - 1)
        while end != -1:
            candidate = data[index : end + 1]
            ok = fc_checksum(candidate[2:-1]) == candidate[FC_SUM_INDEX]
            if ok and protocol == PROTOCOL_FC_V2:
                ok = candidate[2] == FC_PREFIX
            if ok:
                found.append((candidate[FC_CMD_INDEX], candidate[FC_DATA_INDEX:-1]))
                index = end + 1
                break
            end = data.find(bytes((FRAME_TAIL,)), end + 1)
        else:
            index += 1
    return found


def decode_fc_frames(
    data: bytes | bytearray,
    protocol: int | None = None,
) -> list[tuple[int, bytes]]:
    """Decode every 0xFC frame contained in *data* as ``(cmd, payload)``."""
    raw = bytes(data)
    frames = _walk(raw, protocol)
    if frames:
        return frames
    # Some firmware revisions escape FD/FC inside the payload; only pay for the
    # second pass when the raw scan found nothing.
    cleaned = unescape(raw)
    if cleaned == raw:
        return frames
    return _walk(cleaned, protocol)


def decode_fc_frame(
    data: bytes | bytearray,
    protocol: int | None = None,
) -> tuple[int, bytes] | None:
    """Return the first decoded ``(cmd, payload)`` frame, or ``None``."""
    frames = decode_fc_frames(data, protocol)
    return frames[0] if frames else None


__all__ = [
    "FC_CMD_INDEX",
    "FC_DATA_INDEX",
    "FcFrameError",
    "build_fc_frame",
    "decode_fc_frame",
    "decode_fc_frames",
    "fc_checksum",
]
