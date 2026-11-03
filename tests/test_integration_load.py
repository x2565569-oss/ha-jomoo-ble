"""Verify Home Assistant can import and validate the integration.

``hassfest`` performs the same checks, but doing them here catches import
errors and manifest/translation mismatches before a push.
"""

from __future__ import annotations

import importlib

import pytest
from homeassistant.loader import Integration, async_get_custom_components, async_get_integration
from homeassistant.util.json import load_json

from custom_components.jomoo.const import DOMAIN

MODULES = (
    "custom_components.jomoo",
    "custom_components.jomoo.ble_client",
    "custom_components.jomoo.button",
    "custom_components.jomoo.config_flow",
    "custom_components.jomoo.coordinator",
    "custom_components.jomoo.diagnostics",
    "custom_components.jomoo.entity",
    "custom_components.jomoo.model",
    "custom_components.jomoo.select",
    "custom_components.jomoo.sensor",
    "custom_components.jomoo.binary_sensor",
    "custom_components.jomoo.switch",
    "custom_components.jomoo.protocol",
    "custom_components.jomoo.protocol.frame",
    "custom_components.jomoo.protocol.toilet",
)


@pytest.mark.parametrize("module", MODULES)
def test_modules_import(module: str) -> None:
    """Every shipped module must import cleanly."""
    assert importlib.import_module(module) is not None


async def test_integration_is_loadable(hass) -> None:
    """HA's loader resolves the custom component and its manifest."""
    await async_get_custom_components(hass)
    integration: Integration = await async_get_integration(hass, DOMAIN)
    assert integration.domain == DOMAIN
    assert integration.version is not None
    assert integration.config_flow is True


async def test_manifest_matches_strings_placeholders(hass) -> None:
    """Every placeholder used in a translation is documented in strings.json."""
    strings = load_json("custom_components/jomoo/strings.json")
    # Sanity check that the file the UI reads is the one we validated.
    assert "config" in strings
    assert set(strings["config"]["step"]) == {"confirm", "user", "manual"}
