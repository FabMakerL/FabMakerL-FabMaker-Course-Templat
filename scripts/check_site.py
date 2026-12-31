#!/usr/bin/env python3
"""Zero-dependency checks for the FabMaker static course template.

Run from the repository root:
    python scripts/check_site.py

Checks:
  * required entry pages exist
  * local href/src targets exist
  * same-page and cross-page #fragments resolve (including generated phase / D anchors)
  * data.js parses and students / records slugs have detail pages
  * template / detail pages use the expected data-root depth
  * obvious placeholder links (href="#") are reported as warnings
No network access, no installs, no writes.
"""

from __future__ import annotations

import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote


ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {".git", "node_modules", "__pycache__", ".venv", "venv"}
REQUIRED_PAGES = [
    "index.html",
    "program.html",
    "project.html",
    "requirements.html",
    "workbench.html",
    "guide.html",
    "students.html",
    "records.html",
    "404.html",
    "templates/student-portfolio.html",
    "templates/weekly-record.html",
]
EXTERNAL_PREFIXES = ("http://", "https://", "mailto:", "tel:", "javascript:", "data:", "//")
HTML_SUFFIXES = (".html", ".htm")


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: set[str] = set()
        self.links: list[tuple[str, str, str]] = []
        self.root: str | None = None
        self.has_viewport = False
        self.lang: str | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key: (value or "") for key, value in attrs}
        if tag == "html":
            self.lang = values.get("lang") or None
            if "data-root" in values:
                self.root = values["data-root"]
        if "id" in values:
            self.ids.add(values["id"])
        if tag == "meta" and values.get("name", "").lower() == "viewport":
            self.has_viewport = True
        for attr in ("href", "src", "poster"):
            if attr in values:
                self.links.append((tag, attr, values[attr]))


def load_data() -> dict:
    source = (ROOT / "assets" / "js" / "data.js").read_text(encoding="utf-8")
    match = re.search(r"window\.FABMAKER_DATA\s*=\s*(\{.*\})\s*;?\s*$", source, re.S)
    if not match:
        raise ValueError("assets/js/data.js: cannot find window.FABMAKER_DATA = {...}")
    return json.loads(match.group(1))


def relative(path: Path) -> str:
    try:
        return path.relative_to(ROOT).as_posix()
    except ValueError:
        return str(path)


def resolve_local(source_file: Path, raw: str) -> tuple[str, str]:
    """Return (local path part, fragment) for a relative link."""
    value = raw.strip()
    if "#" in value:
        path_part, fragment = value.split("#", 1)
    else:
        path_part, fragment = value, ""
    path_part = path_part.split("?", 1)[0]
    return unquote(path_part), unquote(fragment)


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    try:
        data = load_data()
    except Exception as exc:  # noqa: BLE001 - report the exact parse error
        print(f"[ERROR] {exc}")
        return 1

    for required in REQUIRED_PAGES:
        if not (ROOT / required).is_file():
            errors.append(f"missing required page: {required}")

    html_files = sorted(
        path for path in ROOT.rglob("*.html")
        if not any(part in SKIP_DIRS for part in path.parts)
    )
    pages: dict[Path, PageParser] = {}
    for path in html_files:
        parser = PageParser()
        try:
            parser.feed(path.read_text(encoding="utf-8"))
        except UnicodeDecodeError:
            errors.append(f"{relative(path)}: not valid UTF-8")
            continue
        pages[path.resolve()] = parser
        if path.name != "404.html":
            if parser.root is None:
                errors.append(f"{relative(path)}: missing data-root on <html>")
            else:
                expected = "." if path.parent == ROOT else ".."
                if parser.root != expected:
                    errors.append(
                        f"{relative(path)}: data-root={parser.root!r}, expected {expected!r} for its depth"
                    )
            if not parser.lang:
                warnings.append(f"{relative(path)}: missing lang attribute")
            if not parser.has_viewport:
                warnings.append(f"{relative(path)}: missing viewport meta")

    # IDs generated at runtime by assets/js/app.js and used as fragment targets.
    dynamic_ids: dict[Path, set[str]] = {}
    project_page = (ROOT / "project.html").resolve()
    requirements_page = (ROOT / "requirements.html").resolve()
    program_page = (ROOT / "program.html").resolve()
    dynamic_ids[project_page] = {
        "phase-" + str(phase.get("id", "")) for phase in data.get("phases", [])
    }
    dynamic_ids[requirements_page] = {
        str(item.get("id", "")) for item in data.get("deliverables", [])
    }
    dynamic_ids[program_page] = {
        "group-" + str(group.get("id", "")) for group in data.get("topicGroups", [])
    }

    checked_links = 0
    for source_path, parser in pages.items():
        if source_path.name == "404.html":
            # 404 links are rewritten by inline JS; GitHub Pages may serve this page
            # from nested paths, so static relative checking is intentionally skipped.
            continue
        all_ids = set(parser.ids) | dynamic_ids.get(source_path, set())
        for tag, attr, raw in parser.links:
            value = raw.strip()
            if not value:
                errors.append(f"{relative(source_path)}: <{tag} {attr}> is empty")
                continue
            if value.lower().startswith(EXTERNAL_PREFIXES):
                continue
            if value == "#":
                warnings.append(
                    f"{relative(source_path)}: placeholder link <{tag} href=\"#\"> needs a real target before publishing"
                )
                continue
            local_part, fragment = resolve_local(source_path, value)
            if local_part == "":
                # Same-page fragment.
                if fragment and fragment not in all_ids:
                    errors.append(f"{relative(source_path)}: missing anchor #{fragment}")
                elif not fragment and tag == "a":
                    warnings.append(f"{relative(source_path)}: placeholder or empty link {value!r}")
                checked_links += 1
                continue
            if local_part.startswith("/"):
                errors.append(
                    f"{relative(source_path)}: root-absolute link {value!r} breaks project GitHub Pages; use a relative path"
                )
                continue
            target = (source_path.parent / local_part).resolve()
            try:
                target.relative_to(ROOT)
            except ValueError:
                errors.append(f"{relative(source_path)}: link escapes repository: {value!r}")
                continue
            if not target.exists():
                errors.append(f"{relative(source_path)}: broken link {value!r} -> {relative(target)}")
                continue
            checked_links += 1
            if fragment:
                if target.is_dir():
                    target = target / "index.html"
                if target.suffix.lower() in HTML_SUFFIXES:
                    target_parser = pages.get(target.resolve())
                    if target_parser is None:
                        errors.append(f"{relative(source_path)}: anchor target not scanned: {value!r}")
                    else:
                        target_ids = set(target_parser.ids) | dynamic_ids.get(target.resolve(), set())
                        if fragment not in target_ids:
                            errors.append(
                                f"{relative(source_path)}: anchor #{fragment} missing in {relative(target)}"
                            )

    # Data -> detail page consistency.
    for student in data.get("students", []):
        slug = str(student.get("slug", "")).strip()
        if not slug:
            errors.append("data.js students: entry without slug")
        elif not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
            errors.append(f"data.js students: slug {slug!r} must be lowercase kebab-case")
        elif not (ROOT / "students" / f"{slug}.html").is_file():
            errors.append(f"data.js students: missing students/{slug}.html for {student.get('name', slug)!r}")

    for record in data.get("records", []):
        slug = str(record.get("slug", "")).strip()
        if not slug:
            errors.append("data.js records: entry without slug")
        elif not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
            errors.append(f"data.js records: slug {slug!r} must be lowercase kebab-case")
        elif not (ROOT / "records" / f"{slug}.html").is_file():
            errors.append(f"data.js records: missing records/{slug}.html for {record.get('title', slug)!r}")

    for poster in data.get("program", {}).get("posters", []):
        file_name = str(poster.get("file", ""))
        if not file_name:
            errors.append("data.js program.posters: entry without file")
        elif not (ROOT / "assets" / "img" / "posters" / file_name).is_file():
            errors.append(f"data.js program.posters: missing assets/img/posters/{file_name}")

    # Every status url in the Pages workflow should exist if the workflow is present.
    workflow = ROOT / ".github" / "workflows" / "pages.yml"
    if not workflow.is_file():
        warnings.append("missing .github/workflows/pages.yml (automatic GitHub Pages deploy not configured)")

    print(f"FabMaker site check: {relative(ROOT)}")
    print(f"HTML pages scanned: {len(pages)}")
    print(f"Links / resources checked: {checked_links}")
    print(f"Students in data: {len(data.get('students', []))} / records in data: {len(data.get('records', []))}")
    print()
    if warnings:
        print(f"WARNINGS ({len(warnings)}):")
        for item in warnings:
            print("  ! " + item)
        print()
    if errors:
        print(f"ERRORS ({len(errors)}):")
        for item in errors:
            print("  x " + item)
        print()
        print("FAILED")
        return 1
    print("OK - no broken local links, missing anchors, or data/page mismatches.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
