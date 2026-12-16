#!/usr/bin/env python3
"""
Generator for 12 themed PF2e Remaster Level-3 Parties (4 to 5 players, 4 difficulty tiers)
= 56 standalone offline HTML character sheets in fiches/groupes/<group-slug>/
+ central interactive portal fiches/index.html (including the 6 Goblin sheets).

Features on every sheet:
- 100% self-contained single-file HTML (sendable standalone to any player)
- Full FR <-> EN bilingual toggle synced across tabs via localStorage["pf2e-lang"]
- Dual Theme Parchemin & Encre / Parchment (Light) <-> Ardoise Moderne / Slate (Dark), synced via localStorage["pf2e-theme"]
- Full Words / Abbreviations toggle synced via localStorage["pf2e-labels"]
- Live HP bar, Temp HP, Wounded (0-3, NO Dying counter), Hero Points, AC, Speed, Quick Conditions
- Interactive tabs + dedicated locked "🔒 Boucle de tour / Turn Loop" tab with opening confirmation
- Spell/Focus/Resource tracker, coin purse, session notes (persisted in localStorage)
- Clean A4 @media print stylesheet
"""
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pf2e_ref_fr import REF_DATA, REF_MODAL_CSS, build_ref_modal_js
from pf2e_spells_lv3 import build_spellbook_for
from oneshot_abilities_i18n import FEATS_I18N, SKILL_FR_RICH, SKILL_EN_RICH

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FICHES_DIR = os.path.join(BASE, "fiches")
GROUPS_DIR = os.path.join(FICHES_DIR, "groupes")

CLASS_FR = {
    "Alchemist": "Alchimiste", "Animist": "Animiste", "Barbarian": "Barbare",
    "Bard": "Barde", "Champion": "Champion", "Cleric": "Prêtre", "Druid": "Druide",
    "Exemplar": "Exemplar", "Fighter": "Guerrier", "Gunslinger": "Pistolero",
    "Inventor": "Inventeur", "Investigator": "Enquêteur", "Kineticist": "Kinétiste",
    "Magus": "Magus", "Monk": "Moine", "Oracle": "Oracle", "Psychic": "Psychique",
    "Ranger": "Rôdeur", "Rogue": "Roublard", "Sorcerer": "Ensorceleur",
    "Summoner": "Invocateur", "Swashbuckler": "Bretteur", "Thaumaturge": "Thaumaturge",
    "Witch": "Sorcière", "Wizard": "Magicien"
}

ROLE_FR = {
    "Striker": "Combattant offensif",
    "Tank": "Protecteur / Tank",
    "Defender": "Protecteur / Tank",
    "Support": "Soutien & Soins",
    "Controller": "Contrôle du terrain",
    "Utility": "Expert compétences",
    "Skill Monkey": "Expert compétences",
    "Hybrid": "Polyvalent"
}

ROLE_EN = {
    "Striker": "Offensive Striker",
    "Tank": "Defender / Tank",
    "Defender": "Defender / Tank",
    "Support": "Support & Healing",
    "Controller": "Battlefield Controller",
    "Utility": "Skill Specialist",
    "Skill Monkey": "Skill Specialist",
    "Hybrid": "Versatile Hybrid"
}

TRADITION_FR = {
    "Non-Magical": "Non-magique",
    "Divine": "Divine",
    "Occult": "Occulte",
    "Primal": "Primale",
    "Arcane": "Arcanique",
    "Variable": "Variable"
}

SKILL_FR = {
    "Acrobatics": ("Acrobaties", "Équilibre, Roulade, Échapper"),
    "Arcana": ("Arcanes", "Se souvenir (Magie/Dragons), Identifier magie"),
    "Athletics": ("Athlétisme", "Empoigner, Croc-en-jambe, Pousser, Escalader"),
    "Crafting": ("Artisanat", "Réparer bouclier/objet, Fabriquer, Se souvenir"),
    "Deception": ("Duperie", "Feinter, Mentir, Créer une diversion"),
    "Diplomacy": ("Diplomatie", "Faire bonne impression, Solliciter, Infos"),
    "Intimidation": ("Intimidation", "Démoraliser (-1/-2 ennemi !), Contraindre"),
    "Medicine": ("Médecine", "Soigner les blessures (10 min), Médecine de combat"),
    "Nature": ("Nature", "Se souvenir (Bêtes/Plantes/Fées), Diriger animal"),
    "Occultism": ("Occultisme", "Se souvenir (Aberrations/Esprits), Identifier"),
    "Performance": ("Représentation", "Représenter, Compositions, Fasciner"),
    "Religion": ("Religion", "Se souvenir (Morts-vivants/Fiélons/Célestes)"),
    "Society": ("Société", "Se souvenir (Humanoïdes), Déchiffrer, Faux"),
    "Stealth": ("Discrétion", "Se cacher, Se faufiler (Sneak), Dissimuler"),
    "Survival": ("Survie", "Pister, S'orienter, Subsister"),
    "Thievery": ("Vol", "Crocheter, Désamorcer piège, Vol à la tire")
}

SKILL_EN = {
    "Acrobatics": ("Acrobatics", "Balance, Tumble Through, Escape"),
    "Arcana": ("Arcana", "Recall Knowledge (Magic/Dragons), Identify Magic"),
    "Athletics": ("Athletics", "Grapple, Trip, Shove, Climb, Swim"),
    "Crafting": ("Crafting", "Repair Shield/Item, Craft, Recall Knowledge"),
    "Deception": ("Deception", "Feint, Lie, Create a Diversion"),
    "Diplomacy": ("Diplomacy", "Make an Impression, Request, Gather Info"),
    "Intimidation": ("Intimidation", "Demoralize (-1/-2 to foe!), Coerce"),
    "Medicine": ("Medicine", "Treat Wounds (10 min), Battle Medicine"),
    "Nature": ("Nature", "Recall Knowledge (Beasts/Plants/Fey), Command Animal"),
    "Occultism": ("Occultism", "Recall Knowledge (Aberrations/Spirits), Identify"),
    "Performance": ("Performance", "Perform, Compositions, Fascinate"),
    "Religion": ("Religion", "Recall Knowledge (Undead/Fiends/Celestials)"),
    "Society": ("Society", "Recall Knowledge (Humanoids), Decipher, Forgery"),
    "Stealth": ("Stealth", "Hide, Sneak, Conceal an Object"),
    "Survival": ("Survival", "Track, Sense Direction, Subsist"),
    "Thievery": ("Thievery", "Pick a Lock, Disable Device/Trap, Steal")
}

CLASS_ACCENTS = {
    "Alchemist": ("#10b981", "rgba(16,185,129,0.14)", "rgba(16,185,129,0.52)"),
    "Animist": ("#14b8a6", "rgba(20,184,166,0.14)", "rgba(20,184,166,0.52)"),
    "Barbarian": ("#dc2626", "rgba(220,38,38,0.14)", "rgba(220,38,38,0.52)"),
    "Bard": ("#9333ea", "rgba(147,51,234,0.14)", "rgba(147,51,234,0.52)"),
    "Champion": ("#d97706", "rgba(217,119,6,0.14)", "rgba(217,119,6,0.52)"),
    "Cleric": ("#ca8a04", "rgba(202,138,4,0.14)", "rgba(202,138,4,0.52)"),
    "Druid": ("#16a34a", "rgba(22,163,74,0.14)", "rgba(22,163,74,0.52)"),
    "Exemplar": ("#ea580c", "rgba(234,88,12,0.14)", "rgba(234,88,12,0.52)"),
    "Fighter": ("#b91c1c", "rgba(185,28,28,0.14)", "rgba(185,28,28,0.52)"),
    "Gunslinger": ("#475569", "rgba(71,85,105,0.16)", "rgba(100,116,139,0.55)"),
    "Inventor": ("#0284c7", "rgba(2,132,199,0.14)", "rgba(2,132,199,0.52)"),
    "Investigator": ("#4f46e5", "rgba(79,70,229,0.14)", "rgba(79,70,229,0.52)"),
    "Kineticist": ("#0891b2", "rgba(8,145,178,0.14)", "rgba(8,145,178,0.52)"),
    "Magus": ("#2563eb", "rgba(37,99,235,0.14)", "rgba(37,99,235,0.52)"),
    "Monk": ("#d97706", "rgba(217,119,6,0.14)", "rgba(217,119,6,0.52)"),
    "Oracle": ("#ea580c", "rgba(234,88,12,0.14)", "rgba(234,88,12,0.52)"),
    "Psychic": ("#7c3aed", "rgba(124,58,237,0.14)", "rgba(124,58,237,0.52)"),
    "Ranger": ("#059669", "rgba(5,150,105,0.14)", "rgba(5,150,105,0.52)"),
    "Rogue": ("#334155", "rgba(51,65,85,0.16)", "rgba(100,116,139,0.55)"),
    "Sorcerer": ("#e11d48", "rgba(225,29,72,0.14)", "rgba(225,29,72,0.52)"),
    "Summoner": ("#0d9488", "rgba(13,148,136,0.14)", "rgba(13,148,136,0.52)"),
    "Swashbuckler": ("#db2777", "rgba(219,39,119,0.14)", "rgba(219,39,119,0.52)"),
    "Thaumaturge": ("#7e22ce", "rgba(126,34,206,0.14)", "rgba(126,34,206,0.52)"),
    "Witch": ("#6d28d9", "rgba(109,40,217,0.14)", "rgba(109,40,217,0.52)"),
    "Wizard": ("#1d4ed8", "rgba(29,78,216,0.14)", "rgba(29,78,216,0.52)")
}

PARTIES = [
    # === FACILE / EASY ===
    {
        "num": 1,
        "slug": "groupe-01-classique",
        "title": "L'Équipe Classique Insubmersible",
        "titleEn": "The Unsinkable Classic Party",
        "difficulty": "facile",
        "diffLabel": "🟢 Facile",
        "diffLabelEn": "🟢 Easy",
        "sizeLabel": "4 ou 5 joueurs",
        "sizeLabelEn": "4 or 5 players",
        "synergy": "Ultra-stable, boucles directes, gros dégâts et 4 Guérisons gratuites au rang max pour rattraper n'importe quelle erreur.",
        "synergyEn": "Rock-solid, straightforward turn loops, heavy damage, and 4 free max-rank Heals to recover from any mistake.",
        "members": [
            ("fighter-1", False),
            ("barbarian-1", False),
            ("cleric-1", False),
            ("ranger-3", False),
            ("bard-1", True),
        ]
    },
    {
        "num": 2,
        "slug": "groupe-02-mur-acier-foi",
        "title": "Le Mur d'Acier & Foi",
        "titleEn": "The Wall of Steel & Faith",
        "difficulty": "facile",
        "diffLabel": "🟢 Facile",
        "diffLabelEn": "🟢 Easy",
        "sizeLabel": "4 joueurs",
        "sizeLabelEn": "4 players",
        "synergy": "Le Champion réduit les dégâts sur ses 2 alliés de mêlée en réaction ; Imposition des mains + Guérison rendent le groupe increvable.",
        "synergyEn": "The Champion mitigates damage on two melee allies as a reaction; Lay on Hands + Heal make the party nearly unbreakable.",
        "members": [
            ("champion-1", False),
            ("fighter-2", False),
            ("monk-2", False),
            ("sorcerer-2", False),
        ]
    },
    {
        "num": 3,
        "slug": "groupe-03-frontiere",
        "title": "Les Aventuriers de la Frontière",
        "titleEn": "The Frontier Adventurers",
        "difficulty": "facile",
        "diffLabel": "🟢 Facile",
        "diffLabelEn": "🟢 Easy",
        "sizeLabel": "5 joueurs",
        "sizeLabelEn": "5 players",
        "synergy": "Double mêlée qui offre Pris par surprise (Off-Guard) au Roublard en permanence, avec double filet de sécurité en soins (Prêtre + Ensorceleur Primal).",
        "synergyEn": "Dual front-liners provide constant Off-Guard flanking for the Rogue, backed by a double healing safety net (Cleric + Primal Sorcerer).",
        "members": [
            ("barbarian-2", False),
            ("ranger-1", False),
            ("rogue-1", False),
            ("cleric-2", False),
            ("sorcerer-1", False),
        ]
    },

    # === INTERMÉDIAIRE / INTERMEDIATE ===
    {
        "num": 4,
        "slug": "groupe-04-compagnie-equilibree",
        "title": "La Compagnie Équilibrée",
        "titleEn": "The Balanced Company",
        "difficulty": "intermediaire",
        "diffLabel": "🟡 Intermédiaire",
        "diffLabelEn": "🟡 Intermediate",
        "sizeLabel": "4 ou 5 joueurs",
        "sizeLabelEn": "4 or 5 players",
        "synergy": "Enseigne la vraie force tactique de PF2e : tenaille (Off-Guard) + Hymne de courage + libération/protection en réaction + sorts arcaniques.",
        "synergyEn": "Showcases PF2e's core tactical teamwork: flanking (Off-Guard) + Courageous Anthem + reaction liberation/protection + arcane control.",
        "members": [
            ("champion-2", False),
            ("rogue-2", False),
            ("bard-1", False),
            ("sorcerer-3", False),
            ("monk-1", True),
        ]
    },
    {
        "num": 5,
        "slug": "groupe-05-chasseurs-monstres",
        "title": "Les Chasseurs de Monstres",
        "titleEn": "The Monster Hunters",
        "difficulty": "intermediaire",
        "diffLabel": "🟡 Intermédiaire",
        "diffLabelEn": "🟡 Intermediate",
        "sizeLabel": "4 joueurs",
        "sizeLabelEn": "4 players",
        "synergy": "Identifie immédiatement les faiblesses (Rôdeur Outwit + Barde Énigme), verrouille le terrain à la hallebarde et foudroie à distance.",
        "synergyEn": "Instantly identifies monster weaknesses (Outwit Ranger + Enigma Bard), locks down the battlefield with halberd reach, and blasts from range.",
        "members": [
            ("ranger-2", False),
            ("fighter-3", False),
            ("druid-3", False),
            ("bard-3", False),
        ]
    },
    {
        "num": 6,
        "slug": "groupe-06-escouade-urbaine",
        "title": "L'Escouade Urbaine & Critiques",
        "titleEn": "The Urban Crit Squad",
        "difficulty": "intermediaire",
        "diffLabel": "🟡 Intermédiaire",
        "diffLabelEn": "🟡 Intermediate",
        "sizeLabel": "5 joueurs",
        "sizeLabelEn": "5 players",
        "synergy": "Empile Croc-en-jambe, Off-Guard et Hymne de courage pour créer un écart de +3/+4 qui fait pleuvoir les critiques du Pistolero Sniper et du Bretteur.",
        "synergyEn": "Stacks Trip, Off-Guard, and Courageous Anthem to swing accuracy by +3/+4, triggering relentless critical hits for the Sniper Gunslinger and Swashbuckler.",
        "members": [
            ("swashbuckler-3", False),
            ("rogue-3", False),
            ("gunslinger-1", False),
            ("bard-2", False),
            ("cleric-1", False),
        ]
    },

    # === AVANCÉ / ADVANCED ===
    {
        "num": 7,
        "slug": "groupe-07-lames-arcaniques",
        "title": "Les Lames Arcaniques",
        "titleEn": "The Arcane Blades",
        "difficulty": "avance",
        "diffLabel": "🟠 Avancé",
        "diffLabelEn": "🟠 Advanced",
        "sizeLabel": "4 ou 5 joueurs",
        "sizeLabelEn": "4 or 5 players",
        "synergy": "Exploite toutes les faiblesses ennemies (Thaumaturge + Magus), mais exige une gestion rigoureuse des recharges de Frappe de sort et du placement.",
        "synergyEn": "Exploits every enemy weakness (Thaumaturge + Magus), while rewarding careful Spellstrike recharge management and tactical positioning.",
        "members": [
            ("magus-2", False),
            ("thaumaturge-2", False),
            ("druid-2", False),
            ("bard-3", False),
            ("champion-1", True),
        ]
    },
    {
        "num": 8,
        "slug": "groupe-08-maitres-elements",
        "title": "Les Maîtres des Éléments",
        "titleEn": "The Masters of the Elements",
        "difficulty": "avance",
        "diffLabel": "🟠 Avancé",
        "diffLabelEn": "🟠 Advanced",
        "sizeLabel": "4 joueurs",
        "sizeLabelEn": "4 players",
        "synergy": "Le Kinétiste (Bois & Terre) assure contrôle et boucliers à volonté pendant que le Bretteur, l'Oracle Cosmos et le Magicien rythment les tours.",
        "synergyEn": "The Wood & Earth Kineticist delivers at-will shields and control while the Swashbuckler, Cosmos Oracle, and Wizard dictate the pace of combat.",
        "members": [
            ("kineticist-2", False),
            ("swashbuckler-1", False),
            ("oracle-2", False),
            ("wizard-1", False),
        ]
    },
    {
        "num": 9,
        "slug": "groupe-09-acier-poudre-malefices",
        "title": "Acier, Poudre & Maléfices",
        "titleEn": "Steel, Powder & Hexes",
        "difficulty": "avance",
        "diffLabel": "🟠 Avancé",
        "diffLabelEn": "🟠 Advanced",
        "sizeLabel": "5 joueurs",
        "sizeLabelEn": "5 players",
        "synergy": "Coordination fine entre Overdrive/Unstable, rechargements du Drifter, contrôle à l'allonge, Calice du Thaumaturge et Maléfices de la Sorcière.",
        "synergyEn": "Fine-tuned coordination between Overdrive/Unstable, Drifter reloads, Reach control, Thaumaturge Chalice, and Witch Hexes.",
        "members": [
            ("inventor-3", False),
            ("gunslinger-3", False),
            ("fighter-3", False),
            ("thaumaturge-3", False),
            ("witch-3", False),
        ]
    },

    # === DIFFICILE / HARD ===
    {
        "num": 10,
        "slug": "groupe-10-cercle-strateges",
        "title": "Le Cercle des Stratèges",
        "titleEn": "The Circle of Strategists",
        "difficulty": "difficile",
        "diffLabel": "🔴 Difficile",
        "diffLabelEn": "🔴 Hard",
        "sizeLabel": "4 ou 5 joueurs",
        "sizeLabelEn": "4 or 5 players",
        "synergy": "L'Alchimiste et l'Oracle posent faiblesses et malus, la Sorcière Resentment prolonge les états sur les boss, et l'Enquêteur voit son d20 avant d'agir.",
        "synergyEn": "The Alchemist and Oracle apply weaknesses and debuffs, the Resentment Witch extends boss conditions, and the Investigator sees their d20 roll before acting.",
        "members": [
            ("alchemist-2", False),
            ("investigator-1", False),
            ("witch-1", False),
            ("oracle-1", False),
            ("summoner-1", True),
        ]
    },
    {
        "num": 11,
        "slug": "groupe-11-occultistes-esprits",
        "title": "Les Occultistes & Esprits",
        "titleEn": "The Occultists & Spirits",
        "difficulty": "difficile",
        "diffLabel": "🔴 Difficile",
        "diffLabelEn": "🔴 Hard",
        "sizeLabel": "4 joueurs",
        "sizeLabelEn": "4 players",
        "synergy": "Chaque PJ pilote un système unique (Apparitions quotidiennes, Unleash Psyche, Act Together à 2 corps, Esoterica) avec un plafond tactique massif.",
        "synergyEn": "Every PC pilots a distinct mechanical engine (daily Apparitions, Unleash Psyche, two-body Act Together, Esoterica) with a massive tactical ceiling.",
        "members": [
            ("animist-1", False),
            ("psychic-2", False),
            ("summoner-2", False),
            ("thaumaturge-1", False),
        ]
    },
    {
        "num": 12,
        "slug": "groupe-12-artificiers-preparateurs",
        "title": "L'Escouade d'Artificiers & Préparateurs",
        "titleEn": "The Artificers & Planners Squad",
        "difficulty": "difficile",
        "diffLabel": "🔴 Difficile",
        "diffLabelEn": "🔴 Hard",
        "sizeLabel": "5 joueurs",
        "sizeLabelEn": "5 players",
        "synergy": "Préparation matinale chirurgicale : mutagènes, substitution de sorts, médecine légale, Ikons divins de l'Exemplar et malédiction de l'Oracle de Vie.",
        "synergyEn": "Surgical daily preparation: mutagens, Spell Substitution, forensic medicine, Exemplar divine Ikons, and Life Oracle curse management.",
        "members": [
            ("alchemist-3", False),
            ("wizard-2", False),
            ("investigator-2", False),
            ("exemplar-2", False),
            ("oracle-3", False),
        ]
    },
]

GOBLINS_META = [
    {
        "name": "Berserker",
        "clsFr": "Barbare (Giant Instinct)", "clsEn": "Barbarian (Giant Instinct)",
        "file": "fiche-berserker.html",
        "metaFr": "48 Points de vie • Classe d'armure 21", "metaEn": "48 Hit Points • Armor Class 21",
    },
    {
        "name": "Croqueacier",
        "clsFr": "Guerrier (Razortooth)", "clsEn": "Fighter (Razortooth)",
        "file": "fiche-croqueacier.html",
        "metaFr": "42 Points de vie • Classe d'armure 20", "metaEn": "42 Hit Points • Armor Class 20",
    },
    {
        "name": "Danceguerre",
        "clsFr": "Barde (Trickster)", "clsEn": "Bard (Trickster)",
        "file": "fiche-danceguerre.html",
        "metaFr": "37 Points de vie • Classe d'armure 19", "metaEn": "37 Hit Points • Armor Class 19",
    },
    {
        "name": "Forgelame",
        "clsFr": "Runesmith (Irongut)", "clsEn": "Runesmith (Irongut)",
        "file": "fiche-forgelame.html",
        "metaFr": "33 Points de vie • Classe d'armure 20/22", "metaEn": "33 Hit Points • Armor Class 20/22",
    },
    {
        "name": "Pyrochaman",
        "clsFr": "Oracle (Flames)", "clsEn": "Oracle (Flames)",
        "file": "fiche-pyrochaman.html",
        "metaFr": "33 Points de vie • Classe d'armure 17", "metaEn": "33 Hit Points • Armor Class 17",
    },
    {
        "name": "Traqueur",
        "clsFr": "Rôdeur (Outwit)", "clsEn": "Ranger (Outwit)",
        "file": "fiche-traqueur.html",
        "metaFr": "39 Points de vie • Classe d'armure 20/22", "metaEn": "39 Hit Points • Armor Class 20/22",
    },
]


def load_lv3_builds():
    code = (
        "global.window={PF2E_DATA:{}};"
        "require('./data/characters_lv3.js');"
        "const map={};"
        "window.PF2E_DATA.LV3_CLASSES.forEach(c=>c.builds.forEach(b=>{map[b.id]=b;}));"
        "process.stdout.write(JSON.stringify(map));"
    )
    res = subprocess.run(["node", "-e", code], cwd=BASE, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def slugify(text):
    s = text.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s


def strip_html(text):
    return re.sub(r"<[^>]+>", "", str(text or "")).strip()


def categorize_feat(label):
    """Classify a feat/ability into feature / ancestry / class / skill / general."""
    low = str(label or "").lower()
    if any(k in low for k in (
        "natural ambition", "general training", "orc ferocity", "burn it!",
        "(human)", "(goblin", "(dwarf", "(elf", "(gnome", "(halfling", "(orc"
    )):
        return "ancestry"
    if any(k in low for k in (
        "toughness", "fleet (", "incredible initiative", "shield block", "armor proficiency"
    )) or low in ("fleet", "shield block"):
        return "general"
    if any(k in low for k in (
        "battle medicine", "bon mot", "intimidating glare", "titan wrestler",
        "continual recovery", "ward medic", "quick identification", "quick repair",
        "alchemical crafting", "assured knowledge", "assurance", "treat wounds"
    )):
        return "skill"
    if any(k in low for k in (
        "bravery", "reactive strike", "spellstrike", "act together", "unleash psyche",
        "hunt prey", "deny advantage", "mystic strikes", "root epithet", "blessed shield",
        "blessed armament", "vivacious speed", "opportune riposte", "shared vigilance",
        "drain bonded item", "spell substitution", "sorcerous potency", "signature spells",
        "conservation of energy", "ongoing misery", "explode", "drink from the chalice",
        "amulet's abeyance", "mirror's reflection", "liberating step", "destructive vengeance",
        "covered reload", "reloading strike", "raconteur's reload", "gymnast",
        "circle of spirits", "starshot", "mirrored aegis", "victor's wreath",
        "fire impulse junction", "muscular exoskeleton", "quick tincture", "lay on hands",
        "incendiary aura", "spray of stars", "life link", "angelic halo", "boost eidolon",
        "protect companion", "shielding strike", "cornucopia", "untamed form", "tempest surge",
        "hardwood armor", "fresh produce", "hail of splinters", "four winds", "ocean's balm",
        "flying flame", "burning jet", "aerial boomerang"
    )):
        return "feature"
    return "class"


def enrich_feats(feats):
    """Attach FR/EN descriptions, actions, and clean category tags to all feats/abilities."""
    out = []
    for f in (feats or []):
        entry = dict(f) if isinstance(f, dict) else {
            "label": str(f),
            "url": "https://2e.aonprd.com/Search.aspx?q=" + str(f).replace(" ", "+")
        }
        lbl = entry.get("label", "") or entry.get("name", "")
        entry["label"] = lbl
        meta = FEATS_I18N.get(lbl)
        if meta:
            entry.setdefault("labelFr", meta["fr"])
            entry.setdefault("act", meta["act"])
            entry.setdefault("descFr", meta["descFr"])
            entry.setdefault("descEn", meta["descEn"])
        entry["cat"] = entry.get("cat") or categorize_feat(lbl)
        out.append(entry)
    return out


def infer_resources(b):
    """Non-spell class resources (spell slots & focus points live in B.spellbook)."""
    cls = b["className"]
    attrs = b.get("attrs", {})
    int_mod = int(str(attrs.get("Int", "+0")).replace("+", "").replace("−", "-").strip())
    if cls == "Alchemist":
        return {
            "extraLabel": f"Fioles polyvalentes (max {2 + int_mod} • +2 / 10 min)",
            "extraLabelEn": f"Versatile Vials (max {2 + int_mod} • +2 / 10 min)",
            "extraCount": 2 + int_mod,
            "extra2Label": f"Alchimie avancée quotidienne ({4 + int_mod} objets niv. ≤ 3)",
            "extra2LabelEn": f"Daily Advanced Alchemy ({4 + int_mod} items lv ≤ 3)",
            "extra2Count": 4 + int_mod,
        }
    if cls == "Psychic":
        return {
            "extraLabel": "Psyché libérée — tours actifs (+4 dégâts de sort !)",
            "extraLabelEn": "Unleash Psyche — active rounds (+4 spell damage!)",
            "extraCount": 2,
        }
    if cls == "Inventor":
        return {
            "extraLabel": "Action Instable utilisée (test nu DD 15 ; 10 min recharge)",
            "extraLabelEn": "Unstable Action used (DC 15 flat check; 10 min recharge)",
            "extraCount": 1,
        }
    if cls == "Investigator" and "Alchemical" in str(b.get("subclass", "")):
        return {
            "extraLabel": "Teintures rapides quotidiennes (élixir/outil)",
            "extraLabelEn": "Daily Quick Tinctures (elixirs/tools)",
            "extraCount": 4,
        }
    return {}


SHEET_TEMPLATE = r"""<!DOCTYPE html>
<html lang="fr" data-lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<style>
:root{
  color-scheme:light;
  --bg:#f4eee3; --bg-deep:#ebe3d4; --card:#fdfbf6; --card-alt:#f8f3e9;
  --topbar-bg:rgba(235,227,212,.95);
  --border:#d4c7b2; --ink:#26211c; --ink-strong:#14100d; --ink-soft:#3f372e; --mute:#665c4e;
  --gold:#8c2323; --gold-bright:#a82a2a; --gold-soft:rgba(140,35,35,.10); --gold-border:rgba(140,35,35,.38);
  --accent:__ACCENT__; --accent-soft:__ACCENT_SOFT__; --accent-border:__ACCENT_BORDER__;
  --on-accent:#14100d;
  --ok:#047857; --warn:#b45309; --danger:#b91c1c; --info:#0369a1;
  --rk-t-fg:#92400e; --rk-t-bg:rgba(180,83,9,.10); --rk-t-bd:rgba(180,83,9,.35);
  --rk-e-fg:#075985; --rk-e-bg:rgba(3,105,161,.10); --rk-e-bd:rgba(3,105,161,.35);
  --rk-m-fg:#065f46; --rk-m-bg:rgba(4,120,87,.10); --rk-m-bd:rgba(4,120,87,.35);
  --note-bg:rgba(180,130,40,.11); --note-bd:rgba(160,115,35,.38); --note-fg:#5c3d0e;
  --shadow:0 4px 16px rgba(48,36,20,.08),0 1px 3px rgba(48,36,20,.06);
}
html[data-theme="dark"]{
  color-scheme:dark;
  --bg:#121418; --bg-deep:#0d0f13; --card:#1a1e25; --card-alt:#15181e;
  --topbar-bg:rgba(13,15,19,.95);
  --border:#303845; --ink:#e2e7ee; --ink-strong:#f8fafc; --ink-soft:#cbd5e1; --mute:#9aa3af;
  --gold:#d89a58; --gold-bright:#ebb270; --gold-soft:rgba(216,154,88,.15); --gold-border:rgba(216,154,88,.48);
  --on-accent:#f8fafc;
  --ok:#34d399; --warn:#fbbf24; --danger:#f87171; --info:#38bdf8;
  --rk-t-fg:#f6c874; --rk-t-bg:rgba(234,179,8,.14); --rk-t-bd:rgba(234,179,8,.4);
  --rk-e-fg:#7dd3fc; --rk-e-bg:rgba(56,189,248,.16); --rk-e-bd:rgba(56,189,248,.45);
  --rk-m-fg:#6ee7b7; --rk-m-bg:rgba(52,211,153,.16); --rk-m-bd:rgba(52,211,153,.45);
  --note-bg:rgba(216,154,88,.10); --note-bd:rgba(216,154,88,.35); --note-fg:#f5d09c;
  --shadow:0 16px 36px rgba(0,0,0,.32);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0; background:var(--bg); color:var(--ink);
  font:15px/1.55 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  -webkit-font-smoothing:antialiased;
  transition:background-color .2s ease, color .2s ease;
}
a{color:var(--info); text-decoration:none}
a:hover{text-decoration:underline}
code{
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.9em;
  background:var(--bg-deep); border:1px solid var(--border); padding:1px 5px; border-radius:4px;
}
.pf-act{
  display:inline-block; font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
  font-size:11.5px; font-weight:800; padding:1px 6px; border-radius:5px;
  color:var(--gold-bright); background:var(--gold-soft); border:1px solid var(--gold-border);
  white-space:nowrap;
}

.topbar{
  position:sticky; top:0; z-index:40;
  background:var(--topbar-bg); backdrop-filter:blur(8px);
  border-bottom:1px solid var(--border);
}
.topbar-in{
  max-width:1060px; margin:0 auto; padding:10px 16px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;
}
.team-nav{display:flex; flex-wrap:wrap; align-items:center; gap:6px}
.team-pill{
  font-size:12px; font-weight:600; padding:5px 9px; border-radius:8px;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; text-decoration:none;
}
.team-pill:hover{border-color:var(--gold); color:var(--gold-bright); text-decoration:none}
.team-pill.current{background:var(--accent-soft); border-color:var(--accent-border); color:var(--on-accent); font-weight:700}
.team-pill.hub{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright); font-weight:700}
.p2-mini{display:inline-flex; align-items:center; justify-content:center; padding:1px 5px; border-radius:4px; background:#8c2323; border:1px solid #d89a58; color:#fdfbf6; font-family:Cinzel,Georgia,serif; font-weight:800; font-size:10.5px; line-height:1.1; margin-right:4px}
.top-actions{display:flex; flex-wrap:wrap; gap:6px}

.btn{
  font:600 12px/1.2 inherit; padding:6px 11px; border-radius:8px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; display:inline-flex; align-items:center; gap:5px;
}
.btn:hover{border-color:var(--gold); color:var(--gold-bright)}
.btn-gold{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright)}
.btn-danger{background:rgba(185,28,28,.11); border-color:rgba(185,28,28,.45); color:var(--danger)}
.btn-xs{font-size:11px; padding:4px 8px; border-radius:6px}

input,textarea{
  font:inherit; color:var(--ink); background:var(--card-alt);
  border:1px solid var(--border); border-radius:8px; padding:5px 8px;
}
input:focus,textarea:focus{outline:none; border-color:var(--gold)}
input[type=number]{width:4.4em; font-variant-numeric:tabular-nums; text-align:center}
textarea{width:100%; min-height:92px; resize:vertical}

main{max-width:1060px; margin:0 auto; padding:20px 16px 64px}

.hero{
  background:linear-gradient(135deg, var(--card) 0%, var(--card-alt) 62%, var(--accent-soft) 100%);
  border:1px solid var(--gold-border); border-radius:16px;
  padding:20px 22px; box-shadow:var(--shadow); margin-bottom:16px;
}
.hero-top{display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:14px}
.badge-row{display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px}
.pill{
  display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:700;
  padding:3px 9px; border-radius:999px; letter-spacing:.03em; text-transform:uppercase;
  background:var(--bg-deep); border:1px solid var(--border); color:var(--mute);
}
.pill-accent{background:var(--accent-soft); border-color:var(--accent-border); color:var(--on-accent)}
.pill-gold{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright)}
h1{
  margin:0; font-family:Cinzel,Georgia,"Times New Roman",serif;
  font-size:clamp(1.6rem,3.3vw,2.2rem); font-weight:800; color:var(--ink-strong);
}
.name-row{display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:2px 0 4px}
.name-input{
  font-family:Cinzel,Georgia,"Times New Roman",serif;
  font-size:clamp(1.45rem,3vw,2.05rem); font-weight:800; color:var(--ink-strong);
  background:transparent; border:none; border-bottom:2px dashed var(--gold-border);
  border-radius:4px 4px 0 0; padding:2px 8px 2px 0; min-width:210px; width:min(100%, 420px);
  transition:.15s;
}
.name-input::placeholder{color:var(--mute); opacity:.72; font-weight:600; font-size:clamp(1rem,2vw,1.28rem)}
.name-input:focus{outline:none; border-bottom-style:solid; border-bottom-color:var(--gold); background:var(--card-alt); padding-left:6px}
.hero-sub{margin:4px 0 0; color:var(--ink-soft); font-size:14px}
.hero-bio{margin:8px 0 0; color:var(--mute); font-size:13px; max-width:780px; line-height:1.55}

.dash{display:grid; grid-template-columns:repeat(12,1fr); gap:10px; margin-bottom:16px}
.stat-card{
  min-width:0; background:var(--card); border:1px solid var(--border); border-radius:12px;
  padding:11px 13px; display:flex; flex-direction:column; justify-content:space-between; gap:6px;
  box-shadow:var(--shadow);
}
.span-4{grid-column:span 4}
.span-2{grid-column:span 2}
@media (max-width:860px){.span-4,.span-2{grid-column:span 6}}
@media (max-width:520px){.span-4,.span-2{grid-column:span 12}}
.stat-lbl{font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; color:var(--mute)}
.stat-val{font-family:Cinzel,Georgia,serif; font-size:1.45rem; font-weight:800; color:var(--ink-strong); line-height:1.15}
.stat-sub{font-size:11.5px; color:var(--mute)}
.hp-bar-wrap{height:7px; background:var(--bg-deep); border-radius:999px; overflow:hidden; border:1px solid var(--border)}
.hp-bar{height:100%; background:var(--ok); transition:width .2s, background .2s}
.hp-controls{display:flex; flex-wrap:wrap; align-items:center; gap:5px}
.hp-input{font-size:1.2rem; font-weight:800; width:3.6em !important; font-family:Cinzel,Georgia,serif; padding:2px 6px}
.pips{display:flex; gap:6px; align-items:center}
.pip{
  width:24px; height:24px; border-radius:999px; border:2px solid var(--border);
  background:var(--bg-deep); cursor:pointer; display:inline-flex; align-items:center; justify-content:center;
  font-size:11px; font-weight:800; color:var(--mute); transition:.15s;
}
.pip.on{background:var(--gold-soft); border-color:var(--gold-bright); color:var(--gold-bright)}

.cond-strip{
  background:var(--card-alt); border:1px solid var(--border); border-radius:12px;
  padding:10px 14px; margin-bottom:18px; display:flex; flex-wrap:wrap; align-items:center; gap:6px;
}
.cond-chip{
  font-size:11.5px; font-weight:600; padding:4px 9px; border-radius:999px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--mute); transition:.15s;
}
.cond-chip:hover{border-color:var(--gold); color:var(--ink)}
.cond-chip.on{background:rgba(185,28,28,.16); border-color:var(--danger); color:var(--danger); font-weight:700}

.tabs{
  display:flex; flex-wrap:wrap; gap:6px; margin-bottom:18px;
  border-bottom:1px solid var(--border); padding-bottom:10px;
}
.tab-btn{
  font:700 13px/1.2 inherit; padding:8px 14px; border-radius:10px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--mute); transition:.15s;
}
.tab-btn:hover{border-color:var(--gold); color:var(--ink)}
.tab-btn.active{background:var(--gold-soft); border-color:var(--gold); color:var(--gold-bright)}
.tab-panel{display:none}
.tab-panel.active{display:block}
body.show-all .tab-panel{display:block; margin-bottom:26px}

.sec-title{
  font-family:Cinzel,Georgia,serif; font-size:1.15rem; font-weight:700; color:var(--gold);
  border-bottom:1px solid var(--border); padding-bottom:6px; margin:0 0 12px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;
}
.card{
  min-width:0; background:var(--card); border:1px solid var(--border); border-radius:14px;
  padding:15px 16px; margin-bottom:14px; box-shadow:var(--shadow);
}
.grid-2{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px}
.grid-3{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px}
.grid-6{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px}
.grid-6.is-abbr{grid-template-columns:repeat(6,minmax(0,1fr))}
@media (max-width:780px){.grid-2,.grid-3{grid-template-columns:1fr}}
@media (max-width:460px){.grid-6,.grid-6.is-abbr{grid-template-columns:repeat(2,minmax(0,1fr))}}
.cond-group{display:inline-flex; align-items:center; gap:3px; white-space:nowrap}

.mini-box{
  min-width:0; background:var(--card-alt); border:1px solid var(--border); border-radius:10px;
  padding:9px 8px; text-align:center; overflow-wrap:break-word;
}
.mini-box .k{font-size:11px; color:var(--mute); text-transform:uppercase; font-weight:700}
.mini-box .v{font-family:Cinzel,Georgia,serif; font-size:1.3rem; font-weight:800; color:var(--ink-strong); margin:2px 0}
.mini-box .s{font-size:11px; color:var(--mute)}

.rk{
  display:inline-block; font-size:10.5px; font-weight:800; padding:2px 7px; border-radius:6px;
  text-transform:uppercase; letter-spacing:.03em;
}
.rk-T{background:var(--rk-t-bg); color:var(--rk-t-fg); border:1px solid var(--rk-t-bd)}
.rk-E{background:var(--rk-e-bg); color:var(--rk-e-fg); border:1px solid var(--rk-e-bd)}
.rk-M{background:var(--rk-m-bg); color:var(--rk-m-fg); border:1px solid var(--rk-m-bd)}

.table-wrap{overflow-x:auto}
table{width:100%; border-collapse:collapse; font-size:13.5px}
th{
  text-align:left; font-size:11px; text-transform:uppercase; letter-spacing:.05em;
  color:var(--mute); padding:8px 10px; border-bottom:1px solid var(--border);
  background:var(--bg-deep);
}
td{padding:9px 10px; border-bottom:1px solid var(--border); vertical-align:top}
tr:last-child td{border-bottom:none}
.num{text-align:right; font-variant-numeric:tabular-nums; font-weight:700; white-space:nowrap}

.trait-tag{
  display:inline-block; font-size:10px; font-weight:700; text-transform:uppercase;
  padding:1px 6px; border-radius:4px; letter-spacing:.03em; margin:2px 3px 0 0;
  color:#fff8e7; background:#7f1d1d; border:1px solid #b48332;
}
.entry-card{
  background:var(--card-alt); border:1px solid var(--border); border-radius:11px;
  padding:11px 13px; display:flex; flex-direction:column; gap:5px;
}
.entry-head{display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px}
.entry-title{font-weight:700; color:var(--ink-strong); font-size:13.5px}
.entry-desc{font-size:12.5px; color:var(--ink-soft); line-height:1.5; margin:0}
.aon-link{font-size:11px; color:var(--mute); border:1px solid var(--border); padding:1px 6px; border-radius:5px}
.aon-link:hover{color:var(--gold-bright); border-color:var(--gold); text-decoration:none}

.note-banner{
  background:var(--note-bg); border:1px solid var(--note-bd);
  border-radius:10px; padding:10px 13px; font-size:12.5px; color:var(--note-fg); margin-top:10px;
}
.slot-row{display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:6px 0 10px}
.slot-chk{
  display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:600;
  background:var(--card-alt); border:1px solid var(--border); padding:4px 9px; border-radius:8px; cursor:pointer;
}
.slot-chk input{margin:0; accent-color:var(--gold)}
.money-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:10px}
.money-item{
  display:flex; align-items:center; gap:8px; background:var(--card-alt);
  border:1px solid var(--border); padding:7px 10px; border-radius:9px; font-size:13px; font-weight:700;
}
.filter-bar{display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:12px}
.filter-bar input[type=search]{flex:1; min-width:180px}

__REF_MODAL_CSS__
@media print{
  @page{margin:12mm; size:A4}
  body{background:#fff !important; color:#111 !important; font-size:10.5pt}
  .topbar,.tabs,.no-print,.hp-controls,.cond-strip,.filter-bar,.aon-link,.tactics-gate{display:none !important}
  main{max-width:100%; padding:0}
  .tab-panel{display:block !important; margin-bottom:14px !important}
  .hero,.card,.stat-card,.entry-card,.mini-box{
    background:#fff !important; color:#111 !important; border:1px solid #bbb !important;
    box-shadow:none !important; break-inside:avoid;
  }
  h1,.stat-val,.entry-title,.mini-box .v{color:#000 !important}
  .name-input{color:#000 !important; background:transparent !important; border-bottom:1.5px solid #555 !important; width:100% !important}
  .name-input::placeholder{color:transparent !important}
  .sec-title{color:#7f1d1d !important; border-bottom:1px solid #999 !important}
  .hero-sub,.hero-bio,.stat-lbl,.stat-sub,.entry-desc,td,th{color:#222 !important}
  th{background:#f3f3f3 !important}
  .rk,.pill,.pf-act{background:#f5f5f5 !important; color:#111 !important; border:1px solid #999 !important}
  input,textarea{background:#fff !important; color:#000 !important; border:1px solid #999 !important}
}
</style>
</head>
<body>
<div id="root"></div>
<script>
const B = __BUILD_JSON__;
const PARTY = __PARTY_JSON__;
const SKILL_FR = __SKILL_FR_JSON__;
const SKILL_EN = __SKILL_EN_JSON__;
const REF = __REF_JSON__;

(function(){
  "use strict";
__REF_MODAL_JS__
  const AB_FR = {Str:["Force","For"],Dex:["Dextérité","Dex"],Con:["Constitution","Con"],Int:["Intelligence","Int"],Wis:["Sagesse","Sag"],Cha:["Charisme","Cha"]};
  const AB_EN = {Str:["Strength","Str"],Dex:["Dexterity","Dex"],Con:["Constitution","Con"],Int:["Intelligence","Int"],Wis:["Wisdom","Wis"],Cha:["Charisma","Cha"]};
  const RK_FR = {T:"Qualifié",E:"Expert",M:"Maître",L:"Légendaire"};
  const RK_EN = {T:"Trained",E:"Expert",M:"Master",L:"Legendary"};
  const QUICK_CONDS = [
    { id: "off-guard", fr: "Pris par surprise", en: "Off-Guard", ref: "off-guard" },
    { id: "frightened-1", fr: "Effrayé 1", en: "Frightened 1", ref: "frightened" },
    { id: "frightened-2", fr: "Effrayé 2", en: "Frightened 2", ref: "frightened" },
    { id: "prone", fr: "À terre", en: "Prone", ref: "prone" },
    { id: "clumsy-1", fr: "Maladroit 1", en: "Clumsy 1", ref: "clumsy" },
    { id: "enfeebled-1", fr: "Affaibli 1", en: "Enfeebled 1", ref: "enfeebled" },
    { id: "grabbed", fr: "Empoigné", en: "Grabbed", ref: "grabbed" },
    { id: "slowed-1", fr: "Ralenti 1", en: "Slowed 1", ref: "slowed" },
    { id: "persistent", fr: "Dégâts persistants", en: "Persistent Damage", ref: "persistent" },
    { id: "hidden", fr: "Invisible / Caché", en: "Invisible / Hidden", ref: "hidden" }
  ];

  const esc = s => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const speedMeters = (str, lang) => {
    const m = String(str || "25 ft").match(/(\d+)/);
    if (!m) return "";
    const valStr = String((Number(m[1]) * 3) / 10);
    return (lang === "en" ? valStr : valStr.replace(".", ",")) + " m";
  };

  const STORAGE_KEY = "pf2e-party-" + PARTY.slug + "-" + B.id;
  const THEME_KEY = "pf2e-theme";
  const LANG_KEY = "pf2e-lang";
  const LABELS_KEY = "pf2e-labels";

  let S = {};
  try { S = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch(e) { S = {}; }
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); } catch(e) {} };
  const val = (k, def) => (k in S ? S[k] : def);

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
  const applyLang = lang => {
    const clean = lang === "en" ? "en" : "fr";
    document.documentElement.lang = clean;
    document.documentElement.setAttribute("data-lang", clean);
    try { localStorage.setItem(LANG_KEY, clean); } catch(e) {}
    return clean;
  };
  applyLang(getLang());

  const isEn = () => getLang() === "en";
  const L = (fr, en) => (isEn() ? en : fr);

  const getLabelMode = () => {
    try { const m = localStorage.getItem(LABELS_KEY); if (m === "abbr" || m === "full") return m; } catch(e) {}
    return "full";
  };
  const setLabelMode = mode => {
    const clean = mode === "abbr" ? "abbr" : "full";
    try { localStorage.setItem(LABELS_KEY, clean); } catch(e) {}
    return clean;
  };
  const T = (full, short) => (getLabelMode() === "abbr" ? short : full);
  const TL = (frFull, frShort, enFull, enShort) => (isEn() ? T(enFull, enShort) : T(frFull, frShort));

  const hpMax = Number(B.hpNum) || 35;
  let activeTab = val("_tab", "combat");
  if (activeTab === "tactics") activeTab = "combat";
  let tacticsOpen = false;
  let showAll = false;
  let skillQuery = "";

  function isCondActive(activeConds, condObj) {
    return activeConds.includes(condObj.id) || activeConds.includes(condObj.fr) || activeConds.includes(condObj.en);
  }

  const BF = (k) => L((B.fr && B.fr[k]) || B[k] || "", B[k] || "");
  const TRAIT_FR = {
    "Agile":"Agile","Finesse":"Finesse","Sweep":"Balayage","Reach":"Allonge","Deadly":"Mortelle",
    "Fatal":"Fatale","Propulsive":"Propulsive","Thrown":"Lancer","Unarmed":"Mains nues",
    "Forceful":"Puissante","Parry":"Parade","Shove":"Bousculade","Trip":"Croc-en-jambe",
    "Versatile":"Polyvalente","Backstabber":"Fourbe","Two-Hand":"Deux mains","Alchemical":"Alchimique",
    "Fire":"Feu","Splash":"Éclaboussure","Reload":"Rechargement","Volley":"Salve","Disarm":"Désarmer",
    "Grapple":"Empoignade","Nonlethal":"Non létal","Ranged":"À distance","Spell":"Sort","Cantrip":"Tour de magie",
    "Focus":"Focalisé","Arcane":"Arcanique","Divine":"Divine","Occult":"Occulte","Primal":"Primale",
    "Mental":"Mental","Sonic":"Son","Cold":"Froid","Electricity":"Électricité","Acid":"Acide",
    "Vitality":"Vitalité","Void":"Vide","Spirit":"Esprit","Healing":"Guérison","Concussive":"Percutant",
    "Twin":"Jumelée","Combination":"Combinée","Modular":"Modulaire","Tethered":"Attachée",
    "+1 Rune":"Rune +1"
  };
  function trTrait(t) {
    if (isEn()) return t;
    if (TRAIT_FR[t]) return TRAIT_FR[t];
    const parts = String(t).split(" ");
    if (parts.length > 1 && TRAIT_FR[parts[0]]) return TRAIT_FR[parts[0]] + " " + parts.slice(1).join(" ").replace(/\bft\b/g, "pi");
    return String(t).replace(/\bft\b/g, "pi");
  }

  function renderCombatTab() {
    const en = isEn();
    const AB = en ? AB_EN : AB_FR;
    const RK = en ? RK_EN : RK_FR;

    const atkRows = (B.attacks || []).map((a, idx) => {
      const frAtk = (B.fr && Array.isArray(B.fr.attacks) && B.fr.attacks[idx]) ? B.fr.attacks[idx] : null;
      const aName = L((frAtk && frAtk.name) || a.name, a.name);
      const aDmg = L((frAtk && frAtk.dmg) || a.dmg, a.dmg);
      return `
      <tr>
        <td>
          <div style="font-weight:700;color:var(--ink-strong)">${esc(aName)}</div>
          <div>${(a.traits || []).map(t => `<span class="trait-tag ref-clickable" data-ref="${esc(t)}" title="${L("Cliquer pour la règle du trait", "Click for trait rules")}">${esc(trTrait(t))}</span>`).join("")}</div>
        </td>
        <td class="num" style="color:var(--rk-e-fg)">${esc(a.bonus)}</td>
        <td style="font-size:13px;color:var(--ink-soft)">${esc(aDmg)}</td>
      </tr>`;
    }).join("");

    const saveOrder = [
      ["Fort", "Vigueur", "Vig", "Fortitude", "Fort"],
      ["Ref", "Réflexes", "Réf", "Reflex", "Ref"],
      ["Will", "Volonté", "Vol", "Will", "Will"]
    ];

    return `
      <div class="card">
        <h2 class="sec-title"><span>${L("⚔ Attaques &amp; Actions de combat", "⚔ Attacks &amp; Combat Actions")}</span><span class="stat-sub">${TL("Bonus &amp; Malus d'attaques multiples inclus", "Bonus &amp; PAM inclus", "Bonuses &amp; Multiple Attack Penalty included", "Bonuses &amp; MAP included")}</span></h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${L("Arme / Action &amp; Traits", "Weapon / Action &amp; Traits")}</th><th class="num">${TL("Bonus / DD", "Bonus / DD", "Bonus / DC", "Bonus / DC")}</th><th>${L("Dégâts &amp; Effets", "Damage &amp; Effects")}</th></tr></thead>
            <tbody>${atkRows}</tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="sec-title"><span>${L("📊 Caractéristiques", "📊 Attribute Modifiers")}</span></h2>
          <div class="grid-6 ${getLabelMode() === "abbr" ? "is-abbr" : ""}">
            ${Object.keys(AB).map(k => `
              <div class="mini-box ref-clickable" data-ref="${k.toLowerCase()}" title="${L("Cliquer pour la règle de " + AB_FR[k][0], "Click for " + AB_EN[k][0] + " rules")}">
                <div class="k">${T(AB[k][0], AB[k][1])} ⓘ</div>
                <div class="v">${esc((B.attrs || {})[k] || "+0")}</div>
                <div class="s">${TL("Modificateur", "Mod.", "Modifier", "Mod.")}</div>
              </div>`).join("")}
          </div>
          ${B.attrNote ? `<div class="stat-sub" style="margin-top:8px">${esc(BF("attrNote"))}</div>` : ""}
        </div>

        <div class="card">
          <h2 class="sec-title"><span>${L("🛡 Jets de sauvegarde", "🛡 Saving Throws")}</span></h2>
          <div class="grid-3">
            ${saveOrder.map(([k, frFull, frShort, enFull, enShort]) => {
              const sv = (B.saves || {})[k] || {val:"+5", rank:"T"};
              return `
                <div class="mini-box ref-clickable" data-ref="${k.toLowerCase()}" title="${L("Cliquer pour la règle de " + frFull, "Click for " + enFull + " save rules")}">
                  <div class="k">${TL(frFull, frShort, enFull, enShort)} ⓘ</div>
                  <div class="v">${esc(sv.val)}</div>
                  <div class="s"><span class="rk rk-${esc(sv.rank)}">${esc(RK[sv.rank] || sv.rank)}</span></div>
                </div>`;
            }).join("")}
          </div>
          ${B.savesNote ? `<div class="stat-sub" style="margin-top:8px">${esc(BF("savesNote"))}</div>` : ""}
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="sec-title"><span>${L("✅ Points forts", "✅ Strengths")}</span></h2>
          <p class="entry-desc">${esc(BF("strengths"))}</p>
        </div>
        <div class="card">
          <h2 class="sec-title"><span>${L("⚠ Points faibles", "⚠ Weaknesses &amp; Watch-Outs")}</span></h2>
          <p class="entry-desc">${esc(BF("weaknesses"))}</p>
        </div>
      </div>`;
  }

  function renderSpellCard(sp) {
    const title = L(sp.nameFr || sp.nameEn, sp.nameEn);
    const desc = L(sp.descFr || sp.descEn, sp.descEn || sp.descFr);
    const def = L(sp.defenseFr || "", sp.defenseEn || "");
    const rng = isEn() ? (sp.range || "") : String(sp.range || "").replace(/\bft\b/g, "pi");
    return `
      <article class="entry-card">
        <div class="entry-head">
          <span class="entry-title">${sp.act ? `<span class="pf-act">${esc(sp.act)}</span> ` : ""}${esc(title)}</span>
          <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap">
            ${def ? `<span class="pill">${esc(def)}</span>` : ""}
            ${sp.url ? `<a class="aon-link" href="${esc(sp.url)}" target="_blank" rel="noopener">${T("Archives of Nethys", "AoN")} ↗</a>` : ""}
          </div>
        </div>
        ${rng ? `<div class="stat-sub"><strong>${L("Portée / Zone :", "Range / Area:")}</strong> ${esc(rng)}</div>` : ""}
        <p class="entry-desc">${esc(desc)}</p>
      </article>`;
  }

  function renderSpellsTab() {
    const sb = B.spellbook;
    if (!sb) return "";
    const TRAD_FR = { Divine:"Divine", Occult:"Occulte", Primal:"Primale", Arcane:"Arcanique" };
    const TYPE_FR = {
      prepared: "Incantation préparée",
      spontaneous: "Incantation spontanée",
      dual: "Préparé divin + Apparitions spontanées",
      focus_only: "Sort focalisé uniquement"
    };
    const TYPE_EN = {
      prepared: "Prepared Spellcasting",
      spontaneous: "Spontaneous Spellcasting",
      dual: "Prepared Divine + Spontaneous Apparitions",
      focus_only: "Focus Spell Only"
    };
    const tradLbl = L(TRAD_FR[sb.trad] || sb.trad, sb.trad);
    const typeLbl = L(TYPE_FR[sb.type] || sb.type, TYPE_EN[sb.type] || sb.type);

    const blocks = [];

    // Header summary
    blocks.push(`
      <div class="card">
        <h2 class="sec-title">
          <span>✨ ${L("Magie &amp; Incantation", "Magic &amp; Spellcasting")} — ${esc(tradLbl)}</span>
          <span class="pill pill-gold">${esc(typeLbl)}</span>
        </h2>
        <div class="grid-3">
          <div class="mini-box">
            <div class="k">${L("Tradition", "Tradition")}</div>
            <div class="v" style="font-size:1.1rem">${esc(tradLbl)}</div>
            <div class="s">${L("Caractéristique :", "Key:")} ${esc(sb.keyAttr)}</div>
          </div>
          <div class="mini-box">
            <div class="k">${L("Attaque de sort", "Spell Attack")}</div>
            <div class="v">${esc(sb.atk)}</div>
            <div class="s">${L("Qualifié (+5) + Caract.", "Trained (+5) + Attr.")}</div>
          </div>
          <div class="mini-box">
            <div class="k">${L("DD des sorts", "Spell DC")}</div>
            <div class="v">${L("DD", "DC")} ${esc(sb.dc)}</div>
            <div class="s">10 + ${esc(sb.atk)}</div>
          </div>
        </div>
        ${sb.sigFr ? `<div class="note-banner">⭐ ${esc(L(sb.sigFr, sb.sigEn || sb.sigFr))}</div>` : ""}
        ${sb.noteFr ? `<div class="note-banner">📖 ${esc(L(sb.noteFr, sb.noteEn || sb.noteFr))}</div>` : ""}
      </div>`);

    // Focus Spells / Psi / Vessel / Compositions
    if ((sb.focusPts > 0) || (sb.focus && sb.focus.length)) {
      const fChks = sb.focusPts > 0
        ? `<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">${L(`Points de focalisation (${sb.focusPts} max — 10 min Refocaliser) :`, `Focus Points (${sb.focusPts} max — 10 min Refocus):`)}</span>` +
          Array.from({length: sb.focusPts}, (_, i) => {
            const k = "res_focus_" + i;
            return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> ${L(`Point #${i+1}`, `Point #${i+1}`)}</label>`;
          }).join("") + `</div>`
        : "";
      blocks.push(`
        <div class="card">
          <h2 class="sec-title"><span>🔮 ${L("Sorts focalisés &amp; Capacités de focalisation (Rang 2)", "Focus Spells &amp; Focus Abilities (Rank 2)")}</span></h2>
          ${fChks}
          <div class="grid-2">${(sb.focus || []).map(renderSpellCard).join("")}</div>
        </div>`);
    }

    // Cantrips
    if (sb.cantrips && sb.cantrips.length) {
      blocks.push(`
        <div class="card">
          <h2 class="sec-title">
            <span>🌟 ${L(`Tours de magie (${sb.cantrips.length} — à volonté, auto-intensifiés Rang 2)`, `Cantrips (${sb.cantrips.length} — At-Will, Heightened Rank 2)`)}</span>
            <span class="stat-sub">${L("Ne dépensent aucun emplacement", "Use no spell slots")}</span>
          </h2>
          <div class="grid-2">${sb.cantrips.map(renderSpellCard).join("")}</div>
        </div>`);
    }

    // Rank 1 Spells
    if (sb.r1Slots > 0 || (sb.r1 && sb.r1.length)) {
      const r1Chks = sb.r1Slots > 0
        ? `<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">${L(`Emplacements Rang 1 (${sb.r1Slots} / jour) :`, `Rank 1 Slots (${sb.r1Slots} / day):`)}</span>` +
          Array.from({length: sb.r1Slots}, (_, i) => {
            const k = "res_r1_" + i;
            return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> #${i+1}</label>`;
          }).join("") + `</div>`
        : "";
      blocks.push(`
        <div class="card">
          <h2 class="sec-title">
            <span>📘 ${L(`Sorts de Rang 1 (${sb.r1Slots} emplacements / jour)`, `Rank 1 Spells (${sb.r1Slots} slots / day)`)}</span>
            <span class="stat-sub">${L(sb.type === "spontaneous" ? "Répertoire connu" : "Préparés du matin", sb.type === "spontaneous" ? "Known Repertoire" : "Prepared Spells")}</span>
          </h2>
          ${r1Chks}
          <div class="grid-2">${(sb.r1 || []).map(renderSpellCard).join("")}</div>
        </div>`);
    }

    // Rank 2 Spells
    if (sb.r2Slots > 0 || (sb.r2 && sb.r2.length)) {
      const r2Chks = sb.r2Slots > 0
        ? `<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">${L(`Emplacements Rang 2 (${sb.r2Slots} / jour) :`, `Rank 2 Slots (${sb.r2Slots} / day):`)}</span>` +
          Array.from({length: sb.r2Slots}, (_, i) => {
            const k = "res_r2_" + i;
            return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> #${i+1}</label>`;
          }).join("") + `</div>`
        : "";
      blocks.push(`
        <div class="card">
          <h2 class="sec-title">
            <span>📙 ${L(`Sorts de Rang 2 (${sb.r2Slots} emplacements / jour)`, `Rank 2 Spells (${sb.r2Slots} slots / day)`)}</span>
            <span class="stat-sub">${L(sb.type === "spontaneous" ? "Répertoire connu" : "Préparés du matin", sb.type === "spontaneous" ? "Known Repertoire" : "Prepared Spells")}</span>
          </h2>
          ${r2Chks}
          <div class="grid-2">${(sb.r2 || []).map(renderSpellCard).join("")}</div>
        </div>`);
    }

    // Extra special slots (Cleric Healing Font, Animist Apparition Slots, Wizard Drain Bonded Item)
    if (sb.extra) {
      const ex = sb.extra;
      const exChks = ex.count > 0
        ? `<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">${esc(L(ex.labelFr, ex.labelEn))}${L(" :", ":")}</span>` +
          Array.from({length: ex.count}, (_, i) => {
            const k = "res_sp_ex_" + i;
            return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> #${i+1}</label>`;
          }).join("") + `</div>`
        : "";
      blocks.push(`
        <div class="card">
          <h2 class="sec-title"><span>✨ ${esc(L(ex.labelFr, ex.labelEn))}</span></h2>
          ${exChks}
          ${(ex.spells && ex.spells.length) ? `<div class="grid-2">${ex.spells.map(renderSpellCard).join("")}</div>` : ""}
        </div>`);
    }

    return blocks.join("");
  }

  function renderSkillsTab() {
    const en = isEn();
    const RK = en ? RK_EN : RK_FR;

    const rows = (B.skills || []).filter(sk => {
      if (!skillQuery) return true;
      const fr = SKILL_FR[sk.name] ? SKILL_FR[sk.name][0] + " " + SKILL_FR[sk.name][1] : "";
      const enTxt = SKILL_EN[sk.name] ? SKILL_EN[sk.name][0] + " " + SKILL_EN[sk.name][1] : "";
      return (sk.name + " " + fr + " " + enTxt).toLowerCase().includes(skillQuery.toLowerCase());
    }).map(sk => {
      const frInfo = SKILL_FR[sk.name];
      const enInfo = SKILL_EN[sk.name];
      const lbl = en
        ? (enInfo ? esc(enInfo[0]) : esc(sk.name))
        : (frInfo ? `${frInfo[0]} <span style="color:var(--mute);font-weight:500">(${esc(sk.name)})</span>` : esc(sk.name));
      const hint = en
        ? (enInfo ? enInfo[1] : "Specialized Skill / Lore")
        : (frInfo ? frInfo[1] : "Compétence spécialisée / Connaissance");
      return `
        <tr>
          <td>
            <div style="font-weight:700;color:var(--ink-strong)"><span class="ref-link" data-ref="${esc(sk.name)}" title="${L("Cliquer pour la règle de la compétence", "Click for skill rules")}">${lbl} ⓘ</span></div>
            <div class="stat-sub">${esc(hint)}</div>
          </td>
          <td><span class="rk rk-${esc(sk.rank)}">${esc(RK[sk.rank] || sk.rank)}</span>${sk.item ? ` <span class="stat-sub">(+${sk.item} ${L("objet", "item")})</span>` : ""}</td>
          <td class="num" style="color:${sk.rank === "E" || sk.rank === "M" ? "var(--rk-e-fg)" : "var(--rk-t-fg)"}">${esc(sk.mod)}</td>
        </tr>`;
    }).join("");

    return `
      <div class="card">
        <h2 class="sec-title"><span>${L("🎯 Compétences clés", "🎯 Key Skills")}</span></h2>
        <div class="filter-bar">
          <input type="search" id="skillSearch" placeholder="${L("Filtrer une compétence ou action...", "Filter a skill or action...")}" value="${esc(skillQuery)}">
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${L("Compétence &amp; Usages", "Skill &amp; Key Actions")}</th><th>${L("Maîtrise", "Proficiency")}</th><th class="num">${L("Bonus", "Bonus")}</th></tr></thead>
            <tbody>${rows || `<tr><td colspan="3" class="stat-sub">${L("Aucune compétence trouvée.", "No matching skills found.")}</td></tr>`}</tbody>
          </table>
        </div>
        ${B.exploration ? `<div class="note-banner">🗺 <strong>${L("Exploration :", "Exploration:")}</strong> ${esc(BF("exploration"))}</div>` : ""}
      </div>`;
  }

  function renderFeatsTab() {
    const en = isEn();
    const CAT_LBL = {
      feature: ["Capacité de classe", "Class Feature"],
      ancestry: ["Don d'ascendance", "Ancestry Feat"],
      class: ["Don de classe", "Class Feat"],
      skill: ["Don de compétence", "Skill Feat"],
      general: ["Don général", "General Feat"]
    };
    const allFeats = B.feats || [];
    const features = allFeats.filter(f => f.cat === "feature");
    const chosenFeats = allFeats.filter(f => f.cat !== "feature");

    const renderFeatCard = f => {
      const fTitle = L(f.labelFr || f.label, f.label);
      const fDesc = L(f.descFr || f.desc || "", f.descEn || f.desc || "");
      const fAct = f.act ? (f.act === "Passif" ? L("Passif", "Passive") : f.act) : "";
      const catMeta = CAT_LBL[f.cat] || CAT_LBL.class;
      const catLbl = L(catMeta[0], catMeta[1]);
      return `
        <article class="entry-card">
          <div class="entry-head">
            <span class="entry-title">${fAct && fAct.startsWith("[") ? `<span class="pf-act">${esc(fAct)}</span> ` : ""}${esc(fTitle)}</span>
            <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap">
              <span class="pill pill-gold">${esc(catLbl)}</span>
              ${fAct && !fAct.startsWith("[") ? `<span class="pill">${esc(fAct)}</span>` : ""}
              <a class="aon-link" href="${esc(f.url)}" target="_blank" rel="noopener">${T("Archives of Nethys", "AoN")} ↗</a>
            </div>
          </div>
          ${fDesc ? `<p class="entry-desc">${esc(fDesc)}</p>` : ""}
        </article>`;
    };

    return `
      ${features.length ? `
        <div class="card">
          <h2 class="sec-title"><span>⚡ ${L(`Capacités de classe (${features.length})`, `Class Features (${features.length})`)}</span><span class="stat-sub">${L("Règles Archives of Nethys", "Archives of Nethys rules")}</span></h2>
          <div class="grid-2">${features.map(renderFeatCard).join("")}</div>
        </div>` : ""}

      <div class="card">
        <h2 class="sec-title"><span>📜 ${L(`Dons (${chosenFeats.length})`, `Feats (${chosenFeats.length})`)}</span><span class="stat-sub">${L("Ascendance • Classe • Compétence • Général", "Ancestry • Class • Skill • General")}</span></h2>
        <div class="grid-2">${chosenFeats.map(renderFeatCard).join("")}</div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="sec-title"><span>${L("📈 Évolution conseillée (Niveau 4 et plus)", "📈 Recommended Progression (Level 4+)")}</span></h2>
          <p class="entry-desc">${esc(BF("progression"))}</p>
        </div>
        <div class="card">
          <h2 class="sec-title"><span>${L("📚 Références Archives of Nethys", "📚 Official AoN References")}</span></h2>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${(B.sources || []).map(s => `<a class="btn btn-xs" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}
          </div>
          <div class="stat-sub" style="margin-top:8px">${en
            ? `Source: ${esc(B.sourceBook || "PF2e Remaster")} • Tradition: ${esc(B.tradition || "Non-Magical")}`
            : `Source : ${esc(B.sourceBook || "PF2e Remaster")} • Tradition : ${esc(B.traditionFr || B.tradition || "Non-magique")}`}</div>
        </div>
      </div>`;
  }

  function renderResourcesTab() {
    const res = B.resources || {};
    let trackersHtml = "";
    const blocks = [];
    if (res.extraCount > 0) {
      blocks.push(`<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">${esc(L(res.extraLabel, res.extraLabelEn || res.extraLabel))}${L(" :", ":")}</span>` +
        Array.from({length: res.extraCount}, (_, i) => {
          const k = "res_ex_" + i;
          return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> #${i+1}</label>`;
        }).join("") + `</div>`);
    }
    if (res.extra2Count > 0) {
      blocks.push(`<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">${esc(L(res.extra2Label, res.extra2LabelEn || res.extra2Label))}${L(" :", ":")}</span>` +
        Array.from({length: res.extra2Count}, (_, i) => {
          const k = "res_ex2_" + i;
          return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> #${i+1}</label>`;
        }).join("") + `</div>`);
    }
    if (blocks.length) {
      trackersHtml = `<div class="card"><h2 class="sec-title"><span>${L("⚗ Ressources de classe", "⚗ Class Resources")}</span></h2>${blocks.join("")}</div>`;
    }

    const coins = [
      ["pp", 0, "Pièces de platine (PP)", "PP", "Platinum Pieces (pp)", "pp"],
      ["po", 15, "Pièces d'or (PO)", "PO", "Gold Pieces (gp)", "gp"],
      ["pa", 0, "Pièces d'argent (PA)", "PA", "Silver Pieces (sp)", "sp"],
      ["pc", 0, "Pièces de cuivre (PC)", "PC", "Copper Pieces (cp)", "cp"]
    ];

    return `
      <div class="card">
        <h2 class="sec-title"><span>${L(`🎒 Équipement de départ (Niveau ${B.level} — Richesse AoN)`, `🎒 Starting Gear (Level ${B.level} — AoN Wealth)`)}</span></h2>
        <p class="entry-desc" style="font-size:13.5px">${BF("gear")}</p>
      </div>

      ${trackersHtml}

      <div class="card">
        <h2 class="sec-title"><span>${L("💰 Bourse", "💰 Coin Purse")}</span><span class="stat-sub">${L("Sauvegardée automatiquement", "Auto-saved")}</span></h2>
        <div class="money-grid">
          ${coins.map(([k, d, frFull, frShort, enFull, enShort]) => `
            <label class="money-item">
              <input type="number" data-k="m_${k}" value="${esc(val("m_" + k, d))}" min="0">
              <span>${TL(frFull, frShort, enFull, enShort)}</span>
            </label>`).join("")}
        </div>
      </div>

      <div class="card">
        <h2 class="sec-title"><span>${L("📝 États actifs &amp; Notes de session", "📝 Active Conditions &amp; Session Notes")}</span></h2>
        <div class="grid-2">
          <div>
            <label class="stat-lbl" style="display:block;margin-bottom:5px">${L("États / bonus actifs", "Active conditions / buffs")}</label>
            <textarea data-k="cond" placeholder="${L("Ex: Bénédiction (+1 att.), Hymne de courage...", "e.g. Bless (+1 atk), Courageous Anthem...")}">${esc(val("cond", ""))}</textarea>
          </div>
          <div>
            <label class="stat-lbl" style="display:block;margin-bottom:5px">${L("Notes de partie, indices &amp; butin", "Session notes, clues &amp; loot")}</label>
            <textarea data-k="notes" placeholder="${L("Indices, butin, PNJ rencontrés...", "Clues, loot, NPCs met...")}">${esc(val("notes", ""))}</textarea>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px" class="no-print">
          <span class="stat-sub">${L("Modifications enregistrées localement dans ce navigateur.", "Changes are saved locally in this browser.")}</span>
          <button type="button" class="btn btn-danger" id="resetBtn">${L("↺ Réinitialiser la fiche", "↺ Reset Sheet")}</button>
        </div>
      </div>`;
  }

  function renderTacticsTab() {
    if (!tacticsOpen) {
      return `
        <div class="card tactics-gate" style="text-align:center;padding:28px 20px;border-color:var(--gold-border)">
          <div style="font-size:2rem;line-height:1;margin-bottom:10px">🔒</div>
          <h2 class="sec-title" style="justify-content:center;border:none;margin-bottom:6px"><span>${L("Confirmation d'ouverture — Boucle de tour conseillée", "Confirm Unlock — Recommended Turn Loop")}</span></h2>
          <p class="stat-sub" style="max-width:540px;margin:0 auto 18px;font-size:13px;color:var(--ink-soft)">
            ${L(
              `Cet onglet contient la boucle de tour recommandée (3 actions) ainsi que les conseils tactiques pour jouer <strong>${esc(B.name)}</strong>. Veux-tu confirmer l'ouverture de cette aide ?`,
              `This tab contains the recommended 3-action turn loop and tactical guidance for playing <strong>${esc(B.name)}</strong>. Confirm that you want to reveal this guide?`
            )}
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
            <button type="button" class="btn btn-gold" id="unlockTacticsBtn">${L("✓ Oui, afficher la boucle de tour", "✓ Yes, show the turn loop")}</button>
            <button type="button" class="btn" id="cancelTacticsBtn">${L("← Non, retour au Combat", "← No, back to Combat")}</button>
          </div>
        </div>`;
    }
    return `
      <div class="card">
        <h2 class="sec-title">
          <span>${L("🧭 Boucle de tour conseillée (3 actions)", "🧭 Recommended Turn Loop (3 Actions)")}</span>
          <button type="button" class="btn btn-xs no-print" id="lockTacticsBtn">${L("🔒 Masquer à nouveau", "🔒 Hide Again")}</button>
        </h2>
        <div class="note-banner" style="margin-top:0;margin-bottom:12px;font-size:13.5px">${BF("turn")}</div>
        <div class="grid-2">
          <div class="entry-card">
            <div class="entry-title">${L("🎯 Plan de jeu &amp; tactique", "🎯 Game Plan &amp; Tactics")}</div>
            <p class="entry-desc">${esc(BF("tactics"))}</p>
          </div>
          <div class="entry-card">
            <div class="entry-title">${L("⭐ Pourquoi ce personnage brille", "⭐ Why This Build Shines")}</div>
            <p class="entry-desc">${BF("why")}</p>
          </div>
        </div>
      </div>`;
  }

  function render() {
    const en = isEn();
    const theme = getTheme();
    const curHp = Number(val("hp", hpMax));
    const thp = Number(val("thp", 0));
    const hero = Number(val("hero", 1));
    const wounded = Number(val("wounded", 0));
    const hpPct = Math.max(0, Math.min(100, Math.round((curHp / hpMax) * 100)));
    const hpColor = hpPct > 55 ? "var(--ok)" : (hpPct > 25 ? "var(--warn)" : "var(--danger)");
    const activeConds = Array.isArray(val("quick_conds", [])) ? val("quick_conds", []) : [];
    const hasSpellbook = Boolean(B.spellbook);
    const isFocusOnly = hasSpellbook && B.spellbook.type === "focus_only";
    const customName = String(val("customName", "") || "");
    const displayName = customName.trim() || B.clsFr;

    document.title = en
      ? `${customName.trim() || B.className} — ${B.className} Lv. ${B.level} (${PARTY.titleEn || PARTY.title})`
      : `${displayName} — ${B.clsFr} Niv. ${B.level} (${PARTY.title})`;

    const tabs = [
      { id: "combat", label: L("⚔ Combat & Défenses", "⚔ Combat & Defenses") },
      ...(hasSpellbook ? [{ id: "spells", label: isFocusOnly ? L("🔮 Sort focalisé", "🔮 Focus Spell") : L("✨ Sorts & Focalisation", "✨ Spells & Focus") }] : []),
      { id: "skills", label: L("🎯 Compétences & Exploration", "🎯 Skills & Exploration") },
      { id: "feats", label: L("📜 Dons & Capacités", "📜 Feats & Abilities") },
      { id: "notes", label: L("🎒 Équipement & Notes", "🎒 Gear & Notes") },
      { id: "tactics", label: tacticsOpen ? L("🧭 Aide tactique", "🧭 Tactical Guide") : L("🔒 Aide tactique", "🔒 Tactical Guide") }
    ];
    if (!tabs.some(t => t.id === activeTab)) activeTab = "combat";
    document.body.classList.toggle("show-all", showAll);

    const speedDisplay = en
      ? T(String(B.speed || "25 ft").replace(/\bft\b/g, "feet"), String(B.speed || "25 ft"))
      : T(String(B.speed || "25 ft").replace(/\bft\b/g, "pieds"), String(B.speed || "25 ft"));
    const dcKind = (hasSpellbook && !isFocusOnly) ? L(" (Sorts)", " (Spells)") : L(" (Classe)", " (Class)");
    const dcDisplay = (en
      ? String(B.dc || "")
      : String(B.dc || "").replace(/\bDC\b/g, "DD")) + dcKind;

    const themeLabel = en
      ? (theme === "dark" ? "☀ Parchment" : "🌙 Slate")
      : (theme === "dark" ? "☀ Parchemin" : "🌙 Ardoise");

    document.getElementById("root").innerHTML = `
      <header class="topbar no-print">
        <div class="topbar-in">
          <nav class="team-nav" aria-label="${L("Navigation du groupe", "Party navigation")}">
            <a class="team-pill hub" href="../../../index.html" title="${L("Retour à l'accueil", "Back to Home")}"><span class="p2-mini">P2</span>${L("Accueil", "Home")}</a>
            <a class="team-pill hub" href="../../index.html">${L("← Tous les Groupes", "← All Parties")}</a>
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
      </header>

      <main>
        <section class="hero">
          <div class="hero-top">
            <div>
              <div class="badge-row">
                <span class="pill pill-accent">${esc(L(B.clsFr, B.className))} • ${L("Niveau", "Level")} ${B.level}</span>
                <span class="pill pill-gold">${esc(BF("subclass"))}</span>
                <span class="pill">${esc(L(B.roleFr, B.roleEn || B.role))}</span>
                <span class="pill">${esc(L(PARTY.diffLabel, PARTY.diffLabelEn || PARTY.diffLabel))} • ${L("Groupe", "Party")} #${PARTY.num}</span>
                ${B.optional ? `<span class="pill pill-gold">${L("5e joueur optionnel", "Optional 5th Player")}</span>` : ""}
              </div>
              <div class="name-row">
                <input type="text" id="charNameInput" class="name-input" data-k="customName" value="${esc(customName)}" placeholder="${L("Nom du personnage… (ou clique sur 🎲)", "Character name… (or click 🎲)")}" aria-label="${L("Nom du personnage", "Character name")}">
                <button type="button" class="btn btn-xs btn-gold no-print" id="genNameBtn" title="${L("Générer un nom adapté à l'ascendance", "Generate an ancestry-matched name")}">🎲 ${L("Générer un nom", "Generate Name")}</button>
                ${customName ? `<button type="button" class="btn btn-xs no-print" id="clearNameBtn" title="${L("Effacer le nom", "Clear name")}">✕</button>` : ""}
              </div>
              <p class="hero-sub">${en
                ? `Ancestry: <strong>${esc(B.ancestry)}</strong> • Background: <strong>${esc(B.bg)}</strong> • Party: <strong>${esc(PARTY.titleEn || PARTY.title)}</strong> <span class="no-print" style="color:var(--mute)">• Preset: ${esc(B.name)}</span>`
                : `Ascendance : <strong>${esc(BF("ancestry"))}</strong> • Historique : <strong>${esc(BF("bg"))}</strong> • Groupe : <strong>${esc(PARTY.title)}</strong> <span class="no-print" style="color:var(--mute)">• Modèle : ${esc(B.name)}</span>`}</p>
              <p class="hero-bio">${esc(BF("bio"))}</p>
            </div>
            <div style="text-align:right" class="stat-sub">
              <div><strong style="color:var(--ink-strong)">Pathfinder 2e Remaster</strong></div>
              <div>${L("Fiche autonome 100 % hors ligne", "100% offline standalone sheet")}</div>
            </div>
          </div>
        </section>

        <section class="dash">
          <div class="stat-card span-4">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="stat-lbl">${TL("Points de vie", "PV", "Hit Points", "HP")}</span>
              <span class="stat-sub">${TL("Maximum", "Max", "Maximum", "Max")} ${hpMax}${thp > 0 ? ` <strong style="color:var(--info)">(+${thp} ${TL("temporaires", "temp", "temporary", "temp")})</strong>` : ""}</span>
            </div>
            <div class="hp-controls">
              <input class="hp-input" type="number" data-k="hp" value="${curHp}" min="0" max="${hpMax}" aria-label="${L("Points de vie actuels", "Current Hit Points")}">
              <span class="stat-sub">/ ${hpMax}</span>
              <button type="button" class="btn btn-xs btn-danger" data-hpdelta="-5">-5</button>
              <button type="button" class="btn btn-xs btn-danger" data-hpdelta="-1">-1</button>
              <button type="button" class="btn btn-xs" data-hpdelta="1">+1</button>
              <button type="button" class="btn btn-xs" data-hpdelta="5">+5</button>
              <button type="button" class="btn btn-xs btn-gold" data-hpset="${hpMax}">${L("Plein", "Full")}</button>
            </div>
            <div class="hp-bar-wrap"><div class="hp-bar" style="width:${hpPct}%;background:${hpColor}"></div></div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:11.5px;color:var(--mute)">
              <span>${TL("Points de vie temporaires", "PV temp", "Temporary Hit Points", "Temp HP")}${L(" :", ":")} <input type="number" data-k="thp" value="${thp}" min="0" style="width:3.6em;padding:2px 4px"></span>
              <span><span class="ref-link" data-ref="wounded" title="${L("Règle de Blessé", "Wounded condition rules")}">${L("Blessé", "Wounded")} ⓘ</span>${L(" :", ":")}
                ${[0,1,2,3].map(n => `<button type="button" class="pip ${wounded === n ? "on" : ""}" style="width:20px;height:20px;font-size:10px" data-set="wounded" data-val="${n}">${n}</button>`).join("")}
              </span>
            </div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${TL("Classe d'armure", "CA", "Armor Class", "AC")}</span>
            <div class="stat-val">${esc(B.ac)}</div>
            <div class="stat-sub">${esc(BF("acFormula"))}</div>
          </div>

          <div class="stat-card span-2 ref-clickable" data-ref="perception" title="${L("Cliquer pour la règle de Perception", "Click for Perception rules")}">
            <span class="stat-lbl">${TL("Perception", "Perc.", "Perception", "Perc.")} ⓘ</span>
            <div class="stat-val">${esc(B.perc)}</div>
            <div class="stat-sub">${esc(BF("percFormula"))}</div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${TL("Vitesse &amp; DD", "Vitesse &amp; DD", "Speed &amp; DC", "Speed &amp; DC")}</span>
            <div class="stat-val">${esc(speedDisplay)}</div>
            <div class="stat-sub">${speedMeters(B.speed, en ? "en" : "fr")} • ${esc(dcDisplay)}</div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${L("Héroïsme", "Hero Points")}</span>
            <div class="pips" style="margin:4px 0">
              ${[1,2,3].map(n => `<button type="button" class="pip ${hero >= n ? "on" : ""}" data-hero="${n}" title="${L(`${n} point(s) d'héroïsme`, `${n} Hero Point(s)`)}">★</button>`).join("")}
            </div>
            <div class="stat-sub">${en ? `${hero} / 3 available` : `${hero} / 3 disponible${hero > 1 ? "s" : ""}`}</div>
          </div>
        </section>

        <section class="cond-strip no-print" aria-label="${L("Conditions rapides", "Quick conditions")}">
          <span class="stat-lbl" style="margin-right:4px">${L("Conditions :", "Conditions:")}</span>
          ${QUICK_CONDS.map(c => `<span class="cond-group"><button type="button" class="cond-chip ${isCondActive(activeConds, c) ? "on" : ""}" data-cond="${esc(c.id)}">${esc(L(c.fr, c.en))}</button><button type="button" class="btn btn-xs" style="padding:2px 5px;border-radius:999px" data-ref="${esc(c.ref)}" title="${L("Règle de la condition", "Condition rules")}">?</button></span>`).join("")}
        </section>

        <nav class="tabs no-print" role="tablist">
          ${tabs.map(t => `<button type="button" class="tab-btn ${activeTab === t.id && !showAll ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`).join("")}
        </nav>

        <section class="tab-panel ${activeTab === "combat" ? "active" : ""}" data-panel="combat">${renderCombatTab()}</section>
        ${hasSpellbook ? `<section class="tab-panel ${activeTab === "spells" ? "active" : ""}" data-panel="spells">${renderSpellsTab()}</section>` : ""}
        <section class="tab-panel ${activeTab === "skills" ? "active" : ""}" data-panel="skills">${renderSkillsTab()}</section>
        <section class="tab-panel ${activeTab === "feats" ? "active" : ""}" data-panel="feats">${renderFeatsTab()}</section>
        <section class="tab-panel ${activeTab === "notes" ? "active" : ""}" data-panel="notes">${renderResourcesTab()}</section>
        <section class="tab-panel ${activeTab === "tactics" ? "active" : ""}" data-panel="tactics">${renderTacticsTab()}</section>
      </main>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll("[data-tab]").forEach(b => {
      b.addEventListener("click", () => {
        showAll = false;
        activeTab = b.getAttribute("data-tab");
        if (activeTab !== "tactics") { S._tab = activeTab; save(); }
        render();
      });
    });

    const labelModeBtn = document.getElementById("labelModeBtn");
    if (labelModeBtn) labelModeBtn.addEventListener("click", () => {
      setLabelMode(getLabelMode() === "abbr" ? "full" : "abbr");
      render();
    });

    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) themeBtn.addEventListener("click", () => {
      applyTheme(getTheme() === "dark" ? "light" : "dark");
      render();
    });

    const langBtn = document.getElementById("langBtn");
    if (langBtn) langBtn.addEventListener("click", () => {
      applyLang(getLang() === "en" ? "fr" : "en");
      render();
    });

    const toggleAllBtn = document.getElementById("toggleAllBtn");
    if (toggleAllBtn) toggleAllBtn.addEventListener("click", () => { showAll = !showAll; render(); });

    const unlockTacticsBtn = document.getElementById("unlockTacticsBtn");
    if (unlockTacticsBtn) unlockTacticsBtn.addEventListener("click", () => { tacticsOpen = true; render(); });

    const lockTacticsBtn = document.getElementById("lockTacticsBtn");
    if (lockTacticsBtn) lockTacticsBtn.addEventListener("click", () => { tacticsOpen = false; render(); });

    const cancelTacticsBtn = document.getElementById("cancelTacticsBtn");
    if (cancelTacticsBtn) cancelTacticsBtn.addEventListener("click", () => {
      showAll = false; activeTab = "combat"; S._tab = "combat"; save(); render();
    });

    const printBtn = document.getElementById("printBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    document.querySelectorAll("[data-hpdelta]").forEach(b => {
      b.addEventListener("click", () => {
        const cur = Number(val("hp", hpMax));
        S.hp = Math.max(0, Math.min(hpMax, cur + Number(b.getAttribute("data-hpdelta"))));
        save(); render();
      });
    });

    document.querySelectorAll("[data-hpset]").forEach(b => {
      b.addEventListener("click", () => { S.hp = Number(b.getAttribute("data-hpset")); save(); render(); });
    });

    document.querySelectorAll("[data-hero]").forEach(b => {
      b.addEventListener("click", () => {
        const n = Number(b.getAttribute("data-hero"));
        S.hero = (Number(val("hero", 1)) === n) ? n - 1 : n;
        save(); render();
      });
    });

    document.querySelectorAll("[data-set]").forEach(b => {
      b.addEventListener("click", () => { S[b.getAttribute("data-set")] = Number(b.getAttribute("data-val")); save(); render(); });
    });

    document.querySelectorAll("[data-cond]").forEach(b => {
      b.addEventListener("click", () => {
        const cid = b.getAttribute("data-cond");
        const condObj = QUICK_CONDS.find(x => x.id === cid);
        const list = Array.isArray(val("quick_conds", [])) ? [...val("quick_conds", [])] : [];
        const wasOn = condObj ? isCondActive(list, condObj) : list.includes(cid);
        const cleaned = condObj
          ? list.filter(x => x !== condObj.id && x !== condObj.fr && x !== condObj.en)
          : list.filter(x => x !== cid);
        if (!wasOn) cleaned.push(cid);
        S.quick_conds = cleaned; save(); render();
      });
    });

    const skSearch = document.getElementById("skillSearch");
    if (skSearch) {
      skSearch.addEventListener("input", e => {
        skillQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const el = document.getElementById("skillSearch");
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      });
    }

    function pickRandomName(ancStr, isEn, prev) {
      const a = String(ancStr || "").toLowerCase();
      const pools = {
        dwarf: {
          first: ["Borin","Helga","Torvald","Brynja","Dain","Krag","Astrid","Thorek","Runa","Galdrik","Hilda","Bram"],
          lastFr: ["Marteau-Gris","Barbe-d'Acier","Cœur-de-Fer","Brise-Roc","Forge-Foudre","Écu-de-Pierre","Hache-Forte"],
          lastEn: ["Grayhammer","Steelbeard","Ironheart","Rockbreaker","Stormforge","Stoneshield","Strongaxe"]
        },
        elf: {
          first: ["Aelindra","Thalor","Sylvaris","Elenwe","Caelum","Lyra","Faelan","Soren","Vespera","Lirien","Orym","Nyx"],
          lastFr: ["Chant-Lune","Vent-d'Or","Feuille-d'Argent","Étoile-Pâle","Brume-Claire","Flèche-Aube","Sève-Vive"],
          lastEn: ["Moonsong","Goldwind","Silverleaf","Palestar","Clearmist","Dawnarrow","Brightbough"]
        },
        goblin: {
          first: ["Krik","Zog","Snark","Brik","Vex","Rik","Taz","Grib","Mek","Skrit","Pika","Flix"],
          lastFr: ["Croque-Fer","Pique-Braise","Brise-Dent","Saute-Cendre","Crache-Éclair","Mord-Botte"],
          lastEn: ["Ironbite","Emberpoke","Toothsnap","Ashhopper","Sparkspit","Bootchewer"]
        },
        gnome: {
          first: ["Pippi","Balthazar","Tinker","Nissa","Orlo","Zook","Mireille","Wren","Fizz","Cora","Albin"],
          lastFr: ["Éclat-Vif","Rouage-d'Or","Double-Verre","Brille-Mousse","Plume-Folle","Étincelle"],
          lastEn: ["Brightspark","Goldgear","Twinglass","Mossgleam","Wildquill","Copperwink"]
        },
        halfling: {
          first: ["Milo","Rosie","Pippin","Cora","Toby","Lyla","Bram","Esteban","Nora","Fenn","Dorian"],
          lastFr: ["Pied-Léger","Bonne-Route","Doux-Foyer","Vive-Lame","Trèfle-Vert","Cœur-Gai"],
          lastEn: ["Lightfoot","Goodroad","Warmhearth","Quickblade","Greenclover","Merryheart"]
        },
        orc: {
          first: ["Rorek","Ursa","Kragor","Talia","Grom","Zara","Tarik","Valko","Bryn","Malcor","Kael"],
          lastFr: ["Croc-d'Acier","Poing-d'Ours","Brise-Chaîne","Lame-Rouge","Sang-Vif","Garde-Cendre"],
          lastEn: ["Steelfang","Bearfist","Chainbreaker","Redblade","Wildblood","Ashguard"]
        },
        human: {
          first: ["Aldous","Clara","Seraphina","Dorian","Isolde","Silas","Solène","Valéria","Yuna","Morwenna","Théo","Alastor","Cassian","Léon","Mélusine","Gaspard"],
          lastFr: ["Valmont","du Levant","de Rocheclaire","Cœur-de-Braise","Vance","Delacroix","Noire-Étoile","de Clairbois","Faucon-Gris","Lame-d'Aube"],
          lastEn: ["Valmont","Dawnblade","Blackstar","Emberheart","Vance","Greystone","Ashford","Ravencrest","Sunward","Thornwood"]
        }
      };
      const key = a.includes("dwarf") ? "dwarf"
        : a.includes("elf") ? "elf"
        : a.includes("goblin") ? "goblin"
        : a.includes("gnome") ? "gnome"
        : a.includes("halfling") ? "halfling"
        : a.includes("orc") ? "orc"
        : "human";
      const p = pools[key];
      const lasts = isEn ? p.lastEn : p.lastFr;
      for (let i = 0; i < 8; i++) {
        const candidate = p.first[Math.floor(Math.random() * p.first.length)] + " " + lasts[Math.floor(Math.random() * lasts.length)];
        if (candidate !== prev) return candidate;
      }
      return p.first[0] + " " + lasts[0];
    }

    const genNameBtn = document.getElementById("genNameBtn");
    if (genNameBtn) genNameBtn.addEventListener("click", () => {
      S.customName = pickRandomName(B.ancestry, getLang() === "en", val("customName", ""));
      save(); render();
    });
    const clearNameBtn = document.getElementById("clearNameBtn");
    if (clearNameBtn) clearNameBtn.addEventListener("click", () => {
      S.customName = "";
      save(); render();
    });

    document.querySelectorAll("[data-k]").forEach(el => {
      const evt = (el.type === "checkbox") ? "change" : "input";
      el.addEventListener(evt, e => {
        const k = e.target.getAttribute("data-k");
        S[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        save();
        if (k === "customName") {
          const nm = String(S.customName || "").trim();
          const isEn = getLang() === "en";
          document.title = isEn
            ? `${nm || B.className} — ${B.className} Lv. ${B.level} (${PARTY.titleEn || PARTY.title})`
            : `${nm || B.clsFr} — ${B.clsFr} Niv. ${B.level} (${PARTY.title})`;
        }
        if (k === "hp") {
          const cur = Number(val("hp", hpMax));
          const bar = document.querySelector(".hp-bar");
          if (bar) {
            const pct = Math.max(0, Math.min(100, Math.round((cur / hpMax) * 100)));
            bar.style.width = pct + "%";
            bar.style.background = pct > 55 ? "var(--ok)" : (pct > 25 ? "var(--warn)" : "var(--danger)");
          }
        }
      });
    });

    const resetBtn = document.getElementById("resetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const msg = L(
          "Réinitialiser PV, ressources, conditions, bourse et notes de " + B.name + " ?",
          "Reset HP, resources, conditions, purse, and notes for " + B.name + "?"
        );
        if (confirm(msg)) {
          S = {};
          try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
          render();
        }
      });
    }
  }

  window.addEventListener("storage", e => {
    if (e.key === THEME_KEY) { applyTheme(getTheme()); render(); }
    else if (e.key === LANG_KEY) { applyLang(getLang()); render(); }
    else if (e.key === LABELS_KEY) { render(); }
  });

  render();
})();
</script>
</body>
</html>
"""


INDEX_TEMPLATE = r"""<!DOCTYPE html>
<html lang="fr" data-lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Portail des Groupes &amp; Fiches Pathfinder 2e Remaster (Niveau 3)</title>
<style>
:root{
  color-scheme:light;
  --bg:#f4eee3; --bg-deep:#ebe3d4; --card:#fdfbf6; --card-alt:#f8f3e9;
  --topbar-bg:rgba(235,227,212,.95);
  --border:#d4c7b2; --ink:#26211c; --ink-strong:#14100d; --ink-soft:#3f372e; --mute:#665c4e;
  --gold:#8c2323; --gold-bright:#a82a2a; --gold-soft:rgba(140,35,35,.10); --gold-border:rgba(140,35,35,.38);
  --ok:#047857; --warn:#b45309; --orange:#c2410c; --danger:#b91c1c;
  --shadow:0 4px 16px rgba(48,36,20,.08),0 1px 3px rgba(48,36,20,.06);
}
html[data-theme="dark"]{
  color-scheme:dark;
  --bg:#121418; --bg-deep:#0d0f13; --card:#1a1e25; --card-alt:#15181e;
  --topbar-bg:rgba(13,15,19,.95);
  --border:#303845; --ink:#e2e7ee; --ink-strong:#f8fafc; --ink-soft:#cbd5e1; --mute:#9aa3af;
  --gold:#d89a58; --gold-bright:#ebb270; --gold-soft:rgba(216,154,88,.15); --gold-border:rgba(216,154,88,.48);
  --ok:#34d399; --warn:#fbbf24; --orange:#fb923c; --danger:#f87171;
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
  max-width:1160px; margin:0 auto; padding:11px 16px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;
}
.brand{display:inline-flex; align-items:center; gap:9px; font-family:Cinzel,Georgia,serif; font-weight:800; color:var(--gold); font-size:16px; text-decoration:none; transition:opacity .15s}
.brand:hover{opacity:.88; color:var(--gold-bright)}
.logo-p2{width:30px; height:30px; border-radius:8px; flex-shrink:0; background:#8c2323; border:1.5px solid #d89a58; color:#fdfbf6; display:inline-flex; align-items:center; justify-content:center; font-family:Cinzel,Georgia,serif; font-weight:800; font-size:13.5px}
.btn{
  font:600 12px/1.2 inherit; padding:6px 12px; border-radius:8px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; text-decoration:none; display:inline-flex; align-items:center; gap:5px;
}
.btn:hover{border-color:var(--gold); color:var(--gold-bright)}
.btn.active{background:var(--gold-soft); border-color:var(--gold); color:var(--gold-bright); font-weight:700}

main{max-width:1160px; margin:0 auto; padding:22px 16px 64px}
.hero{
  background:linear-gradient(135deg, var(--card) 0%, var(--card-alt) 65%, var(--gold-soft) 100%);
  border:1px solid var(--gold-border); border-radius:16px; padding:22px 24px;
  box-shadow:var(--shadow); margin-bottom:20px;
}
h1{margin:0; font-family:Cinzel,Georgia,serif; font-size:clamp(1.6rem,3.4vw,2.25rem); color:var(--ink-strong)}
.hero p{margin:8px 0 0; color:var(--ink-soft); font-size:14px; max-width:820px}
.filters{display:flex; flex-wrap:wrap; gap:8px; margin-bottom:18px; align-items:center}
.grid{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px}
@media (max-width:860px){.grid{grid-template-columns:1fr}}

.party-card{
  background:var(--card); border:1px solid var(--border); border-radius:14px;
  padding:16px 18px; box-shadow:var(--shadow); display:flex; flex-direction:column; gap:12px;
}
.party-head{display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:8px}
.party-title{margin:0; font-family:Cinzel,Georgia,serif; font-size:1.12rem; color:var(--ink-strong)}
.pill{
  display:inline-flex; align-items:center; font-size:11px; font-weight:700;
  padding:3px 9px; border-radius:999px; background:var(--bg-deep); border:1px solid var(--border); color:var(--mute);
}
.pill-gold{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright)}
.synergy{margin:0; font-size:13px; color:var(--ink-soft)}
.member-list{display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr)); gap:8px}
.member-link{
  display:flex; flex-direction:column; gap:2px; padding:9px 11px; border-radius:10px;
  background:var(--card-alt); border:1px solid var(--border); color:var(--ink);
  text-decoration:none; transition:.15s;
}
.member-link:hover{border-color:var(--gold); transform:translateY(-1px)}
.member-name{font-weight:700; font-size:13px; color:var(--ink-strong)}
.member-meta{font-size:11.5px; color:var(--mute)}
.member-opt{color:var(--gold-bright); font-weight:700}
.portal-footer{
  margin-top:28px; padding-top:16px; border-top:1px solid var(--border);
  display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;
  font-size:12.5px; color:var(--mute);
}
.portal-footer a{color:var(--gold-bright); text-decoration:none; font-weight:600}
.portal-footer a:hover{text-decoration:underline}
</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-in">
    <a class="brand" href="../index.html" title="Retour à l'accueil / Back to Home"><span class="logo-p2">P2</span><span id="brandTitle">⚔ Portail des Groupes &amp; Fiches Pathfinder 2e Remaster (Niveau 3)</span></a>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      <button type="button" class="btn" id="themeBtn"></button>
      <button type="button" class="btn" id="langBtn"></button>
      <a class="btn btn-gold" id="templateGuideLink" href="./fiche-type-expliquee.html" style="background:var(--gold-soft);border-color:var(--gold-border);color:var(--gold-bright)">ⓘ Fiche Type Expliquée</a>
      <a class="btn" id="encyLink" href="../outils/ultimate_pathfinder_2e_encyclopedia_en.html">Encyclopédie ↗</a>
      <a class="btn" id="gmGuideLink" href="../guides/guide_nouveau_mj_pf2e.html">Guide du Maître du Jeu ↗</a>
      <a class="btn" id="classesLink" href="../guides/guide_classes_subclasses_pf2e.html">25 Classes ↗</a>
    </div>
  </div>
</header>

<main>
  <section class="hero">
    <h1 id="heroTitle">12 Groupes Prêts à Jouer (4 à 5 joueurs) + Équipe Gobelins</h1>
    <p id="heroDesc">
      <strong>62 fiches de personnage autonomes 100 % hors ligne</strong> (niveau 3 Remaster), classées en 4 niveaux de difficulté de prise en main.
      Chaque fiche inclut le suivi Points de vie / Héroïsme / Conditions, les ressources, la bourse, l'impression A4 propre et un onglet <strong>🔒 Boucle de tour</strong> protégé par confirmation.
    </p>
  </section>

  <div class="filters" id="filters"></div>
  <div class="grid" id="grid"></div>

  <footer class="portal-footer" id="portalFooter"></footer>
</main>

<script>
const PARTIES = __PARTIES_JSON__;
const GOBLINS = __GOBLINS_JSON__;
(function(){
  "use strict";
  const THEME_KEY = "pf2e-theme";
  const LANG_KEY = "pf2e-lang";
  const LABELS_KEY = "pf2e-labels";

  const getTheme = () => {
    try { const t = localStorage.getItem(THEME_KEY); if (t === "dark" || t === "light") return t; } catch(e) {}
    return "dark";
  };
  const getLang = () => {
    try { const l = localStorage.getItem(LANG_KEY); if (l === "en" || l === "fr") return l; } catch(e) {}
    return "fr";
  };
  const isEn = () => getLang() === "en";
  const L = (fr, en) => (isEn() ? en : fr);

  const applyLang = lang => {
    const clean = lang === "en" ? "en" : "fr";
    document.documentElement.lang = clean;
    document.documentElement.setAttribute("data-lang", clean);
    try { localStorage.setItem(LANG_KEY, clean); } catch(e) {}
    return clean;
  };
  const applyTheme = mode => {
    const clean = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", clean);
    try { localStorage.setItem(THEME_KEY, clean); } catch(e) {}
    return clean;
  };
  applyLang(getLang());
  applyTheme(getTheme());

  const getLabelMode = () => {
    try { const m = localStorage.getItem(LABELS_KEY); if (m === "abbr" || m === "full") return m; } catch(e) {}
    return "full";
  };
  const setLabelMode = mode => {
    const clean = mode === "abbr" ? "abbr" : "full";
    try { localStorage.setItem(LABELS_KEY, clean); } catch(e) {}
    return clean;
  };
  const T = (full, short) => (getLabelMode() === "abbr" ? short : full);

  document.getElementById("themeBtn").addEventListener("click", () => {
    applyTheme(getTheme() === "dark" ? "light" : "dark");
    updateChrome();
  });
  document.getElementById("langBtn").addEventListener("click", () => {
    applyLang(getLang() === "en" ? "fr" : "en");
    render();
  });

  let activeDiff = "all";
  const FILTER_DEFS = [
    ["all", "Tous (13 groupes • 62 fiches)", "All (13 parties • 62 sheets)"],
    ["facile", "🟢 Facile (3 groupes)", "🟢 Easy (3 parties)"],
    ["intermediaire", "🟡 Intermédiaire (3 groupes)", "🟡 Intermediate (3 parties)"],
    ["avance", "🟠 Avancé (3 groupes)", "🟠 Advanced (3 parties)"],
    ["difficile", "🔴 Difficile (3 groupes)", "🔴 Hard (3 parties)"],
    ["gobelins", "🎲 Équipe Gobelins (6 fiches)", "🎲 Goblin Squad (6 sheets)"]
  ];

  function esc(s){return String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}

  function updateChrome() {
    const en = isEn();
    const theme = getTheme();
    document.title = en
      ? "Pathfinder 2e Remaster Parties & Character Sheets Portal (Level 3)"
      : "Portail des Groupes & Fiches Pathfinder 2e Remaster (Niveau 3)";

    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
      themeBtn.textContent = en
        ? (theme === "dark" ? "☀ Parchment" : "🌙 Slate")
        : (theme === "dark" ? "☀ Parchemin" : "🌙 Ardoise");
    }

    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
      langBtn.textContent = en ? "🌐 EN" : "🌐 FR";
      langBtn.title = en ? "Passer en français" : "Switch to English";
    }

    document.getElementById("brandTitle").textContent = en
      ? "⚔ Pathfinder 2e Remaster Parties & Sheets Portal (Level 3)"
      : "⚔ Portail des Groupes & Fiches Pathfinder 2e Remaster (Niveau 3)";
    document.getElementById("templateGuideLink").textContent = en
      ? "ⓘ Annotated Template Sheet"
      : "ⓘ Fiche Type Expliquée";
    document.getElementById("encyLink").textContent = en ? "Encyclopedia ↗" : "Encyclopédie ↗";
    document.getElementById("gmGuideLink").textContent = en ? "New GM Guide ↗" : "Guide du Maître du Jeu ↗";
    document.getElementById("classesLink").textContent = "25 Classes ↗";

    document.getElementById("heroTitle").textContent = en
      ? "12 Ready-to-Play Parties (4–5 Players) + Goblin Squad"
      : "12 Groupes Prêts à Jouer (4 à 5 joueurs) + Équipe Gobelins";
    document.getElementById("heroDesc").innerHTML = en
      ? '<strong>62 standalone 100% offline character sheets</strong> (Level 3 Remaster), organized across 4 mechanical difficulty tiers. Every sheet includes live Hit Points / Hero Points / Conditions tracking, spell &amp; resource slots, coin purse, clean A4 printing, and a confirmation-locked <strong>🔒 Turn Loop</strong> tab.'
      : '<strong>62 fiches de personnage autonomes 100 % hors ligne</strong> (niveau 3 Remaster), classées en 4 niveaux de difficulté de prise en main. Chaque fiche inclut le suivi Points de vie / Héroïsme / Conditions, les ressources, la bourse, l\'impression A4 propre et un onglet <strong>🔒 Boucle de tour</strong> protégé par confirmation.';

    document.getElementById("portalFooter").innerHTML = en
      ? '<span>Pathfinder 2e Remaster Compendium — 62 self-contained offline character sheets (Level 3)</span><a href="../index.html">← Back to Main Compendium Hub</a>'
      : '<span>Compendium Pathfinder 2e Remaster — 62 fiches de personnage autonomes hors ligne (Niveau 3)</span><a href="../index.html">← Retour au Portail Principal</a>';
  }

  function render() {
    const en = isEn();
    updateChrome();

    document.getElementById("filters").innerHTML = FILTER_DEFS.map(([k, frLbl, enLbl]) =>
      `<button type="button" class="btn ${activeDiff === k ? "active" : ""}" data-diff="${k}">${en ? enLbl : frLbl}</button>`
    ).join("");
    document.querySelectorAll("[data-diff]").forEach(b => b.addEventListener("click", () => {
      activeDiff = b.getAttribute("data-diff");
      render();
    }));

    const cards = [];
    PARTIES.forEach(p => {
      if (activeDiff !== "all" && activeDiff !== p.difficulty) return;
      cards.push(`
        <article class="party-card">
          <div class="party-head">
            <h2 class="party-title">#${p.num} — ${esc(L(p.title, p.titleEn || p.title))}</h2>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <span class="pill">${esc(L(p.diffLabel, p.diffLabelEn || p.diffLabel))}</span>
              <span class="pill pill-gold">${esc(L(p.sizeLabel, p.sizeLabelEn || p.sizeLabel))}</span>
            </div>
          </div>
          <p class="synergy">${esc(L(p.synergy, p.synergyEn || p.synergy))}</p>
          <div class="member-list">
            ${p.members.map(m => `
              <a class="member-link" href="./groupes/${p.slug}/${m.file}">
                <span class="member-name">${esc(m.name)}${m.optional ? ` <span class="member-opt">(${L("5e joueur", "5th player")})</span>` : ""}</span>
                <span class="member-meta">${en
                  ? `${esc(m.clsEn || m.clsFr)} • ${esc(String(m.hp).replace("HP", "Hit Points"))} • Armor Class ${esc(m.ac)}`
                  : `${esc(m.clsFr)} • ${esc(String(m.hp).replace("HP", "Points de vie"))} • Classe d'armure ${esc(m.ac)}`}</span>
              </a>`).join("")}
          </div>
        </article>`);
    });

    if (activeDiff === "all" || activeDiff === "gobelins") {
      cards.push(`
        <article class="party-card">
          <div class="party-head">
            <h2 class="party-title">${L("🎲 Équipe Gobelins Niveau 3 (Fiches personnalisées)", "🎲 Level 3 Goblin Squad (Custom Sheets)")}</h2>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <span class="pill">${L("🎲 6 Gobelins", "🎲 6 Goblins")}</span>
              <span class="pill pill-gold">${L("4 à 6 PJ", "4–6 PCs")}</span>
            </div>
          </div>
          <p class="synergy">${L(
            "Ton équipe de 6 Gobelins personnalisés avec toggles de classe interactifs (Rage, Proie Outwit, Cursebound, Hymne de courage, Répertoire Runesmith) et descriptions 100 % en français.",
            "Your custom 6-Goblin squad with interactive class toggles (Rage, Outwit Hunt Prey, Cursebound, Courageous Anthem, Runesmith Repertoire) and full bilingual sheets."
          )}</p>
          <div class="member-list">
            ${GOBLINS.map(g => `
              <a class="member-link" href="./${g.file}">
                <span class="member-name">${esc(g.name)}</span>
                <span class="member-meta">${esc(L(g.clsFr, g.clsEn))} • ${esc(L(g.metaFr, g.metaEn))}</span>
              </a>`).join("")}
          </div>
        </article>`);
    }

    document.getElementById("grid").innerHTML = cards.join("");
  }

  window.addEventListener("storage", e => {
    if (e.key === THEME_KEY) { applyTheme(getTheme()); updateChrome(); }
    else if (e.key === LANG_KEY) { applyLang(getLang()); render(); }
  });

  render();
})();
</script>
</body>
</html>
"""


def build_all():
    builds = load_lv3_builds()
    os.makedirs(GROUPS_DIR, exist_ok=True)
    total_sheets = 0
    portal_parties = []

    for party in PARTIES:
        p_dir = os.path.join(GROUPS_DIR, party["slug"])
        os.makedirs(p_dir, exist_ok=True)

        # Build roster metadata first so every member gets nav pills to teammates
        roster = []
        for idx, (bid, is_opt) in enumerate(party["members"], start=1):
            if bid not in builds:
                raise KeyError(f"Unknown build id {bid}")
            b = builds[bid]
            cls_fr = CLASS_FR.get(b["className"], b["className"])
            short_name = b["name"].split(" ")[0]
            if short_name in ("Sister", "Lady", "Inspector", "Dr.", "Don", "Van"):
                short_name = " ".join(b["name"].split(" ")[:2])
            fname = f"{idx:02d}-{slugify(cls_fr)}-{slugify(b['name'].split('(')[0])}.html"
            roster.append({
                "id": bid,
                "name": b["name"],
                "shortName": short_name,
                "clsFr": cls_fr,
                "clsEn": b["className"],
                "roleFr": ROLE_FR.get(b.get("role", ""), b.get("role", "")),
                "roleEn": ROLE_EN.get(b.get("role", ""), b.get("role", "")),
                "hp": b["hp"],
                "ac": b["ac"],
                "file": fname,
                "optional": is_opt,
            })

        party_meta = {
            "num": party["num"],
            "slug": party["slug"],
            "title": party["title"],
            "titleEn": party["titleEn"],
            "difficulty": party["difficulty"],
            "diffLabel": party["diffLabel"],
            "diffLabelEn": party["diffLabelEn"],
            "sizeLabel": party["sizeLabel"],
            "sizeLabelEn": party["sizeLabelEn"],
            "synergy": party["synergy"],
            "synergyEn": party["synergyEn"],
            "members": roster,
        }
        portal_parties.append(party_meta)

        builds_fr_path = os.path.join(BASE, "tools", "builds_fr.json")
        builds_fr = json.load(open(builds_fr_path, encoding="utf-8")) if os.path.exists(builds_fr_path) else {}

        for m_info in roster:
            b = dict(builds[m_info["id"]])
            b["fr"] = builds_fr.get(m_info["id"], {})
            b["clsFr"] = m_info["clsFr"]
            b["roleFr"] = m_info["roleFr"]
            b["roleEn"] = m_info["roleEn"]
            b["traditionFr"] = TRADITION_FR.get(b.get("tradition", ""), b.get("tradition", "Non-magique"))
            b["file"] = m_info["file"]
            b["optional"] = m_info["optional"]
            b["feats"] = enrich_feats(b.get("feats"))
            b["resources"] = infer_resources(b)
            b["spellbook"] = build_spellbook_for(b)
            accent, accent_soft, accent_border = CLASS_ACCENTS.get(
                b["className"], ("#8c2323", "rgba(140,35,35,0.14)", "rgba(140,35,35,0.48)")
            )
            html = (
                SHEET_TEMPLATE
                .replace("__TITLE__", f"{b['name']} — {b['clsFr']} Niv. {b['level']} ({party['title']})")
                .replace("__ACCENT__", accent)
                .replace("__ACCENT_SOFT__", accent_soft)
                .replace("__ACCENT_BORDER__", accent_border)
                .replace("__BUILD_JSON__", json.dumps(b, ensure_ascii=False))
                .replace("__PARTY_JSON__", json.dumps(party_meta, ensure_ascii=False))
                .replace("__SKILL_FR_JSON__", json.dumps(SKILL_FR_RICH, ensure_ascii=False))
                .replace("__SKILL_EN_JSON__", json.dumps(SKILL_EN_RICH, ensure_ascii=False))
                .replace("__REF_JSON__", json.dumps(REF_DATA, ensure_ascii=False))
                .replace("__REF_MODAL_CSS__", REF_MODAL_CSS)
                .replace("__REF_MODAL_JS__", build_ref_modal_js("../../../"))
            )
            out_path = os.path.join(p_dir, m_info["file"])
            with open(out_path, "w", encoding="utf-8") as f:
                f.write(html)
            total_sheets += 1

        print(f"Group #{party['num']:02d} ({party['diffLabel']}) -> {len(roster)} fiches in fiches/groupes/{party['slug']}/")

    index_html = (
        INDEX_TEMPLATE
        .replace("__PARTIES_JSON__", json.dumps(portal_parties, ensure_ascii=False))
        .replace("__GOBLINS_JSON__", json.dumps(GOBLINS_META, ensure_ascii=False))
    )
    index_path = os.path.join(FICHES_DIR, "index.html")
    with open(index_path, "w", encoding="utf-8") as f:
        f.write(index_html)
    print(f"Built portal {index_path} ({os.path.getsize(index_path)/1024:.1f} KB) | Total party sheets: {total_sheets}")


if __name__ == "__main__":
    build_all()
