#!/usr/bin/env python3
"""Generate the integration brand assets in ``custom_components/jomoo/brand``.

Home Assistant serves ``brand/icon.png`` and ``brand/logo.png`` from the
integration folder for local installs, while HACS and the Home Assistant brands
repository expect the same files.  Writing them from a script keeps the
repository free of committed binaries and lets the artwork be tweaked by
changing the constants below.

Usage::

    python scripts/make_brand_assets.py
    python scripts/make_brand_assets.py --check   # fail when assets are stale
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BRAND_DIR = ROOT / "custom_components" / "jomoo" / "brand"

# JOMOO brand green.
BRAND = (0x0F, 0x8A, 0x4E)
WHITE = (0xFF, 0xFF, 0xFF)

ICON_SIZE = 256
LOGO_WIDTH = 512
LOGO_HEIGHT = 192


def _png(width: int, height: int, pixels: list[tuple[int, int, int, int]]) -> bytes:
    """Encode RGBA pixels as a PNG without third party dependencies."""
    import struct
    import zlib

    raw = bytearray()
    for row in range(height):
        raw.append(0)  # filter type 0 (None)
        for col in range(width):
            raw.extend(pixels[row * width + col])

    def chunk(tag: bytes, payload: bytes) -> bytes:
        body = tag + payload
        return (
            struct.pack(">I", len(payload))
            + body
            + struct.pack(">I", zlib.crc32(body) & 0xFFFFFFFF)
        )

    header = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", header)
        + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
        + chunk(b"IEND", b"")
    )


def _icon() -> bytes:
    """A rounded green square with a white toilet silhouette."""
    pixels: list[tuple[int, int, int, int]] = []
    radius = ICON_SIZE // 5
    for y in range(ICON_SIZE):
        for x in range(ICON_SIZE):
            if not _in_rounded_square(x, y, ICON_SIZE, radius):
                pixels.append((0, 0, 0, 0))
                continue
            pixels.append((*BRAND, 255) if not _in_toilet(x, y) else (*WHITE, 255))
    return _png(ICON_SIZE, ICON_SIZE, pixels)


def _in_rounded_square(x: int, y: int, size: int, radius: int) -> bool:
    cx = min(max(x, radius), size - radius - 1)
    cy = min(max(y, radius), size - radius - 1)
    return (x - cx) ** 2 + (y - cy) ** 2 <= radius**2 or (
        radius <= x < size - radius or radius <= y < size - radius
    )


def _in_toilet(x: int, y: int) -> bool:
    """Rough toilet glyph: a bowl and a tank, centered in the icon."""
    cx = ICON_SIZE / 2
    # Tank (upper rectangle).
    if 0.30 * ICON_SIZE <= y <= 0.46 * ICON_SIZE and abs(x - cx) <= 0.14 * ICON_SIZE:
        return True
    # Bowl (lower ellipse).
    bx = (x - cx) / (0.26 * ICON_SIZE)
    by = (y - 0.62 * ICON_SIZE) / (0.20 * ICON_SIZE)
    if bx * bx + by * by <= 1.0:
        return y >= 0.52 * ICON_SIZE
    return False


def _logo() -> bytes:
    """A wide transparent logo with the brand bar and the toilet glyph."""
    pixels: list[tuple[int, int, int, int]] = []
    cx = LOGO_WIDTH / 4
    for y in range(LOGO_HEIGHT):
        for x in range(LOGO_WIDTH):
            inside = False
            # Left half holds a green disc with the glyph; right half stays clear
            # so Home Assistant can overlay the localized name.
            if x < LOGO_WIDTH / 2:
                dx = (x - cx) / (LOGO_HEIGHT / 2 - 8)
                dy = (y - LOGO_HEIGHT / 2) / (LOGO_HEIGHT / 2 - 8)
                inside = dx * dx + dy * dy <= 1.0
            if not inside:
                pixels.append((0, 0, 0, 0))
                continue
            glyph = _in_toilet(int(x * ICON_SIZE / LOGO_HEIGHT), int(y * ICON_SIZE / LOGO_HEIGHT))
            pixels.append((*WHITE, 255) if glyph else (*BRAND, 255))
    return _png(LOGO_WIDTH, LOGO_HEIGHT, pixels)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--check",
        action="store_true",
        help="exit with status 1 when the committed assets are out of date",
    )
    args = parser.parse_args()

    assets = {"icon.png": _icon(), "logo.png": _logo()}

    if args.check:
        stale = [
            name
            for name, data in assets.items()
            if not (BRAND_DIR / name).exists() or (BRAND_DIR / name).read_bytes() != data
        ]
        if stale:
            print(f"stale brand assets: {', '.join(stale)}, run scripts/make_brand_assets.py")
            return 1
        print("brand assets are up to date")
        return 0

    BRAND_DIR.mkdir(parents=True, exist_ok=True)
    for name, data in assets.items():
        (BRAND_DIR / name).write_bytes(data)
    print(f"wrote {len(assets)} brand assets to {BRAND_DIR}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
