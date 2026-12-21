#!/usr/bin/env python3
"""
Generator for the 6 custom Level-1 Human Villager pre-generated character sheets
for the One-Shot "Un Délicieux Festin" (PF2e Remaster):
  - Output sheets: oneshots/delicieux_festin/personnages/01-forgeron.html .. 06-conteur.html
  - Output player portal: oneshots/delicieux_festin/equipes_joueurs.html (100% spoiler-free)

All stats strictly verified against PF2e Remaster (Player Core / Player Core 2, 2e.aonprd.com):
  - Level 1 Human (Versatile Heritage), 8 Ancestry HP, 25 ft base Speed (30 ft w/ Fleet)
  - Strictly 9 attribute boosts, 0 flaws, max +4
  - Level 1 Starting Wealth <= 15 gp (0 permanent magic items)
  - Remaster Barbarian Rage (no -1 AC penalty), Remaster Cleric Healing Font (4x Rank 1 Heal),
    Remaster Bard Courageous Anthem + Maestro Soothe/Lingering Composition
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pf2e_ref_fr import REF_DATA, REF_MODAL_CSS, build_ref_modal_js
from build_party_fiches import CLASS_ACCENTS, SHEET_TEMPLATE

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(BASE, "oneshots", "delicieux_festin")
CHARS_DIR = os.path.join(OUT_DIR, "personnages")


def sp(name_fr, name_en, act, rng, def_fr, def_en, desc_fr, desc_en, url):
    return {
        "nameFr": name_fr, "nameEn": name_en, "act": act,
        "range": rng,
        "defenseFr": def_fr, "defenseEn": def_en,
        "descFr": desc_fr, "descEn": desc_en,
        "url": url,
    }


def ft(label_fr, label_en, cat, act, desc_fr, desc_en, url):
    return {
        "label": label_en, "labelFr": label_fr, "cat": cat, "act": act,
        "desc": desc_en, "descFr": desc_fr, "descEn": desc_en, "url": url,
    }


def sk(name, attr, rank, mod):
    return {"name": name, "attr": attr, "rank": rank, "mod": mod, "item": 0}


VILLAGERS = [
    {
        "id": "festin-01-forgeron",
        "file": "01-forgeron.html",
        "shortName": "Apprenti Forgeron",
        "shortNameEn": "Blacksmith's Apprentice",
        "level": 1,
        "name": "Apprenti Forgeron",
        "className": "Fighter",
        "clsFr": "Guerrier",
        "subclass": "Hammer & Shield",
        "role": "Tank / Précision",
        "roleEn": "Frontline / Precision",
        "ancestry": "Human (Versatile)",
        "bg": "Artisan (Village Blacksmith)",
        "bio": "Raised beside Val-Fougère's anvil, you swing a warhammer with unmatched accuracy (+2 to hit over other classes) and hold the line behind a sturdy steel shield.",
        "attrs": {"Str": "+4", "Dex": "+1", "Con": "+3", "Int": "+0", "Wis": "+1", "Cha": "+0"},
        "attrNote": "9 boosts, 0 flaws (Human + Artisan + Fighter + 4 Free)",
        "hpNum": 22,
        "hp": "22 HP",
        "hpFormula": "8 Human + 10 Fighter + 3 Con + 1 Toughness",
        "ac": "17",
        "acFormula": "10 + T +3 + Scale Mail +3 + Dex +1 (19 w/ Raised Steel Shield)",
        "perc": "+6",
        "percFormula": "Wis +1 + E +5",
        "speed": "25 ft",
        "classDc": "17",
        "classDcFormula": "10 + T +3 + Str +4",
        "saves": {
            "Fort": {"val": "+8", "rank": "E"},
            "Ref": {"val": "+6", "rank": "E"},
            "Will": {"val": "+4", "rank": "T"},
        },
        "savesNote": "Fort (Con +3 + E +5), Ref (Dex +1 + E +5), Will (Wis +1 + T +3)",
        "attacks": [
            {"name": "Warhammer", "bonus": "+9 (+4 / -1)", "dmg": "1d8+4 B (2d8+4 w/ Vicious Swing)", "traits": ["Shove"]},
            {"name": "Dagger", "bonus": "+9 (+5 / +1)", "dmg": "1d4+4 P/S", "traits": ["Agile", "Finesse", "Thrown 10 ft", "Versatile S"]},
            {"name": "Javelin (×2)", "bonus": "+6 (+1 / -4)", "dmg": "1d6+4 P", "traits": ["Thrown 30 ft"]},
        ],
        "skills": [
            sk("Athletics", "Str", "T", "+7"),
            sk("Medicine", "Wis", "T", "+4"),
            sk("Survival", "Wis", "T", "+4"),
            sk("Crafting", "Int", "T", "+3"),
            sk("Intimidation", "Cha", "T", "+3"),
            sk("Forge Lore", "Int", "T", "+3"),
        ],
        "feats": [
            ft("Frappe réactive", "Reactive Strike", "feature", "[R]", "Réaction gratuite quand un ennemi à portée utilise Manipulation, Déplacement ou attaque à distance : Frappe gratuite sans PAM !", "Free reaction when a creature in reach uses Manipulate, Move, or a ranged attack: make a melee Strike with no MAP!", "https://2e.aonprd.com/Actions.aspx?ID=2256"),
            ft("Blocage au bouclier", "Shield Block", "feature", "[R]", "Quand ton bouclier acier est levé (+2 CA) et que tu subis un coup physique, réduis les dégâts de 5 (Solidité 5 ; le reste est partagé entre toi et le bouclier).", "While your steel shield is raised (+2 AC), reduce physical damage taken by 5 (Hardness 5; remaining damage applies to you and the shield).", "https://2e.aonprd.com/Feats.aspx?ID=5212"),
            ft("Charge soudaine", "Sudden Charge", "class", "[2]", "Marche rapide deux fois puis porte une Frappe de mêlée (3 actions compressées en 2 !).", "Stride twice, then make a melee Strike (compresses 3 actions into 2!).", "https://2e.aonprd.com/Feats.aspx?ID=4774"),
            ft("Frappe brutale (Ambition naturelle)", "Vicious Swing (Natural Ambition)", "ancestry", "[2]", "Frappe de mêlée puissante qui inflige 2 dés de dégâts d'arme (2d8+4 au marteau !). Compte comme 2 attaques pour la PAM.", "Heavy melee Strike dealing 2 weapon damage dice (2d8+4 with warhammer!). Counts as 2 attacks for MAP.", "https://2e.aonprd.com/Feats.aspx?ID=4775"),
            ft("Increvable (Héritage Polyvalent)", "Toughness (Versatile Heritage)", "general", "Passif", "+1 PV par niveau (+1 PV) et DD des tests de récupération Mourant réduit à 9 + Mourant.", "+1 HP per level (+1 HP) and Dying recovery check DC reduced to 9 + Dying.", "https://2e.aonprd.com/Feats.aspx?ID=5227"),
            ft("Artisanat spécialisé : Forgeron", "Specialty Crafting: Blacksmithing", "skill", "Passif", "+1 circonstance en Artisanat pour forger ou réparer du métal (dont ton bouclier d'acier).", "+1 circumstance bonus to Crafting metal items and repairing your steel shield.", "https://2e.aonprd.com/Feats.aspx?ID=5216"),
        ],
        "gear": "Scale Mail (4 gp, +3 AC, Str +2 met = 0 penalty) • Warhammer (1 gp) • Steel Shield (2 gp, Hardness 5, 20 HP / BT 10) • Dagger (2 sp) • 2 Javelins (2 sp) • Repair Toolkit (2 gp) • Adventurer's Pack (1.5 gp) • Remaining coin: 4 gp, 1 sp (Total 15 gp).",
        "turn": "<strong>Turn 1:</strong> [2] Sudden Charge (+9, 1d8+4 B) → [1] Raise a Shield (AC 19). <strong>In melee:</strong> [2] Vicious Swing (+9, 2d8+4 B) → [1] Raise a Shield. Keep [R] for Reactive Strike or Shield Block!",
        "tactics": "Engage the biggest threat first, flank with the Woodcutter or Rogue to grant Off-Guard (-2 AC), and always finish your turn with Raise a Shield.",
        "why": "Highest attack accuracy in the game (+9 at Level 1 = frequent crits!) combined with 22 HP, 19 AC with shield raised, and free Reactive Strike.",
        "fr": {
            "subclass": "Marteau & Bouclier",
            "ancestry": "Humain (Polyvalent)",
            "bg": "Artisan (Forgeron du hameau)",
            "bio": "Élevé près de l'enclume de Val-Fougère, tu manies le marteau de guerre avec une précision remarquable (+2 au toucher par rapport aux autres classes) et encaisses les coups grâce à ton bouclier d'acier.",
            "attrNote": "9 améliorations, 0 défaut (Humain + Artisan + Guerrier + 4 Libres)",
            "hpFormula": "8 Humain + 10 Guerrier + 3 Con + 1 Increvable",
            "acFormula": "10 + Q +3 + Armure d'écailles +3 + Dex +1 (19 avec Bouclier acier levé)",
            "percFormula": "Sag +1 + E +5",
            "savesNote": "Vig (Con +3 + E +5), Réf (Dex +1 + E +5), Vol (Sag +1 + Q +3)",
            "attacks": [
                {"name": "Marteau de guerre", "dmg": "1d8+4 C (2d8+4 avec Frappe brutale)"},
                {"name": "Dague", "dmg": "1d4+4 P/T"},
                {"name": "Javeline (×2)", "dmg": "1d6+4 P"},
            ],
            "gear": "Armure d'écailles (4 po, +3 CA, seuil FOR +2 atteint = 0 malus) • Marteau de guerre (1 po) • Bouclier en acier (2 po, Solidité 5, 20 PV / BT 10) • Dague (2 pa) • 2 Javelines (2 pa) • Trousse de réparation (2 po) • Sac d'aventurier (1 po 5 pa) • Bourse restante : 4 po, 1 pa (Total 15 po).",
            "turn": "<strong>Tour 1 :</strong> [2] Charge soudaine (+9, 1d8+4 C) → [1] Lever un bouclier (CA 19). <strong>Au contact :</strong> [2] Frappe brutale (+9, 2d8+4 C) → [1] Lever un bouclier. Garde ta [R] pour Frappe réactive ou Blocage au bouclier !",
            "tactics": "Bloque la menace principale au corps à corps, prends en tenaille avec le Bûcheron ou le Dégourdi (-2 CA sur l'ennemi) et lève toujours ton bouclier en fin de tour.",
            "why": "La meilleure précision du jeu (+9 dès le Niveau 1 = critiques fréquents !), 22 PV, 19 CA bouclier levé et une Frappe réactive gratuite.",
        },
        "sources": [
            {"label": "Ancestry: Human", "url": "https://2e.aonprd.com/Ancestries.aspx?ID=64"},
            {"label": "Class: Fighter (PC)", "url": "https://2e.aonprd.com/Classes.aspx?ID=35"},
            {"label": "Background: Artisan", "url": "https://2e.aonprd.com/Backgrounds.aspx?ID=408"},
        ],
    },
    {
        "id": "festin-02-bucheron",
        "file": "02-bucheron.html",
        "shortName": "Bûcheron",
        "shortNameEn": "Woodcutter",
        "level": 1,
        "name": "Bûcheron",
        "className": "Barbarian",
        "clsFr": "Barbare",
        "subclass": "Fury Instinct",
        "role": "Cogneur / PV élevés",
        "roleEn": "Heavy Striker / High HP",
        "ancestry": "Human (Versatile)",
        "bg": "Laborer (Forest Woodcutter)",
        "bio": "Used to felling ancient oaks around the hamlet, you channel your fury into Rage (with NO AC penalty in PF2e Remaster!) to cleave monsters with a greataxe.",
        "attrs": {"Str": "+4", "Dex": "+1", "Con": "+3", "Int": "+0", "Wis": "+1", "Cha": "+0"},
        "attrNote": "9 boosts, 0 flaws (Human + Laborer + Barbarian + 4 Free)",
        "hpNum": 23,
        "hp": "23 HP (+4 Rage)",
        "hpFormula": "8 Human + 12 Barbarian + 3 Con (+4 temp HP in Rage)",
        "ac": "17",
        "acFormula": "10 + T +3 + Hide Armor +3 + Dex +1 (NO AC penalty in Remaster Rage!)",
        "perc": "+6",
        "percFormula": "Wis +1 + E +5",
        "speed": "30 ft",
        "classDc": "17",
        "classDcFormula": "10 + T +3 + Str +4",
        "saves": {
            "Fort": {"val": "+8", "rank": "E"},
            "Ref": {"val": "+4", "rank": "T"},
            "Will": {"val": "+6", "rank": "E"},
        },
        "savesNote": "Fort (Con +3 + E +5), Ref (Dex +1 + T +3), Will (Wis +1 + E +5)",
        "attacks": [
            {"name": "Greataxe (in Rage)", "bonus": "+7 (+2 / -3)", "dmg": "1d12+6 S (1d12+4 unraged)", "traits": ["Sweep"]},
            {"name": "Hatchet", "bonus": "+7 (+3 / -1)", "dmg": "1d6+5 S (Rage)", "traits": ["Agile", "Sweep", "Thrown 10 ft"]},
            {"name": "Javelin (×3)", "bonus": "+4 (-1 / -6)", "dmg": "1d6+4 P", "traits": ["Thrown 30 ft"]},
        ],
        "skills": [
            sk("Athletics", "Str", "T", "+7"),
            sk("Acrobatics", "Dex", "T", "+4"),
            sk("Nature", "Wis", "T", "+4"),
            sk("Survival", "Wis", "T", "+4"),
            sk("Crafting", "Int", "T", "+3"),
            sk("Intimidation", "Cha", "T", "+3"),
            sk("Labor Lore", "Int", "T", "+3"),
        ],
        "feats": [
            ft("Rage (Remaster PC2)", "Rage (Remaster PC2)", "feature", "[1]", "Gagne +4 PV temporaires (Niv. + Con) et +2 dégâts mêlée (+1 si Agile) pendant 1 min. En Remaster : AUCUN malus à la CA ! (Pas d'actions Concentration sauf avec le trait Rage).", "Gain +4 temp HP (Lv + Con) and +2 melee damage (+1 if Agile) for 1 min. Remaster: NO AC penalty! (No Concentrate actions unless they have the Rage trait).", "https://2e.aonprd.com/Actions.aspx?ID=2802"),
            ft("Charge soudaine", "Sudden Charge", "class", "[2]", "Marche rapide deux fois (jusqu'à 60 ft avec Pied léger !) puis porte une Frappe de mêlée.", "Stride twice (up to 60 ft with Fleet!) and make a melee Strike.", "https://2e.aonprd.com/Feats.aspx?ID=4774"),
            ft("Intimidation furieuse (Bonus Fureur)", "Raging Intimidation (Fury Bonus)", "class", "Passif", "Démoraliser gagne le trait Rage : tu peux rugir pour Effrayer un monstre même pendant ta Rage !", "Demoralize gains the Rage trait: you can roar to Frighten monsters even while Raging!", "https://2e.aonprd.com/Feats.aspx?ID=5810"),
            ft("Pied léger (Héritage Polyvalent)", "Fleet (Versatile Heritage)", "general", "Passif", "Ta Vitesse augmente de +5 ft (30 ft / 9 m par action de déplacement).", "Your Speed increases by +5 ft (30 ft per Stride).", "https://2e.aonprd.com/Feats.aspx?ID=5150"),
            ft("Nature coopérative (Humain)", "Cooperative Nature (Human)", "ancestry", "Passif", "Bonus de circonstance de +4 sur tous tes tests pour Aider un camarade du village !", "+4 circumstance bonus on checks to Aid your fellow villagers!", "https://2e.aonprd.com/Feats.aspx?ID=4474"),
            ft("Porteur de fardeaux (Historique)", "Hefty Hauler (Background)", "skill", "Passif", "Ta capacité d'Encombrement augmente de +2.", "Your Bulk limit increases by +2.", "https://2e.aonprd.com/Feats.aspx?ID=5156"),
        ],
        "gear": "Hide Armor (2 gp, +3 AC, Str +2 met = 0 penalty) • Greataxe (2 gp, 1d12 S, Sweep) • Hatchet (4 sp) • 3 Javelins (3 sp) • Grappling Hook & 50 ft Rope (6 sp) • Adventurer's Pack (1.5 gp) • Remaining coin: 8 gp, 2 sp (Total 15 gp).",
        "turn": "<strong>Turn 1:</strong> [1] Rage (+4 temp HP, +2 dmg, no AC penalty!) → [2] Sudden Charge (up to 60 ft + Greataxe +7, 1d12+6 S). <strong>In melee:</strong> [1] Strike (+7) → [1] Demoralize or Flank → [1] Strike (+2) or Aid (+4!).",
        "tactics": "Activate Rage immediately so you absorb the first hit with your 4 temp HP (27 effective HP!). Combine 30 ft Speed + Sudden Charge to reach targets fast.",
        "why": "Massive 1d12+6 swings at Level 1, 27 effective HP in Rage with zero AC penalty (Remaster PC2), and 30 ft mobility.",
        "fr": {
            "subclass": "Instinct de Fureur",
            "ancestry": "Humain (Polyvalent)",
            "bg": "Ouvrier (Bûcheron forestier)",
            "bio": "Habitué à abattre les chênes centenaires autour du village, tu canalises ta colère en Rage (sans malus à la CA en PF2e Remaster !) pour fendre les monstres à la grande hache.",
            "attrNote": "9 améliorations, 0 défaut (Humain + Ouvrier + Barbare + 4 Libres)",
            "hpFormula": "8 Humain + 12 Barbare + 3 Con (+4 PV temp. en Rage)",
            "acFormula": "10 + Q +3 + Armure de peau +3 + Dex +1 (AUCUN malus CA en Rage Remaster !)",
            "percFormula": "Sag +1 + E +5",
            "savesNote": "Vig (Con +3 + E +5), Réf (Dex +1 + Q +3), Vol (Sag +1 + E +5)",
            "attacks": [
                {"name": "Grande hache (en Rage)", "dmg": "1d12+6 T (1d12+4 hors Rage)"},
                {"name": "Hachette", "dmg": "1d6+5 T (Rage)"},
                {"name": "Javeline (×3)", "dmg": "1d6+4 P"},
            ],
            "gear": "Armure de peau (2 po, +3 CA, seuil FOR +2 atteint = 0 malus) • Grande hache (2 po, 1d12 T, Balayage) • Hachette (4 pa) • 3 Javelines (3 pa) • Grappin & Corde 50 ft (6 pa) • Sac d'aventurier (1 po 5 pa) • Bourse restante : 8 po, 2 pa (Total 15 po).",
            "turn": "<strong>Tour 1 :</strong> [1] Rage (+4 PV temp., +2 dégâts, 0 malus CA !) → [2] Charge soudaine (jusqu'à 60 ft + Grande hache +7, 1d12+6 T). <strong>Au contact :</strong> [1] Frappe (+7) → [1] Démoraliser ou Flanker → [1] Frappe (+2) ou Aider (+4 !).",
            "tactics": "Active la Rage dès le début du combat pour encaisser avec tes +4 PV temporaires (27 PV effectifs !). Profite de tes 30 ft + Charge soudaine pour couvrir toute la grange.",
            "why": "Dégâts dévastateurs (1d12+6 dès le Niveau 1), 27 PV effectifs en Rage sans aucune perte de CA (Remaster PC2) et 30 ft de vitesse.",
        },
        "sources": [
            {"label": "Ancestry: Human", "url": "https://2e.aonprd.com/Ancestries.aspx?ID=64"},
            {"label": "Class: Barbarian (PC2)", "url": "https://2e.aonprd.com/Classes.aspx?ID=57"},
            {"label": "Background: Laborer", "url": "https://2e.aonprd.com/Backgrounds.aspx?ID=429"},
        ],
    },
    {
        "id": "festin-03-chasseur",
        "file": "03-chasseur.html",
        "shortName": "Chasseur du hameau",
        "shortNameEn": "Hamlet Hunter",
        "level": 1,
        "name": "Chasseur du hameau",
        "className": "Ranger",
        "clsFr": "Rôdeur",
        "subclass": "Precision Edge",
        "role": "Pisteur / Tir précis",
        "roleEn": "Tracker / Sharpshooter",
        "ancestry": "Human (Versatile)",
        "bg": "Scout (Local Tracker)",
        "bio": "You know every trail, creek, and burrow between the three hamlets. Mark your Prey to read tracks (+2) and loose two deadly arrows in a single action.",
        "attrs": {"Str": "+1", "Dex": "+4", "Con": "+1", "Int": "+0", "Wis": "+3", "Cha": "+0"},
        "attrNote": "9 boosts, 0 flaws (Human + Scout + Ranger + 4 Free)",
        "hpNum": 19,
        "hp": "19 HP",
        "hpFormula": "8 Human + 10 Ranger + 1 Con",
        "ac": "18",
        "acFormula": "10 + T +3 + Leather Armor +1 + Dex +4",
        "perc": "+8",
        "percFormula": "Wis +3 + E +5 (Init +10 w/ Incr. Init.)",
        "speed": "25 ft",
        "classDc": "17",
        "classDcFormula": "10 + T +3 + Dex +4",
        "saves": {
            "Fort": {"val": "+6", "rank": "E"},
            "Ref": {"val": "+9", "rank": "E"},
            "Will": {"val": "+6", "rank": "T"},
        },
        "savesNote": "Fort (Con +1 + E +5), Ref (Dex +4 + E +5), Will (Wis +3 + T +3)",
        "attacks": [
            {"name": "Shortbow", "bonus": "+7 (+2 / -3)", "dmg": "1d6 P (+1d8 1st hit vs Prey)", "traits": ["Deadly d10", "Range 60 ft"]},
            {"name": "Shortsword", "bonus": "+7 (+3 / -1)", "dmg": "1d6+1 P/S (+1d8 vs Prey)", "traits": ["Agile", "Finesse", "Versatile S"]},
            {"name": "Dagger", "bonus": "+7 (+3 / -1)", "dmg": "1d4+1 P/S", "traits": ["Agile", "Finesse", "Thrown 10 ft"]},
        ],
        "skills": [
            sk("Acrobatics", "Dex", "T", "+7"),
            sk("Stealth", "Dex", "T", "+7"),
            sk("Thievery", "Dex", "T", "+7"),
            sk("Nature", "Wis", "T", "+6"),
            sk("Survival", "Wis", "T", "+6"),
            sk("Medicine", "Wis", "T", "+6"),
            sk("Athletics", "Str", "T", "+4"),
            sk("Forest Lore", "Int", "T", "+3"),
        ],
        "feats": [
            ft("Traquer une proie", "Hunt Prey", "feature", "[1]", "Désigne une cible visible (ou dont tu suis les traces) : +2 circonstance en Perception (Chercher) et Survie (Pister) contre elle, et tu ignores le malus du 2e incrément de portée.", "Designate a creature you see or are tracking: +2 circumstance to Perception (Seek) and Survival (Track) against it, and ignore the 2nd range increment penalty.", "https://2e.aonprd.com/Actions.aspx?ID=10"),
            ft("Avantage Précision", "Precision Edge", "feature", "Passif", "La première fois par round où tu touches ta Proie, tu infliges +1d8 dégâts de précision supplémentaires !", "The first time you hit your Hunted Prey each round, deal an extra +1d8 precision damage!", "https://2e.aonprd.com/HuntersEdge.aspx?ID=4"),
            ft("Tir de chasse", "Hunted Shot", "class", "[1]", "Pour 1 seule action, effectue 2 Frappes à l'arc contre ta Proie (applique la PAM normalement). Combine les dégâts avant résistances/faiblesses.", "For 1 action, make 2 bow Strikes against your Hunted Prey (normal MAP). Combine damage before resistances/weaknesses.", "https://2e.aonprd.com/Feats.aspx?ID=4861"),
            ft("Initiative incroyable (Héritage Polyvalent)", "Incredible Initiative (Versatile Heritage)", "general", "Passif", "+2 circonstance à tous tes jets d'Initiative (Initiative +10 en Perception !).", "+2 circumstance bonus to all Initiative rolls (Perception Initiative +10!).", "https://2e.aonprd.com/Feats.aspx?ID=5160"),
            ft("Nature coopérative (Humain)", "Cooperative Nature (Human)", "ancestry", "Passif", "+4 circonstance sur tes tests pour Aider tes amis (idéal en enquête et pistage).", "+4 circumstance bonus to Aid your friends (great for tracking & combat).", "https://2e.aonprd.com/Feats.aspx?ID=4474"),
            ft("Rôdeur des terres (Historique)", "Forager (Background)", "skill", "Passif", "En utilisant Survie pour subsister en pleine nature, tu trouves de la nourriture pour tout le groupe.", "When using Survival to Subsist, you find enough food for the whole party.", "https://2e.aonprd.com/Feats.aspx?ID=5151"),
        ],
        "gear": "Leather Armor (2 gp, +1 AC, Dex cap +4) • Shortbow (3 gp, 1d6 P, 60 ft, Deadly d10) • 30 Arrows (3 sp) • Shortsword (9 sp) • Dagger (2 sp) • Compass (1 gp) • Adventurer's Pack (1.5 gp) • Remaining coin: 6 gp, 1 sp (Total 15 gp).",
        "turn": "<strong>Turn 1:</strong> [1] Hunt Prey → [1] Hunted Shot (2 arrows +7 / +2; 1st hit deals 1d6+1d8!) → [1] Stride to cover or Take Cover. <strong>Later turns:</strong> [1] Hunted Shot → [1] Reposition / Hide → [1] Aid (+4!).",
        "tactics": "Act first with +10 Initiative, keep medium distance (no Volley penalty with Shortbow!), and lead the valley investigation with +8 Perception & +6/+8 Survival.",
        "why": "Top tracker in the party (+8 Perception, +10 Initiative), super crisp 1-action double bow attack, and explosive 1d6+1d8 Precision bursts.",
        "fr": {
            "subclass": "Avantage Précision",
            "ancestry": "Humain (Polyvalent)",
            "bg": "Éclaireur (Pisteur local)",
            "bio": "Tu connais chaque sentier, ruisseau et terrier entre les trois hameaux. Tu désignes ta Proie pour lire ses traces (+2) et décocher deux flèches mortelles en une seule action.",
            "attrNote": "9 améliorations, 0 défaut (Humain + Éclaireur + Rôdeur + 4 Libres)",
            "hpFormula": "8 Humain + 10 Rôdeur + 1 Con",
            "acFormula": "10 + Q +3 + Armure de cuir +1 + Dex +4",
            "percFormula": "Sag +3 + E +5 (Init +10 avec Init. inc.)",
            "savesNote": "Vig (Con +1 + E +5), Réf (Dex +4 + E +5), Vol (Sag +3 + Q +3)",
            "attacks": [
                {"name": "Arc court", "dmg": "1d6 P (+1d8 1re touche sur Proie)"},
                {"name": "Épée courte", "dmg": "1d6+1 P/T (+1d8 sur Proie)"},
                {"name": "Dague", "dmg": "1d4+1 P/T"},
            ],
            "gear": "Armure de cuir (2 po, +1 CA, DEX max +4) • Arc court (3 po, 1d6 P, 60 ft, Mortelle d10) • 30 Flèches (3 pa) • Épée courte (9 pa) • Dague (2 pa) • Boussole (1 po) • Sac d'aventurier (1 po 5 pa) • Bourse restante : 6 po, 1 pa (Total 15 po).",
            "turn": "<strong>Tour 1 :</strong> [1] Traquer une proie → [1] Tir de chasse (2 flèches +7 / +2 ; 1re touche = 1d6+1d8 !) → [1] Se mettre à couvert. <strong>Tours suivants :</strong> [1] Tir de chasse → [1] Repositionnement / Se cacher → [1] Aider (+4 !).",
            "tactics": "Agis en premier grâce à +10 Initiative, garde une bonne distance (l'arc court n'a aucun malus de Volée à bout portant !) et mène le pistage entre les hameaux.",
            "why": "Le meilleur pisteur du groupe (Perception +8, Initiative +10), double tir en 1 action et gros dégâts de Précision (+1d8).",
        },
        "sources": [
            {"label": "Ancestry: Human", "url": "https://2e.aonprd.com/Ancestries.aspx?ID=64"},
            {"label": "Class: Ranger (PC)", "url": "https://2e.aonprd.com/Classes.aspx?ID=36"},
            {"label": "Background: Scout", "url": "https://2e.aonprd.com/Backgrounds.aspx?ID=439"},
        ],
    },
    {
        "id": "festin-04-degourdi",
        "file": "04-degourdi.html",
        "shortName": "Dégourdi du village",
        "shortNameEn": "Clever Youth",
        "level": 1,
        "name": "Dégourdi du village",
        "className": "Rogue",
        "clsFr": "Roublard",
        "subclass": "Thief Racket",
        "role": "Éclaireur / Compétences",
        "roleEn": "Scout / Skills / Sneak",
        "ancestry": "Human (Versatile)",
        "bg": "Street Urchin (Resourceful Youth)",
        "bio": "Quick, sharp, and always slipping past trouble, you master 11 skills, add Dexterity (+4) to finesse melee damage, and punish flanked foes with Sneak Attack.",
        "attrs": {"Str": "+0", "Dex": "+4", "Con": "+2", "Int": "+1", "Wis": "+1", "Cha": "+1"},
        "attrNote": "9 boosts, 0 flaws (Human + Street Urchin + Rogue + 4 Free)",
        "hpNum": 18,
        "hp": "18 HP",
        "hpFormula": "8 Human + 8 Rogue + 2 Con",
        "ac": "18",
        "acFormula": "10 + T +3 + Leather Armor +1 + Dex +4 (20 w/ Nimble Dodge [R])",
        "perc": "+6",
        "percFormula": "Wis +1 + E +5",
        "speed": "30 ft",
        "classDc": "17",
        "classDcFormula": "10 + T +3 + Dex +4",
        "saves": {
            "Fort": {"val": "+5", "rank": "T"},
            "Ref": {"val": "+9", "rank": "E"},
            "Will": {"val": "+6", "rank": "E"},
        },
        "savesNote": "Fort (Con +2 + T +3), Ref (Dex +4 + E +5), Will (Wis +1 + E +5)",
        "attacks": [
            {"name": "Rapier", "bonus": "+7 (+2 / -3)", "dmg": "1d6+4 P (+1d6 Sneak)", "traits": ["Deadly d8", "Disarm", "Finesse"]},
            {"name": "Shortsword", "bonus": "+7 (+3 / -1)", "dmg": "1d6+4 P/S (+1d6 Sneak)", "traits": ["Agile", "Finesse", "Versatile S"]},
            {"name": "Dagger (×2)", "bonus": "+7 (+3 / -1)", "dmg": "1d4+4 P/S (melee)", "traits": ["Agile", "Finesse", "Thrown 10 ft"]},
        ],
        "skills": [
            sk("Acrobatics", "Dex", "T", "+7"),
            sk("Stealth", "Dex", "T", "+7"),
            sk("Thievery", "Dex", "T", "+7"),
            sk("Crafting", "Int", "T", "+4"),
            sk("Deception", "Cha", "T", "+4"),
            sk("Diplomacy", "Cha", "T", "+4"),
            sk("Intimidation", "Cha", "T", "+4"),
            sk("Medicine", "Wis", "T", "+4"),
            sk("Society", "Int", "T", "+4"),
            sk("Survival", "Wis", "T", "+4"),
            sk("Athletics", "Str", "T", "+3"),
            sk("Village Lore", "Int", "T", "+4"),
        ],
        "feats": [
            ft("Attaque sournoise (+1d6)", "Sneak Attack (+1d6)", "feature", "Passif", "Si ta cible est Prise au dépourvu (Prise en tenaille, Feinte, À terre, Surprise) et que tu frappes avec une arme Agile/Finesse ou à distance : +1d6 dégâts de précision !", "Against an Off-Guard target (Flanking, Feint, Prone, Surprise) with an Agile/Finesse or ranged weapon: +1d6 precision damage!", "https://2e.aonprd.com/Classes.aspx?ID=37"),
            ft("Combine Voleur (Thief Racket)", "Thief Racket", "feature", "Passif", "Tu ajoutes ton modificateur de Dextérité (+4) au lieu de la Force aux dégâts de tes attaques de mêlée Finesse !", "Add your Dexterity modifier (+4) instead of Strength to damage with Finesse melee attacks!", "https://2e.aonprd.com/Rackets.aspx?ID=3"),
            ft("Attaque par surprise", "Surprise Attack", "feature", "Passif", "Si tu lances l'Initiative avec Discrétion ou Duperie, tous les ennemis qui n'ont pas encore agi au Round 1 sont Pris au dépourvu contre toi !", "When rolling Stealth or Deception for Initiative, foes who haven't acted yet in Round 1 are Off-Guard to you!", "https://2e.aonprd.com/Classes.aspx?ID=37"),
            ft("Esquive agile", "Nimble Dodge", "class", "[R]", "Réaction quand un ennemi te cible avec une attaque : gagne +2 circonstance à ta CA (CA 20 !) contre cette attaque.", "Reaction when targeted by an attack: gain +2 circumstance bonus to AC (AC 20!) against that attack.", "https://2e.aonprd.com/Feats.aspx?ID=4916"),
            ft("Dégainage rapide (Ambition naturelle)", "Quick Draw (Natural Ambition)", "ancestry", "[1]", "Dégaine une arme ou un objet de lancer et porte immédiatement une Frappe en 1 seule action !", "Interact to draw a weapon and immediately Strike with it in 1 single action!", "https://2e.aonprd.com/Feats.aspx?ID=4869"),
            ft("Pied léger (Héritage Polyvalent)", "Fleet (Versatile Heritage)", "general", "Passif", "Vitesse portée à 30 ft (9 m) pour prendre facilement les ennemis en tenaille ou te replier.", "Speed increased to 30 ft to slip into flanking positions or disengage easily.", "https://2e.aonprd.com/Feats.aspx?ID=5150"),
            ft("Pickpocket (Historique)", "Pickpocket (Background)", "skill", "Passif", "Tu peux dérober ou glisser un petit objet en plein combat sans pénalité.", "Steal or palm small items smoothly without penalty.", "https://2e.aonprd.com/Feats.aspx?ID=5187"),
        ],
        "gear": "Leather Armor (2 gp, +1 AC) • Rapier (2 gp, 1d6+4 P) • Shortsword (9 sp, Agile/Finesse) • 2 Daggers (4 sp) • Thieves' Toolkit (3 gp) • Adventurer's Pack (1.5 gp) • Remaining coin: 5 gp, 2 sp (Total 15 gp).",
        "turn": "<strong>Turn 1:</strong> Roll Stealth (+7) for Initiative if sneaking! [1] Stride (30 ft) to Flank → [1] Rapier (+7, 2d6+4 P) → [1] Agile Shortsword (+3, 2d6+4) or Step away. Save [R] for Nimble Dodge (AC 20!).",
        "tactics": "Always make sure your target is Off-Guard (flanking with Fighter/Barbarian, Surprise Attack, or Feint) before striking. Quick Draw lets you draw and strike/throw a special item in 1 action!",
        "why": "11 trained skills for investigation, 2d6+4 hits on Off-Guard foes via Thief Racket + Sneak Attack, and 20 AC against attacks with Nimble Dodge.",
        "fr": {
            "subclass": "Combine Voleur (Thief)",
            "ancestry": "Humain (Polyvalent)",
            "bg": "Enfant des rues (Débrouillard)",
            "bio": "Rapide, malin et toujours là où il ne faut pas, tu excelles dans 11 compétences, ajoutes ta Dextérité (+4) aux dégâts de mêlée Finesse et frappes les ennemis pris en tenaille avec l'Attaque sournoise.",
            "attrNote": "9 améliorations, 0 défaut (Humain + Enfant des rues + Roublard + 4 Libres)",
            "hpFormula": "8 Humain + 8 Roublard + 2 Con",
            "acFormula": "10 + Q +3 + Armure de cuir +1 + Dex +4 (20 avec Esquive agile [R])",
            "percFormula": "Sag +1 + E +5",
            "savesNote": "Vig (Con +2 + Q +3), Réf (Dex +4 + E +5), Vol (Sag +1 + E +5)",
            "attacks": [
                {"name": "Rapière", "dmg": "1d6+4 P (+1d6 Sournoise)"},
                {"name": "Épée courte", "dmg": "1d6+4 P/T (+1d6 Sournoise)"},
                {"name": "Dague (×2)", "dmg": "1d4+4 P/T (mêlée)"},
            ],
            "gear": "Armure de cuir (2 po, +1 CA) • Rapière (2 po, 1d6+4 P) • Épée courte (9 pa, Agile/Finesse) • 2 Dagues (4 pa) • Outils de voleur (3 po) • Sac d'aventurier (1 po 5 pa) • Bourse restante : 5 po, 2 pa (Total 15 po).",
            "turn": "<strong>Tour 1 :</strong> Lance Discrétion (+7) à l'initiative si tu t'infiltres ! [1] Déplacement (30 ft) pour Flanker → [1] Rapière (+7, 2d6+4 P) → [1] Épée courte agile (+3, 2d6+4) ou Faire un pas. Garde [R] pour Esquive agile (CA 20 !).",
            "tactics": "Vise toujours une cible Prise au dépourvu (Prise en tenaille avec le Forgeron/Bûcheron, Attaque par surprise ou Feinte). Dégainage rapide te permet de sortir et frapper avec une arme ou un objet spécial en 1 seule action !",
            "why": "11 compétences maîtrisées pour l'enquête, 2d6+4 de dégâts constants (Combine Voleur + Sournoise) et 20 CA en réaction avec Esquive agile.",
        },
        "sources": [
            {"label": "Ancestry: Human", "url": "https://2e.aonprd.com/Ancestries.aspx?ID=64"},
            {"label": "Class: Rogue (PC)", "url": "https://2e.aonprd.com/Classes.aspx?ID=37"},
            {"label": "Background: Street Urchin", "url": "https://2e.aonprd.com/Backgrounds.aspx?ID=441"},
        ],
    },
    {
        "id": "festin-05-guerisseur",
        "file": "05-guerisseur.html",
        "shortName": "Aide-Guérisseur",
        "shortNameEn": "Village Healer",
        "level": 1,
        "name": "Aide-Guérisseur",
        "className": "Cleric",
        "clsFr": "Prêtre",
        "subclass": "Warpriest",
        "role": "Soins / Bouclier / Divin",
        "roleEn": "Healing / Shield / Divine",
        "ancestry": "Human (Versatile)",
        "bg": "Herbalist (Apothecary's Aide)",
        "bio": "Trained at the village chapel and herb garden, you are the party's lifeline: 4 free daily Heal slots (Remaster Healing Font), Medicine +7, wooden shield, and blessings.",
        "attrs": {"Str": "+2", "Dex": "+1", "Con": "+2", "Int": "+0", "Wis": "+4", "Cha": "+0"},
        "attrNote": "9 boosts, 0 flaws (Human + Herbalist + Cleric + 4 Free)",
        "hpNum": 19,
        "hp": "19 HP",
        "hpFormula": "8 Human + 8 Cleric + 2 Con + 1 Toughness",
        "ac": "17",
        "acFormula": "10 + T +3 + Hide Armor +3 + Dex +1 (19 w/ Raised Wooden Shield)",
        "perc": "+7",
        "percFormula": "Wis +4 + T +3",
        "speed": "25 ft",
        "classDc": "17",
        "classDcFormula": "10 + T +3 + Wis +4",
        "saves": {
            "Fort": {"val": "+5", "rank": "T"},
            "Ref": {"val": "+4", "rank": "T"},
            "Will": {"val": "+9", "rank": "E"},
        },
        "savesNote": "Fort (Con +2 + T +3), Ref (Dex +1 + T +3), Will (Wis +4 + E +5)",
        "attacks": [
            {"name": "Mace", "bonus": "+5 (+0 / -5)", "dmg": "1d6+2 B", "traits": ["Shove"]},
            {"name": "Sling", "bonus": "+4 (-1 / -6)", "dmg": "1d6+1 B", "traits": ["Propulsive", "Range 50 ft"]},
            {"name": "Divine Lance (Cantrip)", "bonus": "+7 (Spell)", "dmg": "2d4 Spirit", "traits": ["Cantrip", "Sanctified", "Range 60 ft"]},
        ],
        "skills": [
            sk("Medicine", "Wis", "T", "+7"),
            sk("Nature", "Wis", "T", "+7"),
            sk("Religion", "Wis", "T", "+7"),
            sk("Survival", "Wis", "T", "+7"),
            sk("Diplomacy", "Cha", "T", "+3"),
            sk("Herbalism Lore", "Int", "T", "+3"),
        ],
        "feats": [
            ft("Doctrine Prêtre guerrier (Warpriest)", "Warpriest Doctrine", "feature", "Passif", "Maîtrise des armures légères & intermédiaires et don gratuit Blocage au bouclier [R] (Solidité 3 sur ton bouclier en bois).", "Trained in light & medium armor plus free Shield Block [R] feat (Hardness 3 on your wooden shield).", "https://2e.aonprd.com/Doctrines.aspx?ID=3"),
            ft("Fontaine de guérison (Remaster Player Core)", "Healing Font (Remaster Player Core)", "feature", "Passif", "4 emplacements de sorts supplémentaires par jour dédiés à Guérison (Rang 1), quel que soit ton Charisme !", "4 additional 1st-rank spell slots per day dedicated strictly to Heal, regardless of Charisma!", "https://2e.aonprd.com/Classes.aspx?ID=33"),
            ft("Increvable (Héritage Polyvalent)", "Toughness (Versatile Heritage)", "general", "Passif", "+1 PV par niveau (+1 PV) et DD de récupération Mourant abaissé à 9 + Mourant.", "+1 HP per level (+1 HP) and Dying recovery DC lowered to 9 + Dying.", "https://2e.aonprd.com/Feats.aspx?ID=5227"),
            ft("Nature coopérative (Humain)", "Cooperative Nature (Human)", "ancestry", "Passif", "+4 circonstance sur tous tes tests pour Aider un allié.", "+4 circumstance bonus on checks to Aid an ally.", "https://2e.aonprd.com/Feats.aspx?ID=4474"),
            ft("Médecine naturelle (Historique)", "Natural Medicine (Background)", "skill", "Passif", "Tu peux utiliser Nature (+7) à la place de Médecine pour Soigner des blessures (+2 circonstance en milieu naturel).", "You can use Nature (+7) instead of Medicine for Treat Wounds (+2 circumstance in wilderness).", "https://2e.aonprd.com/Feats.aspx?ID=5182"),
        ],
        "spellbook": {
            "trad": "Divine",
            "type": "prepared",
            "keyAttr": "SAG / WIS (+4)",
            "atk": "+7",
            "dc": "17",
            "focusPts": 0,
            "noteFr": "Remaster Player Core : 5 tours de magie à volonté + 2 emplacements Rang 1 + 4 emplacements Fontaine de Guérison (6 sorts de Rang 1 par jour !).",
            "noteEn": "Remaster Player Core: 5 at-will cantrips + 2 Rank-1 slots + 4 Healing Font slots (6 Rank-1 spells per day!).",
            "cantrips": [
                sp("Lance divine", "Divine Lance", "[2]", "60 ft", "Attaque de sort +7", "Spell Attack +7", "2d4 dégâts d'Esprit (×2 sur critique).", "2d4 Spirit damage (×2 on crit).", "https://2e.aonprd.com/Spells.aspx?ID=1498"),
                sp("Assistance", "Guidance", "[1]", "30 ft", "1 allié volontaire", "1 willing ally", "+1 statut au prochain jet d'attaque, Perception, sauvegarde ou compétence (immunité 1h).", "+1 status bonus to next attack, Perception, save, or skill check (1h immunity).", "https://2e.aonprd.com/Spells.aspx?ID=1549"),
                sp("Bouclier", "Shield", "[1]", "Perso / Self", "—", "—", "+1 circonstance à la CA jusqu'au prochain tour ; Blocage magique (Solidité 5).", "+1 circumstance AC until next turn; magic Shield Block (Hardness 5).", "https://2e.aonprd.com/Spells.aspx?ID=1671"),
                sp("Stabilisation", "Stabilize", "[2]", "30 ft", "1 créature Mourante", "1 Dying creature", "L'allié perd immédiatement l'état Mourant et stabilise à 0 PV.", "Target immediately loses the Dying condition and stabilizes at 0 HP.", "https://2e.aonprd.com/Spells.aspx?ID=1689"),
                sp("Lumière", "Light", "[2]", "120 ft", "Orbe flottante", "Floating orb", "Crée une lumière vive dans un rayon de 20 ft (essentiel la nuit dans les hameaux !).", "Creates bright light in a 20-ft radius (vital in dark hamlets at night!).", "https://2e.aonprd.com/Spells.aspx?ID=1585"),
            ],
            "r1Slots": 2,
            "r1": [
                sp("Arme runique", "Runic Weapon", "[2]", "Contact / Touch", "1 arme alliée", "1 ally weapon", "Pendant 1 min, l'arme devient +1 Frappe (+1 au toucher ET double ses dés de dégâts : ex. 2d12+6 pour le Bûcheron !).", "For 1 min, weapon becomes +1 Striking (+1 attack AND doubles weapon damage dice: e.g. 2d12+6 for the Woodcutter!).", "https://2e.aonprd.com/Spells.aspx?ID=1658"),
                sp("Bénédiction", "Bless", "[2]", "Émanation 15 ft", "Alliés dans zone", "Allies in area", "Pendant 1 min, toi et tes alliés gagnez +1 statut aux jets d'attaque (+10 ft en Maintenant [1]).", "For 1 min, you and allies gain +1 status bonus to attack rolls (+10 ft when Sustained [1]).", "https://2e.aonprd.com/Spells.aspx?ID=1451"),
            ],
            "extra": {
                "count": 4,
                "labelFr": "Fontaine de Guérison — 4× Guérison (Rang 1, Remaster)",
                "labelEn": "Healing Font — 4× Heal (Rank 1, Remaster)",
                "spells": [
                    sp("Guérison", "Heal", "[1] / [2] / [3]", "Contact / 30 ft", "Vivants (soin)", "Living (heal)", "[1] Contact : 1d8 PV • [2] Portée 30 ft : 1d8+8 PV (énorme au Niv. 1 !) • [3] Émanation 30 ft : 1d8 PV à tous les vivants.", "[1] Touch: 1d8 HP • [2] 30-ft range: 1d8+8 HP (huge at Lv 1!) • [3] 30-ft emanation: 1d8 HP to all living creatures.", "https://2e.aonprd.com/Spells.aspx?ID=1554"),
                ]
            }
        },
        "gear": "Hide Armor (2 gp, +3 AC, Str +2 met = 0 penalty) • Mace (1 gp) • Sling (free) + 20 bullets (2 cp) • Wooden Shield (1 gp, Hardness 3, 12 HP) • Healer's Toolkit (5 gp) • Religious Symbol (2 sp) • Adventurer's Pack (1.5 gp) • Remaining coin: 4 gp, 2 sp, 8 cp (Total 15 gp).",
        "turn": "<strong>Boss Turn 1:</strong> [2] Runic Weapon on Fighter/Barbarian (+1 hit & 2 weapon dice!) → [1] Raise a Shield (AC 19). <strong>Emergency:</strong> [2] Heal at 30 ft (1d8+8 HP!) → [1] Guidance (+1) or Raise a Shield.",
        "tactics": "Save spell slots between fights by using Medicine (+7, DC 15 Treat Wounds = 2d8 HP & removes Wounded). Keep your 4 Healing Font slots for combat crises!",
        "why": "Unmatched survival pillar at Level 1: 4 free Heal slots (1d8+8 at range!), Runic Weapon to double a martial's damage dice, and solid 19 AC with Shield Block.",
        "fr": {
            "subclass": "Prêtre guerrier (Warpriest)",
            "ancestry": "Humain (Polyvalent)",
            "bg": "Herboriste (Aide de l'apothicaire)",
            "bio": "Formé à la chapelle et à l'herboristerie du village, tu es l'ange gardien du groupe : 4 sorts de Guérison gratuits par jour (Fontaine Remaster), Médecine +7, bouclier en bois et bénédictions.",
            "attrNote": "9 améliorations, 0 défaut (Humain + Herboriste + Prêtre + 4 Libres)",
            "hpFormula": "8 Humain + 8 Prêtre + 2 Con + 1 Increvable",
            "acFormula": "10 + Q +3 + Armure de peau +3 + Dex +1 (19 avec Bouclier bois levé)",
            "percFormula": "Sag +4 + Q +3",
            "savesNote": "Vig (Con +2 + Q +3), Réf (Dex +1 + Q +3), Vol (Sag +4 + E +5)",
            "attacks": [
                {"name": "Masse d'armes", "dmg": "1d6+2 C"},
                {"name": "Fronde", "dmg": "1d6+1 C"},
                {"name": "Lance divine (Tour)", "dmg": "2d4 Esprit"},
            ],
            "gear": "Armure de peau (2 po, +3 CA, seuil FOR +2 atteint = 0 malus) • Masse d'armes (1 po) • Fronde (gratuite) + 20 billes (2 pc) • Bouclier en bois (1 po, Solidité 3, 12 PV) • Trousse de soins (5 po) • Symbole religieux (2 pa) • Sac d'aventurier (1 po 5 pa) • Bourse restante : 4 po, 2 pa, 8 pc (Total 15 po).",
            "turn": "<strong>Tour 1 (Boss) :</strong> [2] Arme runique sur le Forgeron ou Bûcheron (+1 toucher & 2 dés de dégâts !) → [1] Lever un bouclier (CA 19). <strong>Urgence soin :</strong> [2] Guérison à 30 ft (1d8+8 PV !) → [1] Assistance ou Lever un bouclier.",
            "tactics": "Économise tes sorts entre les combats avec Soigner des blessures (Médecine +7, DD 15 = 2d8 PV et retire Blessé). Garde tes 4 Guérisons de Fontaine pour les moments critiques !",
            "why": "Le pilier de survie ultime au Niveau 1 : 4 Guérisons gratuites (1d8+8 à distance !), Arme runique qui double les dés d'un allié, et 19 CA avec Blocage au bouclier.",
        },
        "sources": [
            {"label": "Ancestry: Human", "url": "https://2e.aonprd.com/Ancestries.aspx?ID=64"},
            {"label": "Class: Cleric (PC)", "url": "https://2e.aonprd.com/Classes.aspx?ID=33"},
            {"label": "Background: Herbalist", "url": "https://2e.aonprd.com/Backgrounds.aspx?ID=426"},
        ],
    },
    {
        "id": "festin-06-conteur",
        "file": "06-conteur.html",
        "shortName": "Conteur de taverne",
        "shortNameEn": "Tavern Storyteller",
        "level": 1,
        "name": "Conteur de taverne",
        "className": "Bard",
        "clsFr": "Barde",
        "subclass": "Maestro Muse",
        "role": "Buffs / Social / Occulte",
        "roleEn": "Buffs / Social / Occult",
        "ancestry": "Human (Versatile)",
        "bg": "Entertainer (Storyteller & Musician)",
        "bio": "The heart of the village tavern: your songs grant +1 to attacks and damage for the ENTIRE party (Courageous Anthem), calm terrified witnesses, and deliver clutch fear or healing.",
        "attrs": {"Str": "+0", "Dex": "+3", "Con": "+1", "Int": "+0", "Wis": "+1", "Cha": "+4"},
        "attrNote": "9 boosts, 0 flaws (Human + Entertainer + Bard + 4 Free)",
        "hpNum": 17,
        "hp": "17 HP",
        "hpFormula": "8 Human + 8 Bard + 1 Con",
        "ac": "17",
        "acFormula": "10 + T +3 + Leather Armor +1 + Dex +3 (18 w/ Shield cantrip)",
        "perc": "+6",
        "percFormula": "Wis +1 + E +5 (Init +8 w/ Incr. Init.)",
        "speed": "25 ft",
        "classDc": "17",
        "classDcFormula": "10 + T +3 + Cha +4",
        "saves": {
            "Fort": {"val": "+4", "rank": "T"},
            "Ref": {"val": "+6", "rank": "T"},
            "Will": {"val": "+6", "rank": "E"},
        },
        "savesNote": "Fort (Con +1 + T +3), Ref (Dex +3 + T +3), Will (Wis +1 + E +5)",
        "attacks": [
            {"name": "Shortbow", "bonus": "+6 (+1 / -4)", "dmg": "1d6 P", "traits": ["Deadly d10", "Range 60 ft"]},
            {"name": "Rapier", "bonus": "+6 (+1 / -4)", "dmg": "1d6 P", "traits": ["Deadly d8", "Disarm", "Finesse"]},
            {"name": "Telekinetic Projectile (Cantrip)", "bonus": "+7 (Spell)", "dmg": "2d6 B/P/S", "traits": ["Cantrip", "Range 30 ft"]},
        ],
        "skills": [
            sk("Performance", "Cha", "T", "+7"),
            sk("Diplomacy", "Cha", "T", "+7"),
            sk("Deception", "Cha", "T", "+7"),
            sk("Intimidation", "Cha", "T", "+7"),
            sk("Stealth", "Dex", "T", "+6"),
            sk("Occultism", "Int", "T", "+3"),
            sk("Society", "Int", "T", "+3"),
            sk("Tales Lore", "Int", "T", "+3"),
        ],
        "feats": [
            ft("Muse Maestro (Composition persistante)", "Maestro Muse (Lingering Composition)", "feature", "Passif", "Ajoute le sort Apaisement à ton répertoire et te donne le sort focalisé Composition persistante [F] pour prolonger ton Hymne courageux sur 3–4 rounds !", "Adds Soothe to your repertoire and grants the Lingering Composition [F] focus spell to extend Courageous Anthem for 3–4 rounds!", "https://2e.aonprd.com/Muses.aspx?ID=6"),
            ft("Initiative incroyable (Héritage Polyvalent)", "Incredible Initiative (Versatile Heritage)", "general", "Passif", "+2 circonstance à l'Initiative (Initiative +8) pour lancer Hymne courageux avant les attaques de tes alliés !", "+2 circumstance to Initiative (+8 total) so Courageous Anthem buffs allies before they strike!", "https://2e.aonprd.com/Feats.aspx?ID=5160"),
            ft("Nature coopérative (Humain)", "Cooperative Nature (Human)", "ancestry", "Passif", "+4 circonstance sur tes tests pour Aider tes camarades.", "+4 circumstance bonus on checks to Aid your companions.", "https://2e.aonprd.com/Feats.aspx?ID=4474"),
            ft("Représentation fascinante (Historique)", "Fascinating Performance (Background)", "skill", "Passif", "Ta musique ou tes récits peuvent fasciner un auditoire (utile pour calmer une foule paniquée).", "Your music or stories can fascinate listeners (great for calming panicked crowds).", "https://2e.aonprd.com/Feats.aspx?ID=5147"),
        ],
        "spellbook": {
            "trad": "Occult",
            "type": "spontaneous",
            "keyAttr": "CHA (+4)",
            "atk": "+7",
            "dc": "17",
            "focusPts": 1,
            "noteFr": "Incantation spontanée (PF2e Remaster) : tu connais 3 sorts de Rang 1 (2 de base + Apaisement de la Muse Maestro) avec 2 emplacements Rang 1/jour + 1 Point de focalisation.",
            "noteEn": "Spontaneous casting (PF2e Remaster): you know 3 Rank-1 spells (2 base + Soothe from Maestro Muse) with 2 Rank-1 slots/day + 1 Focus Point.",
            "focus": [
                sp("Composition persistante", "Lingering Composition", "[F]", "Perso / Self", "Test Représentation +7", "Performance +7 check", "Dépense 1 Pt Focalisation avant Hymne courageux : Succès = dure 3 rounds (Crit = 4 rounds) ! Si échec, le Pt de Focalisation n'est PAS dépensé.", "Spend 1 Focus Pt before Courageous Anthem: Success = lasts 3 rounds (Crit = 4 rounds)! On failure, Focus Pt is NOT spent.", "https://2e.aonprd.com/Spells.aspx?ID=1769"),
                sp("Contre-représentation", "Counter Performance", "[R]", "60 ft", "Test Représentation +7", "Performance +7 check", "Réaction (1 Pt Foc.) quand un allié subit un effet Auditif ou Visuel : ils peuvent utiliser ton résultat de Représentation à la place de leur sauvegarde.", "Reaction (1 Focus Pt) vs an Auditory or Visual effect: allies may use your Performance check result instead of their save.", "https://2e.aonprd.com/Spells.aspx?ID=1762"),
            ],
            "cantrips": [
                sp("Hymne courageux (Composition)", "Courageous Anthem (Composition)", "[1]", "Émanation 60 ft", "Toi & alliés", "You & allies", "Pendant 1 round (3–4 avec Composition persistante), +1 statut aux jets d'attaque, dégâts et sauvegardes contre la Peur !", "For 1 round (3–4 w/ Lingering Composition), +1 status bonus to attack rolls, damage rolls, and saves vs Fear!", "https://2e.aonprd.com/Spells.aspx?ID=1763"),
                sp("Projectile télékinétique", "Telekinetic Projectile", "[2]", "30 ft", "Attaque de sort +7", "Spell Attack +7", "Projette un objet proche : 2d6 dégâts C, P ou T (×2 sur critique).", "Hurl a nearby object: 2d6 B, P, or S damage (×2 on crit).", "https://2e.aonprd.com/Spells.aspx?ID=1718"),
                sp("Bouclier", "Shield", "[1]", "Perso / Self", "—", "—", "+1 circonstance à la CA (CA 18) ; Blocage magique (Solidité 5).", "+1 circumstance to AC (AC 18); magic Shield Block (Hardness 5).", "https://2e.aonprd.com/Spells.aspx?ID=1671"),
                sp("Assistance", "Guidance", "[1]", "30 ft", "1 allié", "1 ally", "+1 statut au prochain jet (immunité 1h).", "+1 status bonus to next check (1h immunity).", "https://2e.aonprd.com/Spells.aspx?ID=1549"),
                sp("Hébétement", "Daze", "[2]", "60 ft", "Volonté basique DD 17", "Basic Will DC 17", "1d6 dégâts mentaux (Échec critique : Étourdi 1 !).", "1d6 mental damage (Crit Failure: Stunned 1!).", "https://2e.aonprd.com/Spells.aspx?ID=1482"),
                sp("Lumière", "Light", "[2]", "120 ft", "Orbe flottante", "Floating orb", "Lumière vive dans un rayon de 20 ft.", "Bright light in a 20-ft radius.", "https://2e.aonprd.com/Spells.aspx?ID=1585"),
            ],
            "r1Slots": 2,
            "r1": [
                sp("Apaisement (Muse Maestro)", "Soothe (Maestro Muse)", "[2]", "30 ft", "1 allié volontaire", "1 willing ally", "Rend 1d10+4 PV et donne +2 statut aux sauvegardes contre les effets Mentaux pendant 1 min.", "Restores 1d10+4 HP and grants +2 status bonus to saves vs Mental effects for 1 min.", "https://2e.aonprd.com/Spells.aspx?ID=1678"),
                sp("Terreur", "Fear", "[2]", "30 ft", "Volonté DD 17", "Will DC 17", "Succès : Effrayé 1 • Échec : Effrayé 2 (-2 CA/attaques/jets !) • Échec Crit : Effrayé 3 + En fuite 1 round.", "Success: Frightened 1 • Failure: Frightened 2 (-2 AC/attacks/checks!) • Crit Fail: Frightened 3 + Fleeing 1 round.", "https://2e.aonprd.com/Spells.aspx?ID=1524"),
                sp("Barrage de force", "Force Barrage", "[1] / [2] / [3]", "120 ft", "Touche auto !", "Auto-hit!", "Tire 1, 2 ou 3 éclats de force qui touchent AUTOMATIQUEMENT (1d4+1 Force chacun) — parfait pour achever un monstre !", "Fire 1, 2, or 3 force shards that AUTOMATICALLY hit (1d4+1 Force each)—perfect to finish a wounded monster!", "https://2e.aonprd.com/Spells.aspx?ID=1536"),
            ],
        },
        "gear": "Leather Armor (2 gp, +1 AC) • Shortbow (3 gp) + 20 Arrows (2 sp) • Rapier (2 gp) • Dagger (2 sp) • Musical Instrument (Lute/Flute, 8 sp) • Adventurer's Pack (1.5 gp) • Remaining coin: 5 gp, 3 sp (Total 15 gp).",
        "turn": "<strong>Turn 1:</strong> [F] Lingering Composition + [1] Courageous Anthem (+1 hit/dmg/vs Fear for everyone!) → [2] Fear (Will DC 17) or Telekinetic Projectile (+7, 2d6). <strong>Later turns:</strong> [1] Demoralize (+7) or Shield → [2] Soothe (1d10+4 HP) / Force Barrage.",
        "tactics": "Courageous Anthem (+1 attack & damage) plus Fear/Demoralize (-1/-2 enemy AC) creates a massive +2 to +3 swing on every single ally roll!",
        "why": "Party force multiplier in combat (+1/+1 aura + Fear + backup healing via Soothe) and undisputed social leader in the three hamlets (+7 Diplomacy/Deception/Intimidation).",
        "fr": {
            "subclass": "Muse Maestro",
            "ancestry": "Humain (Polyvalent)",
            "bg": "Artiste (Conteur & musicien)",
            "bio": "L'âme de la taverne du village : tes chants donnent +1 aux attaques et dégâts de TOUT le groupe (Hymne courageux), tu fais parler les témoins terrifiés et peux effrayer ou soigner en urgence.",
            "attrNote": "9 améliorations, 0 défaut (Humain + Artiste + Barde + 4 Libres)",
            "hpFormula": "8 Humain + 8 Barde + 1 Con",
            "acFormula": "10 + Q +3 + Armure de cuir +1 + Dex +3 (18 avec tour Bouclier)",
            "percFormula": "Sag +1 + E +5 (Init +8 avec Init. inc.)",
            "savesNote": "Vig (Con +1 + Q +3), Réf (Dex +3 + Q +3), Vol (Sag +1 + E +5)",
            "attacks": [
                {"name": "Arc court", "dmg": "1d6 P"},
                {"name": "Rapière", "dmg": "1d6 P"},
                {"name": "Projectile télékinétique (Tour)", "dmg": "2d6 C/P/T"},
            ],
            "gear": "Armure de cuir (2 po, +1 CA) • Arc court (3 po) + 20 Flèches (2 pa) • Rapière (2 po) • Dague (2 pa) • Instrument de musique (Luth/Flûte, 8 pa) • Sac d'aventurier (1 po 5 pa) • Bourse restante : 5 po, 3 pa (Total 15 po).",
            "turn": "<strong>Tour 1 :</strong> [F] Composition persistante + [1] Hymne courageux (+1 attaque/dégâts/vs Peur pour tous !) → [2] Terreur (Volonté DD 17) ou Projectile télékinétique (+7, 2d6). <strong>Tours suivants :</strong> [1] Démoraliser (+7) ou Bouclier → [2] Apaisement (1d10+4 PV) / Barrage de force.",
            "tactics": "Hymne courageux (+1 toucher/dégâts) combiné à Terreur ou Démoraliser (-1/-2 CA sur l'ennemi) crée un écart énorme de +2 à +3 sur TOUS les jets de l'équipe !",
            "why": "Multiplicateur de force en combat (aura +1/+1, Terreur, soin d'appoint Apaisement) et visage social incontournable pour interroger les survivants (+7 Diplomatie/Duperie/Intimidation).",
        },
        "sources": [
            {"label": "Ancestry: Human", "url": "https://2e.aonprd.com/Ancestries.aspx?ID=64"},
            {"label": "Class: Bard (PC)", "url": "https://2e.aonprd.com/Classes.aspx?ID=32"},
            {"label": "Background: Entertainer", "url": "https://2e.aonprd.com/Backgrounds.aspx?ID=419"},
        ],
    },
]


def customize_lv1_template(tpl: str) -> str:
    out = tpl
    # Fix Lv3 hardcoded strings in spellbook renderer -> Level 1
    out = out.replace('Qualifié (+5) + Caract.', 'Qualifié (+3) + Caract.')
    out = out.replace('Trained (+5) + Attr.', 'Trained (+3) + Attr.')
    out = out.replace('Sorts focalisés &amp; Capacités de focalisation (Rang 2)', 'Sorts focalisés &amp; Capacités de focalisation (Rang 1)')
    out = out.replace('Focus Spells &amp; Focus Abilities (Rank 2)', 'Focus Spells &amp; Focus Abilities (Rank 1)')
    out = out.replace('auto-intensifiés Rang 2', 'Rang 1')
    out = out.replace('Heightened Rank 2', 'Rank 1')

    # Adjust relative root paths: oneshots/delicieux_festin/personnages/<file>.html -> ../../../ is compendium root
    out = out.replace('href="../../index.html"', 'href="../equipes_joueurs.html"')
    out = out.replace('${L("← Tous les Groupes", "← All Parties")}', '${L("← Jeunes Villageois", "← Young Villagers")}')

    # Add nav-drop CSS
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
    assert css_anchor in out, "Missing .btn-xs anchor"
    out = out.replace(css_anchor, drop_css, 1)

    # Replace topbar with compact villager party dropdown
    old_hdr = '''      <header class="topbar no-print">
        <div class="topbar-in">
          <nav class="team-nav" aria-label="${L("Navigation du groupe", "Party navigation")}">
            <a class="team-pill hub" href="../../../index.html" title="${L("Retour à l'accueil", "Back to Home")}"><span class="p2-mini">P2</span>${L("Accueil", "Home")}</a>
            <a class="team-pill hub" href="../equipes_joueurs.html">${L("← Jeunes Villageois", "← Young Villagers")}</a>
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
            <a class="team-pill hub" href="../equipes_joueurs.html" title="${L("Jeunes Villageois Niv. 1", "Lv 1 Young Villagers")}"><span class="p2-mini">P2</span>${L("Villageois", "Villagers")}</a>
            <details class="nav-drop">
              <summary class="team-pill current">👥 ${esc(L(PARTY.title, PARTY.titleEn || PARTY.title))} ▾</summary>
              <div class="nav-drop-panel" role="menu">
                <div class="nav-drop-group">${esc(L(PARTY.diffLabel, PARTY.diffLabelEn || PARTY.diffLabel))}</div>
                ${PARTY.members.map(m => `
                  <a class="nav-drop-link ${m.file === B.file ? "is-current" : ""}" href="./${m.file}">
                    <span>${esc(L(m.shortName, m.shortNameEn || m.shortName))} (${esc(L(m.clsFr, m.clsEn || m.clsFr))})</span>
                    <span>${m.file === B.file ? "●" : "↗"}</span>
                  </a>`).join("")}
                <div class="nav-drop-group">${L("Aides de Jeu", "Player Aids")}</div>
                <a class="nav-drop-link" href="../../../guides/guide_des_pf2e.html"><span>${L("🎲 Guide des Dés", "🎲 Dice Guide")}</span><span>↗</span></a>
                <a class="nav-drop-link" href="../../../fiches/fiche-type-expliquee.html"><span>${L("ⓘ Lire une Fiche", "ⓘ Read a Sheet")}</span><span>↗</span></a>
                <a class="nav-drop-link" href="../../../index.html"><span>${L("🏠 Accueil", "🏠 Home")}</span><span>↗</span></a>
              </div>
            </details>
          </nav>
          <div class="top-actions">
            <button type="button" class="btn btn-xs" id="labelModeBtn">${getLabelMode() === "abbr" ? L("🔤 Complet", "🔤 Full") : L("🔤 Abrév.", "🔤 Abbr.")}</button>
            <button type="button" class="btn btn-xs" id="themeBtn">${themeLabel}</button>
            <button type="button" class="btn btn-xs" id="langBtn">${en ? "🌐 EN" : "🌐 FR"}</button>
            <button type="button" class="btn btn-xs ${showAll ? "btn-gold" : ""}" id="toggleAllBtn">${showAll ? L("📑 Onglets", "📑 Tabs") : L("📄 Tout", "📄 All")}</button>
            <button type="button" class="btn btn-xs btn-gold" id="printBtn">${L("🖨 Impr.", "🖨 Print")}</button>
          </div>
        </div>
      </header>'''
    assert old_hdr in out, "Missing header anchor"
    out = out.replace(old_hdr, new_hdr, 1)

    print_bind = '    if (printBtn) printBtn.addEventListener("click", () => window.print());'
    nav_bind = print_bind + '''
    if (!window._navDropBound) {
      window._navDropBound = true;
      document.addEventListener("click", (e) => { document.querySelectorAll(".nav-drop[open]").forEach(d => { if (!d.contains(e.target)) d.removeAttribute("open"); }); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll(".nav-drop[open]").forEach(d => d.removeAttribute("open")); });
    }'''
    assert print_bind in out, "Missing printBtn anchor"
    out = out.replace(print_bind, nav_bind, 1)

    return out


PORTAL_HTML = """<!DOCTYPE html>
<html lang="fr" data-lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Un Délicieux Festin — 6 Jeunes Villageois Niv. 1 (Sans Spoil)</title>
<style>
:root{
  color-scheme:light;
  --bg:#f2eadc; --bg-deep:#e7dcc7; --card:#fcf9f2; --card-alt:#f6efe2;
  --topbar-bg:rgba(242,234,220,.95);
  --border:#cfc0a7; --ink:#2b2118; --ink-strong:#1a130d; --ink-soft:#4a3d30; --mute:#6e5e4d;
  --gold:#8c2323; --gold-bright:#a82a2a; --gold-soft:#f5e9dc; --gold-border:#c9a679;
  --ok:#1b6647; --ok-soft:#e8f2eb; --ok-bd:#9ec2ac;
  --shadow:0 3px 12px rgba(60,42,18,.07),0 1px 2px rgba(60,42,18,.05);
}
html[data-theme="dark"]{
  color-scheme:dark;
  --bg:#121418; --bg-deep:#0d0f13; --card:#1a1e25; --card-alt:#15181e;
  --topbar-bg:rgba(13,15,19,.95);
  --border:#303845; --ink:#e2e7ee; --ink-strong:#f8fafc; --ink-soft:#cbd5e1; --mute:#9aa3af;
  --gold:#d89a58; --gold-bright:#ebb270; --gold-soft:rgba(216,154,88,.15); --gold-border:rgba(216,154,88,.48);
  --ok:#34d399; --ok-soft:rgba(52,211,153,.13); --ok-bd:rgba(52,211,153,.40);
  --shadow:0 16px 36px rgba(0,0,0,.32);
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;transition:background-color .2s ease,color .2s ease}
.topbar{position:sticky;top:0;z-index:40;background:var(--topbar-bg);backdrop-filter:blur(8px);border-bottom:1px solid var(--border)}
.topbar-in{max-width:1060px;margin:0 auto;padding:10px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.brand{display:inline-flex;align-items:center;gap:9px;font-family:Cinzel,Georgia,serif;font-weight:800;color:var(--gold);font-size:15px;text-decoration:none}
.logo{width:32px;height:32px;border-radius:9px;background:#8c2323;border:1.5px solid #d89a58;color:#fdfbf6;display:inline-flex;align-items:center;justify-content:center;font-family:Cinzel,Georgia,serif;font-weight:800;font-size:14px}
.actions{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.btn{font:600 12px/1.2 inherit;padding:7px 12px;border-radius:9px;cursor:pointer;background:var(--card);border:1px solid var(--border);color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;gap:5px;transition:.15s}
.btn:hover{border-color:var(--gold);color:var(--gold-bright)}
.btn-gold{background:var(--gold-soft);border-color:var(--gold-border);color:var(--gold-bright);font-weight:700}
main{max-width:1060px;margin:0 auto;padding:22px 16px 60px}
.hero{background:linear-gradient(135deg,var(--card) 0%,var(--card-alt) 62%,var(--gold-soft) 100%);border:1px solid var(--gold-border);border-radius:16px;padding:22px 24px;box-shadow:var(--shadow);margin-bottom:20px}
.badges{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.pill{font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--bg-deep);border:1px solid var(--border);color:var(--mute)}
.pill-ok{background:var(--ok-soft);border-color:var(--ok-bd);color:var(--ok)}
.pill-gold{background:var(--gold-soft);border-color:var(--gold-border);color:var(--gold-bright)}
h1{margin:0;font-family:Cinzel,Georgia,serif;font-size:clamp(1.5rem,4.5vw,2.1rem);color:var(--ink-strong)}
.hero p{margin:8px 0 0;color:var(--ink-soft);font-size:14px;max-width:820px;line-height:1.6}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:13px}
.card{display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:17px;border-radius:14px;background:var(--card);border:1px solid var(--border);box-shadow:var(--shadow);text-decoration:none;color:var(--ink);transition:.15s}
.card:hover{border-color:var(--gold);transform:translateY(-2px)}
.card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.card-title{font-family:Cinzel,Georgia,serif;font-weight:800;font-size:16px;color:var(--ink-strong);margin:0}
.card-sub{font-size:12.5px;font-weight:700;color:var(--gold);margin-top:2px}
.card-bio{font-size:13px;color:var(--ink-soft);margin:0;line-height:1.5}
.stat-strip{display:flex;flex-wrap:wrap;gap:6px}
footer{margin-top:32px;text-align:center;font-size:12px;color:var(--mute);border-top:1px solid var(--border);padding-top:16px}
footer a{color:var(--gold);text-decoration:none;font-weight:700}
</style>
</head>
<body>
<div id="root"></div>
<script>
(function(){
  "use strict";
  const THEME_KEY = "pf2e-theme";
  const LANG_KEY = "pf2e-lang";
  const CHARS = __CHARS_JSON__;
  let theme = (() => { try { const t = localStorage.getItem(THEME_KEY); if (t==="dark"||t==="light") return t; } catch(e){} return "dark"; })();
  let lang = (() => { try { const l = localStorage.getItem(LANG_KEY); if (l==="en"||l==="fr") return l; } catch(e){} return "fr"; })();
  const applyTheme = m => { theme = m==="dark"?"dark":"light"; document.documentElement.setAttribute("data-theme", theme); try{localStorage.setItem(THEME_KEY,theme);}catch(e){} };
  const applyLang = m => { lang = m==="en"?"en":"fr"; document.documentElement.lang=lang; document.documentElement.setAttribute("data-lang",lang); try{localStorage.setItem(LANG_KEY,lang);}catch(e){} };
  applyTheme(theme); applyLang(lang);
  const esc = s => String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

  function render(){
    const en = lang === "en";
    const L = (f,e) => en ? e : f;
    const tLbl = en ? (theme==="dark"?"☀ Parchment":"🌙 Slate") : (theme==="dark"?"☀ Parchemin":"🌙 Ardoise");
    document.title = L("Un Délicieux Festin — 6 Jeunes Villageois Niv. 1", "A Delicious Feast — 6 Lv 1 Young Villagers");
    document.getElementById("root").innerHTML = `
      <header class="topbar">
        <div class="topbar-in">
          <a class="brand" href="../../index.html"><span class="logo">P2</span> <span>${L("Un Délicieux Festin — Villageois Niv. 1", "A Delicious Feast — Lv 1 Villagers")}</span></a>
          <div class="actions">
            <a class="btn" href="../../guides/guide_des_pf2e.html">${L("🎲 Guide des Dés", "🎲 Dice Guide")}</a>
            <a class="btn" href="../../fiches/fiche-type-expliquee.html">${L("ⓘ Lire une Fiche", "ⓘ Read a Sheet")}</a>
            <button type="button" class="btn" id="langBtn">${en?"🌐 EN":"🌐 FR"}</button>
            <button type="button" class="btn" id="themeBtn">${tLbl}</button>
          </div>
        </div>
      </header>
      <main>
        <section class="hero">
          <div class="badges">
            <span class="pill pill-ok">🛡 ${L("100 % Sans Spoil", "100% Spoiler-Free")}</span>
            <span class="pill pill-gold">${L("Niveau 1 • Humains", "Level 1 • Humans")}</span>
            <span class="pill">${L("6 pré-tirés au choix (4–5 joueurs)", "6 pre-gens to choose from (4–5 players)")}</span>
          </div>
          <h1>${L("Choisis ton Jeune Villageois", "Choose Your Young Villager")}</h1>
          <p>${L(
            "Des villageois disparaissent dans les trois hameaux de la vallée, ne laissant derrière eux que des meubles broyés et des restes sanglants. Vous êtes une bande de jeunes du pays bien décidés à retrouver la créature avant qu'elle ne frappe encore. Choisis ta fiche ci-dessous, inscris ton nom (ou tire-en un au hasard 🎲) et prépare-toi à partir !",
            "Villagers have been vanishing across the valley's three hamlets, leaving only splintered furniture and gruesome remains. You are a band of local youths determined to track down the beast before it strikes again. Pick your sheet below, write your name (or roll a random one 🎲), and get ready to set out!"
          )}</p>
        </section>
        <div class="grid">
          ${CHARS.map(c => `
            <a class="card" href="./personnages/${esc(c.file)}">
              <div>
                <div class="card-head">
                  <div>
                    <h2 class="card-title">${esc(L(c.shortName, c.shortNameEn))}</h2>
                    <div class="card-sub">${esc(L(c.clsFr, c.className))} (${esc(L(c.subclassFr, c.subclass))})</div>
                  </div>
                  <span class="pill pill-gold">${esc(L(c.role, c.roleEn))}</span>
                </div>
                <p class="card-bio" style="margin-top:8px">${esc(L(c.bioFr, c.bio))}</p>
              </div>
              <div class="stat-strip">
                <span class="pill">${esc(c.hp)}</span>
                <span class="pill">CA ${esc(c.ac)}</span>
                <span class="pill">Perc ${esc(c.perc)}</span>
                <span class="pill">${esc(c.speed)}</span>
              </div>
            </a>
          `).join("")}
        </div>
        <footer>
          <a href="../../index.html">${L("← Retour à l'accueil", "← Back to Home")}</a>
        </footer>
      </main>`;
    document.getElementById("themeBtn").addEventListener("click", () => { applyTheme(theme==="dark"?"light":"dark"); render(); });
    document.getElementById("langBtn").addEventListener("click", () => { applyLang(lang==="en"?"fr":"en"); render(); });
  }
  render();
  window.addEventListener("storage", e => {
    if (e.key===THEME_KEY && (e.newValue==="light"||e.newValue==="dark")) { applyTheme(e.newValue); render(); }
    if (e.key===LANG_KEY && (e.newValue==="en"||e.newValue==="fr")) { applyLang(e.newValue); render(); }
  });
})();
</script>
</body>
</html>
"""


def main():
    os.makedirs(CHARS_DIR, exist_ok=True)
    tpl = customize_lv1_template(SHEET_TEMPLATE)
    party_meta = {
        "slug": "jeunes-villageois",
        "title": "Les Jeunes de Val-Fougère",
        "titleEn": "Youths of Val-Fougère",
        "diffLabel": "Niveau 1 • Humains",
        "diffLabelEn": "Level 1 • Humans",
        "members": [
            {
                "file": v["file"],
                "shortName": v["shortName"],
                "shortNameEn": v["shortNameEn"],
                "clsFr": v["clsFr"],
                "clsEn": v["className"],
                "optional": False,
            }
            for v in VILLAGERS
        ],
    }

    for v in VILLAGERS:
        attr_vals = [int(x.replace("+", "")) for x in v["attrs"].values()]
        assert sum(attr_vals) == 9, f"{v['id']} attribute sum is {sum(attr_vals)} != 9!"
        assert max(attr_vals) <= 4 and min(attr_vals) >= 0, f"{v['id']} illegal attribute bounds!"

        accent = CLASS_ACCENTS.get(v["className"], ("#8c2323", "#d89a58"))
        accent_dark, accent_light = accent[0], accent[1]
        html = tpl
        html = html.replace("__TITLE__", f"{v['shortName']} ({v['clsFr']} Niv. 1) — Un Délicieux Festin")
        html = html.replace("__ACCENT_LIGHT__", accent_dark)
        html = html.replace("__ACCENT_DARK__", accent_light)
        html = html.replace("__REF_MODAL_CSS__", REF_MODAL_CSS)
        html = html.replace("__REF_DATA_JSON__", json.dumps(REF_DATA, ensure_ascii=False))
        html = html.replace("__REF_MODAL_JS__", build_ref_modal_js(root_prefix="../../../"))
        html = html.replace("__BUILD_JSON__", json.dumps(v, ensure_ascii=False))
        html = html.replace("__PARTY_JSON__", json.dumps(party_meta, ensure_ascii=False))

        out_path = os.path.join(CHARS_DIR, v["file"])
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(html)
        print(f"  ✓ {os.path.relpath(out_path, BASE)}")

    portal_out = os.path.join(OUT_DIR, "equipes_joueurs.html")
    portal_data = [
        {
            "file": v["file"], "shortName": v["shortName"], "shortNameEn": v["shortNameEn"],
            "className": v["className"], "clsFr": v["clsFr"],
            "subclass": v["subclass"], "subclassFr": v["fr"]["subclass"],
            "role": v["role"], "roleEn": v["roleEn"],
            "bio": v["bio"], "bioFr": v["fr"]["bio"],
            "hp": v["hp"], "ac": v["ac"], "perc": v["perc"], "speed": v["speed"],
        }
        for v in VILLAGERS
    ]
    with open(portal_out, "w", encoding="utf-8") as f:
        f.write(PORTAL_HTML.replace("__CHARS_JSON__", json.dumps(portal_data, ensure_ascii=False)))
    print(f"  ✓ {os.path.relpath(portal_out, BASE)}")


if __name__ == "__main__":
    main()
