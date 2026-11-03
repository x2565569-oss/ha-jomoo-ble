"""Guard the link between entity descriptions and translated names.

hassfest rejects translations that reference unknown keys, and a description
without a translation falls back to a raw English key in the UI.  Both are
cheap to check here without running the full HA stack.
"""

from __future__ import annotations

import json
from pathlib import Path

import pytest

from custom_components.jomoo.binary_sensor import BINARY_SENSORS
from custom_components.jomoo.button import BUTTONS
from custom_components.jomoo.select import SELECTS
from custom_components.jomoo.sensor import SENSORS
from custom_components.jomoo.switch import SWITCHES

COMPONENT = Path(__file__).resolve().parents[1] / "custom_components" / "jomoo"

PLATFORMS = {
    "button": BUTTONS,
    "select": SELECTS,
    "switch": SWITCHES,
    "sensor": SENSORS,
    "binary_sensor": BINARY_SENSORS,
}

TRANSLATIONS = ("strings.json", "translations/en.json", "translations/zh-Hans.json")


def _load(name: str) -> dict:
    return json.loads((COMPONENT / name).read_text(encoding="utf-8"))


@pytest.mark.parametrize("platform", sorted(PLATFORMS))
def test_every_description_is_translated(platform: str) -> None:
    """No entity may ship without a human readable name."""
    strings = _load("strings.json")
    translated = set(strings["entity"][platform])
    used = {description.key for description in PLATFORMS[platform]}
    assert used - translated == set(), f"untranslated {platform} descriptions"


@pytest.mark.parametrize("platform", sorted(PLATFORMS))
def test_no_orphan_translations(platform: str) -> None:
    """A translation left behind after removing an entity is dead weight."""
    strings = _load("strings.json")
    translated = set(strings["entity"][platform])
    used = {description.key for description in PLATFORMS[platform]}
    assert translated - used == set(), f"orphan {platform} translations"


@pytest.mark.parametrize("name", TRANSLATIONS)
def test_names_are_present(name: str) -> None:
    """Every platform/description pair has a non empty name in every language."""
    data = _load(name)
    for platform, descriptions in PLATFORMS.items():
        for description in descriptions:
            entry = data["entity"][platform].get(description.key, {})
            assert entry.get("name"), f"{name}: {platform}.{description.key} has no name"


def test_config_flow_placeholders() -> None:
    """Placeholders used by config_flow must exist in every translation."""
    for name in TRANSLATIONS:
        config = _load(name)["config"]
        confirm = config["step"]["confirm"]["description"]
        assert "{name}" in confirm
        assert "{address}" in confirm
        assert "{model}" in confirm
        assert "{type_code}" in confirm


def test_abort_reasons_translated() -> None:
    """config_flow aborts with these reasons; they must be explained."""
    expected = {"already_configured", "not_jomoo"}
    for name in TRANSLATIONS:
        assert expected <= set(_load(name)["config"]["abort"])


def test_exception_message_matches_code() -> None:
    """``unsupported_protocol`` is raised on setup for non F3F4 devices."""
    source = (COMPONENT / "__init__.py").read_text(encoding="utf-8")
    assert 'translation_key="unsupported_protocol"' in source
    for name in TRANSLATIONS:
        message = _load(name)["exceptions"]["unsupported_protocol"]["message"]
        assert "{model}" in message
        assert "{protocol}" in message
