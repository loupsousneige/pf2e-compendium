#!/usr/bin/env python3
"""
Standalone Single-File HTML Bundler for pf2e_compendium.
Inlines ./assets/*.css, ./assets/*.js, and ./data/*.js into portable standalone HTMLs in dist/.
"""
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(BASE, "dist")


def inline_html(filename, out_name):
    src_path = os.path.join(BASE, filename)
    with open(src_path, encoding="utf-8") as f:
        html = f.read()

    # Strip external Google Fonts links so dist/* bundles stay 100% offline with zero network calls
    html = re.sub(r'^[ \t]*<link[^>]+fonts\.(?:googleapis|gstatic)\.com[^>]*>[ \t]*\r?\n?', '', html, flags=re.M)

    # Inline local stylesheets
    def replace_css(m):
        rel = m.group(1)
        p = os.path.normpath(os.path.join(BASE, rel))
        with open(p, encoding="utf-8") as cf:
            return f"<style>\n/* Inlined: {rel} */\n{cf.read()}\n</style>"

    html = re.sub(r'<link\s+rel="stylesheet"\s+href="(\./[^"]+)">', replace_css, html)

    # Inline local scripts
    def replace_js(m):
        rel = m.group(1)
        p = os.path.normpath(os.path.join(BASE, rel))
        with open(p, encoding="utf-8") as jf:
            code = jf.read().replace("</script>", "<\\/script>")
            return f"<script>\n/* Inlined: {rel} */\n{code}\n</script>"

    html = re.sub(r'<script\s+src="(\./[^"]+)"></script>', replace_js, html)

    # Point home and root-only asset/tool links from dist/ back to root
    html = html.replace('href="./index.html"', 'href="../index.html"')
    html = html.replace('"./index.html"', '"../index.html"')
    for root_rel in ("guide_des_pf2e.html", "guide_strikers_pf2e.html", "guide_mj_jets_pf2e.html", "fiches/index.html"):
        html = html.replace(f'href="./{root_rel}"', f'href="../{root_rel}"')
        html = html.replace(f'"./{root_rel}"', f'"../{root_rel}"')

    # Update cross-links between standalone HTMLs (with or without leading ./)
    for src_name, standalone_name in [
        ("guide_recall_knowledge_cantrips_pf2e.html", "guide_recall_knowledge_cantrips_standalone.html"),
        ("guide_classes_subclasses_pf2e.html", "guide_classes_subclasses_standalone.html"),
        ("guide_bestiary_pf2e.html", "guide_bestiary_standalone.html"),
        ("guide_traits_pf2e.html", "guide_traits_standalone.html"),
        ("guide_complet_mj_pf2e.html", "guide_complet_mj_standalone.html"),
        ("guide_nouveau_mj_pf2e.html", "guide_nouveau_mj_standalone.html"),
        ("dictionnaire_mj_pf2e.html", "dictionnaire_mj_standalone.html"),
        ("guide_demons_daemons_diables_pf2e.html", "guide_demons_daemons_diables_standalone.html"),
        ("ultimate_pathfinder_2e_encyclopedia_en.html", "ultimate_pathfinder_2e_encyclopedia_standalone.html"),
    ]:
        html = html.replace(f"./{src_name}", f"./{standalone_name}")
        html = re.sub(rf'(?<!\./){re.escape(src_name)}', standalone_name, html)

    os.makedirs(DIST, exist_ok=True)
    out_path = os.path.join(DIST, out_name)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Built {out_path} ({os.path.getsize(out_path)/1024:.1f} KB)")


def main():
    inline_html("ultimate_pathfinder_2e_encyclopedia_en.html", "ultimate_pathfinder_2e_encyclopedia_standalone.html")
    inline_html("guide_recall_knowledge_cantrips_pf2e.html", "guide_recall_knowledge_cantrips_standalone.html")
    inline_html("guide_classes_subclasses_pf2e.html", "guide_classes_subclasses_standalone.html")
    inline_html("guide_bestiary_pf2e.html", "guide_bestiary_standalone.html")
    inline_html("guide_traits_pf2e.html", "guide_traits_standalone.html")
    inline_html("guide_complet_mj_pf2e.html", "guide_complet_mj_standalone.html")
    inline_html("guide_nouveau_mj_pf2e.html", "guide_nouveau_mj_standalone.html")
    inline_html("dictionnaire_mj_pf2e.html", "dictionnaire_mj_standalone.html")
    inline_html("guide_demons_daemons_diables_pf2e.html", "guide_demons_daemons_diables_standalone.html")


if __name__ == "__main__":
    main()
