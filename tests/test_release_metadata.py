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
# The README badge is baked into the URL, so it is a fourth place to keep in sync.
README_VERSION_BADGE = re.compile(r"img\.shields\.io/badge/version-(\d+\.\d+\.\d+)-blue")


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
    [("0.1.0", "### Added"), ("0.1.1", "### Fixed"), ("0.0.0", None)],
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


def test_release_asset_is_not_wrapped_in_custom_components() -> None:
    """The asset must be rooted at the integration, without a wrapper folder.

    HACS extracts a ``zip_release`` asset straight into the local integration
    directory (``hacs/repositories/base.py``: ``zip_file.extractall(
    self.content.path.local)``, with ``content.path.local`` being
    ``<config>/custom_components/<domain>``) and never strips a top level
    folder.  A ``custom_components/jomoo`` wrapper inside the archive therefore
    lands in ``custom_components/jomoo/custom_components/jomoo`` and the
    integration cannot load, because ``custom_components/jomoo/manifest.json``
    is missing.
    """
    workflow = (ROOT / ".github" / "workflows" / "release.yml").read_text(encoding="utf-8")
    assert "- name: Build jomoo.zip" in workflow, "the packaging step is missing"
    packaging = workflow.split("- name: Build jomoo.zip", 1)[1].split("- name:", 1)[0]
    assert "cd custom_components/jomoo" in packaging, (
        "the zip must be built from inside the component"
    )
    assert 'zip -q -r "$GITHUB_WORKSPACE/jomoo.zip" .' in packaging
    assert "custom_components/jomoo/manifest.json" not in packaging, (
        "zip entries must be root relative, not prefixed with custom_components/jomoo/"
    )
    assert "zip -q -r jomoo.zip custom_components/jomoo" not in packaging, (
        "only the component directory may be zipped, never its parent path"
    )
    assert "must not wrap the integration" in packaging, "the workflow must reject a wrapper folder"


def test_readme_version_badge_matches_manifest() -> None:
    """The shields.io version badge is hard coded, so it has to be bumped too."""
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    match = README_VERSION_BADGE.search(readme)
    assert match is not None, "README.md has no img.shields.io/badge/version-x.y.z badge"
    assert match.group(1) == MANIFEST["version"], (
        f"README.md version badge says {match.group(1)} but manifest.json says "
        f"{MANIFEST['version']}; update the badge together with the release"
    )
