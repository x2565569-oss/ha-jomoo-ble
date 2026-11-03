"""Release metadata checks.

These tests only use the standard library: they guard the version that HACS
shows in its UI, the tag the release workflow publishes and the changelog the
workflow copies into the GitHub release, so all three can never drift apart.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "custom_components" / "jomoo"

# ``scripts/`` is not installed, so make the shared changelog parser importable.
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.release_notes import extract

MANIFEST = json.loads((COMPONENT / "manifest.json").read_text(encoding="utf-8"))
CHANGELOG_PATH = ROOT / "CHANGELOG.md"

# Same expression `scripts/release_notes.py` uses to find a version section.
RELEASE_HEADING = re.compile(r"^## \[(?P<version>[^\]]+)\](?: - (?P<date>\d{4}-\d{2}-\d{2}))?\s*$")
SEMVER = re.compile(r"^\d+\.\d+\.\d+$")


def _changelog() -> str:
    return CHANGELOG_PATH.read_text(encoding="utf-8")


def _releases() -> list[tuple[str, str | None]]:
    """Return ``(version, date)`` for every release heading, newest first."""
    found: list[tuple[str, str | None]] = []
    for line in _changelog().splitlines():
        match = RELEASE_HEADING.match(line)
        if match:
            found.append((match.group("version"), match.group("date")))
    return found


def test_manifest_version_is_semver() -> None:
    assert SEMVER.match(MANIFEST["version"]), "manifest version must be X.Y.Z"


def test_changelog_exists() -> None:
    assert CHANGELOG_PATH.is_file(), "CHANGELOG.md is missing"


def test_changelog_has_releases() -> None:
    assert _releases(), "CHANGELOG.md has no '## [x.y.z] - YYYY-MM-DD' section"


def test_changelog_matches_manifest_version() -> None:
    """The newest released section must be the version HACS will install."""
    versions = [version for version, _ in _releases() if version != "Unreleased"]
    assert versions, "CHANGELOG.md has no released version"
    assert versions[0] == MANIFEST["version"], (
        f"CHANGELOG.md newest release is {versions[0]} but manifest.json says "
        f"{MANIFEST['version']}; update both before tagging"
    )


def test_release_headings_are_dated() -> None:
    for version, date in _releases():
        if version == "Unreleased":
            assert date is None, "the Unreleased section must not carry a date"
            continue
        assert SEMVER.match(version), f"{version} is not a semantic version"
        assert date is not None, f"release {version} has no ' - YYYY-MM-DD' date"


def test_releases_are_unique() -> None:
    versions = [version for version, _ in _releases()]
    duplicated = {version for version in versions if versions.count(version) > 1}
    assert not duplicated, f"duplicated changelog sections: {sorted(duplicated)}"


def test_releases_are_ordered() -> None:
    """Newest first, matching how the release workflow reads the file."""
    released = [
        tuple(int(part) for part in version.split("."))
        for version, _ in _releases()
        if version != "Unreleased"
    ]
    assert released == sorted(released, reverse=True), (
        "CHANGELOG.md sections must be ordered newest first"
    )


def test_unreleased_section_is_first() -> None:
    versions = [version for version, _ in _releases()]
    if "Unreleased" in versions:
        assert versions[0] == "Unreleased", "'## [Unreleased]' must stay at the top"


@pytest.mark.parametrize(
    "path",
    [
        "custom_components/jomoo/quality_scale.yaml",
        "custom_components/jomoo/.strict-typing",
    ],
)
def test_core_style_files_exist(path: str) -> None:
    assert (ROOT / path).is_file(), f"{path} is expected by the core-style layout"


@pytest.mark.parametrize(
    "version, expected",
    [("0.1.1", "### Added"), ("0.0.0", None)],
)
def test_release_notes_extraction(version: str, expected: str | None) -> None:
    """The workflow extracts the body with the very same helper."""
    body = extract(_changelog(), version)
    if expected is None:
        assert body is None
    else:
        assert body is not None
        assert expected in body
        assert f"[{version}]" not in body, "the heading itself must not be repeated"


def test_release_notes_extraction_stops_at_next_section() -> None:
    body = extract(_changelog(), MANIFEST["version"])
    assert body is not None
    assert not any(line.startswith("## [") for line in body.splitlines())


def test_release_workflow_matches_hacs_asset() -> None:
    """HACS downloads ``filename`` from the release built by the workflow."""
    workflow = (ROOT / ".github" / "workflows" / "release.yml").read_text(encoding="utf-8")
    assert json.loads((ROOT / "hacs.json").read_text(encoding="utf-8"))["filename"] == "jomoo.zip"
    assert "jomoo.zip" in workflow
    assert "scripts/release_notes.py" in workflow
    assert "tags:" in workflow and '"v*.*.*"' in workflow
