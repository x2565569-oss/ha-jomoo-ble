"""Offline smoke tests for the entity platforms.

These build real Home Assistant entity objects from the description tables
without starting a full HA instance, so they catch typos in field names,
missing translations and capability filtering mistakes.
"""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.jomoo import binary_sensor as binary_sensor_platform
from custom_components.jomoo import button as button_platform
from custom_components.jomoo import select as select_platform
from custom_components.jomoo import sensor as sensor_platform
from custom_components.jomoo import switch as switch_platform
from custom_components.jomoo.const import (
    SUB_AUTO_CLOSE_COVER_FLUSH,
    SUB_AUTO_COVER_SENSITIVE_OFF,
    SUB_AUTO_COVER_SENSITIVE_ON,
    SUB_COVER_FLUSH_OFF,
    SUB_COVER_FLUSH_ON,
    SUB_FILTER_RESET,
    SUB_FILTER_RESET_ENABLE,
    SUB_FLIP_SENSE_DISTANCE,
)
from custom_components.jomoo.model import DeviceProfile, ToiletState

PLATFORMS = (
    button_platform,
    select_platform,
    switch_platform,
    sensor_platform,
    binary_sensor_platform,
)


def _make_coordinator(profile: DeviceProfile, state: ToiletState | None = None):
    coordinator = MagicMock()
    coordinator.address = "AA:BB:CC:DD:EE:FF"
    coordinator.profile = profile
    coordinator.data = state or ToiletState()
    coordinator.available = True
    coordinator.last_update_success = True
    coordinator.mode_name = None
    # The send helpers are awaited by the entities, so they must be async.
    coordinator.async_send_frame = AsyncMock()
    coordinator.async_send_param_update = AsyncMock()
    coordinator.async_send_action = AsyncMock()
    coordinator.async_send_sub_action = AsyncMock()
    coordinator.async_apply_local = MagicMock()
    # Writable entities connect on demand before sending anything.
    coordinator.async_connect = AsyncMock(return_value=True)
    coordinator.async_disconnect = AsyncMock()
    coordinator.async_refresh_state = AsyncMock(return_value=True)
    coordinator.async_add_link_listener = MagicMock(return_value=lambda: None)
    coordinator.client.connected = True
    coordinator.last_activity = None
    return coordinator


def _make_entry():
    entry = SimpleNamespace()
    entry.entry_id = "test_entry"
    entry.data = {"address": "AA:BB:CC:DD:EE:FF", "device_name": "九牧测试马桶"}
    return entry


def _descriptions(platform):
    for name in ("BUTTONS", "SELECTS", "SWITCHES", "SENSORS", "BINARY_SENSORS"):
        if hasattr(platform, name):
            return getattr(platform, name)
    raise AssertionError(f"{platform.__name__} has no description table")


def _entity_class(platform):
    for name in ("JomooButton", "JomooSelect", "JomooSwitch", "JomooSensor", "JomooBinarySensor"):
        if hasattr(platform, name):
            return getattr(platform, name)
    raise AssertionError(f"{platform.__name__} has no entity class")


@pytest.mark.parametrize("platform", PLATFORMS, ids=lambda p: p.__name__.rsplit(".", 1)[-1])
def test_entities_instantiate(platform) -> None:
    """Every description produces a usable entity."""
    profile = DeviceProfile.from_type_code("000000")
    coordinator = _make_coordinator(profile)
    entry = _make_entry()
    entity_class = _entity_class(platform)

    created = 0
    for description in _descriptions(platform):
        entity = entity_class(coordinator, entry, description)
        entity.hass = MagicMock()
        # Touch the state properties so bad field names fail loudly.
        for attribute in ("state", "available", "extra_state_attributes"):
            if attribute == "state" and platform is sensor_platform:
                # Sensors validate unit translations against the entity
                # platform, which is not running in this offline test.
                continue
            getattr(entity, attribute)
        created += 1
    assert created > 0


def test_unique_ids_are_unique() -> None:
    """Unique ids must not collide across platforms."""
    profile = DeviceProfile.from_type_code("000000")
    coordinator = _make_coordinator(profile)
    entry = _make_entry()
    seen: set[str] = set()
    for platform in PLATFORMS:
        entity_class = _entity_class(platform)
        for description in _descriptions(platform):
            entity = entity_class(coordinator, entry, description)
            assert entity.unique_id not in seen, entity.unique_id
            seen.add(entity.unique_id)


def test_capability_filtering() -> None:
    """A minimal model must not expose the advanced entities."""
    profile = DeviceProfile.from_type_code("000000")
    # Force the most restrictive combination.
    object.__setattr__(profile, "has_small_flush", False)
    object.__setattr__(profile, "has_bubble", False)
    object.__setattr__(profile, "has_flip_cover_control", False)

    def _visible(descriptions):
        return [
            description.key
            for description in descriptions
            if getattr(description, "feature", None) is None
            or getattr(profile, description.feature, False)
        ]

    assert "flush_small" not in _visible(button_platform.BUTTONS)
    assert "cover_open" not in _visible(button_platform.BUTTONS)
    assert "auto_bubble" not in _visible(switch_platform.SWITCHES)
    assert "flush_large" in _visible(button_platform.BUTTONS)


def test_select_options_follow_profile() -> None:
    """Wind temperature options are limited by the model profile."""
    profile = DeviceProfile.from_type_code("000000")
    object.__setattr__(profile, "max_wind_temp_level", 2)
    coordinator = _make_coordinator(profile)
    entry = _make_entry()

    entity = None
    for description in select_platform.SELECTS:
        if description.key == "air_temp":
            entity = select_platform.JomooSelect(coordinator, entry, description)
            break
    assert entity is not None
    entity.hass = MagicMock()
    options = list(entity.options)
    # 0 = 常温, then one entry per draught level.
    assert len(options) == 3
    assert options == select_platform.AIR_OPTIONS[:3]


def _find(descriptions, key):
    for description in descriptions:
        if description.key == key:
            return description
    raise AssertionError(f"{key} not in description table")


def _make_hass() -> MagicMock:
    """A hass stub that tolerates ``async_write_ha_state``.

    The real helper needs an entity id (and therefore a running entity
    platform) to write a state; these offline tests only care about the frames
    the entity sends, so the write is turned into a no-op.
    """
    hass = MagicMock()
    hass.data = {}
    return hass


def _make_entity(platform, key, coordinator=None, profile=None, state=None):
    profile = profile or DeviceProfile.from_type_code("000000")
    coordinator = coordinator or _make_coordinator(profile, state)
    description = _find(_descriptions(platform), key)
    entity = _entity_class(platform)(coordinator, _make_entry(), description)
    entity.hass = _make_hass()
    entity.async_write_ha_state = MagicMock()
    return coordinator, entity


async def _press(platform, key, profile=None) -> tuple[MagicMock, object]:
    coordinator, entity = _make_entity(platform, key, profile=profile)
    if hasattr(entity, "async_press"):
        await entity.async_press()
    else:
        await entity.async_turn_on()
    return coordinator, entity


@pytest.mark.asyncio
async def test_close_cover_with_flush_uses_sub_action() -> None:
    """The value is written through 0x1F sub 37, not the 0x19 parameter frame."""
    coordinator, entity = await _press(switch_platform, "auto_close_cover_with_flush")
    assert coordinator.async_send_sub_action.call_args.args == (
        SUB_AUTO_CLOSE_COVER_FLUSH,
        SUB_COVER_FLUSH_ON,
    )
    coordinator.async_send_param_update.assert_not_called()
    assert coordinator.async_apply_local.call_args.kwargs["auto_close_cover_with_flush"] == 1

    await entity.async_turn_off()
    assert coordinator.async_send_sub_action.call_args.args == (
        SUB_AUTO_CLOSE_COVER_FLUSH,
        SUB_COVER_FLUSH_OFF,
    )


@pytest.mark.asyncio
async def test_cover_sensitive_uses_distinct_sub_actions() -> None:
    """On and off are two separate sub actions (16 / 17)."""
    coordinator, entity = _make_entity(select_platform, "auto_cover_sensitive")

    await entity.async_select_option("开启")
    assert coordinator.async_send_sub_action.call_args.args == (SUB_AUTO_COVER_SENSITIVE_ON, 0)

    await entity.async_select_option("关闭")
    assert coordinator.async_send_sub_action.call_args.args == (SUB_AUTO_COVER_SENSITIVE_OFF, 0)


@pytest.mark.asyncio
async def test_sense_distance_round_trips() -> None:
    """The chosen distance is reported back by 0xEA as the raw nibble."""
    coordinator, entity = _make_entity(
        select_platform, "flip_sense_distance", state=ToiletState(flip_sense_distance=4)
    )
    assert entity.current_option == "4档"

    await entity.async_select_option("7档")
    assert coordinator.async_send_sub_action.call_args.args == (SUB_FLIP_SENSE_DISTANCE, 7)
    assert coordinator.async_apply_local.call_args.kwargs["flip_sense_distance"] == 7


@pytest.mark.asyncio
async def test_connection_buttons() -> None:
    """The three link buttons drive connect / disconnect / refresh."""
    coordinator, _entity = await _press(button_platform, "connect")
    coordinator.async_connect.assert_awaited()

    coordinator, _entity = await _press(button_platform, "disconnect")
    coordinator.async_disconnect.assert_awaited()

    coordinator, _entity = await _press(button_platform, "refresh_state")
    coordinator.async_refresh_state.assert_awaited()


@pytest.mark.asyncio
async def test_command_buttons_connect_on_demand() -> None:
    """A control button opens the BLE link before writing."""
    coordinator, _entity = await _press(button_platform, "stop")
    coordinator.async_connect.assert_awaited()
    coordinator.async_send_action.assert_awaited()


@pytest.mark.asyncio
async def test_command_is_skipped_when_out_of_range() -> None:
    """Nothing is written when the toilet cannot be reached."""
    coordinator = _make_coordinator(DeviceProfile.from_type_code("000000"))
    coordinator.async_connect = AsyncMock(return_value=False)
    coordinator.async_send_action = AsyncMock()
    entity = button_platform.JomooButton(
        coordinator, _make_entry(), _find(button_platform.BUTTONS, "stop")
    )
    entity.hass = MagicMock()

    await entity.async_press()

    coordinator.async_send_action.assert_not_awaited()


def test_status_entities_follow_the_link() -> None:
    """Sensors are unavailable while the link is released."""
    profile = DeviceProfile.from_type_code("000000")
    coordinator = _make_coordinator(profile)
    entry = _make_entry()
    coordinator.available = False
    sensor = sensor_platform.JomooSensor(
        coordinator, entry, _find(sensor_platform.SENSORS, "remain_time")
    )
    assert sensor.available is False
    assert sensor.native_value is None

    coordinator.available = True
    assert sensor.available is True

    # Control entities stay usable so they can wake the device up.
    button = button_platform.JomooButton(coordinator, entry, _find(button_platform.BUTTONS, "stop"))
    assert button.available is True


@pytest.mark.asyncio
async def test_filter_reset_sends_sub_action() -> None:
    coordinator, _entity = await _press(button_platform, "filter_reset")
    assert coordinator.async_send_sub_action.call_args.args == (
        SUB_FILTER_RESET,
        SUB_FILTER_RESET_ENABLE,
    )


def test_new_config_entities_are_hidden_on_minimal_model() -> None:
    """Entities gated on flip-cover control follow the capability flag."""
    profile = DeviceProfile.from_type_code("000000")
    assert profile.has_flip_cover_control is True
    object.__setattr__(profile, "has_flip_cover_control", False)
    for platform, key in (
        (switch_platform, "auto_close_cover_with_flush"),
        (select_platform, "auto_cover_sensitive"),
        (select_platform, "flip_sense_distance"),
    ):
        description = _find(_descriptions(platform), key)
        assert getattr(profile, description.feature, False) is False
