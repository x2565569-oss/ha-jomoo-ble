"""Diagnostics support for JOMOO."""

from __future__ import annotations

import time
from dataclasses import asdict
from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant

from .coordinator import JomooCoordinator
from .protocol import protocol_name

TO_REDACT = {"address", "serial_number"}


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry) -> dict[str, Any]:
    """Return diagnostics for a config entry."""
    coordinator: JomooCoordinator | None = entry.runtime_data
    if coordinator is None:
        return {"error": "integration not loaded"}
    state = {
        key: value for key, value in asdict(coordinator.data).items() if not key.startswith("_")
    }
    state.pop("optimistic", None)
    return {
        "entry": async_redact_data(dict(entry.data), TO_REDACT),
        "options": dict(entry.options),
        "profile": coordinator.profile.raw,
        "protocol": {
            "id": coordinator.protocol_id,
            "name": protocol_name(coordinator.protocol_id),
        },
        "connection": {
            "connected": coordinator.client.connected,
            "wanted": coordinator.client.wanted,
            "idle_timeout": coordinator.idle_timeout,
            "idle_seconds": (
                None
                if coordinator.last_activity is None
                else round(time.time() - coordinator.last_activity, 1)
            ),
        },
        "available": coordinator.available,
        "state": async_redact_data(state, TO_REDACT),
        "recent_frames": list(coordinator.client.recent_frames),
    }
