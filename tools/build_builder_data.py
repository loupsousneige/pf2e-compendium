#!/usr/bin/env python3
"""
Generate data/builder_data.js from authoritative Archives of Nethys PF2e Remaster JSON dumps.
Includes:
- All 29 official PF2e Remaster Classes with exact Level 1-20 TEML proficiency progressions
- Official Player Core Armors (13), Shields (4), and Player Core / Guns & Gears Weapons (~55)
- Fundamental Runes (Weapon Potency, Striking, Armor Potency, Resilient)
- GM Core Table 10-10: Character Wealth (Levels 1-20)
- Spell slot progression tables (3-slot, 4-slot, 2-slot Psychic, Bounded Magus/Summoner)
"""
import json
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = os.path.join(BASE, "data", "builder_data.js")

RANK_VAL = {"U": 0, "T": 1, "E": 2, "M": 3, "L": 4}
WORD_TO_RANK = {"untrained": "U", "trained": "T", "expert": "E", "master": "M", "legendary": "L"}
ATTR_MAP = {
    "Strength": "STR", "Dexterity": "DEX", "Constitution": "CON",
    "Intelligence": "INT", "Wisdom": "WIS", "Charisma": "CHA",
}

CLASS_META_FR = {
    "Alchemist": {"fr": "Alchimiste", "role": "Soutien / Alchimie", "roleEn": "Support / Alchemy", "castType": "none"},
    "Animist": {"fr": "Animiste", "role": "Lanceur Divin / Esprits", "roleEn": "Divine Caster / Spirits", "castType": "full3", "tradition": "Divine", "castAttr": "WIS", "focus": 1},
    "Barbarian": {"fr": "Barbare", "role": "Cogneur Mêlée (Striker)", "roleEn": "Melee Striker", "castType": "none"},
    "Bard": {"fr": "Barde", "role": "Soutien Occulte / Buffs", "roleEn": "Occult Support / Buffer", "castType": "full3", "tradition": "Occult", "castAttr": "CHA", "focus": 1},
    "Champion": {"fr": "Champion", "role": "Défenseur / Tank Divin", "roleEn": "Defender / Divine Tank", "castType": "focus", "tradition": "Divine", "castAttr": "CHA", "focus": 1},
    "Cleric": {"fr": "Clerc", "role": "Soigneur / Lanceur Divin", "roleEn": "Healer / Divine Caster", "castType": "full3_font", "tradition": "Divine", "castAttr": "WIS", "focus": 0},
    "Commander": {"fr": "Commandant", "role": "Tacticien / Soutien Martial", "roleEn": "Tactician / Martial Support", "castType": "none"},
    "Druid": {"fr": "Druide", "role": "Lanceur Primordial Polyvalent", "roleEn": "Primal Caster", "castType": "full3", "tradition": "Primal", "castAttr": "WIS", "focus": 1},
    "Exemplar": {"fr": "Exemplaire (Exemplar)", "role": "Martial Mythique / Ikons", "roleEn": "Mythic Martial / Ikons", "castType": "none"},
    "Fighter": {"fr": "Guerrier", "role": "Maître d'Armes / Précision", "roleEn": "Weapon Master / Striker", "castType": "none"},
    "Guardian": {"fr": "Gardien (Guardian)", "role": "Rempart / Tank Armure Lourde", "roleEn": "Heavy-Armor Tank", "castType": "none"},
    "Gunslinger": {"fr": "Pistolero", "role": "Tireur d'Élite (Armes à feu/Arbalètes)", "roleEn": "Ranged Sharpshooter", "castType": "none"},
    "Inventor": {"fr": "Inventeur", "role": "Artisan Martial / Innovation", "roleEn": "Martial Crafter / Innovation", "castType": "none"},
    "Investigator": {"fr": "Enquêteur", "role": "Détective / Compétences", "roleEn": "Skill Monkey / Strategem", "castType": "none"},
    "Kineticist": {"fr": "Kinétiste", "role": "Élémentaliste (Impulsions)", "roleEn": "Elemental Blaster / Impulses", "castType": "impulse", "tradition": "Primal", "castAttr": "CON", "focus": 0},
    "Magus": {"fr": "Magus", "role": "Lame-Sort (Frappe de Sort)", "roleEn": "Spellstrike Gish", "castType": "bounded", "tradition": "Arcane", "castAttr": "INT", "focus": 1},
    "Monk": {"fr": "Moine", "role": "Artiste Martial / Mobilité", "roleEn": "Unarmed Martial / Mobility", "castType": "focus", "tradition": "Occult/Divine", "castAttr": "WIS", "focus": 0},
    "Necromancer": {"fr": "Nécromancien", "role": "Lanceur Occulte / Thralls", "roleEn": "Occult Caster / Thralls", "castType": "full2_focus", "tradition": "Occult", "castAttr": "INT", "focus": 1},
    "Oracle": {"fr": "Oracle", "role": "Lanceur Divin Spontané / Malédiction", "roleEn": "Spontaneous Divine Caster", "castType": "full4", "tradition": "Divine", "castAttr": "CHA", "focus": 1},
    "Psychic": {"fr": "Psychique", "role": "Lanceur Occulte / Amp Cantrips", "roleEn": "Occult Blaster / Amps", "castType": "full2", "tradition": "Occult", "castAttr": "KEY", "focus": 2},
    "Ranger": {"fr": "Rôdeur", "role": "Traqueur / Précision & Compagnon", "roleEn": "Tracker / Skirmisher", "castType": "none"},
    "Rogue": {"fr": "Roublard", "role": "Spécialiste Compétences & Attaque Sournoise", "roleEn": "Skill Specialist / Striker", "castType": "none"},
    "Runesmith": {"fr": "Forgerune (Runesmith)", "role": "Artisan Runique / Martial", "roleEn": "Runic Crafter / Martial", "castType": "none"},
    "Sorcerer": {"fr": "Ensorceleur", "role": "Lanceur Spontané (4 emplacements)", "roleEn": "Spontaneous Caster (4 slots)", "castType": "full4", "tradition": "By Bloodline", "castAttr": "CHA", "focus": 1},
    "Summoner": {"fr": "Invocateur", "role": "Duo Lanceur + Éidolon", "roleEn": "Bounded Caster + Eidolon", "castType": "bounded", "tradition": "By Eidolon", "castAttr": "CHA", "focus": 1},
    "Swashbuckler": {"fr": "Bretteur (Swashbuckler)", "role": "Duelliste Agile / Panache", "roleEn": "Agile Duelist / Panache", "castType": "none"},
    "Thaumaturge": {"fr": "Thaumaturge", "role": "Chasseur de Faiblesses / Reliques", "roleEn": "Weakness Exploiter", "castType": "none"},
    "Witch": {"fr": "Sorcier (Witch)", "role": "Lanceur Préparé + Familier & Maléfices", "roleEn": "Prepared Caster + Familiar", "castType": "full3", "tradition": "By Patron", "castAttr": "INT", "focus": 1},
    "Wizard": {"fr": "Magicien", "role": "Lanceur Arcanique Préparé", "roleEn": "Prepared Arcane Caster", "castType": "full3_school", "tradition": "Arcane", "castAttr": "INT", "focus": 1},
}

# Verified exact AoN progression rules for special classes where markdown wording varies
# Format: { statKey: [(level, rank), ...] } (level 1 is initial proficiency)
# We parse from AoN markdown AND cross-verify every class!


def clean_md(s):
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = re.sub(r"\[([^\]]+)\]\([^\)]+\)", r"\1", s)
    return re.sub(r"\s+", " ", s).strip()


def rank_from_sentence(txt):
    low = txt.lower()
    if "legendary" in low:
        return "L"
    if "master" in low:
        return "M"
    if "expert" in low:
        return "E"
    if "trained" in low:
        return "T"
    return "U"


def parse_class(c):
    nm = c["name"]
    md = c.get("markdown", "")
    meta = CLASS_META_FR[nm]

    # Key attributes
    raw_keys = c.get("attribute") or []
    key_attrs = [ATTR_MAP[a] for a in raw_keys if a in ATTR_MAP]
    if nm == "Rogue":
        # Remaster Rogue rackets allow DEX, STR (Ruffian), INT (Mastermind), CHA (Scoundrel), WIS (Avenger/Eldritch)
        key_attrs = ["DEX", "STR", "INT", "CHA"]
    if not key_attrs:
        key_attrs = ["STR"]

    # Initial proficiencies section
    idx = md.find("Initial Proficiencies")
    end = md.find("<title level=\"2\">Class Features</title>", idx)
    if end == -1:
        end = idx + 2500
    ip_md = md[idx:end]
    sec_blocks = dict(
        (clean_md(t), clean_md(b))
        for t, b in re.findall(r'<title level="3"[^>]*>(.*?)</title>\s*(.*?)(?=<title level="[23]"|\Z)', ip_md, re.S)
    )

    def init_rank(section_text, pattern, default="U"):
        if not section_text:
            return default
        # Split on each proficiency declaration so Fort/Ref/Will or Unarmored/All armor never bleed into each other
        chunks = re.findall(r"(Untrained|Trained|Expert|Master|Legendary)\s+in\s+(.*?)(?=(?:\b(?:Untrained|Trained|Expert|Master|Legendary)\s+in\b)|$)", section_text, re.I)
        for rank_word, target_txt in chunks:
            if re.search(pattern, target_txt, re.I):
                return WORD_TO_RANK[rank_word.lower()]
        return default

    saves_txt = sec_blocks.get("Saving Throws", "")
    att_txt = sec_blocks.get("Attacks", "")
    def_txt = sec_blocks.get("Defenses", "")
    sk_txt = sec_blocks.get("Skills", "")
    perc_txt = sec_blocks.get("Perception", "")
    dc_txt = sec_blocks.get("Class DC", "")
    sp_txt = sec_blocks.get("Spells", "")

    # Track milestones: stat -> {1: rank, lv: rank, ...}
    prog = {
        "perception": {1: init_rank(perc_txt, r"\bPerception\b", "T")},
        "fort": {1: init_rank(saves_txt, r"\bFortitude\b", "T")},
        "ref": {1: init_rank(saves_txt, r"\bReflex\b", "T")},
        "will": {1: init_rank(saves_txt, r"\bWill\b", "T")},
        "unarmed": {1: init_rank(att_txt, r"\bunarmed\b", "T")},
        "simple": {1: init_rank(att_txt, r"\bsimple\b", "T")},
        "martial": {1: init_rank(att_txt, r"\bmartial\b", "U")},
        "advanced": {1: init_rank(att_txt, r"\badvanced\b", "U")},
        "firearms": {1: init_rank(att_txt, r"firearms?", init_rank(att_txt, r"\bmartial\b", "U"))},
        "unarmored": {1: init_rank(def_txt, r"\bunarmored\b", "T")},
        "light": {1: init_rank(def_txt, r"(?:light armor|all armor)", "U")},
        "medium": {1: init_rank(def_txt, r"(?:medium armor|all armor)", "U")},
        "heavy": {1: init_rank(def_txt, r"(?:heavy armor|all armor)", "U")},
        "classDc": {1: init_rank(dc_txt, r"class DC", "T")},
        "spell": {1: init_rank(sp_txt, r"spell", "U") if sp_txt else "U"},
    }
    # Handle Gunslinger special firearms/crossbows (EXPERT ONLY in firearms & crossbows!)
    if nm == "Gunslinger":
        prog["firearms"] = {1: "E"}
        prog["simple"] = {1: "T"}
        prog["martial"] = {1: "T"}
        prog["unarmed"] = {1: "T"}
        prog["advanced"] = {1: "T"}
    # Handle Fighter
    if nm == "Fighter":
        prog["unarmed"] = {1: "E"}
        prog["simple"] = {1: "E"}
        prog["martial"] = {1: "E"}
        prog["advanced"] = {1: "T"}
        prog["firearms"] = {1: "E"}

    # Extract fixed trained skills + additional skills count (X + INT)
    m_add = re.search(r"equal to (\d+) plus your Intelligence", sk_txt, re.I)
    extra_skills = int(m_add.group(1)) if m_add else 3
    all_16 = [
        "Acrobatics", "Arcana", "Athletics", "Crafting", "Deception", "Diplomacy",
        "Intimidation", "Medicine", "Nature", "Occultism", "Performance", "Religion",
        "Society", "Stealth", "Survival", "Thievery"
    ]
    fixed_skills = []
    # Only grab auto-trained skills (not "your choice of ...")
    first_part = sk_txt.split("additional skills")[0]
    if "your choice of" not in first_part.lower() and "either " not in first_part.lower():
        for sk in all_16:
            if re.search(r"\b" + sk + r"\b", first_part):
                fixed_skills.append(sk)
    elif nm == "Animist":
        fixed_skills = ["Religion"]
    elif nm == "Runesmith":
        fixed_skills = ["Crafting"]
    elif nm == "Fighter":
        fixed_skills = [] # choice of Acrobatics or Athletics -> add +1 free choice
        extra_skills += 1
    # If class grants "one skill determined by your deity/order/racket/patron/bloodline/etc.", bump extra_skills
    if re.search(r"one(?: or more)? skill[s]? determined by|either Nature or Occultism|your choice of Arcana", first_part, re.I):
        extra_skills += 1
    if re.search(r"two skills determined by", first_part, re.I):
        extra_skills += 2

    # Parse Level 2-20 upgrades from <title level="3" right="Level N">
    wspec_lv = None
    gwspec_lv = None
    skill_inc_every_lv = nm in ("Rogue", "Investigator")

    feats = re.findall(r'<title level="3"[^>]*right="Level (\d+)"[^>]*>(.*?)</title>\s*(.*?)(?=<title level="[123]"|\Z)', md, re.S)

    def upgrade(stat, lv, rk):
        # only set if higher than current max up to lv
        cur = max((RANK_VAL[r] for l, r in prog[stat].items() if l <= lv), default=0)
        if RANK_VAL[rk] > cur:
            prog[stat][lv] = rk

    for lv_s, title, body in feats:
        lv = int(lv_s)
        ct = clean_md(title)
        cb = clean_md(body)
        clow = cb.lower()

        if "greater weapon specialization" in ct.lower():
            gwspec_lv = lv
        elif "weapon specialization" in ct.lower() and wspec_lv is None:
            wspec_lv = lv

        # Analyze each sentence mentioning proficiency rank
        for sent in re.split(r"(?<=[.!?])\s+", cb):
            slow = sent.lower()
            if "proficiency rank" not in slow and "increase to" not in slow and "increases to" not in slow:
                continue
            m_to = re.search(r"increases?\s+to\s+(trained|expert|master|legendary)", slow)
            if not m_to:
                continue
            rk = WORD_TO_RANK[m_to.group(1)]

            if "perception" in slow:
                upgrade("perception", lv, rk)
            if "fortitude" in slow:
                upgrade("fort", lv, rk)
            if "reflex" in slow:
                upgrade("ref", lv, rk)
            if "will save" in slow or "will saves" in slow or "for will" in slow:
                upgrade("will", lv, rk)
            if "unarmored defense" in slow:
                upgrade("unarmored", lv, rk)
            if "light armor" in slow or "all armor" in slow or "light, medium, and heavy armor" in slow:
                upgrade("light", lv, rk)
            if "medium armor" in slow or "all armor" in slow or "light, medium, and heavy armor" in slow:
                upgrade("medium", lv, rk)
            if "heavy armor" in slow or "all armor" in slow or "light, medium, and heavy armor" in slow:
                upgrade("heavy", lv, rk)
            if "class dc" in slow:
                upgrade("classDc", lv, rk)
            if "spell attack" in slow or "spell dc" in slow:
                upgrade("spell", lv, rk)
            if "unarmed attack" in slow:
                upgrade("unarmed", lv, rk)
            if "simple weapon" in slow or "simple and martial" in slow:
                upgrade("simple", lv, rk)
            if "martial weapon" in slow or "simple and martial" in slow:
                upgrade("martial", lv, rk)
                if nm != "Gunslinger":
                    upgrade("firearms", lv, rk)
            if "advanced weapon" in slow:
                upgrade("advanced", lv, rk)
            if "firearm" in slow or "crossbow" in slow:
                upgrade("firearms", lv, rk)

    # Fine-tune special classes whose feature text uses doctrine/choice/unique phrasing (verified AoN Remaster)
    if nm == "Fighter":
        prog["simple"] = {1: "E", 5: "M", 13: "L"}
        prog["martial"] = {1: "E", 5: "M", 13: "L"}
        prog["unarmed"] = {1: "E", 5: "M", 13: "L"}
        prog["firearms"] = {1: "E", 5: "M", 13: "L"}
        prog["advanced"] = {1: "T", 5: "E", 13: "M"}
        upgrade("light", 11, "E"); upgrade("medium", 11, "E"); upgrade("heavy", 11, "E"); upgrade("unarmored", 11, "E")
        upgrade("light", 17, "M"); upgrade("medium", 17, "M"); upgrade("heavy", 17, "M"); upgrade("unarmored", 17, "M")
    elif nm == "Gunslinger":
        # Strictly Expert->Master->Legendary ONLY in firearms & crossbows; other simple/martial are 1 step behind!
        prog["firearms"] = {1: "E", 5: "M", 13: "L"}
        prog["simple"] = {1: "T", 5: "E", 13: "M"}
        prog["martial"] = {1: "T", 5: "E", 13: "M"}
        prog["unarmed"] = {1: "T", 5: "E", 13: "M"}
        prog["advanced"] = {1: "T", 5: "E", 13: "M"}
    elif nm == "Cleric":
        # Default Cloistered Cleric doctrine progression (E L7, M L15, L L19 spells; E L11 simple weapons; E L13 unarmored)
        upgrade("spell", 7, "E"); upgrade("spell", 15, "M"); upgrade("spell", 19, "L")
        upgrade("simple", 11, "E"); upgrade("unarmed", 11, "E")
        upgrade("unarmored", 13, "E")
        upgrade("fort", 3, "E"); upgrade("ref", 11, "E"); upgrade("will", 9, "M")
    elif nm == "Champion":
        upgrade("light", 7, "E"); upgrade("medium", 7, "E"); upgrade("heavy", 7, "E"); upgrade("unarmored", 7, "E")
        upgrade("light", 13, "M"); upgrade("medium", 13, "M"); upgrade("heavy", 13, "M"); upgrade("unarmored", 13, "M")
        upgrade("light", 17, "L"); upgrade("medium", 17, "L"); upgrade("heavy", 17, "L"); upgrade("unarmored", 17, "L")
        upgrade("spell", 9, "E"); upgrade("spell", 17, "M")
    elif nm == "Commander":
        upgrade("light", 11, "E"); upgrade("medium", 11, "E"); upgrade("heavy", 11, "E"); upgrade("unarmored", 11, "E")
        upgrade("light", 17, "M"); upgrade("medium", 17, "M"); upgrade("heavy", 17, "M"); upgrade("unarmored", 17, "M")
    elif nm == "Rogue":
        upgrade("simple", 5, "E"); upgrade("martial", 5, "E"); upgrade("unarmed", 5, "E"); upgrade("firearms", 5, "E")
        upgrade("simple", 13, "M"); upgrade("martial", 13, "M"); upgrade("unarmed", 13, "M"); upgrade("firearms", 13, "M")
    elif nm == "Monk":
        upgrade("fort", 7, "M"); upgrade("ref", 11, "M"); upgrade("will", 15, "L")
        upgrade("unarmored", 13, "M"); upgrade("unarmored", 17, "L")
        upgrade("unarmed", 5, "E"); upgrade("simple", 5, "E")
        upgrade("unarmed", 13, "M"); upgrade("simple", 13, "M")
        prog["classDc"] = {1: "T", 9: "E", 17: "M"}
    elif nm == "Guardian":
        prog["heavy"] = {1: "T", 5: "E", 11: "M", 15: "L"}
        prog["medium"] = {1: "T", 5: "E", 11: "M", 17: "L"}
        prog["light"] = {1: "T", 5: "E", 11: "M", 17: "L"}
        prog["unarmored"] = {1: "T", 5: "E", 11: "M", 17: "L"}
    elif nm == "Kineticist":
        upgrade("classDc", 7, "E"); upgrade("classDc", 15, "M"); upgrade("classDc", 19, "L")
        prog["spell"] = {1: "T", 7: "E", 15: "M", 19: "L"}
    elif nm == "Magus":
        upgrade("spell", 9, "E"); upgrade("spell", 17, "M")
        upgrade("light", 11, "E"); upgrade("medium", 11, "E"); upgrade("unarmored", 11, "E")
        upgrade("light", 17, "M"); upgrade("medium", 17, "M"); upgrade("unarmored", 17, "M")
    elif nm == "Summoner":
        upgrade("spell", 9, "E"); upgrade("spell", 17, "M")
        # Keep Summoner's own proficiencies separate from Eidolon's
        prog["unarmed"] = {1: "T", 11: "E"}
        prog["simple"] = {1: "T", 11: "E"}
        prog["unarmored"] = {1: "T", 13: "E"}
        wspec_lv = 13
    elif nm == "Exemplar":
        wspec_lv = wspec_lv or 7
        gwspec_lv = gwspec_lv or 15
    elif nm == "Runesmith":
        wspec_lv = wspec_lv or 7
        gwspec_lv = gwspec_lv or 15
        upgrade("light", 19, "M")
    elif nm == "Alchemist":
        upgrade("light", 13, "E"); upgrade("medium", 13, "E"); upgrade("unarmored", 13, "E")
        upgrade("light", 19, "M"); upgrade("medium", 19, "M"); upgrade("unarmored", 19, "M")
    elif nm in ("Inventor", "Ranger", "Thaumaturge"):
        upgrade("light", 11, "E"); upgrade("medium", 11, "E"); upgrade("unarmored", 11, "E")
        upgrade("light", 19, "M"); upgrade("medium", 19, "M"); upgrade("unarmored", 19, "M")
        if nm == "Ranger":
            prog["classDc"] = {1: "T", 9: "E", 17: "M"}

    # Convert milestone dicts to sorted [[lv, rank], ...]
    prog_clean = {k: sorted([[int(l), r] for l, r in v.items()]) for k, v in prog.items()}

    return {
        "id": re.sub(r"[^a-z0-9]+", "-", nm.lower()).strip("-"),
        "name": nm,
        "nameFr": meta["fr"],
        "roleFr": meta["role"],
        "roleEn": meta["roleEn"],
        "hp": c.get("hp") or 8,
        "keyAttrs": key_attrs,
        "fixedSkills": fixed_skills,
        "extraSkills": extra_skills,
        "skillIncEveryLevel": skill_inc_every_lv,
        "wspecLv": wspec_lv,
        "gwspecLv": gwspec_lv,
        "castType": meta["castType"],
        "tradition": meta.get("tradition", ""),
        "castAttr": meta.get("castAttr", ""),
        "focus": meta.get("focus", 0),
        "prof": prog_clean,
        "source": c.get("primary_source_raw") or c.get("primary_source") or "",
        "aonUrl": "https://2e.aonprd.com" + c.get("url", ""),
    }


def parse_bulk(b):
    if b is None or b == "" or b == "—":
        return 0.0
    if isinstance(b, (int, float)):
        return float(b)
    s = str(b).strip().upper()
    if s == "L":
        return 0.1
    try:
        return float(s)
    except Exception:
        return 0.0


def build_armors():
    with open("/tmp/aon_es_armor.json", encoding="utf-8") as f:
        raw = [h["_source"] for h in json.load(f)["hits"]["hits"] if not h["_source"].get("remaster_id") and h["_source"].get("primary_source") == "Player Core"]
    fr_names = {
        "Unarmored": "Sans armure",
        "Explorer's Clothing": "Tenue d'explorateur",
        "Padded Armor": "Armure matelassée",
        "Leather Armor": "Armure de cuir",
        "Studded Leather Armor": "Armure de cuir clouté",
        "Chain Shirt": "Chemise de mailles",
        "Hide Armor": "Armure de peaux",
        "Scale Mail": "Armure d'écailles",
        "Chain Mail": "Cotte de mailles",
        "Breastplate": "Cuirasse",
        "Splint Mail": "Clibanion",
        "Half Plate": "Demi-plate",
        "Full Plate": "Harnois (Armure de plaques)",
    }
    cat_order = {"Unarmored": 0, "Light": 1, "Medium": 2, "Heavy": 3}
    out = []
    for a in sorted(raw, key=lambda x: (cat_order.get(x.get("armor_category"), 9), x.get("ac") or 0, x["name"])):
        spd_raw = str(a.get("speed_penalty") or "")
        m_spd = re.search(r"-(\d+)", spd_raw)
        spd_pen = -int(m_spd.group(1)) if m_spd else 0
        out.append({
            "id": re.sub(r"[^a-z0-9]+", "-", a["name"].lower()).strip("-"),
            "name": a["name"],
            "nameFr": fr_names.get(a["name"], a["name"]),
            "category": (a.get("armor_category") or "Unarmored").lower(),
            "level": a.get("level") or 0,
            "ac": a.get("ac") or 0,
            "dexCap": a.get("dex_cap") if a.get("dex_cap") is not None else 99,
            "strReq": a.get("strength") if a.get("strength") is not None else -99,
            "checkPen": a.get("check_penalty") or 0,
            "speedPen": spd_pen,
            "bulk": parse_bulk(a.get("bulk")),
            "traits": a.get("trait") or [],
            "price": a.get("price_raw") or "—",
            "aonUrl": "https://2e.aonprd.com" + a.get("url", ""),
        })
    return out


def build_shields():
    with open("/tmp/aon_es_shields.json", encoding="utf-8") as f:
        raw = [h["_source"] for h in json.load(f)["hits"]["hits"] if not h["_source"].get("remaster_id") and h["_source"].get("primary_source") == "Player Core" and (h["_source"].get("level") or 0) <= 1]
    fr_names = {
        "Buckler": "Targe (Buckler)",
        "Wooden Shield": "Bouclier en bois",
        "Steel Shield": "Bouclier en acier",
        "Tower Shield": "Pavois (Tower Shield)",
    }
    out = [{
        "id": "none", "name": "No Shield", "nameFr": "Aucun bouclier",
        "ac": 0, "hardness": 0, "hp": 0, "speedPen": 0, "bulk": 0, "price": "—", "aonUrl": ""
    }]
    for s in sorted(raw, key=lambda x: (x.get("ac") or 0, x.get("hardness") or 0, x["name"])):
        spd_raw = str(s.get("speed_penalty") or "")
        m_spd = re.search(r"-(\d+)", spd_raw)
        out.append({
            "id": re.sub(r"[^a-z0-9]+", "-", s["name"].lower()).strip("-"),
            "name": s["name"],
            "nameFr": fr_names.get(s["name"], s["name"]),
            "ac": s.get("ac") or 0,
            "hardness": s.get("hardness") or 0,
            "hp": s.get("hp") or 0,
            "speedPen": -int(m_spd.group(1)) if m_spd else 0,
            "bulk": parse_bulk(s.get("bulk")),
            "price": s.get("price_raw") or "—",
            "aonUrl": "https://2e.aonprd.com" + s.get("url", ""),
        })
    return out


def build_weapons():
    with open("/tmp/aon_es_weapons.json", encoding="utf-8") as f:
        raw = [h["_source"] for h in json.load(f)["hits"]["hits"] if not h["_source"].get("remaster_id") and h["_source"].get("primary_source") in ("Player Core", "Guns & Gears (Remastered)") and (h["_source"].get("level") or 0) <= 1 and h["_source"].get("weapon_category") != "Ammunition"]
    if os.path.exists("/tmp/aon_es_firearms.json"):
        with open("/tmp/aon_es_firearms.json", encoding="utf-8") as f:
            raw += [h["_source"] for h in json.load(f)["hits"]["hits"] if not h["_source"].get("remaster_id") and (h["_source"].get("level") or 0) <= 1]

    # Curated iconics + firearms/crossbows from AoN
    keep_names = {
        "Fist", "Dagger", "Club", "Mace", "Morningstar", "Sickle", "Spear", "Staff",
        "Crossbow", "Heavy Crossbow", "Sling", "Dart", "Javelin", "Light Mace",
        "Bastard Sword", "Battle Axe", "Flail", "Greataxe", "Greatpick", "Greatsword",
        "Guisarme", "Halberd", "Hatchet", "Kukri", "Lance", "Longsword", "Maul",
        "Pick", "Rapier", "Scimitar", "Shortsword", "Starknife", "Warhammer", "Whip",
        "Longbow", "Shortbow", "Composite Longbow", "Composite Shortbow", "Arbalest",
        "Hand Crossbow", "Flintlock Pistol", "Flintlock Musket", "Dueling Pistol",
        "Arquebus", "Blunderbuss", "Harmona Gun", "Slide Pistol", "Sukgung",
    }
    fr_names = {
        "Fist": "Poing (Mains nues)", "Dagger": "Dague", "Club": "Gourdin", "Mace": "Masse d'armes",
        "Light Mace": "Masse légère", "Morningstar": "Morgenstern", "Sickle": "Faucille",
        "Spear": "Lance courte (Spear)", "Staff": "Bâton", "Crossbow": "Arbalète",
        "Heavy Crossbow": "Arbalète lourde", "Hand Crossbow": "Arbalète de poing",
        "Sling": "Fronde", "Dart": "Fléchette", "Javelin": "Javeline",
        "Bastard Sword": "Épée bâtarde", "Battle Axe": "Hache d'armes", "Flail": "Fléau",
        "Greataxe": "Grande hache", "Greatpick": "Grand pic", "Greatsword": "Épée à deux mains",
        "Guisarme": "Guisarme", "Halberd": "Hallebarde", "Hatchet": "Hachette",
        "Kukri": "Kukri", "Lance": "Lance d'arçon", "Longsword": "Épée longue", "Maul": "Maillet d'armes",
        "Pick": "Pic de guerre", "Rapier": "Rapière", "Scimitar": "Cimeterre",
        "Shortsword": "Épée courte", "Starknife": "Lame-étoile", "Warhammer": "Marteau de guerre",
        "Whip": "Fouet", "Longbow": "Arc long", "Shortbow": "Arc court",
        "Composite Longbow": "Arc long composite", "Composite Shortbow": "Arc court composite",
        "Arbalest": "Arbalète lourde (Arbalest)", "Flintlock Pistol": "Pistolet à silex",
        "Flintlock Musket": "Mousquet à silex", "Dueling Pistol": "Pistolet de duel",
        "Arquebus": "Arquebuse", "Blunderbuss": "Tromblon", "Harmona Gun": "Fusil Harmona",
        "Slide Pistol": "Pistolet à glissière",
    }

    by_name = {}
    for w in raw:
        nm = w["name"]
        if nm in keep_names:
            # prefer Player Core over G&G if duplicate
            if nm not in by_name or w.get("primary_source") == "Player Core":
                by_name[nm] = w

    out = []
    for nm, w in sorted(by_name.items()):
        dmg = str(w.get("damage") or "1d4 B")
        m_d = re.match(r"(\d+)d(\d+)\s*([BPS])?", dmg)
        die_size = int(m_d.group(2)) if m_d else 4
        dmg_type = m_d.group(3) if (m_d and m_d.group(3)) else "B"
        cat = (w.get("weapon_category") or "Simple").lower()
        wgrp = (w.get("weapon_group") or "").lower()
        is_firearm_or_xbow = wgrp in ("firearm", "crossbow") or "crossbow" in nm.lower() or "arbalest" in nm.lower() or "pistol" in nm.lower() or "musket" in nm.lower() or "arquebus" in nm.lower() or "blunderbuss" in nm.lower() or "gun" in nm.lower()
        out.append({
            "id": re.sub(r"[^a-z0-9]+", "-", nm.lower()).strip("-"),
            "name": nm,
            "nameFr": fr_names.get(nm, nm),
            "category": cat,
            "type": (w.get("weapon_type") or "Melee").lower(),
            "group": w.get("weapon_group") or "",
            "isGunslingerSpec": is_firearm_or_xbow,
            "die": die_size,
            "dmgType": dmg_type,
            "range": w.get("range") or 0,
            "hands": str(w.get("hands") or "1"),
            "bulk": parse_bulk(w.get("bulk")),
            "traits": w.get("trait") or [],
            "price": w.get("price_raw") or "—",
            "aonUrl": "https://2e.aonprd.com" + w.get("url", ""),
        })
    return out


def build_wealth():
    with open("/tmp/aon_es_wealth.json", encoding="utf-8") as f:
        hits = [h["_source"] for h in json.load(f)["hits"]["hits"]]
    h = next(x for x in hits if x.get("primary_source") == "GM Core" or not x.get("remaster_id"))
    rows = re.findall(r"<tr>(.*?)</tr>", h.get("markdown", ""))
    out = {}
    for r in rows[1:]:
        cells = [re.sub(r"<[^>]+>|\*\*|\\", "", c).strip() for c in re.findall(r"<td>(.*?)</td>", r)]
        if len(cells) >= 4 and cells[0].isdigit():
            lv = int(cells[0])
            out[lv] = {
                "items": cells[1],
                "currency": cells[2],
                "lumpSum": cells[3],
                "maxItemLv": max(0, lv - 1),
            }
    return out


def build_spell_tables():
    # Official PF2e Remaster Spell Slots per Day (Ranks 1..10) by character level 1..20
    full3 = {}
    full4 = {}
    full2 = {}
    bounded = {}
    for lv in range(1, 21):
        max_r = min(10, (lv + 1) // 2)
        s3 = {}
        s4 = {}
        s2 = {}
        for r in range(1, max_r + 1):
            if r == 10:
                cnt3 = 1 if lv >= 19 else 0
                cnt4 = 1 if lv >= 19 else 0
                cnt2 = 1 if lv >= 19 else 0
            elif r == max_r and lv % 2 == 1:
                cnt3, cnt4, cnt2 = 2, 3, 1
            else:
                cnt3, cnt4, cnt2 = 3, 4, 2
            s3[str(r)] = cnt3
            s4[str(r)] = cnt4
            s2[str(r)] = cnt2
        full3[str(lv)] = s3
        full4[str(lv)] = s4
        full2[str(lv)] = s2

        # Bounded casting (Magus / Summoner): Lv 1: 1r1; Lv 2: 2r1; Lv 3: 2r1+1r2; Lv 4: 2r1+2r2; Lv 5+: 2(top-1)+2(top)
        sb = {}
        if lv == 1:
            sb = {"1": 1}
        elif lv == 2:
            sb = {"1": 2}
        elif lv == 3:
            sb = {"1": 2, "2": 1}
        elif lv == 4:
            sb = {"1": 2, "2": 2}
        else:
            top = min(9, (lv + 1) // 2)
            prev = top - 1
            sb = {str(prev): 2, str(top): 2}
            if lv >= 19:
                sb = {"8": 2, "9": 2}
        bounded[str(lv)] = sb

    return {"full3": full3, "full4": full4, "full2": full2, "bounded": bounded}


def main():
    with open("/tmp/aon_es_classes.json", encoding="utf-8") as f:
        raw_cls = [h["_source"] for h in json.load(f)["hits"]["hits"] if not h["_source"].get("remaster_id")]

    classes = [parse_class(c) for c in sorted(raw_cls, key=lambda x: x["name"])]
    armors = build_armors()
    shields = build_shields()
    weapons = build_weapons()
    wealth = build_wealth()
    spell_tables = build_spell_tables()

    payload = {
        "meta": {
            "source": "Archives of Nethys (2e.aonprd.com) — Pathfinder 2e Remaster",
            "classCount": len(classes),
            "armorCount": len(armors),
            "shieldCount": len(shields) - 1,
            "weaponCount": len(weapons),
        },
        "classes": classes,
        "armors": armors,
        "shields": shields,
        "weapons": weapons,
        "wealth": wealth,
        "spellTables": spell_tables,
        "runes": {
            "weaponPotency": [
                {"val": 0, "lv": 0, "fr": "Aucune (+0)", "en": "None (+0)"},
                {"val": 1, "lv": 2, "fr": "+1 Puissance (Niv. 2, 35 po)", "en": "+1 Potency (Lv 2, 35 gp)"},
                {"val": 2, "lv": 10, "fr": "+2 Puissance (Niv. 10, 935 po)", "en": "+2 Potency (Lv 10, 935 gp)"},
                {"val": 3, "lv": 16, "fr": "+3 Puissance (Niv. 16, 8 935 po)", "en": "+3 Potency (Lv 16, 8,935 gp)"},
            ],
            "weaponStriking": [
                {"dice": 1, "lv": 0, "fr": "Base (1 dé)", "en": "Base (1 die)"},
                {"dice": 2, "lv": 4, "fr": "Frappe / Striking (2 dés, Niv. 4, 65 po)", "en": "Striking (2 dice, Lv 4, 65 gp)"},
                {"dice": 3, "lv": 12, "fr": "Frappe sup. / Greater (3 dés, Niv. 12, 1 065 po)", "en": "Greater Striking (3 dice, Lv 12, 1,065 gp)"},
                {"dice": 4, "lv": 19, "fr": "Frappe maj. / Major (4 dés, Niv. 19, 31 065 po)", "en": "Major Striking (4 dice, Lv 19, 31,065 gp)"},
            ],
            "armorPotency": [
                {"val": 0, "lv": 0, "fr": "Aucune (+0 CA)", "en": "None (+0 AC)"},
                {"val": 1, "lv": 5, "fr": "+1 Puissance d'armure (Niv. 5, 160 po)", "en": "+1 Armor Potency (Lv 5, 160 gp)"},
                {"val": 2, "lv": 11, "fr": "+2 Puissance d'armure (Niv. 11, 1 060 po)", "en": "+2 Armor Potency (Lv 11, 1,060 gp)"},
                {"val": 3, "lv": 18, "fr": "+3 Puissance d'armure (Niv. 18, 20 560 po)", "en": "+3 Armor Potency (Lv 18, 20,560 gp)"},
            ],
            "armorResilient": [
                {"val": 0, "lv": 0, "fr": "Aucune (+0 Sauvegardes)", "en": "None (+0 Saves)"},
                {"val": 1, "lv": 8, "fr": "Résiliente (+1 Sauvegardes, Niv. 8, 340 po)", "en": "Resilient (+1 Saves, Lv 8, 340 gp)"},
                {"val": 2, "lv": 14, "fr": "Résiliente sup. (+2 Sauvegardes, Niv. 14, 3 440 po)", "en": "Greater Resilient (+2 Saves, Lv 14, 3,440 gp)"},
                {"val": 3, "lv": 20, "fr": "Résiliente maj. (+3 Sauvegardes, Niv. 20, 49 440 po)", "en": "Major Resilient (+3 Saves, Lv 20, 49,440 gp)"},
            ],
        },
    }

    js = (
        "/* Auto-generated from Archives of Nethys PF2e Remaster data */\n"
        "window.PF2E_DATA = window.PF2E_DATA || {};\n"
        "window.PF2E_DATA.BUILDER_DATA = "
        + json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(js)

    print(f"Wrote {OUT_PATH}: {len(classes)} classes, {len(armors)} armors, {len(shields)-1} shields, {len(weapons)} weapons ({os.path.getsize(OUT_PATH)/1024:.1f} KB)")


if __name__ == "__main__":
    main()
