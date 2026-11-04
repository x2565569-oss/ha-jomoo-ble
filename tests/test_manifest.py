"""Repository scaffolding checks (HACS / Hassfest requirements).

These tests do not need Home Assistant: they guard the metadata that HACS and
hassfest validate on every push, so a broken manifest fails locally instead of
in CI.
"""

from __future__ import annotations

import json
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "custom_components" / "jomoo"

MANIFEST = json.loads((COMPONENT / "manifest.json").read_text(encoding="utf-8"))
HACS = json.loads((ROOT / "hacs.json").read_text(encoding="utf-8"))
REPOSITORY = "https://github.com/y17920/ha-jomoo-ble"


def _keys(data: dict, prefix: str = "") -> set[str]:
    found: set[str] = set()
    for key, value in data.items():
        found.add(prefix + key)
        if isinstance(value, dict):
            found |= _keys(value, prefix + key + ".")
    return found


def test_required_metadata() -> None:
    """HACS refuses to load an integration without these keys."""
    for key in (
        "domain",
        "name",
        "codeowners",
        "documentation",
        "issue_tracker",
        "version",
    ):
        assert key in MANIFEST, f"manifest.json is missing {key}"


def test_domain_matches_directory() -> None:
    assert MANIFEST["domain"] == COMPONENT.name


def test_codeowners_are_handles() -> None:
    assert MANIFEST["codeowners"]
    assert all(owner.startswith("@") for owner in MANIFEST["codeowners"])


def test_urls_point_at_this_repository() -> None:
    """HACS opens these links; a stale repository name is a broken README."""
    assert MANIFEST["documentation"] == REPOSITORY
    assert MANIFEST["issue_tracker"] == f"{REPOSITORY}/issues"


def test_bluetooth_discovery_matchers() -> None:
    """Discovery needs the service UUID or the advertised name prefixes."""
    matchers = MANIFEST["bluetooth"]
    assert matchers
    assert any("service_uuid" in m or "local_name" in m for m in matchers)
    assert all(m.get("connectable") is True for m in matchers)


def test_iot_class_matches_push_updates() -> None:
    """State is pushed from GATT notifications, nothing is polled."""
    assert MANIFEST["iot_class"] == "local_push"
    assert MANIFEST["integration_type"] == "device"


def _quality_scale_rules() -> dict[str, str]:
    """Parse ``quality_scale.yaml`` without a YAML dependency.

    Only the shape hassfest validates matters here: a ``rules:`` mapping whose
    entries are ``<rule>:`` followed by an indented ``status: <value>``.
    """
    text = (COMPONENT / "quality_scale.yaml").read_text(encoding="utf-8")
    assert text.lstrip().startswith("#"), "quality_scale.yaml should document its states"
    assert "\nrules:" in text, "quality_scale.yaml must define a rules mapping"
    assert "comment:" in text, "every rule should explain itself with a comment"

    rules: dict[str, str] = {}
    current: str | None = None
    for line in text.splitlines():
        if not line.startswith(" "):
            current = None
            continue
        stripped = line.strip()
        if line.startswith("  ") and not line.startswith("   "):
            if stripped.endswith(":"):
                current = stripped[:-1]
                rules[current] = ""
        elif current is not None and stripped.startswith("status:"):
            rules[current] = stripped.split(":", 1)[1].strip()
    return rules


def test_quality_scale_rules_have_valid_statuses() -> None:
    """hassfest accepts exactly these statuses and nothing else."""
    rules = _quality_scale_rules()
    assert rules, "quality_scale.yaml declares no rules"
    for rule, status in rules.items():
        assert status in {"done", "todo", "exempt"}, f"{rule} has an invalid status: {status!r}"


def test_quality_scale_is_not_templated() -> None:
    """Integrations that ship the file report their own state, never ``template``."""
    assert "exempt: template" not in (COMPONENT / "quality_scale.yaml").read_text(encoding="utf-8")


def test_hacs_metadata() -> None:
    assert HACS["content_in_root"] is False
    assert HACS["name"] == MANIFEST["name"]
    assert "country" not in HACS, "the integration is not region locked"
    # HACS needs a dotted minimum Home Assistant version.
    assert HACS["homeassistant"].count(".") == 2


def test_hacs_zip_release_points_at_the_workflow_asset() -> None:
    """HACS downloads the release asset, so the name must match the workflow."""
    if not HACS.get("zip_release"):
        return
    filename = HACS.get("filename")
    assert filename == "jomoo.zip", (
        "the release workflow publishes the integration itself as jomoo.zip"
    )


@pytest.mark.parametrize(
    "name", ["strings.json", "translations/en.json", "translations/zh-Hans.json"]
)
def test_translation_files_exist(name: str) -> None:
    assert (COMPONENT / name).is_file()


def test_translation_keys_match() -> None:
    """Every language must define exactly the keys of strings.json."""
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    expected = _keys(strings)
    for name in ("translations/en.json", "translations/zh-Hans.json"):
        data = json.loads((COMPONENT / name).read_text(encoding="utf-8"))
        assert _keys(data) == expected, f"{name} keys drift from strings.json"


def test_brand_assets_present() -> None:
    brand = COMPONENT / "brand"
    assert (brand / "icon.png").is_file()
    assert (brand / "logo.png").is_file()
