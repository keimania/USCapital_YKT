#!/usr/bin/env python3
"""
Build self-contained air-gapped offline bundle: USCapital_YKT_Offline.html
- Inlines assets/css/styles.css and all 9 JS modules in exact execution order
- Sets window.USCM_OFFLINE = true so the UI adapts offline badges automatically
- Audits both index.html and USCapital_YKT_Offline.html for zero external URLs
"""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
INDEX_PATH = ROOT / "index.html"
CSS_PATH = ROOT / "assets" / "css" / "styles.css"
OUT_PATH = ROOT / "USCapital_YKT_Offline.html"

JS_FILES = [
    "assets/js/data/part1.js",
    "assets/js/data/part2.js",
    "assets/js/data/part3.js",
    "assets/js/data/part4.js",
    "assets/js/data/comparison.js",
    "assets/js/data/glossary.js",
    "assets/js/charts.js",
    "assets/js/labs.js",
    "assets/js/app.js",
]

EXT_URL_PATTERNS = [
    re.compile(r'<link[^>]+href=["\']https?://', re.I),
    re.compile(r'<script[^>]+src=["\']https?://', re.I),
    re.compile(r'url\(["\']?https?://', re.I),
    re.compile(r'@import\s+["\']?https?://', re.I),
]


def audit_zero_external(label: str, text: str) -> None:
    hits = []
    for pat in EXT_URL_PATTERNS:
        for m in pat.finditer(text):
            hits.append(m.group(0))
    if hits:
        print(f"[ERROR] External asset references found in {label}: {hits}", file=sys.stderr)
        sys.exit(1)


def main() -> None:
    html = INDEX_PATH.read_text(encoding="utf-8")
    css = CSS_PATH.read_text(encoding="utf-8")

    # Audit online index.html & CSS first
    audit_zero_external("index.html", html)
    audit_zero_external("styles.css", css)

    # Inline CSS
    css_safe = css.replace("</style", "<\\/style")
    link_tag = '<link rel="stylesheet" href="assets/css/styles.css">'
    if link_tag not in html:
        print(f"[ERROR] Could not find {link_tag} in index.html", file=sys.stderr)
        sys.exit(1)
    html = html.replace(
        link_tag,
        f"<style>\n/* Inlined from assets/css/styles.css for air-gapped offline viewing */\n{css_safe}\n</style>",
        1,
    )

    # Strip defer script tags and replace with one single inline bundle
    script_chunks = [
        "/* USCapital_YKT Self-Contained Air-Gapped Offline Bundle */",
        "window.USCM_OFFLINE = true;",
    ]
    for rel in JS_FILES:
        tag = f'<script defer src="{rel}"></script>'
        if tag not in html:
            print(f"[ERROR] Missing script tag {tag} in index.html", file=sys.stderr)
            sys.exit(1)
        js_src = (ROOT / rel).read_text(encoding="utf-8")
        js_safe = js_src.replace("</script", "<\\/script")
        script_chunks.append(f"\n/* ===== {rel} ===== */\n{js_safe}")
        html = html.replace(tag, "")

    # Clean up extra blank lines left by removed script tags
    html = re.sub(
        r"\n\s*<!-- Classic defer scripts[^>]*-->\s*\n+",
        "\n  <!-- All data, charts, 8 interactive labs, and UI inlined for air-gapped offline mode -->\n",
        html,
    )

    bundle_script = "  <script>\n" + "\n".join(script_chunks) + "\n  </script>\n</body>"
    if "</body>" not in html:
        print("[ERROR] Missing </body> in index.html", file=sys.stderr)
        sys.exit(1)
    html = html.replace("</body>", bundle_script, 1)

    # Update title slightly so offline users recognize it immediately
    html = html.replace(
        "<title>미국 자본시장 구조 · Market Atlas</title>",
        "<title>미국 자본시장 구조 · Market Atlas (폐쇄망 오프라인)</title>",
        1,
    )

    audit_zero_external("USCapital_YKT_Offline.html", html)
    OUT_PATH.write_text(html, encoding="utf-8")

    size_kb = OUT_PATH.stat().st_size / 1024
    print(f"Built {OUT_PATH.name} successfully ({size_kb:.1f} KB, 0 external network dependencies)")


if __name__ == "__main__":
    main()
