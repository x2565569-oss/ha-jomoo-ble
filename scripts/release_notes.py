#!/usr/bin/env python3
"""Extract one release section from ``CHANGELOG.md``.

The release workflow calls this to build the GitHub release body, and
``tests/test_release_metadata.py`` relies on the same heading format, so the
two can never disagree about where a version section starts or ends.

Usage::

    python scripts/release_notes.py 0.1.1
    python scripts/release_notes.py 0.1.1 --output body.md

Exit codes:
    0  the section was found and written
    2  ``CHANGELOG.md`` is missing
    3  the version has no section
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHANGELOG = ROOT / "CHANGELOG.md"

# ``## [0.1.1] - 2026-11-03``; the Unreleased section has no date.
HEADING = re.compile(r"^## \[(?P<version>[^\]]+)\](?: - (?P<date>\d{4}-\d{2}-\d{2}))?\s*$")


def extract(text: str, version: str) -> str | None:
    """Return the body of *version* without its heading, or ``None``."""
    body: list[str] = []
    inside = False
    for line in text.splitlines():
        match = HEADING.match(line)
        if match:
            if inside:
                break
            inside = match.group("version") == version
            continue
        if inside:
            body.append(line)
    if not inside:
        return None
    return "\n".join(body).strip()


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("version", help="version to extract, e.g. 0.1.1")
    parser.add_argument(
        "--output",
        type=Path,
        help="write the body to this file instead of stdout",
    )
    args = parser.parse_args(argv)

    if not CHANGELOG.is_file():
        print(f"{CHANGELOG} is missing", file=sys.stderr)
        return 2

    body = extract(CHANGELOG.read_text(encoding="utf-8"), args.version)
    if body is None:
        print(f"CHANGELOG.md has no section for {args.version}", file=sys.stderr)
        return 3

    if args.output is not None:
        args.output.write_text(body + "\n", encoding="utf-8")
    else:
        print(body)
    return 0


if __name__ == "__main__":
    sys.exit(main())
