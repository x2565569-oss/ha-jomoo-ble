"""Test bootstrap and shared fixtures."""

from __future__ import annotations

import sys
from pathlib import Path
from unittest.mock import patch

import pytest

# ---- Windows socket guard -------------------------------------------------
# The Home Assistant test plugin disables sockets before every test.  On Windows
# ``asyncio`` builds its ``ProactorEventLoop`` from a real ``socket.socketpair()``,
# so every async fixture errors out while the guard is active.
# ``--force-enable-socket`` alone does not help because HA re-disables sockets
# per test.  These tests never open network connections, and CI runs on Linux
# where the guard stays in place.  This has to happen while the plugin module is
# imported: pytest loads ``pytest_plugins`` from ``conftest`` after
# ``pytest_configure`` has already run.
if sys.platform == "win32":
    try:
        import pytest_socket
    except ImportError:
        pass
    else:
        pytest_socket.disable_socket = lambda *args, **kwargs: None

# The Home Assistant test plugin is only installed by the full test job.  The
# lightweight "Release metadata" job installs pytest alone and runs the pure
# stdlib metadata tests, so the plugin and its fixtures must not be hard
# requirements here.
try:
    import pytest_homeassistant_custom_component  # noqa: F401

    pytest_plugins = "pytest_homeassistant_custom_component"
    _HAS_HA_PLUGIN = True
except ImportError:
    pytest_plugins = []
    _HAS_HA_PLUGIN = False


def pytest_configure(config):
    """Make the repository root importable.

    ``pytest.ini`` already sets ``pythonpath``, but the Home Assistant plugin
    replaces ``sys.path`` entries with its own copy of the package when the
    ``homeassistant`` fixture loads, so the repository root is re-asserted here.
    """
    root = str(Path(__file__).resolve().parents[1])
    if root not in sys.path:
        sys.path.insert(0, root)


if _HAS_HA_PLUGIN:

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
