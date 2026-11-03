#!/usr/bin/env python3
"""Generate ``custom_components/jomoo/device_profiles.json``.

The JOMOO mini program ships a ~583 KB device registry in
``src/config/device_enum.js`` (Babel-transpiled CommonJS).  Only the toilet
models (``categoryId == 1``) and only the capability flags that matter for the
Home Assistant integration are relevant, so this script extracts a slim table
keyed by type code (``jmZtmxm``).

The file is a plain JavaScript object literal, so no JS runtime is required:
boolean literals, numbers and single quoted strings are converted to JSON
before parsing.

Usage::

    python scripts/build_profiles.py
    python scripts/build_profiles.py --check   # fail if the output is stale
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src" / "config" / "device_enum.js"
TARGET = ROOT / "custom_components" / "jomoo" / "device_profiles.json"

# Capability flags that change the set of entities the integration creates.
KEPT_KEYS = (
    "categoryId",
    "model",
    "title",
    "showName",
    "page",
    "bleProtocol",
    "hasUUID",
    "hasCustomized",
    "maxWindTempLevel",
    "maxWindSpeedLevel",
    "hasWindSpeed",
    "hasBubble",
    "hasAutoDeodorization",
    "hasFilterAlarm",
    "hasFlipCoverControl",
    "hasSmallFlush",
    "hasBigFlush",
    "hasFootControl",
    "hasUV",
    "hasSelfClean",
    "hasReplaceNozzle",
    "hasStrongWeakMassage",
    "hasWideWashLevel",
    "hasAutoHipWash",
    "hasAutoWomanWash",
    "hasNightLight",
    "hasNormalNightLight",
    "hasAutoNightLight",
    "hasSmartEnergySave",
    "hasSeasonTemp",
    "atmosphereLights",
    "hasAtmosphereLightMode",
    "useE9Cover",
    "useE2CoverRing",
    "hasMassageWash",
    "hasSoftMistWash",
    "hasQuickCleanMode",
    "isMockDevice",
)

_MARKER = "d = ["


def _find_array_bounds(text: str) -> tuple[int, int]:
    start = text.index(_MARKER) + len(_MARKER) - 1
    depth = 0
    in_string = False
    quote = ""
    i = start
    while i < len(text):
        char = text[i]
        if in_string:
            if char == "\\":
                i += 2
                continue
            if char == quote:
                in_string = False
        elif char in "'\"":
            in_string = True
            quote = char
        elif char == "[":
            depth += 1
        elif char == "]":
            depth -= 1
            if depth == 0:
                return start, i
        i += 1
    raise ValueError("unbalanced device list literal")


def _iter_entries(literal: str) -> list[str]:
    """Split the array literal into top level entry source strings."""
    entries: list[str] = []
    depth = 0
    in_string = False
    quote = ""
    entry_start = 1  # skip the opening "["
    i = 1
    while i < len(literal):
        char = literal[i]
        if in_string:
            if char == "\\":
                i += 2
                continue
            if char == quote:
                in_string = False
        elif char in "'\"":
            in_string = True
            quote = char
        elif char in "[{(":
            depth += 1
        elif char in "]})":
            depth -= 1
            if depth == -1:
                entries.append(literal[entry_start:i])
                return entries
        elif char == "," and depth == 0:
            entries.append(literal[entry_start:i])
            entry_start = i + 1
        i += 1
    raise ValueError("unbalanced device list literal")


def _js_to_json(body: str) -> str:
    """Convert a Babel object literal body to strict JSON."""
    body = re.sub(r"!(0|1)\b", lambda m: "true" if m.group(1) == "0" else "false", body)
    body = re.sub(r"([{,]\s*)([A-Za-z_$][A-Za-z0-9_$]*)\s*:", r'\1"\2":', body)
    body = re.sub(
        r"'((?:[^'\\]|\\.)*)'", lambda m: json.dumps(m.group(1).replace('"', '\\"')), body
    )
    return re.sub(r",(\s*[\]}])", r"\1", body)


_KEYED_OBJ_RE = re.compile(r"\(\s*[A-Za-z_$][\w$]*\.([A-Za-z_$][\w$]*)\s*=\s*([^(),]+)\s*\)")
_CALL_RE = re.compile(
    r"[A-Za-z_$][\w$]*\(\s*[A-Za-z_$][\w$]*\s*,\s*'([^']+)'\s*,\s*(!?[0-9]+)\s*\)"
)


def _parse_entry(entry: str) -> dict | None:
    """Parse a single Babel array entry into a plain dict."""
    brace = entry.find("{")
    if brace == -1:
        return None
    try:
        close = _match_braces(entry, brace)
        body = entry[brace : close + 1]
        obj, _consumed = json.JSONDecoder().raw_decode(_js_to_json(body))
    except (json.JSONDecodeError, ValueError):
        return None
    if not isinstance(obj, dict):
        return None

    # Helpers appended after the object literal:
    #   ((e = {...}), (e.key = value), e)  and  ((e = {...}), C(e, 'key', !0), e)
    for match in _KEYED_OBJ_RE.finditer(entry, close):
        key, value = match.group(1), match.group(2)
        obj[key] = _literal(value)
    for match in _CALL_RE.finditer(entry, close):
        obj[match.group(1)] = match.group(2) == "!0"
    return obj


def _literal(value: str):
    if value in ("!0", "true"):
        return True
    if value in ("!1", "false"):
        return False
    return int(value) if value.lstrip("-").isdigit() else value


def _match_braces(text: str, start: int) -> int:
    """Return the index of the ``}`` closing the object opened at *start*."""
    depth = 0
    in_string = False
    quote = ""
    i = start
    while i < len(text):
        char = text[i]
        if in_string:
            if char == "\\":
                i += 2
                continue
            if char == quote:
                in_string = False
        elif char in "'\"":
            in_string = True
            quote = char
        elif char == "{":
            depth += 1
        elif char == "}":
            depth -= 1
            if depth == 0:
                return i
        i += 1
    raise ValueError("unbalanced object literal")


def load_devices() -> list[dict]:
    text = SOURCE.read_text(encoding="utf-8")
    start, end = _find_array_bounds(text)
    devices: list[dict] = []
    for entry in _iter_entries(text[start : end + 1]):
        device = _parse_entry(entry)
        if device is not None:
            devices.append(device)
    if not devices:
        raise ValueError("no device entries parsed from device_enum.js")
    return devices


def build() -> dict[str, dict]:
    devices = load_devices()
    profiles: dict[str, dict] = {}
    for device in devices:
        if device.get("categoryId") != 1 or device.get("isMockDevice"):
            continue
        type_code = str(device.get("jmZtmxm", "")).strip()
        if not type_code or type_code == "000000":
            continue
        profile = {}
        for key in KEPT_KEYS:
            if key in device:
                profile[key] = device[key]
        profile.pop("categoryId", None)
        profile.pop("page", None)
        profile.pop("isMockDevice", None)
        profiles[type_code] = profile
    return dict(sorted(profiles.items()))


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--check",
        action="store_true",
        help="exit with status 1 when the committed file is out of date",
    )
    args = parser.parse_args()

    if not SOURCE.exists():
        # The mini program source is not part of the published repository, so
        # CI cannot regenerate the table.  The committed JSON is authoritative.
        print(f"{SOURCE} not found, skipping profile generation")
        return 0

    profiles = build()
    payload = json.dumps(profiles, ensure_ascii=False, indent=1, sort_keys=True) + "\n"

    if args.check:
        current = TARGET.read_text(encoding="utf-8") if TARGET.exists() else ""
        if current != payload:
            print(f"{TARGET} is out of date, run scripts/build_profiles.py")
            return 1
        print(f"{TARGET} is up to date ({len(profiles)} profiles)")
        return 0

    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_text(payload, encoding="utf-8", newline="\n")
    print(f"wrote {len(profiles)} toilet profiles to {TARGET}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
