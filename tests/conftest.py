"""Test bootstrap and shared fixtures."""

from __future__ import annotations

import sys
from pathlib import Path
from unittest.mock import AsyncMock, patch

import pytest

ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "custom_components" / "jomoo"


def _load_repository_components() -> None:
    """Expose this repository as part of the global ``custom_components`` package.

    The Home Assistant test plugin registers its own ``custom_components`` (a
    package inside its ``testing_config``) so the ``hass`` fixture has a place to
    discover custom integrations.  Anything imported afterwards - for example
    ``homeassistant.config_entries._load_integration`` for the ``jomoo`` domain -
    is therefore resolved against that directory, not against this repository,
    and CI fails with ``No module named 'custom_components.jomoo'``.

    Both directories are appended to the package search path, and ``jomoo`` is
    bound to this repository's copy up front.  Running before the plugin is
    imported means the plugin's own import of ``custom_components`` finds this
    module already loaded and inherits the search path.
    """
    import importlib.util
    import types

    module = sys.modules.get("custom_components")
    if module is None:
        module = types.ModuleType("custom_components")
        sys.modules["custom_components"] = module

    search_path: list[str] = []
    for path in (*getattr(module, "__path__", ()), str(ROOT / "custom_components")):
        if path and path not in search_path:
            search_path.append(path)
    module.__path__ = search_path

    if f"{module.__name__}.jomoo" not in sys.modules:
        spec = importlib.util.spec_from_file_location(
            "custom_components.jomoo",
            COMPONENT / "__init__.py",
            submodule_search_locations=[str(COMPONENT)],
        )
        if spec is not None and spec.loader is not None:
            component = importlib.util.module_from_spec(spec)
            sys.modules["custom_components.jomoo"] = component
            spec.loader.exec_module(component)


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

if _HAS_HA_PLUGIN:
    # Only the HA test job imports the integration.  The "Release metadata" job
    # installs pytest alone: importing ``custom_components.jomoo`` there would
    # raise ``No module named 'homeassistant'`` and abort the whole session.
    try:
        _load_repository_components()
    except Exception as err:  # pragma: no cover - a broken component fails loudly
        pytest.exit(f"Unable to expose custom_components.jomoo: {err}", returncode=1)


def pytest_configure(config):
    """Make the repository root importable.

    ``pytest.ini`` already sets ``pythonpath``; this re-asserts it for plugins
    that rewrite ``sys.path``.
    """
    if str(ROOT) not in sys.path:
        sys.path.insert(0, str(ROOT))


if _HAS_HA_PLUGIN:

    @pytest.fixture(autouse=True)
    def auto_enable_custom_integrations(enable_custom_integrations):
        """Allow loading the custom component in HA tests."""
        yield

    @pytest.fixture(autouse=True)
    def mock_bluetooth_dependency():
        """Replace the ``bluetooth`` dependency with a no-op.

        ``jomoo`` declares ``bluetooth`` in ``manifest.json``, so Home Assistant
        sets that integration (and its own ``usb`` dependency) up before the config
        flow can be loaded - even when the test mocks ``async_setup_entry``.  On a
        Linux CI runner that means probing real hardware: ``usb`` opens a udev
        netlink socket and ``bluetooth`` talks to BlueZ over DBus.  Both are
        blocked by the network guard the HA test plugin installs, so setup fails
        and every flow test errors out with
        ``DependencyError: Could not setup dependencies: bluetooth``.

        Stubbing the two ``async_setup`` entry points keeps the dependency graph
        satisfied without opening a single socket.  The Bluetooth data that the
        config flow consumes is passed in by the tests themselves.

        The fixture name must not be ``mock_bluetooth_adapters``: the HA test
        plugin ships a session-scoped autouse fixture with that name that fakes
        the adapter list, and shadowing it makes ``bluetooth`` fall back to
        ``bluetooth_adapters``' real Linux backend.
        """
        with (
            patch(
                "homeassistant.components.bluetooth.async_setup",
                new=AsyncMock(return_value=True),
            ),
            patch(
                "homeassistant.components.usb.async_setup",
                new=AsyncMock(return_value=True),
            ),
        ):
            yield
