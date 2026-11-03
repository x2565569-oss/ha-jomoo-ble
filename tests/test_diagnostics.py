"""Tests for the diagnostics download.

Diagnostics are attached to public bug reports, so the two things that matter
are that they contain useful state and that they never leak the device address
or anything else identifying.
"""

from __future__ import annotations

import time
from unittest.mock import MagicMock

import pytest
from homeassistant.core import HomeAssistant

from custom_components.jomoo.const import (
    CONF_CONNECT_TIMEOUT,
    CONF_POLL_INTERVAL,
    DOMAIN,
    PROTOCOL_XIAOMU,
)
from custom_components.jomoo.diagnostics import TO_REDACT, async_get_config_entry_diagnostics
from custom_components.jomoo.model import DeviceProfile, ToiletState

ADDRESS = "aa:bb:cc:dd:ee:01"
TYPE_CODE = "000000"


def _coordinator() -> MagicMock:
    """Build a coordinator stub carrying the attributes diagnostics reads."""
    state = ToiletState(
        seat_temp_level=3,
        water_temp_level=2,
        clean_mode_id=1,
        remain_seconds=42,
        is_on_seat=1,
    )
    state.set_optimistic("water_temp_level", 5)
    coordinator = MagicMock()
    coordinator.data = state
    coordinator.profile = DeviceProfile.from_type_code(TYPE_CODE)
    coordinator.protocol_id = PROTOCOL_XIAOMU
    coordinator.client.connected = True
    coordinator.client.wanted = True
    coordinator.available = True
    coordinator.idle_timeout = 60.0
    coordinator.last_activity = time.time() - 5
    return coordinator


async def test_diagnostics_structure(hass: HomeAssistant) -> None:
    """Every documented section is present."""
    entry = MagicMock()
    entry.data = {
        "address": ADDRESS,
        "type_code": TYPE_CODE,
        "model": "J11496",
        CONF_POLL_INTERVAL: 60,
        CONF_CONNECT_TIMEOUT: 20,
    }
    entry.options = {}
    entry.runtime_data = _coordinator()

    diag = await async_get_config_entry_diagnostics(hass, entry)

    assert set(diag) == {
        "entry",
        "options",
        "profile",
        "protocol",
        "connection",
        "available",
        "state",
    }
    # The protocol family decides how every frame is encoded; a support report
    # without it cannot explain a device that misbehaves.
    assert diag["protocol"]["id"] == PROTOCOL_XIAOMU
    assert diag["protocol"]["name"]
    assert diag["connection"]["connected"] is True
    assert diag["connection"]["idle_timeout"] == 60.0
    assert diag["available"] is True
    assert diag["state"]["seat_temp_level"] == 3
    assert diag["state"]["remain_seconds"] == 42
    assert diag["profile"]["bleProtocol"] == PROTOCOL_XIAOMU


async def test_diagnostics_redacts_address(hass: HomeAssistant) -> None:
    """The MAC address must never appear in a shared diagnostics dump."""
    entry = MagicMock()
    entry.data = {"address": ADDRESS, "type_code": TYPE_CODE}
    entry.options = {}
    entry.runtime_data = _coordinator()

    diag = await async_get_config_entry_diagnostics(hass, entry)

    assert diag["entry"]["address"] == "**REDACTED**"
    assert ADDRESS not in str(diag)
    assert ADDRESS.upper() not in str(diag)


async def test_diagnostics_hides_internal_fields(hass: HomeAssistant) -> None:
    """Private dataclass fields and the optimistic buffer stay server side."""
    entry = MagicMock()
    entry.data = {"address": ADDRESS}
    entry.options = {}
    entry.runtime_data = _coordinator()

    diag = await async_get_config_entry_diagnostics(hass, entry)

    assert not [key for key in diag["state"] if key.startswith("_")]
    assert "optimistic" not in diag["state"]


async def test_diagnostics_handles_unloaded_entry(hass: HomeAssistant) -> None:
    """Downloading diagnostics before setup must not raise."""
    entry = MagicMock()
    entry.runtime_data = None

    diag = await async_get_config_entry_diagnostics(hass, entry)

    assert diag == {"error": "integration not loaded"}


@pytest.mark.parametrize("field", ["address", "serial_number"])
def test_redaction_list(field: str) -> None:
    """The redaction list covers the identifying entry fields."""
    assert field in TO_REDACT
    assert DOMAIN == "jomoo"
