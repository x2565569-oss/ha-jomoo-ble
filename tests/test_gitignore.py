"""Repository hygiene checks.

The bytecode caches used to be committed and slowed every CI checkout down;
these checks keep the working tree clean so packaging never picks up stray
``.pyc`` files or editor leftovers.
"""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def _rules() -> set[str]:
    return {
        line.strip()
        for line in (ROOT / ".gitignore").read_text(encoding="utf-8").splitlines()
        if line.strip() and not line.strip().startswith("#")
    }


def test_gitignore_covers_build_artifacts() -> None:
    rules = _rules()
    for expected in ("__pycache__/", "*.py[cod]", ".pytest_cache/", ".ruff_cache/", "jomoo.zip"):
        assert expected in rules, f".gitignore does not ignore {expected}"


def _tracked(*patterns: str) -> list[str]:
    """Return the files git tracks matching *patterns* (empty outside a clone)."""
    import subprocess

    try:
        result = subprocess.run(
            ["git", "ls-files", "--", *patterns],
            cwd=ROOT,
            capture_output=True,
            text=True,
            check=True,
        )
    except (OSError, subprocess.CalledProcessError):
        return []
    return [line for line in result.stdout.splitlines() if line.strip()]


def test_custom_components_is_a_package() -> None:
    """The tests import ``custom_components.jomoo`` from the repository root.

    Without ``custom_components/__init__.py`` the directory is only a namespace
    package in a local checkout, which is fragile: any installed package named
    ``custom_components`` (the Home Assistant test plugin ships one) wins over it
    and the whole suite fails to import in CI.
    """
    assert (ROOT / "custom_components" / "__init__.py").is_file()


def test_bytecode_is_not_tracked() -> None:
    """Running the tests creates ``.pyc`` files; they must never be committed."""
    tracked = _tracked("*.pyc", "**/__pycache__/*")
    assert not tracked, f"untrack bytecode with `git rm --cached`: {tracked[:5]}"


def test_no_leftover_scratch_files() -> None:
    for name in ("out.txt", ".tmp_extract.py"):
        assert not (ROOT / name).exists(), f"{name} is a leftover scratch file"
