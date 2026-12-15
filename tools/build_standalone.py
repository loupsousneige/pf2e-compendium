#!/usr/bin/env python3
"""
Standalone Single-File HTML Bundler for pf2e_compendium.
Reads tools/pages_manifest.json and inlines local CSS/JS into portable 100%-offline
HTML bundles in dist/.
"""
import json
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(BASE, "dist")
MANIFEST_PATH = os.path.join(BASE, "tools", "pages_manifest.json")


def load_manifest():
    with open(MANIFEST_PATH, encoding="utf-8") as f:
        return json.load(f)


def inline_html(src_rel, out_name, manifest):
    src_path = os.path.join(BASE, src_rel)
    src_dir = os.path.dirname(src_path)
    with open(src_path, encoding="utf-8") as f:
        html = f.read()

    # Strip external Google Fonts links so dist/* bundles stay 100% offline with zero network calls
    html = re.sub(r'^[ \t]*<link[^>]+fonts\.(?:googleapis|gstatic)\.com[^>]*>[ \t]*\r?\n?', '', html, flags=re.M)

    # Inline local stylesheets (./ or ../)
    def replace_css(m):
        rel = m.group(1)
        p = os.path.normpath(os.path.join(src_dir, rel))
        with open(p, encoding="utf-8") as cf:
            return f"<style>\n/* Inlined: {os.path.relpath(p, BASE)} */\n{cf.read()}\n</style>"

    html = re.sub(r'<link\s+rel="stylesheet"\s+href="(\.\.?/[^"]+)">', replace_css, html)

    # Inline local scripts (./ or ../)
    def replace_js(m):
        rel = m.group(1)
        p = os.path.normpath(os.path.join(src_dir, rel))
        with open(p, encoding="utf-8") as jf:
            code = jf.read().replace("</script>", "<\\/script>")
            return f"<script>\n/* Inlined: {os.path.relpath(p, BASE)} */\n{code}\n</script>"

    html = re.sub(r'<script\s+src="(\.\.?/[^"]+)"></script>', replace_js, html)

    # Rewrite links to standalone pages (whether referenced as ./file.html or ../dir/file.html)
    for pg in manifest["pages"]:
        pg_src = pg["src"]
        pg_base = os.path.basename(pg_src)
        standalone_name = pg["standalone"]
        for variant in (
            f"../{pg_src}",
            f"./{pg_src}",
            f"./{pg_base}",
        ):
            html = html.replace(variant, f"./{standalone_name}")

    # Rewrite links to static non-standalone pages / folders relative to dist/
    for static_rel in manifest.get("staticHtml", []) + ["oneshots/"]:
        base = os.path.basename(static_rel) if not static_rel.endswith("/") else ""
        html = html.replace(f'href="./{static_rel}"', f'href="../{static_rel}"')
        html = html.replace(f'"./{static_rel}', f'"../{static_rel}')
        if base and "/" in static_rel:
            # Same-folder link from guides/guide_*.html -> guides/guide_des_pf2e.html becomes ../guides/guide_des_pf2e.html in dist/
            if os.path.dirname(src_rel) == os.path.dirname(static_rel):
                html = html.replace(f'href="./{base}"', f'href="../{static_rel}"')
                html = html.replace(f'"./{base}"', f'"../{static_rel}"')

    os.makedirs(DIST, exist_ok=True)
    out_path = os.path.join(DIST, out_name)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Built {out_path} ({os.path.getsize(out_path)/1024:.1f} KB)")


def main():
    manifest = load_manifest()
    for pg in manifest["pages"]:
        inline_html(pg["src"], pg["standalone"], manifest)


if __name__ == "__main__":
    main()
