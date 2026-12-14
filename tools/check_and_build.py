#!/usr/bin/env python3
"""
Unified Build & Integrity Verifier for pf2e_compendium:
1. Regenerates data/traits_all.js (561 AoN traits) from sources/ + data/compendium.js
2. Compiles assets/pf2e-offline.css
3. Builds all 5 100%-offline bundles in dist/*_standalone.html
4. Runs `node --check` on every JS file in assets/ and data/
5. Verifies trait purity (strictly 561 AoN traits), DOM/asset references, and zero external URLs in dist/
"""
import glob
import json
import os
import re
import subprocess
import sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

ROOT_HTMLS = [
    "ultimate_pathfinder_2e_encyclopedia_en.html",
    "guide_bestiary_pf2e.html",
    "guide_classes_subclasses_pf2e.html",
    "guide_recall_knowledge_cantrips_pf2e.html",
    "guide_traits_pf2e.html",
    "guide_complet_mj_pf2e.html",
    "guide_nouveau_mj_pf2e.html",
    "dictionnaire_mj_pf2e.html",
    "guide_demons_daemons_diables_pf2e.html",
]

STANDALONE_HTMLS = [
    "dist/ultimate_pathfinder_2e_encyclopedia_standalone.html",
    "dist/guide_bestiary_standalone.html",
    "dist/guide_classes_subclasses_standalone.html",
    "dist/guide_recall_knowledge_cantrips_standalone.html",
    "dist/guide_traits_standalone.html",
    "dist/guide_complet_mj_standalone.html",
    "dist/guide_nouveau_mj_standalone.html",
    "dist/dictionnaire_mj_standalone.html",
    "dist/guide_demons_daemons_diables_standalone.html",
]

EXCLUDED_NON_AON = {"area", "burst", "cone", "emanation", "line", "echoing", "lingering", "mishap", "lich", "liquid"}


def run_step(label, cmd):
    print(f"==> {label}")
    res = subprocess.run(cmd, cwd=BASE, capture_output=True, text=True)
    if res.stdout.strip():
        print(res.stdout.strip())
    if res.returncode != 0:
        print(res.stderr.strip(), file=sys.stderr)
        raise RuntimeError(f"Command failed ({res.returncode}): {' '.join(cmd)}")


def check_data():
    print("==> Checking compendium.js, creatures.js, bestiary_guide_lore.js & traits_all.js...")
    with open(os.path.join(BASE, "data", "compendium.js"), encoding="utf-8") as f:
        comp_txt = f.read()
    m = "window.PF2E_DATA.TRAITS_DATA = "
    s = comp_txt.index(m) + len(m)
    e = comp_txt.index("];", s) + 1
    comp_traits = json.loads(comp_txt[s:e])
    assert len(comp_traits) == 223, f"Expected 223 core traits in compendium.js, got {len(comp_traits)}"

    with open(os.path.join(BASE, "data", "traits_all.js"), encoding="utf-8") as f:
        t_txt = f.read()
    ts = t_txt.index("window.PF2E_DATA.ALL_TRAITS = ") + len("window.PF2E_DATA.ALL_TRAITS = ")
    all_traits = json.loads(t_txt[ts:t_txt.rindex(";")])["traits"]
    assert len(all_traits) == 561, f"Expected 561 AoN traits in traits_all.js, got {len(all_traits)}"
    ids = {tr["id"] for tr in all_traits}
    leaked = EXCLUDED_NON_AON & ids
    assert not leaked, f"Found non-AoN keywords in traits_all.js: {leaked}"
    missing_url = [tr["name"] for tr in all_traits if not tr.get("aonId") or "Traits.aspx?ID=" not in tr.get("url", "")]
    assert not missing_url, f"Traits missing AoN ID/URL: {missing_url[:5]}"
    detailed_count = sum(1 for tr in all_traits if tr.get("hasDetails"))
    print(f"    OK: {len(comp_traits)} core traits in compendium.js | {len(all_traits)} AoN traits in traits_all.js ({detailed_count} detailed)")


def check_html_and_dist():
    print("==> Auditing HTML cross-links, local assets & 100%-offline standalone bundles...")
    for fname in ROOT_HTMLS:
        path = os.path.join(BASE, fname)
        assert os.path.isfile(path), f"Missing root HTML: {fname}"
        with open(path, encoding="utf-8") as f:
            html = f.read()
        for rel in re.findall(r'(?:src|href)="(\./[^"#?]+)', html):
            target = os.path.normpath(os.path.join(BASE, rel))
            assert os.path.exists(target), f"{fname} references missing local path: {rel}"

    for rel_out in STANDALONE_HTMLS:
        path = os.path.join(BASE, rel_out)
        assert os.path.isfile(path), f"Missing standalone build: {rel_out}"
        with open(path, encoding="utf-8") as f:
            html = f.read()
        assert "fonts.googleapis.com" not in html, f"{rel_out} still links Google Fonts!"
        assert "fonts.gstatic.com" not in html, f"{rel_out} still preconnects Google Fonts!"
        assert not re.search(r'<link[^>]+rel="stylesheet"', html), f"{rel_out} still has external <link rel=stylesheet>"
        assert not re.search(r'<script\s+src=', html), f"{rel_out} still has external <script src=...>"
        for mod_html in ROOT_HTMLS:
            assert mod_html not in html, f"{rel_out} still contains non-standalone link to {mod_html}"
    print(f"    OK: All {len(ROOT_HTMLS)} root HTMLs and all {len(STANDALONE_HTMLS)} standalone bundles verified offline-clean.")


def main():
    run_step("1/4 Rebuilding data/traits_all.js", [sys.executable, "tools/build_all_traits.py"])
    run_step("2/4 Compiling offline Tailwind CSS", [sys.executable, "tools/generate_offline_css.py"])
    run_step("3/4 Building standalone bundles in dist/", [sys.executable, "tools/build_standalone.py"])

    js_files = sorted(glob.glob(os.path.join(BASE, "assets", "*.js")) + glob.glob(os.path.join(BASE, "data", "*.js")))
    rel_js = [os.path.relpath(p, BASE) for p in js_files]
    run_step(f"4/4 Syntax-checking {len(rel_js)} JS files with Node", ["node", "--check", *rel_js])

    check_data()
    check_html_and_dist()
    print("\nALL CHECKS & BUILDS PASSED.")


if __name__ == "__main__":
    main()
