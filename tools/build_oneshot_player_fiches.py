#!/usr/bin/env python3
"""
Generator for the 5 Human-Only Level-3 Player Parties (23 standalone sheets)
for the One-Shot "Le Second Prince Disparu":
  - Output sheets: oneshot_noble_disparu/equipes/<party-slug>/<idx>-<class-slug>.html
  - Output player portal: oneshot_noble_disparu/equipes_joueurs.html (100% spoiler-free)

Design requirements:
  - ALL characters are strictly Human (Versatile Heritage, 8 Ancestry HP, 25 ft base Speed,
    recalculated PF2e Remaster HP, Human ancestry feats).
  - Descriptions are strictly limited to the CLASS (no pre-written character names, bios,
    or preset backgrounds).
  - Character name field is blank & fillable with a Human fantasy random name generator button (🎲).
  - Full FR <-> EN bilingual toggle synced via localStorage["pf2e-lang"], Dual Theme (pf2e-theme),
    clickable P2 home link, and clickable PF2e reference popups.
"""
import copy
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pf2e_ref_fr import REF_DATA, REF_MODAL_CSS, build_ref_modal_js
from pf2e_spells_lv3 import build_spellbook_for
from oneshot_abilities_i18n import FEATS_I18N, SKILL_FR_RICH, SKILL_EN_RICH
from build_party_fiches import (
    CLASS_FR, CLASS_ACCENTS, ROLE_FR, ROLE_EN,
    TRADITION_FR, SHEET_TEMPLATE, load_lv3_builds, infer_resources, enrich_feats
)

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ONESHOT_DIR = os.environ.get(
    "PF2E_ONESHOT_DIR",
    os.path.normpath(os.path.join(BASE, "..", "pf2e_sessions", "oneshots", "noble_disparu")),
)
EQUIPES_DIR = os.path.join(ONESHOT_DIR, "equipes")

CLASS_DESC_FR = {
    "Fighter": "Maître des armes et de la précision martiale (+2 au toucher par rapport aux autres classes), capable de frapper fort et de contrôler la ligne de front.",
    "Barbarian": "Combattant de mêlée animé par la Rage, infligeant de très lourds dégâts bruts tout en encaissant grâce à une réserve de PV élevée.",
    "Cleric": "Lanceur de sorts divin préparé et pilier de survie du groupe grâce à sa Fontaine de soins, ses bénédictions et sa magie protectrice.",
    "Ranger": "Pisteur et chasseur tactique capable de désigner une Proie pour exceller à distance, à deux armes ou en survie/exploration.",
    "Bard": "Lanceur de sorts occulte spontané qui renforce tout le groupe grâce à ses chants de composition (+1 attaque/dégâts) et contrôle l'esprit ennemi.",
    "Rogue": "Spécialiste des compétences, de la discrétion et de l'Attaque sournoise contre les ennemis pris par surprise ou encerclés.",
    "Sorcerer": "Lanceur de sorts spontané à la magie innée flexible, capable de lancer de nombreux sorts par jour selon son lignage magique.",
    "Druid": "Lanceur de sorts primal préparé mêlant magie élémentaire, soins naturels et grande polyvalence tactique.",
    "Swashbuckler": "Duelliste agile et flamboyant qui accumule du Panache par ses acrobaties ou provocations pour déclencher des coups de grâce dévastateurs.",
    "Gunslinger": "Tireur d'élite à la précision exceptionnelle (+2 au toucher avec armes à feu/arbalètes), spécialisé dans les coups critiques à distance.",
    "Animist": "Lanceur de sorts divin lié à des esprits d'apparitions qu'il harmonise chaque matin pour alterner soins, magie élémentaire et soutien.",
    "Psychic": "Lanceur de sorts occulte spécialisé dans les tours de magie amplifiés et la Libération psychique pour des pics de dégâts mentaux.",
    "Summoner": "Duo tactique composé d'un lanceur de sorts et de son Eidolon partageant les mêmes PV et des actions coordonnées sur le terrain.",
    "Thaumaturge": "Chasseur ésotérique qui identifie et exploite les faiblesses cachées de ses ennemis grâce à ses instruments mystiques et sa connaissance occulte."
}

CLASS_DESC_EN = {
    "Fighter": "Master of weapons and martial accuracy (+2 to hit over other classes), excelling at consistent strikes, crits, and frontline control.",
    "Barbarian": "Ferocious melee warrior fueled by Rage, trading a sliver of defense for massive raw damage and the highest Hit Point pool.",
    "Cleric": "Prepared divine spellcaster and survival anchor of the party, powered by Healing Font, protective wards, and divine blessings.",
    "Ranger": "Tactical hunter and wilderness tracker who marks Prey to dominate at range, with twin weapons, or in exploration.",
    "Bard": "Spontaneous occult caster who empowers the entire squad through composition cantrips (+1 attack/damage) and mind-bending spells.",
    "Rogue": "Unmatched skill expert specializing in stealth, precision Sneak Attack against Off-Guard targets, and disarming hazards.",
    "Sorcerer": "Spontaneous caster wielding innate bloodline magic with generous daily spell slots and on-the-fly flexibility.",
    "Druid": "Prepared primal caster blending elemental blasts, natural healing, and strong outdoor versatility.",
    "Swashbuckler": "Dashing, agile duelist who builds Panache through acrobatics and bravado to unleash flashy Finisher strikes.",
    "Gunslinger": "Sharpshooter with elite firearm/crossbow accuracy (+2 to hit), built to land devastating ranged critical hits.",
    "Animist": "Divine spellcaster attuning to spirit apparitions each day to shift smoothly between healing, blasting, and support.",
    "Psychic": "Occult caster focused on Amped cantrips and Unleash Psyche for high-impact bursts of mental and telekinetic power.",
    "Summoner": "Tactical duo pairing a spellcaster with a bonded Eidolon sharing Hit Points and coordinated actions across the battlefield.",
    "Thaumaturge": "Esoteric monster hunter who exposes and exploits hidden creature weaknesses with mystical implements and lore."
}

CLASS_SLUG = {
    "Fighter": "guerrier", "Barbarian": "barbare", "Cleric": "pretre",
    "Ranger": "rodeur", "Bard": "barde", "Rogue": "roublard",
    "Sorcerer": "ensorceleur", "Druid": "druide", "Swashbuckler": "bretteur",
    "Gunslinger": "pistolero", "Animist": "animiste", "Psychic": "psychique",
    "Summoner": "invocateur", "Thaumaturge": "thaumaturge"
}

ONESHOT_PARTIES = [
    {
        "num": 1, "slug": "equipe-01-classique", "diff": "facile",
        "diffLabel": "🟢 Facile", "diffLabelEn": "🟢 Easy",
        "title": "Équipe #1 — Classique", "titleEn": "Party #1 — Classic",
        "sizeLabel": "4–5 joueurs", "sizeLabelEn": "4–5 players",
        "synergy": "Guerrier, Barbare, Prêtre, Rôdeur (+ Barde en 5e).",
        "synergyEn": "Fighter, Barbarian, Cleric, Ranger (+ Bard as 5th).",
        "members": [
            ("fighter-1", False), ("barbarian-1", False), ("cleric-1", False),
            ("ranger-1", False), ("bard-1", True)
        ]
    },
    {
        "num": 2, "slug": "equipe-02-frontiere", "diff": "facile",
        "diffLabel": "🟢 Facile", "diffLabelEn": "🟢 Easy",
        "title": "Équipe #2 — Éclaireurs", "titleEn": "Party #2 — Scouts",
        "sizeLabel": "4–5 joueurs", "sizeLabelEn": "4–5 players",
        "synergy": "Barbare, Rôdeur, Roublard, Prêtre (+ Ensorceleur en 5e).",
        "synergyEn": "Barbarian, Ranger, Rogue, Cleric (+ Sorcerer as 5th).",
        "members": [
            ("barbarian-2", False), ("ranger-2", False), ("rogue-1", False),
            ("cleric-2", False), ("sorcerer-1", True)
        ]
    },
    {
        "num": 3, "slug": "equipe-03-chasseurs", "diff": "intermediaire",
        "diffLabel": "🟡 Intermédiaire", "diffLabelEn": "🟡 Intermediate",
        "title": "Équipe #3 — Chasseurs", "titleEn": "Party #3 — Hunters",
        "sizeLabel": "4 joueurs", "sizeLabelEn": "4 players",
        "synergy": "Rôdeur, Guerrier, Druide, Barde.",
        "synergyEn": "Ranger, Fighter, Druid, Bard.",
        "members": [
            ("ranger-3", False), ("fighter-3", False), ("druid-1", False), ("bard-2", False)
        ]
    },
    {
        "num": 4, "slug": "equipe-04-urbaine", "diff": "intermediaire",
        "diffLabel": "🟡 Intermédiaire", "diffLabelEn": "🟡 Intermediate",
        "title": "Équipe #4 — Urbaine", "titleEn": "Party #4 — Urban",
        "sizeLabel": "4–5 joueurs", "sizeLabelEn": "4–5 players",
        "synergy": "Bretteur, Roublard, Pistolero, Barde (+ Prêtre en 5e).",
        "synergyEn": "Swashbuckler, Rogue, Gunslinger, Bard (+ Cleric as 5th).",
        "members": [
            ("swashbuckler-1", False), ("rogue-2", False), ("gunslinger-1", False),
            ("bard-3", False), ("cleric-1", True)
        ]
    },
    {
        "num": 5, "slug": "equipe-05-occultistes", "diff": "difficile",
        "diffLabel": "🔴 Difficile", "diffLabelEn": "🔴 Hard",
        "title": "Équipe #5 — Occultistes", "titleEn": "Party #5 — Occultists",
        "sizeLabel": "4 joueurs", "sizeLabelEn": "4 players",
        "synergy": "Animiste, Psychique, Invocateur, Thaumaturge.",
        "synergyEn": "Animist, Psychic, Summoner, Thaumaturge.",
        "members": [
            ("animist-1", False), ("psychic-1", False), ("summoner-1", False), ("thaumaturge-3", False)
        ]
    }
]

NON_HUMAN_KEYWORDS = (
    "dwarf", "dwarven", "elf", "elven", "orc", "gnome", "goblin",
    "halfling", "leshy", "fey-touched", "charhide", "badlands",
    "hold-scarred", "wildwood", "ancient elf", "woodland", "gutsy", "unburdened iron",
    "nimble elf", "ancestral longevity", "orc ferocity", "keen eyes", "distracting shadows"
)


# Exact 9-boost, 0-flaw Human attribute spreads for builds converted from non-Human ancestries with a -1 flaw
HUMAN_ATTR_OVERRIDES = {
    "fighter-1":     {"Str": "+4", "Dex": "+0", "Con": "+3", "Int": "+0", "Wis": "+2", "Cha": "+0"},
    "cleric-1":      {"Str": "+0", "Dex": "+2", "Con": "+2", "Int": "+0", "Wis": "+4", "Cha": "+1"},
    "bard-1":        {"Str": "+0", "Dex": "+3", "Con": "+2", "Int": "+0", "Wis": "+0", "Cha": "+4"},
    "cleric-2":      {"Str": "+3", "Dex": "+1", "Con": "+1", "Int": "+0", "Wis": "+4", "Cha": "+0"},
    "druid-1":       {"Str": "+0", "Dex": "+2", "Con": "+3", "Int": "+0", "Wis": "+4", "Cha": "+0"},
    "summoner-1":    {"Str": "+0", "Dex": "+2", "Con": "+3", "Int": "+0", "Wis": "+0", "Cha": "+4"},
    "thaumaturge-3": {"Str": "+0", "Dex": "+3", "Con": "+2", "Int": "+0", "Wis": "+0", "Cha": "+4"},
}

SKILL_ATTR_MAP = {
    "Acrobatics": "Dex", "Arcana": "Int", "Athletics": "Str", "Crafting": "Int",
    "Deception": "Cha", "Diplomacy": "Cha", "Intimidation": "Cha", "Medicine": "Wis",
    "Nature": "Wis", "Occultism": "Int", "Performance": "Cha", "Religion": "Wis",
    "Society": "Int", "Stealth": "Dex", "Survival": "Wis", "Thievery": "Dex",
    "Esoteric Lore": "Cha", "Bardic Lore": "Int", "Warfare Lore": "Int", "Academia Lore": "Int"
}
PROF_MOD = {"T": 5, "E": 7, "M": 9}


def parse_mod(s):
    return int(str(s).replace("−", "-").replace("+", "").strip())


def fmt_mod(n):
    return f"+{n}" if n >= 0 else str(n)


def humanize_build(raw_b, class_hp):
    b = copy.deepcopy(raw_b)
    bid = b["id"]
    cn = b["className"]

    # 1. Remove any non-Human -1 flaw so every Human has strictly 9 boosts, 0 flaws
    if bid in HUMAN_ATTR_OVERRIDES:
        b["attrs"] = dict(HUMAN_ATTR_OVERRIDES[bid])

    attrs = {k: parse_mod(v) for k, v in b["attrs"].items()}
    con = attrs["Con"]
    wis = attrs["Wis"]
    dex = attrs["Dex"]

    feats_joined = " ".join(
        (f.get("label", "") or f.get("name", "") if isinstance(f, dict) else str(f)) for f in b.get("feats", [])
    ).lower()
    has_tough = "toughness" in feats_joined
    has_fleet = "fleet" in feats_joined or "fleet" in str(b.get("speed", "")).lower()

    # 2. Exact PF2e Remaster Human Level-3 HP: 8 Human + 3*(classHp + Con) + (3 if Toughness)
    hp_num = 8 + 3 * (class_hp + con) + (3 if has_tough else 0)
    b["ancestry"] = "Human (Versatile)"
    b["ancestryFr"] = "Humain (Polyvalent)"
    b["hpNum"] = hp_num
    b["hp"] = f"{hp_num} HP"
    b["hpFormula"] = f"8 Human + 3×({class_hp} Cl. + {con} Con)" + (" + 3 Toughness" if has_tough else "")

    # 3. Recalculate Perception & Saves deterministically from Humanized attributes
    perc_rk = "E" if "+ E +7" in str(b.get("percFormula", "")) else "T"
    perc_val = wis + PROF_MOD[perc_rk]
    has_ii = "Incr. Init." in str(b.get("percFormula", ""))
    b["perc"] = fmt_mod(perc_val)
    b["percFormula"] = f"Wis {fmt_mod(wis)} + {perc_rk} +{PROF_MOD[perc_rk]}" + (f" (Init {fmt_mod(perc_val + 2)} w/ Incr. Init.)" if has_ii else "")
    b["_percFormulaFr"] = f"Sag {fmt_mod(wis)} + {'E' if perc_rk == 'E' else 'Q'} +{PROF_MOD[perc_rk]}" + (f" (Init {fmt_mod(perc_val + 2)} avec Init. inc.)" if has_ii else "")

    sv_notes_en = []
    sv_notes_fr = []
    for svk, atk, fr_sv, fr_at in [("Fort", "Con", "Vig", "Con"), ("Ref", "Dex", "Réf", "Dex"), ("Will", "Wis", "Vol", "Sag")]:
        rk = b["saves"][svk]["rank"]
        val_sv = attrs[atk] + PROF_MOD[rk]
        b["saves"][svk] = {"val": fmt_mod(val_sv), "rank": rk}
        sv_notes_en.append(f"{svk} ({atk} {fmt_mod(attrs[atk])} + {rk} +{PROF_MOD[rk]})")
        sv_notes_fr.append(f"{fr_sv} ({fr_at} {fmt_mod(attrs[atk])} + {'E' if rk == 'E' else 'Q'} +{PROF_MOD[rk]})")
    b["savesNote"] = ", ".join(sv_notes_en)
    b["_savesNoteFr"] = ", ".join(sv_notes_fr)

    # 4. Recalculate Skills from Humanized attributes (0 illegal item bonuses)
    for sk in b.get("skills", []):
        base_sn = sk["name"].split(" (")[0]
        sk["item"] = 0
        if base_sn in SKILL_ATTR_MAP:
            sk["mod"] = fmt_mod(attrs[SKILL_ATTR_MAP[base_sn]] + PROF_MOD[sk["rank"]])

    # 5. Fix Whip / melee damage if Str changed from -1 to +0
    if attrs["Str"] >= 0:
        for a in b.get("attacks", []):
            a["dmg"] = str(a["dmg"]).replace("1d4-1", "1d4").replace("1d4−1", "1d4")

    # 6. Exact PF2e Remaster Human base speed: 25 ft
    old_spd = str(b.get("speed", "25 ft"))
    if "panache" in old_spd.lower():
        b["speed"] = "25 ft (+10 ft Panache = 35 ft)"
    elif "eidolon" in old_spd.lower():
        b["speed"] = "25 ft (Eidolon 25 ft)"
    elif has_fleet:
        b["speed"] = "25 ft (30 ft Fleet)"
    else:
        b["speed"] = "25 ft"

    # Keep description strictly limited to the class; remove preset bio/background lore
    b["name"] = CLASS_FR.get(cn, cn)
    b["bg"] = "—"
    b["bio"] = CLASS_DESC_FR.get(cn, "")
    b["bioEn"] = CLASS_DESC_EN.get(cn, "")
    b["attrNote"] = f"9 boosts, 0 flaws (Human + Background + {cn} + 4 Free)"

    # Fix Ancestry source link -> Human (AoN Remaster ID=64)
    new_sources = []
    for src in b.get("sources", []):
        if isinstance(src, dict) and str(src.get("label", "")).lower().startswith("ancestry:"):
            new_sources.append({"label": "Ancestry: Human", "url": "https://2e.aonprd.com/Ancestries.aspx?ID=64"})
        else:
            new_sources.append(src)
    b["sources"] = new_sources

    # Replace any non-human ancestry feat with concrete Human ancestry feat & enrich every feat
    new_feats = []
    for f in b.get("feats", []):
        if isinstance(f, dict):
            fn = f.get("label", "") or f.get("name", "")
            fcat = str(f.get("cat", "") or f.get("type", "")).lower()
            if "ancestry" in fcat or any(kw in fn.lower() for kw in NON_HUMAN_KEYWORDS):
                entry = {
                    "label": "Natural Ambition (Human)",
                    "cat": "ancestry",
                    "url": "https://2e.aonprd.com/Feats.aspx?ID=4478"
                }
            else:
                entry = dict(f)
                entry["label"] = fn
        else:
            lbl = "Natural Ambition (Human)" if any(kw in str(f).lower() for kw in NON_HUMAN_KEYWORDS) else str(f)
            entry = {"label": lbl, "url": "https://2e.aonprd.com/Search.aspx?q=" + lbl.replace(" ", "+")}
        new_feats.append(entry)
    b["feats"] = enrich_feats(new_feats)
    return b


def customize_sheet_template(tpl):
    """Adapt the party sheet template for the One-Shot Human-only class sheets."""
    out = tpl
    # Adjust relative root paths: oneshot_noble_disparu/equipes/<slug>/<file>.html -> 3 levels deep to root, 2 levels to oneshot_noble_disparu/
    out = out.replace('href="../../index.html"', 'href="../../equipes_joueurs.html"')
    out = out.replace('${L("← Tous les Groupes", "← All Parties")}', '${L("← Équipes One-Shot", "← One-Shot Parties")}')
    # In hero-sub, strictly show Human ancestry + Class only (no Background, no Preset name)
    old_hero = '''              <p class="hero-sub">${en
                ? `Ancestry: <strong>${esc(B.ancestry)}</strong> • Background: <strong>${esc(B.bg)}</strong> • Party: <strong>${esc(PARTY.titleEn || PARTY.title)}</strong> <span class="no-print" style="color:var(--mute)">• Preset: ${esc(B.name)}</span>`
                : `Ascendance : <strong>${esc(BF("ancestry"))}</strong> • Historique : <strong>${esc(BF("bg"))}</strong> • Groupe : <strong>${esc(PARTY.title)}</strong> <span class="no-print" style="color:var(--mute)">• Modèle : ${esc(B.name)}</span>`}</p>
              <p class="hero-bio">${esc(BF("bio"))}</p>'''
    new_hero = '''              <p class="hero-sub">${en
                ? `Ancestry: <strong>Human</strong> • Class: <strong>${esc(B.className)} (${esc(B.subclass)})</strong> • <strong>${esc(PARTY.titleEn || PARTY.title)}</strong>`
                : `Ascendance : <strong>Humain</strong> • Classe : <strong>${esc(B.clsFr)} (${esc(BF("subclass"))})</strong> • <strong>${esc(PARTY.title)}</strong>`}</p>
              <p class="hero-bio">${esc(en ? (B.bioEn || B.bio || "") : (B.bio || ""))}</p>'''
    assert old_hero in out, "Could not locate hero-sub block in SHEET_TEMPLATE!"
    out = out.replace(old_hero, new_hero)

    # Simplify topbar & point cross-repo links to pf2e_sessions / pf2e_compendium
    css_anchor = '.btn-xs{font-size:11px; padding:4px 8px; border-radius:6px}'
    drop_css = css_anchor + '''
.nav-drop{position:relative; display:inline-block}
.nav-drop>summary{list-style:none; cursor:pointer}
.nav-drop>summary::-webkit-details-marker{display:none}
.nav-drop[open]>summary{border-color:var(--gold); background:var(--gold-soft); color:var(--gold-bright)}
.nav-drop-panel{
  position:absolute; left:0; top:calc(100% + 6px); min-width:225px; z-index:80;
  background:var(--card); border:1px solid var(--gold-border); border-radius:12px;
  padding:6px; box-shadow:0 16px 36px rgba(0,0,0,.42);
  display:flex; flex-direction:column; gap:3px;
}
.nav-drop-group{font-size:10px; font-weight:800; text-transform:uppercase; letter-spacing:.05em; color:var(--mute); padding:5px 8px 2px}
.nav-drop-link{
  display:flex; align-items:center; justify-content:space-between; gap:8px;
  padding:6px 9px; border-radius:8px; font-size:12px; font-weight:600;
  color:var(--ink); text-decoration:none;
}
.nav-drop-link:hover{background:var(--gold-soft); color:var(--gold-bright); text-decoration:none}
.nav-drop-link.is-current{background:var(--accent-soft); color:var(--on-accent); font-weight:700}'''
    assert css_anchor in out, "Could not locate .btn-xs CSS anchor in SHEET_TEMPLATE!"
    out = out.replace(css_anchor, drop_css, 1)

    old_hdr = '''      <header class="topbar no-print">
        <div class="topbar-in">
          <nav class="team-nav" aria-label="${L("Navigation du groupe", "Party navigation")}">
            <a class="team-pill hub" href="../../../index.html" title="${L("Retour à l'accueil", "Back to Home")}"><span class="p2-mini">P2</span>${L("Accueil", "Home")}</a>
            <a class="team-pill hub" href="../../equipes_joueurs.html">${L("← Équipes One-Shot", "← One-Shot Parties")}</a>
            <span class="stat-lbl" style="margin:0 4px">${esc(L(PARTY.diffLabel, PARTY.diffLabelEn || PARTY.diffLabel))} •</span>
            ${PARTY.members.map(m => `
              <a class="team-pill ${m.file === B.file ? "current" : ""}" href="./${m.file}" title="${esc(L(m.clsFr, m.clsEn || m.clsFr))}${m.optional ? L(" (5e joueur optionnel)", " (Optional 5th player)") : ""}">
                ${esc(m.shortName)}${m.optional ? L(" (5e joueur)", " (5th player)") : ""}
              </a>`).join("")}
          </nav>
          <div class="top-actions">
            <button type="button" class="btn" id="labelModeBtn" title="${L("Basculer entre mots complets et abréviations", "Toggle between full words and abbreviations")}">${getLabelMode() === "abbr" ? L("🔤 Mots complets", "🔤 Full Words") : L("🔤 Abréviations", "🔤 Abbreviations")}</button>
            <button type="button" class="btn" id="themeBtn">${themeLabel}</button>
            <button type="button" class="btn" id="langBtn" title="${en ? "Passer en français" : "Switch to English"}">${en ? "🌐 EN" : "🌐 FR"}</button>
            <button type="button" class="btn ${showAll ? "btn-gold" : ""}" id="toggleAllBtn">${showAll ? L("📑 Mode Onglets", "📑 Tabbed View") : L("📄 Tout afficher", "📄 Show All")}</button>
            <button type="button" class="btn btn-gold" id="printBtn">${L("🖨 Imprimer", "🖨 Print")}</button>
          </div>
        </div>
      </header>'''
    new_hdr = '''      <header class="topbar no-print">
        <div class="topbar-in">
          <nav class="team-nav" aria-label="${L("Navigation du groupe", "Party navigation")}">
            <a class="team-pill hub" href="../../equipes_joueurs.html" title="${L("Équipes One-Shot", "One-Shot Parties")}"><span class="p2-mini">P2</span>${L("Équipes", "Parties")}</a>
            <details class="nav-drop">
              <summary class="team-pill current">👥 ${esc(L(PARTY.title, PARTY.titleEn || PARTY.title))} ▾</summary>
              <div class="nav-drop-panel" role="menu">
                <div class="nav-drop-group">${esc(L(PARTY.diffLabel, PARTY.diffLabelEn || PARTY.diffLabel))}</div>
                ${PARTY.members.map(m => `
                  <a class="nav-drop-link ${m.file === B.file ? "is-current" : ""}" href="./${m.file}" title="${esc(L(m.clsFr, m.clsEn || m.clsFr))}${m.optional ? L(" (5e joueur optionnel)", " (Optional 5th player)") : ""}">
                    <span>${esc(m.shortName)}${m.optional ? L(" (5e)", " (5th)") : ""}</span>
                    <span>${m.file === B.file ? "●" : "↗"}</span>
                  </a>`).join("")}
                <div class="nav-drop-group">Compendium</div>
                <a class="nav-drop-link" href="../../../../../pf2e_compendium/guide_des_pf2e.html"><span>${L("🎲 Guide des Dés", "🎲 Dice Guide")}</span><span>↗</span></a>
                <a class="nav-drop-link" href="../../../../../pf2e_compendium/fiches/fiche-type-expliquee.html"><span>${L("ⓘ Lire une Fiche", "ⓘ Read a Sheet")}</span><span>↗</span></a>
                <a class="nav-drop-link" href="../../../../../pf2e_compendium/index.html"><span>${L("📚 Compendium", "📚 Compendium")}</span><span>↗</span></a>
                <a class="nav-drop-link" href="../../../../index.html"><span>${L("🏠 Sessions MJ", "🏠 GM Sessions")}</span><span>↗</span></a>
              </div>
            </details>
          </nav>
          <div class="top-actions">
            <button type="button" class="btn btn-xs" id="labelModeBtn" title="${L("Basculer entre mots complets et abréviations", "Toggle between full words and abbreviations")}">${getLabelMode() === "abbr" ? L("🔤 Complet", "🔤 Full") : L("🔤 Abrév.", "🔤 Abbr.")}</button>
            <button type="button" class="btn btn-xs" id="themeBtn">${themeLabel}</button>
            <button type="button" class="btn btn-xs" id="langBtn" title="${en ? "Passer en français" : "Switch to English"}">${en ? "🌐 EN" : "🌐 FR"}</button>
            <button type="button" class="btn btn-xs ${showAll ? "btn-gold" : ""}" id="toggleAllBtn">${showAll ? L("📑 Onglets", "📑 Tabs") : L("📄 Tout", "📄 All")}</button>
            <button type="button" class="btn btn-xs btn-gold" id="printBtn">${L("🖨 Impr.", "🖨 Print")}</button>
          </div>
        </div>
      </header>'''
    assert old_hdr in out, "Could not locate header block in SHEET_TEMPLATE!"
    out = out.replace(old_hdr, new_hdr, 1)

    print_bind = '    if (printBtn) printBtn.addEventListener("click", () => window.print());'
    nav_bind = print_bind + '''
    if (!window._navDropBound) {
      window._navDropBound = true;
      document.addEventListener("click", (e) => { document.querySelectorAll(".nav-drop[open]").forEach(d => { if (!d.contains(e.target)) d.removeAttribute("open"); }); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll(".nav-drop[open]").forEach(d => d.removeAttribute("open")); });
    }'''
    assert print_bind in out, "Could not locate printBtn binding in SHEET_TEMPLATE!"
    out = out.replace(print_bind, nav_bind, 1)
    return out


PORTAL_HTML = """<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Équipes Prêtes à Jouer (Humains) — One-Shot (Pathfinder 2e Remaster)</title>
<style>
:root{
  color-scheme:light;
  --bg:#f4eee3; --bg-deep:#ebe3d4; --card:#fdfbf6; --card-alt:#f8f3e9;
  --topbar-bg:rgba(235,227,212,.95);
  --border:#d4c7b2; --ink:#26211c; --ink-strong:#14100d; --ink-soft:#3f372e; --mute:#665c4e;
  --gold:#8c2323; --gold-bright:#a82a2a; --gold-soft:rgba(140,35,35,.10); --gold-border:rgba(140,35,35,.38);
  --shadow:0 4px 16px rgba(48,36,20,.08),0 1px 3px rgba(48,36,20,.06);
}
html[data-theme="dark"]{
  color-scheme:dark;
  --bg:#121418; --bg-deep:#0d0f13; --card:#1a1e25; --card-alt:#15181e;
  --topbar-bg:rgba(13,15,19,.95);
  --border:#303845; --ink:#e2e7ee; --ink-strong:#f8fafc; --ink-soft:#cbd5e1; --mute:#9aa3af;
  --gold:#d89a58; --gold-bright:#ebb270; --gold-soft:rgba(216,154,88,.15); --gold-border:rgba(216,154,88,.48);
  --shadow:0 16px 36px rgba(0,0,0,.32);
}
*{box-sizing:border-box}
body{
  margin:0; background:var(--bg); color:var(--ink);
  font:15px/1.55 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  transition:background-color .2s ease, color .2s ease;
}
.topbar{
  position:sticky; top:0; z-index:40; background:var(--topbar-bg);
  backdrop-filter:blur(8px); border-bottom:1px solid var(--border);
}
.topbar-in{
  max-width:1120px; margin:0 auto; padding:10px 16px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;
}
.brand{display:inline-flex; align-items:center; gap:9px; font-family:Cinzel,Georgia,serif; font-weight:800; color:var(--gold); font-size:15.5px; text-decoration:none; transition:opacity .15s}
.brand:hover{opacity:.88; color:var(--gold-bright)}
.logo-p2{width:30px; height:30px; border-radius:8px; flex-shrink:0; background:#8c2323; border:1.5px solid #d89a58; color:#fdfbf6; display:inline-flex; align-items:center; justify-content:center; font-family:Cinzel,Georgia,serif; font-weight:800; font-size:13.5px}
.top-actions{display:flex; flex-wrap:wrap; gap:6px; align-items:center}

.btn{
  font:600 12px/1.2 inherit; padding:6px 12px; border-radius:8px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; text-decoration:none; display:inline-flex; align-items:center; gap:5px;
}
.btn:hover{border-color:var(--gold); color:var(--gold-bright)}
.btn-gold,.btn.active{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright); font-weight:700}
.btn-xs{font-size:11px; padding:4px 8px; border-radius:6px}
.nav-drop{position:relative; display:inline-block}
.nav-drop>summary{list-style:none; cursor:pointer}
.nav-drop>summary::-webkit-details-marker{display:none}
.nav-drop[open]>summary{border-color:var(--gold); background:var(--gold-soft); color:var(--gold-bright)}
.nav-drop-panel{
  position:absolute; right:0; top:calc(100% + 6px); min-width:225px; z-index:80;
  background:var(--card); border:1px solid var(--gold-border); border-radius:12px;
  padding:6px; box-shadow:0 16px 36px rgba(0,0,0,.42);
  display:flex; flex-direction:column; gap:3px;
}
.nav-drop-group{font-size:10px; font-weight:800; text-transform:uppercase; letter-spacing:.05em; color:var(--mute); padding:5px 8px 2px}
.nav-drop-link{
  display:flex; align-items:center; justify-content:space-between; gap:8px;
  padding:6px 9px; border-radius:8px; font-size:12px; font-weight:600;
  color:var(--ink); text-decoration:none;
}
.nav-drop-link:hover{background:var(--gold-soft); color:var(--gold-bright)}

main{max-width:1120px; margin:0 auto; padding:22px 16px 64px}
.hero{
  background:linear-gradient(135deg, var(--card) 0%, var(--card-alt) 62%, var(--gold-soft) 100%);
  border:1px solid var(--gold-border); border-radius:16px; padding:22px 24px;
  box-shadow:var(--shadow); margin-bottom:18px;
}
h1{margin:0; font-family:Cinzel,Georgia,serif; font-size:clamp(1.6rem,3.4vw,2.25rem); color:var(--ink-strong)}
.hero p{margin:8px 0 0; color:var(--ink-soft); font-size:14px; max-width:860px}
.filters{display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px; align-items:center}

.grid{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px}
@media (max-width:860px){.grid{grid-template-columns:1fr}}

.party-card{
  background:var(--card); border:1px solid var(--border); border-radius:14px;
  padding:16px 18px; box-shadow:var(--shadow); display:flex; flex-direction:column; gap:11px;
}
.party-head{display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:8px}
.party-title{margin:0; font-family:Cinzel,Georgia,serif; font-size:1.12rem; color:var(--ink-strong)}
.pill{
  display:inline-flex; align-items:center; font-size:11px; font-weight:700;
  padding:3px 9px; border-radius:999px; background:var(--bg-deep); border:1px solid var(--border); color:var(--mute);
}
.pill-gold{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright)}
.member-list{display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr)); gap:8px}
.member-link{
  display:flex; flex-direction:column; gap:4px; padding:10px 12px; border-radius:10px;
  background:var(--card-alt); border:1px solid var(--border); color:var(--ink);
  text-decoration:none; transition:.15s;
}
.member-link:hover{border-color:var(--gold); transform:translateY(-1px)}
.member-name{font-weight:700; font-size:14px; color:var(--ink-strong)}
.member-desc{font-size:11.8px; color:var(--mute); line-height:1.4}
.member-opt{color:var(--gold-bright); font-weight:700}

footer{
  margin-top:28px; padding-top:16px; border-top:1px solid var(--border);
  display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;
  font-size:12.5px; color:var(--mute);
}
footer a{color:var(--gold-bright); text-decoration:none; font-weight:600}
footer a:hover{text-decoration:underline}
</style>
</head>
<body>
<div id="root"></div>
<script>
(function(){
  "use strict";
  const THEME_KEY = "pf2e-theme";
  const LANG_KEY = "pf2e-lang";
  const PARTIES = __PARTIES_JSON__;

  const getTheme = () => {
    try { const t = localStorage.getItem(THEME_KEY); if (t === "dark" || t === "light") return t; } catch(e) {}
    return "dark";
  };
  const applyTheme = mode => {
    const clean = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", clean);
    try { localStorage.setItem(THEME_KEY, clean); } catch(e) {}
    return clean;
  };
  applyTheme(getTheme());

  const getLang = () => {
    try { const l = localStorage.getItem(LANG_KEY); if (l === "en" || l === "fr") return l; } catch(e) {}
    return "fr";
  };
  const applyLang = mode => {
    const clean = mode === "en" ? "en" : "fr";
    document.documentElement.lang = clean;
    document.documentElement.setAttribute("data-lang", clean);
    try { localStorage.setItem(LANG_KEY, clean); } catch(e) {}
    return clean;
  };
  applyLang(getLang());

  let activeFilter = "all";
  function esc(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

  function render() {
    const lang = getLang();
    const en = lang === "en";
    document.title = en
      ? "Human Player Parties — One-Shot (Pathfinder 2e Remaster)"
      : "Équipes Joueurs (Humains) — One-Shot (Pathfinder 2e Remaster)";

    const isDark = getTheme() === "dark";
    const themeLabel = en ? (isDark ? "☀ Parchment" : "🌙 Slate") : (isDark ? "☀ Parchemin" : "🌙 Ardoise");
    const visible = PARTIES.filter(p => activeFilter === "all" || p.diff === activeFilter);

    document.getElementById("root").innerHTML = `
      <header class="topbar">
        <div class="topbar-in">
          <a class="brand" href="../../index.html" title="${en ? "Back to Home" : "Retour à l'accueil"}"><span class="logo-p2">P2</span><span>${en ? "⚔ Player Parties" : "⚔ Équipes Joueurs"}</span></a>
          <div class="top-actions">
            <button type="button" class="btn btn-xs" id="themeBtn">${themeLabel}</button>
            <button type="button" class="btn btn-xs" id="langBtn" title="${en ? "Passer en français" : "Switch to English"}">${en ? "🌐 EN" : "🌐 FR"}</button>
            <details class="nav-drop">
              <summary class="btn btn-xs">📚 Guides ▾</summary>
              <div class="nav-drop-panel" role="menu">
                <div class="nav-drop-group">${en ? "Player Aids" : "Aides Joueurs"}</div>
                <a class="nav-drop-link" href="../../../pf2e_compendium/guide_des_pf2e.html"><span>${en ? "🎲 Dice &amp; Rolls Guide" : "🎲 Guide des Dés"}</span><span>↗</span></a>
                <a class="nav-drop-link" href="../../../pf2e_compendium/fiches/fiche-type-expliquee.html"><span>${en ? "ⓘ How to Read a Sheet" : "ⓘ Lire une Fiche"}</span><span>↗</span></a>
                <a class="nav-drop-link" href="../../../pf2e_compendium/index.html"><span>${en ? "📚 Compendium" : "📚 Compendium"}</span><span>↗</span></a>
                <a class="nav-drop-link" href="../../index.html"><span>${en ? "🏠 Sessions Home" : "🏠 Accueil Sessions"}</span><span>↗</span></a>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main>
        <section class="hero">
          <h1>${en ? "Choose Your Party &amp; Class (Human • Level 3)" : "Choisissez Votre Équipe &amp; Classe (Humains • Niveau 3)"}</h1>
          <p>
            ${en
              ? `<strong>100% spoiler-free player page!</strong> All characters are <strong>Humans</strong> with no imposed backstory—pick a party and a class, then enter your own character name (or click <strong>🎲 Generate Name</strong>) directly on your sheet.`
              : `<strong>Page joueurs 100 % sans spoil !</strong> Tous les personnages sont <strong>Humains</strong> sans passé imposé — choisissez une équipe et une classe, puis remplissez votre propre nom (ou cliquez sur <strong>🎲 Générer un nom</strong>) directement sur la fiche.`}
          </p>
        </section>

        <div class="filters">
          <button type="button" class="btn ${activeFilter === "all" ? "active" : ""}" data-f="all">${en ? "All Parties (5)" : "Toutes les équipes (5)"}</button>
          <button type="button" class="btn ${activeFilter === "facile" ? "active" : ""}" data-f="facile">${en ? "🟢 Easy" : "🟢 Facile"}</button>
          <button type="button" class="btn ${activeFilter === "intermediaire" ? "active" : ""}" data-f="intermediaire">${en ? "🟡 Intermediate" : "🟡 Intermédiaire"}</button>
          <button type="button" class="btn ${activeFilter === "difficile" ? "active" : ""}" data-f="difficile">${en ? "🔴 Hard" : "🔴 Difficile"}</button>
        </div>

        <div class="grid">
          ${visible.map(p => `
            <article class="party-card">
              <div class="party-head">
                <h2 class="party-title">${esc(en ? p.titleEn : p.title)}</h2>
                <div style="display:flex;gap:5px;flex-wrap:wrap">
                  <span class="pill pill-gold">${esc(en ? p.diffLabelEn : p.diffLabel)}</span>
                  <span class="pill">${esc(en ? p.sizeLabelEn : p.sizeLabel)}</span>
                </div>
              </div>
              <div class="member-list">
                ${p.members.map(m => `
                  <a class="member-link" href="./equipes/${p.slug}/${m.file}">
                    <span class="member-name">${esc(en ? m.clsEn : m.clsFr)}${m.optional ? ` <span class="member-opt">(${en ? "5th" : "5e"})</span>` : ""}</span>
                    <span class="member-desc">${esc(en ? m.descEn : m.descFr)}</span>
                  </a>`).join("")}
              </div>
            </article>`).join("")}
        </div>

        <footer>
          <span>${en ? "All 23 sheets are Human (Level 3 Remaster), offline-ready, printable A4, with fillable name &amp; random generator." : "Les 23 fiches sont 100 % Humaines (Niveau 3 Remaster), hors ligne, imprimables A4, avec nom remplissable et générateur aléatoire."}</span>
          <a href="../../index.html">${en ? "← Back to Sessions Home" : "← Retour à l'accueil"}</a>
        </footer>
      </main>
    `;

    document.getElementById("themeBtn").addEventListener("click", () => { applyTheme(getTheme() === "dark" ? "light" : "dark"); render(); });
    document.getElementById("langBtn").addEventListener("click", () => { applyLang(getLang() === "en" ? "fr" : "en"); render(); });
    if (!window._navDropBound) {
      window._navDropBound = true;
      document.addEventListener("click", (e) => { document.querySelectorAll(".nav-drop[open]").forEach(d => { if (!d.contains(e.target)) d.removeAttribute("open"); }); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll(".nav-drop[open]").forEach(d => d.removeAttribute("open")); });
    }
    document.querySelectorAll("[data-f]").forEach(btn => {
      btn.addEventListener("click", () => { activeFilter = btn.getAttribute("data-f"); render(); });
    });
  }

  window.addEventListener("storage", e => {
    if (e.key === THEME_KEY) { applyTheme(e.newValue === "light" ? "light" : "dark"); render(); }
    if (e.key === LANG_KEY && (e.newValue === "en" || e.newValue === "fr")) { applyLang(e.newValue); render(); }
  });

  render();
})();
</script>
</body>
</html>
"""


def main():
    # Load classHp + builds from data/characters_lv3.js
    txt = open(os.path.join(BASE, "data", "characters_lv3.js"), encoding="utf-8").read()
    s = txt.index("window.PF2E_DATA.LV3_CLASSES = ") + len("window.PF2E_DATA.LV3_CLASSES = ")
    raw_classes = json.loads(txt[s:txt.rindex(";")])
    class_hp_by_id = {b["id"]: cls["classHp"] for cls in raw_classes for b in cls["builds"]}
    builds_by_id = load_lv3_builds()
    builds_fr_path = os.path.join(BASE, "tools", "builds_fr.json")
    builds_fr = json.load(open(builds_fr_path, encoding="utf-8")) if os.path.exists(builds_fr_path) else {}

    sheet_tpl = customize_sheet_template(SHEET_TEMPLATE)
    ref_json = json.dumps(REF_DATA, ensure_ascii=False)
    ref_modal_js = build_ref_modal_js("../../../../../pf2e_compendium/")

    os.makedirs(EQUIPES_DIR, exist_ok=True)
    portal_parties = []
    total_sheets = 0

    for party in ONESHOT_PARTIES:
        pdir = os.path.join(EQUIPES_DIR, party["slug"])
        os.makedirs(pdir, exist_ok=True)

        # Build member metadata for party nav + portal
        members_meta = []
        human_builds = []
        for idx, (bid, optional) in enumerate(party["members"], 1):
            hb = humanize_build(builds_by_id[bid], class_hp_by_id[bid])
            cn = hb["className"]
            cls_fr = CLASS_FR.get(cn, cn)
            fr_entry = copy.deepcopy(builds_fr.get(bid, {}))
            fr_entry["ancestry"] = "Humain (Polyvalent)"
            fr_entry["bg"] = "—"
            fr_entry["bio"] = CLASS_DESC_FR.get(cn, "")
            fr_entry["attrNote"] = f"9 améliorations, 0 défaut (Humain + Historique + {cls_fr} + 4 Libres)"
            fr_entry["hpFormula"] = hb["hpFormula"].replace("Human", "Humain").replace("Toughness", "Robustesse")
            fr_entry["percFormula"] = hb.pop("_percFormulaFr", fr_entry.get("percFormula", ""))
            fr_entry["savesNote"] = hb.pop("_savesNoteFr", fr_entry.get("savesNote", ""))
            if parse_mod(hb["attrs"]["Str"]) >= 0 and isinstance(fr_entry.get("attacks"), list):
                for fa in fr_entry["attacks"]:
                    if isinstance(fa, dict) and "dmg" in fa:
                        fa["dmg"] = str(fa["dmg"]).replace("1d4-1", "1d4").replace("1d4−1", "1d4")
            hb["fr"] = fr_entry
            fname = f"{idx:02d}-{CLASS_SLUG.get(cn, cn.lower())}.html"
            hb["file"] = fname
            hb["optional"] = optional
            hb["clsFr"] = cls_fr
            hb["roleFr"] = ROLE_FR.get(hb["role"], hb["role"])
            hb["roleEn"] = ROLE_EN.get(hb["role"], hb["role"])
            hb["traditionFr"] = TRADITION_FR.get(hb.get("tradition", ""), hb.get("tradition", "Non-magique"))
            hb["resources"] = infer_resources(hb)
            hb["spellbook"] = build_spellbook_for(hb)
            human_builds.append(hb)
            members_meta.append({
                "file": fname,
                "shortName": cls_fr,
                "shortNameEn": cn,
                "clsFr": cls_fr,
                "clsEn": cn,
                "optional": optional,
                "descFr": CLASS_DESC_FR.get(cn, ""),
                "descEn": CLASS_DESC_EN.get(cn, "")
            })

        party_payload = {
            "num": party["num"],
            "slug": party["slug"],
            "diff": party["diff"],
            "diffLabel": party["diffLabel"],
            "diffLabelEn": party["diffLabelEn"],
            "title": party["title"],
            "titleEn": party["titleEn"],
            "sizeLabel": party["sizeLabel"],
            "sizeLabelEn": party["sizeLabelEn"],
            "synergy": party["synergy"],
            "synergyEn": party["synergyEn"],
            "members": members_meta
        }
        portal_parties.append(party_payload)

        for hb in human_builds:
            acc, acc_soft, acc_bd = CLASS_ACCENTS.get(hb["className"], ("#b91c1c", "rgba(185,28,28,0.14)", "rgba(185,28,28,0.52)"))
            # Use class name in EN when language is EN inside team-nav pills
            html = (sheet_tpl
                .replace("__TITLE__", f"{hb['clsFr']} (Humain) — Niv. 3 ({party['title']})")
                .replace("__ACCENT__", acc)
                .replace("__ACCENT_SOFT__", acc_soft)
                .replace("__ACCENT_BORDER__", acc_bd)
                .replace("__REF_MODAL_CSS__", REF_MODAL_CSS)
                .replace("__BUILD_JSON__", json.dumps(hb, ensure_ascii=False))
                .replace("__PARTY_JSON__", json.dumps(party_payload, ensure_ascii=False))
                .replace("__REF_JSON__", ref_json)
                .replace("__REF_MODAL_JS__", ref_modal_js)
                .replace("__SKILL_FR_JSON__", json.dumps(SKILL_FR_RICH, ensure_ascii=False))
                .replace("__SKILL_EN_JSON__", json.dumps(SKILL_EN_RICH, ensure_ascii=False))
                .replace('esc(m.shortName)', 'esc(L(m.shortName, m.shortNameEn || m.shortName))')
                .replace('pf2e_party_fiche_v1_', 'pf2e_oneshot_human_fiche_v1_')
            )
            out_path = os.path.join(pdir, hb["file"])
            with open(out_path, "w", encoding="utf-8") as f:
                f.write(html)
            total_sheets += 1
        print(f"One-Shot {party['title']} ({party['diffLabel']}) -> {len(human_builds)} Human sheets in oneshot_noble_disparu/equipes/{party['slug']}/")

    portal_out = os.path.join(ONESHOT_DIR, "equipes_joueurs.html")
    with open(portal_out, "w", encoding="utf-8") as f:
        f.write(PORTAL_HTML.replace("__PARTIES_JSON__", json.dumps(portal_parties, ensure_ascii=False)))
    print(f"Built One-Shot Human Player Portal: {portal_out} ({total_sheets} Human sheets total)")


if __name__ == "__main__":
    main()
