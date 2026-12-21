#!/usr/bin/env python3
"""
Synchronize 100% standalone, offline, spoiler-free player resources from
`pf2e_compendium` into the sibling `pf2e_sessions` player portal repo.

What it does:
  1. Copies and sanitizes 9 player-only standalone guides/tools into
     `pf2e_sessions/outils/` (replacing GM topbar menus with a Player-Only
     Session menu and removing all GM/spoiler links).
  2. Copies and sanitizes the spoiler-free player party portal & 23 Human Lv 3
     character sheets into `pf2e_sessions/sessions/noble_disparu/` with
     100% self-contained internal links (zero `../pf2e_compendium/`, zero GM links).
  3. Verifies zero broken local links, zero external CDN dependencies,
     valid JS syntax (when `node` is available), and zero GM/spoiler references.

Usage:
  python3 tools/sync_sessions_repo.py [--target /path/to/pf2e_sessions]
"""
import argparse
import os
import re
import shutil
import subprocess
import sys

COMPENDIUM_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_TARGET = os.path.normpath(os.path.join(COMPENDIUM_DIR, "..", "pf2e_sessions"))

# Player-only menu injected into pf2e-core.js inside `pf2e_sessions/outils/*.html`
PLAYER_MENU_BLOCK = '''  const GUIDE_MENU_ITEMS = [
    { group: "nav", path: "index.html", fr: "🏠 Accueil Session Joueurs", en: "🏠 Player Session Home" },
    { group: "nav", path: "sessions/noble_disparu/equipes_joueurs.html", fr: "🧙 Équipes & Fiches (Niv. 3)", en: "🧙 Parties & Sheets (Lv 3)" },
    { group: "tools", path: "outils/guide_des.html", standalone: "guide_des.html", fr: "🎲 Guide des Dés & Jets", en: "🎲 Dice & Rolls Guide" },
    { group: "tools", path: "outils/guide_stats.html", standalone: "guide_stats.html", fr: "📊 Guide des Statistiques", en: "📊 Complete Stats Guide" },
    { group: "tools", path: "outils/guide_strikers.html", standalone: "guide_strikers.html", fr: "⚔ Guide des Strikers", en: "⚔ Strikers Guide" },
    { group: "tools", path: "outils/fiche_type_expliquee.html", standalone: "fiche_type_expliquee.html", fr: "ⓘ Fiche Type Annotée", en: "ⓘ Annotated Template Sheet" },
    { group: "guides", path: "outils/constructeur_personnage.html", standalone: "constructeur_personnage.html", fr: "🛠 Constructeur de Personnage (Niv. 1–20)", en: "🛠 Character Builder (Lv 1–20)" },
    { group: "guides", path: "outils/dictionnaire_ascendances.html", standalone: "dictionnaire_ascendances.html", fr: "🧬 Dictionnaire Ascendances (54 + 18)", en: "🧬 Ancestries Dictionary (54 + 18)" },
    { group: "guides", path: "outils/dictionnaire_historiques.html", standalone: "dictionnaire_historiques.html", fr: "📜 Dictionnaire Historiques (166)", en: "📜 Backgrounds Dictionary (166)" },
    { group: "guides", path: "outils/guide_classes.html", standalone: "guide_classes.html", fr: "⚔ 25 Classes & 147 Sous-classes", en: "⚔ 25 Classes & 147 Subclasses" },
    { group: "guides", path: "outils/guide_traits.html", standalone: "guide_traits.html", fr: "🏷 561 Traits PF2e", en: "🏷 561 PF2e Traits" }
  ];'''

PLAYER_GROUPS_OLD = '''    const groups = [
      { id: "nav", fr: "Navigation", en: "Navigation" },
      { id: "guides", fr: "Guides Règles & Dictionnaires", en: "Rules Guides & Dictionaries" },
      { id: "tools", fr: "Outils, Fiches & One-Shots", en: "Tools, Sheets & One-Shots" }
    ];'''

PLAYER_GROUPS_NEW = '''    const groups = [
      { id: "nav", fr: "Session", en: "Session" },
      { id: "tools", fr: "Aides de Table", en: "Table Aids" },
      { id: "guides", fr: "Création & Référence", en: "Creation & Reference" }
    ];'''


def replace_core_menu(html: str) -> str:
    """Replace GUIDE_MENU_ITEMS and group labels in bundled pf2e-core.js."""
    pattern = re.compile(r"  const GUIDE_MENU_ITEMS = \[.*?\];", re.DOTALL)
    if pattern.search(html):
        html = pattern.sub(lambda _: PLAYER_MENU_BLOCK, html, count=1)
    html = html.replace(PLAYER_GROUPS_OLD, PLAYER_GROUPS_NEW)
    # Ensure getRootPrefix() resolves `../` from `/outils/`
    html = html.replace(
        'if (/\\/(?:guides|dictionnaires|outils|dist|fiches)\\//.test(p)) return "../";',
        'if (/\\/(?:guides|dictionnaires|outils|dist|fiches)\\//.test(p)) return "../";',
    )
    # Inside `pf2e_sessions/outils/`, resolveMenuHref should use `../` for root/sessions and `./` for outils
    old_resolve = '''  function resolveMenuHref(item) {
    const standalone = isStandalonePage();
    if (standalone && item.standalone) return "./" + item.standalone;
    return getRootPrefix() + item.path;
  }'''
    new_resolve = '''  function resolveMenuHref(item) {
    if (item.standalone) return "./" + item.standalone;
    return "../" + item.path;
  }'''
    html = html.replace(old_resolve, new_resolve)
    return html


def sanitize_outil(dst_name: str, html: str) -> str:
    html = replace_core_menu(html)

    # Common standalone-to-outil link rewrites
    common_map = {
        "./dictionnaire_ascendances_standalone.html": "./dictionnaire_ascendances.html",
        "./dictionnaire_historiques_standalone.html": "./dictionnaire_historiques.html",
        "./constructeur_personnage_standalone.html": "./constructeur_personnage.html",
        "./guide_classes_subclasses_standalone.html": "./guide_classes.html",
        "./guide_traits_standalone.html": "./guide_traits.html",
        "./guide_stats_standalone.html": "./guide_stats.html",
        "../guides/guide_des_pf2e.html": "./guide_des.html",
        "./guide_des_pf2e.html": "./guide_des.html",
        "../fiches/fiche-type-expliquee.html": "./fiche_type_expliquee.html",
    }
    for old, new in common_map.items():
        html = html.replace(old, new)

    if dst_name == "guide_des.html":
        # Remove GM Dice Guide button and rename back link to Session Home
        html = html.replace(
            '<a class="btn" href="./guide_mj_jets_pf2e.html">${L("🎲 Guide MJ Jets", "🎲 GM Dice Guide")}</a>',
            '<a class="btn" href="./fiche_type_expliquee.html">${L("ⓘ Fiche Type", "ⓘ Template Sheet")}</a>',
        )
        html = html.replace(
            '${L("← Retour au Compendium", "← Back to Compendium")}',
            '${L("← Retour à la Session", "← Back to Session Home")}',
        )

    elif dst_name == "guide_strikers.html":
        # Map example striker sheets to our offline Human Lv 3 session sheets (or Character Builder for Monk)
        striker_map = {
            "../fiches/fiche-croqueacier.html": "../sessions/noble_disparu/equipes/equipe-01-classique/01-guerrier.html",
            "../fiches/groupes/groupe-01-classique/01-guerrier-thrain-iron-breaker.html": "../sessions/noble_disparu/equipes/equipe-03-chasseurs/02-guerrier.html",
            "../fiches/fiche-berserker.html": "../sessions/noble_disparu/equipes/equipe-01-classique/02-barbare.html",
            "../fiches/groupes/groupe-01-classique/02-barbare-rorek-steel-fangs.html": "../sessions/noble_disparu/equipes/equipe-02-frontiere/01-barbare.html",
            "../fiches/groupes/groupe-03-frontiere/03-roublard-kael-shadow-thread.html": "../sessions/noble_disparu/equipes/equipe-02-frontiere/03-roublard.html",
            "../fiches/groupes/groupe-04-compagnie-equilibree/02-roublard-brutus-kneecapper.html": "../sessions/noble_disparu/equipes/equipe-04-urbaine/02-roublard.html",
            "../fiches/groupes/groupe-04-compagnie-equilibree/05-moine-kaoru-tiger-claw.html": "./constructeur_personnage.html",
            "../fiches/groupes/groupe-02-mur-acier-foi/03-moine-tetsuo-unmoving-rock.html": "./guide_classes.html",
        }
        for old, new in striker_map.items():
            html = html.replace(old, new)
        html = html.replace("Croqueacier (Gobelin Niv. 3)", "Guerrier — Équipe Classique (Niv. 3)")
        html = html.replace("Croqueacier (Goblin Lv 3)", "Fighter — Classic Party (Lv 3)")
        html = html.replace("Thrain Iron-Breaker (Niv. 3)", "Guerrier — Équipe Chasseurs (Niv. 3)")
        html = html.replace("Thrain Iron-Breaker (Lv 3)", "Fighter — Hunters Party (Lv 3)")
        html = html.replace("Berserker (Gobelin Niv. 3)", "Barbare — Équipe Classique (Niv. 3)")
        html = html.replace("Berserker (Goblin Lv 3)", "Barbarian — Classic Party (Lv 3)")
        html = html.replace("Rorek Steel-Fangs (Niv. 3)", "Barbare — Équipe Frontière (Niv. 3)")
        html = html.replace("Rorek Steel-Fangs (Lv 3)", "Barbarian — Frontier Party (Lv 3)")
        html = html.replace("Kael Shadow-Thread (Niv. 3)", "Roublard — Équipe Frontière (Niv. 3)")
        html = html.replace("Kael Shadow-Thread (Lv 3)", "Rogue — Frontier Party (Lv 3)")
        html = html.replace("Brutus Kneecapper (Malfrat Niv. 3)", "Roublard — Escouade Urbaine (Niv. 3)")
        html = html.replace("Brutus Kneecapper (Ruffian Lv 3)", "Rogue — Urban Squad (Lv 3)")
        html = html.replace("Kaoru Tiger-Claw (Tigre Niv. 3)", "Créer un Moine (Constructeur)")
        html = html.replace("Kaoru Tiger-Claw (Tiger Lv 3)", "Build a Monk (Builder)")
        html = html.replace("Tetsuo Unmoving-Rock (Montagne Niv. 3)", "Dossier Moine (25 Classes)")
        html = html.replace("Tetsuo Unmoving-Rock (Mountain Lv 3)", "Monk Dossier (25 Classes)")

    elif dst_name == "fiche_type_expliquee.html":
        html = html.replace(
            '<a class="team-pill" href="./index.html">${L("Portail 62 Fiches", "62 Sheets Portal")}</a>',
            '<a class="team-pill" href="../sessions/noble_disparu/equipes_joueurs.html">${L("Équipes Session", "Session Parties")}</a>',
        )
        html = html.replace(
            '<a class="team-pill" href="../guides/guide_nouveau_mj_pf2e.html">${L("5 Piliers MJ ↗", "5 GM Pillars ↗")}</a>',
            '<a class="team-pill" href="./guide_des.html">${L("🎲 Guide des Dés", "🎲 Dice Guide")}</a>',
        )
        html = html.replace(
            '<a class="team-pill" href="../dictionnaires/dictionnaire_mj_pf2e.html">${L("Dictionnaire ↗", "Dictionary ↗")}</a>',
            '<a class="team-pill" href="./guide_stats.html">${L("📊 Guide des Stats", "📊 Stats Guide")}</a>',
        )

    elif dst_name == "guide_classes.html":
        # Redirect encyclopedia class deep-link to offline Character Builder
        html = html.replace(
            './ultimate_pathfinder_2e_encyclopedia_standalone.html#class-${c.id}',
            './constructeur_personnage.html',
        )

    elif dst_name == "guide_traits.html":
        # Remove bestiary spoiler links and point action links to our offline Session Hub 3-Actions cheat sheet
        html = html.replace(
            './ultimate_pathfinder_2e_encyclopedia_standalone.html#actions-map',
            '../index.html#memo-actions',
        )
        html = re.sub(
            r'<a href="\./guide_bestiary_standalone\.html#bg-creature-\$\{c\.id\}"([^>]*)>([^<]*)</a>',
            r'<span\1>\2</span>',
            html,
        )

    return html


def sanitize_equipes_portal(html: str) -> str:
    """Make equipes_joueurs.html 100% self-contained inside pf2e_sessions/sessions/noble_disparu/."""
    replacements = {
        "../../../pf2e_compendium/guides/guide_des_pf2e.html": "../../outils/guide_des.html",
        "../../../pf2e_compendium/fiches/fiche-type-expliquee.html": "../../outils/fiche_type_expliquee.html",
        "../../../pf2e_compendium/index.html": "../../index.html",
        "../../guides/guide_des_pf2e.html": "../../outils/guide_des.html",
        "../../fiches/fiche-type-expliquee.html": "../../outils/fiche_type_expliquee.html",
        '<span>${en ? "📚 Compendium" : "📚 Compendium"}</span>': '<span>${en ? "🛠 Character Builder" : "🛠 Constructeur PJ"}</span>',
        'href="../../index.html"><span>${en ? "🛠 Character Builder" : "🛠 Constructeur PJ"}</span>': 'href="../../outils/constructeur_personnage.html"><span>${en ? "🛠 Character Builder" : "🛠 Constructeur PJ"}</span>',
        '<span>${en ? "🏠 Sessions Home" : "🏠 Accueil Sessions"}</span>': '<span>${en ? "🏠 Player Session Home" : "🏠 Accueil Session"}</span>',
        '${en ? "← Back to Sessions Home" : "← Retour à l\'accueil"}': '${en ? "← Back to Player Session Home" : "← Retour au Portail Session"}',
        '${en ? "← Back to Compendium Home" : "← Retour à l\'accueil"}': '${en ? "← Back to Player Session Home" : "← Retour au Portail Session"}',
    }
    for old, new in replacements.items():
        html = html.replace(old, new)
    # Clean up duplicate label if Compendium link got pointed to index.html
    html = html.replace(
        '<a class="nav-drop-link" href="../../index.html"><span>${en ? "🛠 Character Builder" : "🛠 Constructeur PJ"}</span><span>↗</span></a>',
        '<a class="nav-drop-link" href="../../outils/constructeur_personnage.html"><span>${en ? "🛠 Character Builder" : "🛠 Constructeur PJ"}</span><span>↗</span></a>',
    )
    return html


def sanitize_player_sheet(html: str) -> str:
    """Make each Lv 3 Human player sheet 100% self-contained inside pf2e_sessions/sessions/noble_disparu/equipes/<slug>/."""
    # 4 levels deep: sessions/noble_disparu/equipes/<slug>/<file>.html -> ../../../../ is repo root
    html = html.replace("const ROOT_PREFIX = '../../../../../pf2e_compendium/';", "const ROOT_PREFIX = '../../../../';")
    html = html.replace("const ROOT_PREFIX = '../../../../';", "const ROOT_PREFIX = '../../../../';")

    # Map popup local links to offline player guides/cheat sheets
    local_map = {
        '"local": "guide_traits_pf2e.html"': '"local": "outils/guide_traits.html"',
        '"local": "guide_nouveau_mj_pf2e.html#conditions-saves"': '"local": "index.html#memo-conditions"',
        '"local": "guide_nouveau_mj_pf2e.html#soins-mort"': '"local": "index.html#memo-soins"',
        '"local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions"': '"local": "index.html#memo-conditions"',
        '"local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills"': '"local": "outils/guide_stats.html"',
        '"local": "dictionnaire_mj_pf2e.html"': '"local": "outils/guide_stats.html"',
    }
    for old, new in local_map.items():
        html = html.replace(old, new)

    # Replace secondary GM Dictionary popup button with Player Quick-Ref link
    html = html.replace(
        "links.push('<a class=\"btn\" href=\"' + ROOT_PREFIX + 'dictionnaire_mj_pf2e.html\" target=\"_blank\" rel=\"noopener\">' + (isEn ? 'GM Dictionary ↗' : 'Dictionnaire du Maître du Jeu ↗') + '</a>');",
        "links.push('<a class=\"btn\" href=\"' + ROOT_PREFIX + 'index.html#memo-regles\" target=\"_blank\" rel=\"noopener\">' + (isEn ? 'Player Cheat Sheet ↗' : 'Aide-Mémoire Joueur ↗') + '</a>');",
    )

    # Topbar dropdown links (4 levels up to pf2e_sessions root)
    nav_replacements = {
        '<div class="nav-drop-group">Compendium</div>': '<div class="nav-drop-group">${L("Aides de Session", "Session Aids")}</div>',
        'href="../../../../../pf2e_compendium/guides/guide_des_pf2e.html"': 'href="../../../../outils/guide_des.html"',
        'href="../../../../guides/guide_des_pf2e.html"': 'href="../../../../outils/guide_des.html"',
        'href="../../../../../pf2e_compendium/fiches/fiche-type-expliquee.html"': 'href="../../../../outils/fiche_type_expliquee.html"',
        'href="../../../../fiches/fiche-type-expliquee.html"': 'href="../../../../outils/fiche_type_expliquee.html"',
        '<a class="nav-drop-link" href="../../../../../pf2e_compendium/index.html"><span>${L("📚 Compendium", "📚 Compendium")}</span><span>↗</span></a>': '<a class="nav-drop-link" href="../../../../outils/guide_stats.html"><span>${L("📊 Guide des Stats", "📊 Stats Guide")}</span><span>↗</span></a>',
        '<a class="nav-drop-link" href="../../../../index.html"><span>${L("📚 Compendium", "📚 Compendium")}</span><span>↗</span></a>': '<a class="nav-drop-link" href="../../../../outils/guide_stats.html"><span>${L("📊 Guide des Stats", "📊 Stats Guide")}</span><span>↗</span></a>',
        '<a class="nav-drop-link" href="../../../../index.html"><span>${L("🏠 Sessions MJ", "🏠 GM Sessions")}</span><span>↗</span></a>': '<a class="nav-drop-link" href="../../../../index.html"><span>${L("🏠 Accueil Session", "🏠 Session Home")}</span><span>↗</span></a>',
    }
    for old, new in nav_replacements.items():
        html = html.replace(old, new)

    return html


def audit_target(target_dir: str) -> int:
    """Audit all HTML/JS files in pf2e_sessions for broken links, external CDNs, and GM spoilers."""
    errors = []
    forbidden_tokens = [
        "pf2e_compendium",
        "scenario_noble_disparu",
        "boss_solar_agonisant",
        "fiches_pnj_oneshot",
        "memo_tour_mj",
        "ascendance_thymeens",
        "scenario_delicieux_festin",
        "boss_sanglier_thymeen",
        "fiches_pnj_festin",
        "guide_complet_mj",
        "guide_nouveau_mj",
        "guide_mj_jets",
        "guide_bestiary",
        "dictionnaire_mj",
        "bibliotheque_oneshots",
        "ultimate_pathfinder_2e_encyclopedia",
    ]
    cdn_re = re.compile(r'<(?:script|link)\b[^>]+(?:src|href)=["\']https?://', re.IGNORECASE)
    href_re = re.compile(r'(?:href|src)=["\']([^"\']+)["\']')

    html_files = []
    for root, dirs, files in os.walk(target_dir):
        dirs[:] = [d for d in dirs if d != ".git"]
        for fn in sorted(files):
            if fn.endswith(".html"):
                html_files.append(os.path.join(root, fn))

    for fpath in html_files:
        rel = os.path.relpath(fpath, target_dir)
        txt = open(fpath, encoding="utf-8").read()

        # 1. Check external CDNs
        if cdn_re.search(txt):
            errors.append(f"[CDN] {rel} has an external <script>/<link> tag")

        # 2. Check forbidden GM/spoiler tokens
        for tok in forbidden_tokens:
            if tok in txt:
                errors.append(f"[SPOIL/GM] {rel} still references '{tok}'")

        # 3. Check relative links
        for m in href_re.finditer(txt):
            raw = m.group(1).strip()
            if not raw or raw.startswith(("http://", "https://", "data:", "mailto:", "#", "${")):
                continue
            if "${" in raw:
                continue
            clean = raw.split("#", 1)[0].split("?", 1)[0]
            if not clean:
                continue
            resolved = os.path.normpath(os.path.join(os.path.dirname(fpath), clean))
            if not os.path.exists(resolved):
                errors.append(f"[BROKEN LINK] {rel} -> {raw} (resolved: {os.path.relpath(resolved, target_dir)})")

    # 4. Check JS syntax with node --check if node is installed
    js_path = os.path.join(target_dir, "data", "sessions.js")
    if os.path.exists(js_path) and shutil.which("node"):
        res = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
        if res.returncode != 0:
            errors.append(f"[JS SYNTAX] data/sessions.js: {res.stderr.strip()}")

    print(f"Audited {len(html_files)} HTML files in {target_dir}.")
    if errors:
        print(f"FOUND {len(errors)} ISSUE(S):")
        for e in errors[:40]:
            print("  -", e)
        return 1
    print("ALL CHECKS PASSED: 0 broken links, 0 external CDNs, 0 GM/spoiler references!")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync player-only offline assets to pf2e_sessions.")
    parser.add_argument("--target", default=DEFAULT_TARGET, help="Path to pf2e_sessions repo")
    parser.add_argument("--audit-only", action="store_true", help="Run audit without copying files")
    args = parser.parse_args()

    target = os.path.abspath(args.target)
    if not os.path.isdir(target):
        print(f"ERROR: Target directory does not exist: {target}", file=sys.stderr)
        return 1

    if not args.audit_only:
        outils_dir = os.path.join(target, "outils")
        os.makedirs(outils_dir, exist_ok=True)

        # 1. Sync 9 standalone player tools/guides
        outil_sources = [
            ("guides/guide_des_pf2e.html", "guide_des.html"),
            ("dist/guide_stats_standalone.html", "guide_stats.html"),
            ("guides/guide_strikers_pf2e.html", "guide_strikers.html"),
            ("fiches/fiche-type-expliquee.html", "fiche_type_expliquee.html"),
            ("dist/constructeur_personnage_standalone.html", "constructeur_personnage.html"),
            ("dist/dictionnaire_ascendances_standalone.html", "dictionnaire_ascendances.html"),
            ("dist/dictionnaire_historiques_standalone.html", "dictionnaire_historiques.html"),
            ("dist/guide_classes_subclasses_standalone.html", "guide_classes.html"),
            ("dist/guide_traits_standalone.html", "guide_traits.html"),
        ]
        for src_rel, dst_name in outil_sources:
            src_path = os.path.join(COMPENDIUM_DIR, src_rel)
            if not os.path.exists(src_path):
                print(f"ERROR: Missing source file: {src_path}", file=sys.stderr)
                return 1
            raw = open(src_path, encoding="utf-8").read()
            cleaned = sanitize_outil(dst_name, raw)
            dst_path = os.path.join(outils_dir, dst_name)
            with open(dst_path, "w", encoding="utf-8") as f:
                f.write(cleaned)
            print(f"  ✓ outils/{dst_name}")

        # 2. Sync spoiler-free player parties & 23 sheets for noble_disparu
        src_oneshot = os.path.join(COMPENDIUM_DIR, "oneshots", "noble_disparu")
        dst_oneshot = os.path.join(target, "sessions", "noble_disparu")
        os.makedirs(dst_oneshot, exist_ok=True)

        portal_src = os.path.join(src_oneshot, "equipes_joueurs.html")
        portal_dst = os.path.join(dst_oneshot, "equipes_joueurs.html")
        with open(portal_dst, "w", encoding="utf-8") as f:
            f.write(sanitize_equipes_portal(open(portal_src, encoding="utf-8").read()))
        print("  ✓ sessions/noble_disparu/equipes_joueurs.html")

        src_equipes = os.path.join(src_oneshot, "equipes")
        dst_equipes = os.path.join(dst_oneshot, "equipes")
        if os.path.isdir(dst_equipes):
            shutil.rmtree(dst_equipes)
        sheet_count = 0
        for root, _, files in os.walk(src_equipes):
            rel_sub = os.path.relpath(root, src_equipes)
            out_sub = os.path.join(dst_equipes, rel_sub) if rel_sub != "." else dst_equipes
            os.makedirs(out_sub, exist_ok=True)
            for fn in sorted(files):
                if not fn.endswith(".html"):
                    continue
                raw = open(os.path.join(root, fn), encoding="utf-8").read()
                with open(os.path.join(out_sub, fn), "w", encoding="utf-8") as f:
                    f.write(sanitize_player_sheet(raw))
                sheet_count += 1
        print(f"  ✓ sessions/noble_disparu/equipes/ ({sheet_count} player sheets)")

        # 3. Sync spoiler-free player portal & 6 Level-1 villager sheets for delicieux_festin
        src_festin = os.path.join(COMPENDIUM_DIR, "oneshots", "delicieux_festin")
        if os.path.isdir(src_festin):
            dst_festin = os.path.join(target, "sessions", "delicieux_festin")
            os.makedirs(dst_festin, exist_ok=True)
            f_portal = open(os.path.join(src_festin, "equipes_joueurs.html"), encoding="utf-8").read()
            f_portal = sanitize_equipes_portal(f_portal)
            with open(os.path.join(dst_festin, "equipes_joueurs.html"), "w", encoding="utf-8") as f:
                f.write(f_portal)
            print("  ✓ sessions/delicieux_festin/equipes_joueurs.html")

            src_chars = os.path.join(src_festin, "personnages")
            dst_chars = os.path.join(dst_festin, "personnages")
            if os.path.isdir(dst_chars):
                shutil.rmtree(dst_chars)
            os.makedirs(dst_chars, exist_ok=True)
            f_count = 0
            for fn in sorted(os.listdir(src_chars)):
                if not fn.endswith(".html"):
                    continue
                raw = open(os.path.join(src_chars, fn), encoding="utf-8").read()
                # 3 levels deep: sessions/delicieux_festin/personnages/<file>.html -> ../../../ is repo root
                raw = sanitize_player_sheet(raw)
                raw = raw.replace("const ROOT_PREFIX = '../../../';", "const ROOT_PREFIX = '../../../';")
                raw = raw.replace('href="../../../guides/guide_des_pf2e.html"', 'href="../../../outils/guide_des.html"')
                raw = raw.replace('href="../../../fiches/fiche-type-expliquee.html"', 'href="../../../outils/fiche_type_expliquee.html"')
                with open(os.path.join(dst_chars, fn), "w", encoding="utf-8") as f:
                    f.write(raw)
                f_count += 1
            print(f"  ✓ sessions/delicieux_festin/personnages/ ({f_count} Lv 1 villager sheets)")

    return audit_target(target)


if __name__ == "__main__":
    raise SystemExit(main())
