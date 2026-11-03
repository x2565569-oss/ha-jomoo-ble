"""Test bootstrap and shared fixtures."""

from __future__ import annotations

import sys
from unittest.mock import patch

import pytest

pytest_plugins = "pytest_homeassistant_custom_component"


def pytest_configure(config):
    """Neutralise the socket guard on Windows only.

    The Home Assistant test plugin disables sockets before every test.  On
    Windows ``asyncio`` builds its ``ProactorEventLoop`` from a real
    ``socket.socketpair()``, so every async fixture errors out while the guard
    is active.  ``--force-enable-socket`` alone does not help because HA
    re-disables sockets per test.  These tests never open network connections,
    and CI runs on Linux where the guard stays in place.
    """
    if sys.platform != "win32":
        return

    import pytest_socket

    pytest_socket.disable_socket = lambda *args, **kwargs: None


@pytest.fixture(autouse=True)
def mock_bluetooth_adapters():
    """Prevent the bluetooth integration from talking to BlueZ.

    ``homeassistant.components.bluetooth.manager`` loads radio history from the
    system adapter manager on setup.  Patching it out lets the Bluetooth
    scaffolding start on machines without a radio (including CI).
    """
    with patch(
        "homeassistant.components.bluetooth.util.async_load_history_from_system",
        return_value=({}, {}),
    ):
        yield


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Allow loading the custom component in HA tests."""
    yield
