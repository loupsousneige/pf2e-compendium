#!/usr/bin/env python3
"""
Complete, Archives of Nethys (PF2e Remaster) verified Level-3 Spell Encyclopedia
and per-build Spellbooks / Repertoires for all spellcasting & focus-casting classes.

Strictly follows official PF2e Remaster Level-3 slot tables:
  - Cleric:    5 Cantrips | 3 Rank 1, 2 Rank 2 + 4 Rank 2 Divine Font (Heal/Harm) | 0–1 Focus Pt
  - Bard:      5 Cantrips + Comp. | 3 Rank 1, 2 Rank 2 (Spontaneous + Signature) | 1 Focus Pt
  - Druid:     5 Cantrips | 3 Rank 1, 2 Rank 2 (Prepared) | 1 Focus Pt (2 for Untamed w/ 2 focus spells)
  - Sorcerer:  5 Cantrips | 4 Rank 1, 3 Rank 2 (Spontaneous + Signature) | 1 Focus Pt
  - Oracle:    5 Cantrips | 4 Rank 1, 3 Rank 2 (Spontaneous + Signature, PC2) | 1 Focus Pt
  - Wizard:    5+1 Cantrips | 3+1 Rank 1, 2+1 Rank 2 (School Curriculum) | 1 Focus Pt + Drain Bonded Item
  - Witch:     5 Cantrips + Hex | 3 Rank 1, 2 Rank 2 (Prepared Familiar) | 1–2 Focus Pts
  - Animist:   2+2 Cantrips | 2+2 Rank 1, 1+1 Rank 2 (Prepared + Apparition) | 1 Focus Pt (Vessel)
  - Psychic:   3+3 Psi Cantrips | 2 Rank 1, 1 Rank 2 (Spontaneous + Signature) | 2 Focus Pts (Amps)
  - Magus:     5 Cantrips | 2 Rank 1, 1 Rank 2 (Prepared Bounded) | 1 Focus Pt (Conflux)
  - Summoner:  5 Cantrips | 2 Rank 1, 1 Rank 2 (Spontaneous Bounded) | 1 Focus Pt
  - Champion / Monk / Ranger (Focus): Focus Spells only (1 Focus Pt)
"""

SPELLS = {
    # ===================== CANTRIPS (Auto-heightened to Rank 2 at Level 3) =====================
    "Electric Arc": {
        "fr": "Arc électrique", "rank": 0, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "Arc de foudre sur 1 ou 2 créatures : 3d4 dégâts d'électricité (intensifié Rang 2). Meilleur tour de magie de dégâts multi-cibles.",
        "descEn": "Lightning arcs between 1 or 2 targets: 3d4 electricity damage (heightened Rank 2). Premier multi-target damage cantrip.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1509"
    },
    "Divine Lance": {
        "fr": "Lance divine", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "Rayon d'énergie spirituelle (sanctifié Sacré/Impie) : 3d4 dégâts d'esprit au Rang 2 (déclenche les faiblesses Sacré/Impie).",
        "descEn": "Beam of spirit energy (sanctified Holy/Unholy): 3d4 spirit damage at Rank 2 (triggers Holy/Unholy weaknesses).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1498"
    },
    "Telekinetic Projectile": {
        "fr": "Projectile télékinétique", "rank": 0, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "Projette un objet proche : 3d6 dégâts contondants, perforants ou tranchants au Rang 2.",
        "descEn": "Hurls a nearby object: 3d6 bludgeoning, piercing, or slashing damage at Rank 2.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1718"
    },
    "Telekinetic Projectile (Psi)": {
        "fr": "Projectile télékinétique (Psi)", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "Normal : 3d6 contondant/perforant/tranchant. Amplifié (1 Pt focal.) : 4d6 dégâts (+4 si Psyché libérée) + repousse la cible de 5 pi (10 pi sur critique) !",
        "descEn": "Normal: 3d6 B/P/S. Amped (1 Focus Pt): 4d6 damage (+4 Unleashed) + pushes target 5 ft (10 ft on crit)!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1718"
    },
    "Telekinetic Rend (Psi)": {
        "fr": "Déchirure télékinétique (Psi)", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Vigueur basique", "defenseEn": "Basic Fortitude",
        "descFr": "Deux explosions de 5 pi : 1d6 contondant OU tranchant (intensif. +2). Amplifié (1 Pt focal.) : 1d6 contondant + 1d6 tranchant (2d6 total ; +4 si Libéré) + Étourdi 1 sur échec critique.",
        "descEn": "Two 5-ft bursts: 1d6 bludgeoning OR slashing (heightens +2). Amped (1 Focus Pt): 1d6 bludgeoning + 1d6 slashing (2d6 total; +4 Unleashed) + Stunned 1 on crit fail.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1142"
    },
    "Ignition": {
        "fr": "Embrasement", "rank": 0, "act": "[2]", "range": "30 ft (9 m) / Mêlée",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "3d4 dégâts de feu à distance (ou 3d6 au corps à corps) au Rang 2 ; +2d4 feu persistant sur coup critique.",
        "descEn": "3d4 fire damage at range (or 3d6 in melee) at Rank 2; +2d4 persistent fire on a critical hit.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1565"
    },
    "Ignition (Psi)": {
        "fr": "Embrasement (Psi — Onde oscillante)", "rank": 0, "act": "[2]", "range": "30 ft (9 m) / Mêlée",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "Normal : 3d4 feu (3d6 mêlée) ; bascule Feu/Froid via Conservation d'énergie. Amplifié (1 Pt focal.) : dés augmentés en d10 (d12 mêlée) + dégâts d'éclaboussure !",
        "descEn": "Normal: 3d4 fire (3d6 melee); alternates Fire/Cold via Conservation of Energy. Amped (1 Focus Pt): upgrades dice to d10s (d12 melee) + splash damage!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1565"
    },
    "Frostbite": {
        "fr": "Engelure", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Vigueur basique", "defenseEn": "Basic Fortitude",
        "descFr": "3d4 dégâts de froid au Rang 2 ; sur échec critique, la cible subit Faiblesse 2 au contondant pendant 1 round.",
        "descEn": "3d4 cold damage at Rank 2; on a crit fail, target gains Weakness 2 to bludgeoning for 1 round.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1539"
    },
    "Frostbite (Psi)": {
        "fr": "Engelure (Psi — Onde oscillante)", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Vigueur basique", "defenseEn": "Basic Fortitude",
        "descFr": "Normal : 3d4 froid (bascule Feu/Froid). Amplifié (1 Pt focal.) : 3d4 froid + tu gagnes des PV temporaires égaux à la moitié des dégâts infligés !",
        "descEn": "Normal: 3d4 cold (alternates Fire/Cold). Amped (1 Focus Pt): 3d4 cold + gain temporary HP equal to half the damage dealt!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1539"
    },
    "Thermal Stasis (Psi)": {
        "fr": "Stase thermique (Psi)", "rank": 0, "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Confère à un allié Résistance 4 au feu et au froid jusqu'au début de ton prochain tour (Amplifié : 1 minute !).",
        "descEn": "Grants an ally Resistance 4 to fire and cold until the start of your next turn (Amped: lasts 1 minute!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1144"
    },
    "Daze": {
        "fr": "Hébètement", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Volonté basique", "defenseEn": "Basic Will",
        "descFr": "1d6 dégâts mentaux (intensif. +2, donc 1d6 au Rang 2) + Étourdi 1 sur échec critique.",
        "descEn": "1d6 mental damage (heightens +2, so 1d6 at Rank 2) + Stunned 1 on a critical failure.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1482"
    },
    "Vitality Lash": {
        "fr": "Fouet de vitalité", "rank": 0, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Vigueur basique", "defenseEn": "Basic Fortitude",
        "descFr": "3d6 dégâts de vitalité au Rang 2 contre un mort-vivant ou créature du Vide (Échec crit. : Affaibli 1).",
        "descEn": "3d6 vitality damage at Rank 2 against an undead or void creature (Crit fail: Enfeebled 1).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1744"
    },
    "Void Warp": {
        "fr": "Distorsion du vide", "rank": 0, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Vigueur basique", "defenseEn": "Basic Fortitude",
        "descFr": "3d4 dégâts de vide au Rang 2 contre une créature vivante (Échec crit. : Affaibli 1).",
        "descEn": "3d4 void damage at Rank 2 against a living creature (Crit fail: Enfeebled 1).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1745"
    },
    "Gouging Claw": {
        "fr": "Griffe lacérante", "rank": 0, "act": "[2]", "range": "Contact (mêlée)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "3d6 dégâts tranchants ou perforants au Rang 2 (+3 saignement persistant sur critique). Idéal pour Frappe de sort (Spellstrike) !",
        "descEn": "3d6 slashing or piercing damage at Rank 2 (+3 persistent bleed on crit). Ideal for Spellstrike!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1546"
    },
    "Needle Darts": {
        "fr": "Fléchettes d'aiguilles", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "4d4 dégâts perforants au Rang 2 (peut utiliser un métal précieux porté comme l'argent ou le fer froid ; +2 saignement persistant sur critique).",
        "descEn": "4d4 piercing damage at Rank 2 (can replicate carried precious metal like silver/cold iron; +2 persistent bleed on crit).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1375"
    },
    "Caustic Blast": {
        "fr": "Explosion caustique", "rank": 0, "act": "[2]", "range": "30 ft (9 m), expl. 5 pi",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "1d8 dégâts d'acide en zone de 5 pi (intensif. +2) + 1 acide persistant sur échec critique.",
        "descEn": "1d8 acid damage in a 5-ft burst (heightens +2) + 1 persistent acid on a crit fail.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1461"
    },
    "Tangle Vine": {
        "fr": "Liane enchevêtrante", "rank": 0, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "Inflige −10 pi de Vitesse pendant 1 round (Critique : Immobilisé jusqu'à Échapper DD 19).",
        "descEn": "Imposes −10 ft Speed for 1 round (Crit: Immobilized until Escape vs. Spell DC).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1713"
    },
    "Shield": {
        "fr": "Bouclier", "rank": 0, "act": "[1]", "range": "Lanceur",
        "defense": "Défense", "defenseEn": "Defense",
        "descFr": "+1 bonus de circonstance à la CA jusqu'au début de ton prochain tour. Permet la réaction Blocage au bouclier (Solidité 5 au Rang 2 ; indisponible 10 min si utilisée).",
        "descEn": "+1 circumstance bonus to AC until start of your next turn. Enables Shield Block reaction (Hardness 5 at Rank 2; 10-min cooldown if used).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1671"
    },
    "Guidance": {
        "fr": "Assistance divine", "rank": 0, "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Confère +1 bonus de statut à un jet d'attaque, de Perception, de sauvegarde ou de compétence avant ton prochain tour (cible immunisée 1 heure).",
        "descEn": "Grants +1 status bonus to one attack roll, Perception, save, or skill check before your next turn (target immune 1 hour).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1549"
    },
    "Stabilize": {
        "fr": "Stabilisation", "rank": 0, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Stabilise immédiatement une créature Mourante à 0 PV (elle perd l'état Mourant sans jet de récupération).",
        "descEn": "Immediately stabilizes a Dying creature at 0 HP (removes Dying condition without a recovery check).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1689"
    },
    "Detect Magic": {
        "fr": "Détection de la magie", "rank": 0, "act": "[2]", "range": "Émanation 30 pi",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Détecte la présence de magie à moins de 30 pi (au Rang 2, indique le rang le plus élevé détecté).",
        "descEn": "Senses the presence of magic within 30 ft (at Rank 2, reveals the highest spell rank detected).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1485"
    },
    "Light": {
        "fr": "Lumière", "rank": 0, "act": "[2]", "range": "120 ft (36 m)",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Crée un orbe lumineux flottant (20 pi lumière vive / 20 pi faible), jusqu'à 4 orbes actifs.",
        "descEn": "Creates a floating glowing orb (20 ft bright / 20 ft dim light), up to 4 active orbs.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1585"
    },
    "Message": {
        "fr": "Message", "rank": 0, "act": "[1]", "range": "120 ft (36 m)",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Chuchote un message silencieux à un allié visible à 120 pi ; il peut répondre brièvement en silence.",
        "descEn": "Whispers a silent message to a creature within 120 ft; the target can send a brief silent reply.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1598"
    },
    "Telekinetic Hand": {
        "fr": "Main télékinétique", "rank": 0, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Déplace à distance un objet non porté d'Encombrement léger jusqu'à 20 pi.",
        "descEn": "Moves an unattended object of light Bulk up to 20 ft remotely.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1715"
    },
    "Telekinetic Hand (Psi)": {
        "fr": "Main télékinétique (Psi)", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Déplace un objet à 60 pi (jusqu'à Encombrement 1). Amplifié (1 Pt focal.) : peut Pousser ou Désarmer une créature à distance avec ton modificateur de sort !",
        "descEn": "Moves an object up to 60 ft (up to 1 Bulk). Amped (1 Focus Pt): can Shove or Disarm a creature remotely using your spell modifier!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1715"
    },
    "Prestidigitation": {
        "fr": "Prestidigitation", "rank": 0, "act": "[2]", "range": "10 ft (3 m)",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Petits tours magiques utilitaires (nettoyer, réchauffer, parfumer, soulever un objet minuscule).",
        "descEn": "Minor magical tricks (clean, warm, flavor, lift a tiny object).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1639"
    },
    "Figment": {
        "fr": "Chimère", "rank": 0, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Crée une petite illusion visuelle ou sonore (idéale pour Créer une diversion ou distraire une sentinelle).",
        "descEn": "Creates a minor visual or auditory illusion (great to Create a Diversion or distract guards).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1528"
    },
    "Read Aura": {
        "fr": "Lecture d'aura", "rank": 0, "act": "1 min", "range": "30 ft (9 m)",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Détermine si un objet est magique et à quelle tradition il appartient.",
        "descEn": "Determines whether an object is magical and its magical tradition.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1646"
    },
    "Courageous Anthem": {
        "fr": "Hymne de courage (Composition)", "rank": 0, "act": "[1]", "range": "Émanation 60 pi",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Tour de magie de composition (0 Pt de focal.) : tous les alliés gagnent +1 bonus de statut aux jets d'attaque, aux dégâts et aux sauvegardes contre la Terreur pendant 1 round !",
        "descEn": "Composition cantrip (0 Focus Pts): all allies gain +1 status bonus to attack rolls, damage rolls, and saves vs. fear for 1 round!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1763"
    },
    "Evil Eye": {
        "fr": "Mauvais œil (Maléfice)", "rank": 0, "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Tour de magie de maléfice (1/tour) : Échec = Malade 1 (−1 à tous les jets et la CA) ; Échec crit. = Malade 2. Maintenable jusqu'à 1 min !",
        "descEn": "Hex cantrip (1/turn): Fail = Sickened 1 (−1 to all checks & AC); Crit fail = Sickened 2. Sustainable up to 1 min!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1898"
    },
    "Clinging Ice": {
        "fr": "Glace collante (Maléfice)", "rank": 0, "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "Tour de magie de maléfice : 2d4 dégâts de froid au Rang 2 + −5 pi de Vitesse (−10 pi sur échec crit.) tant que tu Maintiens !",
        "descEn": "Hex cantrip: 2d4 cold damage at Rank 2 + −5 ft Speed (−10 ft on crit fail) while Sustained!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1894"
    },
    "Boost Eidolon": {
        "fr": "Stimuler l'Eidolon (Focalisé)", "rank": 0, "act": "[1]", "range": "60 ft (18 m)",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Tour de magie de lien (0 Pt focal.) : ton Eidolon gagne +2 bonus de statut aux dégâts par dé d'arme sur toutes ses Frappes jusqu'au début de ton prochain tour.",
        "descEn": "Link cantrip (0 Focus Pts): your Eidolon gains +2 status bonus to damage per weapon damage die until the start of your next turn.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1045"
    },
    "Protect Companion": {
        "fr": "Protéger le compagnon", "rank": 0, "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Défense", "defenseEn": "Defense",
        "descFr": "Ton Eidolon gagne +1 circonstance à la CA jusqu'à ton prochain tour, et tu peux utiliser ta Réaction [R] pour réduire de 5 les dégâts d'un coup qu'il subit.",
        "descEn": "Your Eidolon gains +1 circumstance AC until your next turn, and you can spend your Reaction [R] to reduce one hit it takes by 5 damage.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=975"
    },
    "Know the Way": {
        "fr": "Sens de l'orientation", "rank": 0, "act": "[2]", "range": "Lanceur",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Tu sais instantanément où se trouve le nord ou la direction d'un lieu connu.",
        "descEn": "Instantly tells you which way is north or the direction of a known location.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1582"
    },
    "Timber": {
        "fr": "Chute d'arbre", "rank": 0, "act": "[2]", "range": "Ligne 15 pi",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "Un tronc spectral tombe sur une ligne de 15 pi : 3d4 dégâts contondants au Rang 2.",
        "descEn": "A spectral tree falls in a 15-ft line: 3d4 bludgeoning damage at Rank 2.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1412"
    },
    "Rousing Splash": {
        "fr": "Éclaboussure revigorante", "rank": 0, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Un allié gagne 2d4 PV temporaires (Rang 2) et un jet nu immédiat contre un dégât persistant d'acide ou de feu (immunisé 10 min).",
        "descEn": "An ally gains 2d4 temp HP (Rank 2) and an immediate flat check against persistent acid or fire damage (10-min immunity).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1395"
    },

    # ===================== FOCUS / VESSEL / REVELATION / CONFLUX SPELLS (Rank 2) =====================
    "Dazzling Flash": {
        "fr": "Éclair aveuglant (Domaine du Soleil)", "rank": "F", "act": "[2]", "range": "Cône 15 pi",
        "defense": "Vigueur", "defenseEn": "Fortitude",
        "descFr": "Sort focalisé (1 Pt) : flash solaire en cône de 15 pi. Échec = Aveuglé 1 round puis Ébloui 1 min ; Succès = Ébloui 1 round.",
        "descEn": "Focus spell (1 Pt): solar flash in a 15-ft cone. Fail = Blinded 1 round then Dazzled 1 min; Success = Dazzled 1 round.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1809"
    },
    "Counter Performance": {
        "fr": "Contre-représentation (Composition)", "rank": "F", "act": "[R]", "range": "60 ft (18 m)",
        "defense": "Réaction", "defenseEn": "Reaction",
        "descFr": "Sort focalisé (1 Pt) : en réaction quand un allié fait un jet contre un effet auditif ou visuel, fais un test de Représentation et laisse les alliés utiliser ton résultat s'il est meilleur !",
        "descEn": "Focus spell (1 Pt): as a reaction when an ally rolls vs. an auditory or visual effect, roll Performance and let allies use your result if higher!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1762"
    },
    "Lingering Composition": {
        "fr": "Composition persistante", "rank": "F", "act": "[F]", "range": "Lanceur",
        "defense": "Test de Représentation", "defenseEn": "Performance check",
        "descFr": "Sort focalisé (1 Pt, action gratuite avant Hymne de courage) : test de Représentation (DD standard) → Succès = dure 3 rounds (Critique = 4 rounds !). Échec = ne dépense PAS le Point de focalisation !",
        "descEn": "Focus spell (1 Pt, free action before Courageous Anthem): Performance check (standard DC) → Success = lasts 3 rounds (Crit = 4 rounds!). Failure does NOT spend the Focus Point!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1769"
    },
    "Loremaster's Etude": {
        "fr": "Étude de maître du savoir", "rank": "F", "act": "[F]", "range": "30 ft (9 m)",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Sort focalisé (1 Pt, action gratuite) : quand toi ou un allié tentez Se souvenir, lancez 2d20 et gardez le meilleur résultat !",
        "descEn": "Focus spell (1 Pt, free action): when you or an ally attempt Recall Knowledge, roll twice and take the higher result!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1770"
    },
    "Cornucopia": {
        "fr": "Corne d'abondance (Ordre des Feuilles)", "rank": "F", "act": "[2]", "range": "Contact",
        "defense": "Soin", "defenseEn": "Healing",
        "descFr": "Sort focalisé (1 Pt, Rang 2) : crée 2 fruits magiques (durent 10 min). Manger 1 fruit [1] soigne 1d6+4 PV (manger les 2 en une action = 2d6+8 PV !).",
        "descEn": "Focus spell (1 Pt, Rank 2): conjures 2 magical fruits (last 10 min). Eating 1 fruit [1] heals 1d6+4 HP (or eat both in one Interact action for 2d6+8 HP!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1858"
    },
    "Untamed Form": {
        "fr": "Forme indomptée (Ordre Indompté)", "rank": "F", "act": "[2]", "range": "Lanceur",
        "defense": "Métamorphose", "defenseEn": "Polymorph",
        "descFr": "Sort focalisé (1 Pt, Rang 2) : te transforme 1 min en Forme animale (Ours/Loup : CA 16+niv=19, 5 PV temp., attaque +9 ou ton propre bonus +2 statut, mâchoires 2d8+1 !).",
        "descEn": "Focus spell (1 Pt, Rank 2): transforms you for 1 min via Animal Form (Bear/Wolf: AC 16+lv=19, 5 temp HP, +9 attack or your own mod +2 status, 2d8+1 jaws!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1861"
    },
    "Untamed Shift": {
        "fr": "Mutation indomptée", "rank": "F", "act": "[1]", "range": "Lanceur",
        "defense": "Métamorphose", "defenseEn": "Polymorph",
        "descFr": "Sort focalisé (1 Pt) : transforme tes mains en griffes acérées (1d6 tranchant, Agile, Finesse) pendant 1 min.",
        "descEn": "Focus spell (1 Pt): morphs your hands into sharp claws (1d6 slashing, Agile, Finesse) for 1 min.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1862"
    },
    "Tempest Surge": {
        "fr": "Déferlement de tempête (Ordre de la Tempête)", "rank": "F", "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "Sort focalisé (1 Pt, Rang 2) : 2d12 dégâts d'électricité sur 1 cible ; sur Échec, inflige aussi Maladroit 2 pendant 1 round (−2 CA & Réflexes) et 2 électricité persistants !",
        "descEn": "Focus spell (1 Pt, Rank 2): 2d12 electricity damage to 1 target; on Failure, also inflicts Clumsy 2 for 1 round (−2 AC & Reflex) and 2 persistent electricity!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1860"
    },
    "Elemental Toss": {
        "fr": "Jet élémentaire (Lignage Élémentaire)", "rank": "F", "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "Sort focalisé (1 Pt, Rang 2, 1 seule action !) : 2d8 dégâts de feu (+2 Puissance d'ensorceleur = 2d8+2 !). Parfait comme 3e action après un sort à jet de sauvegarde.",
        "descEn": "Focus spell (1 Pt, Rank 2, only 1 action!): 2d8 fire damage (+2 Sorcerous Potency = 2d8+2!). Perfect 3rd action after a save spell.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2110"
    },
    "Angelic Halo": {
        "fr": "Halo angélique (Lignage Angélique)", "rank": "F", "act": "[1]", "range": "Émanation 15 pi",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Sort focalisé (1 Pt, Rang 2, dure 1 min) : tous les sorts de Guérison lancés dans l'aura soignent +4 PV bonus (2× rang du sort) !",
        "descEn": "Focus spell (1 Pt, Rank 2, lasts 1 min): every Heal spell cast in the aura restores +4 bonus HP (2× spell rank)!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2093"
    },
    "Flurry of Claws": {
        "fr": "Rafale de griffes (Lignage Draconique)", "rank": "F", "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "Sort focalisé (1 Pt, Rang 2) : 2 cibles à 30 pi subissent 1d8 tranchant + 1d8 élémentaire (+2 Puissance d'ensorceleur) et Magie du sang (+1 statut CA 1 round) !",
        "descEn": "Focus spell (1 Pt, Rank 2): 2 targets within 30 ft take 1d8 slashing + 1d8 elemental (+2 Sorcerous Potency) plus Blood Magic (+1 status AC 1 round)!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2115"
    },
    "Incendiary Aura": {
        "fr": "Aura incendiaire (Mystère des Flammes)", "rank": "F", "act": "[2]", "range": "Émanation 10 pi",
        "defense": "Soutien / Feu", "defenseEn": "Support / Fire",
        "descFr": "Sort de révélation (1 Pt, Malédiction +1, dure 1 min) : toute créature dans l'aura qui subit des dégâts de feu prend en plus 2d4 feu persistant !",
        "descEn": "Revelation spell (1 Pt, Cursebound +1, 1 min): any creature in the aura that takes fire damage also takes 2d4 persistent fire!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2078"
    },
    "Spray of Stars": {
        "fr": "Pluie d'étoiles (Mystère du Cosmos)", "rank": "F", "act": "[2]", "range": "Cône 15 pi",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "Sort de révélation (1 Pt, Malédiction +1, Rang 2) : 2d4 dégâts de feu en cône de 15 pi + Ébloui (1 round/3 rounds/1 min selon jet) et révèle les invisibles !",
        "descEn": "Revelation spell (1 Pt, Cursebound +1, Rank 2): 2d4 fire in a 15-ft cone + Dazzled (1 round/3 rounds/1 min) and reveals invisible foes!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2087"
    },
    "Life Link": {
        "fr": "Lien vital (Mystère de la Vie)", "rank": "F", "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Sort de révélation (1 Pt, Malédiction +1, Rang 2, dure 1 min) : absorbe automatiquement les 3 premiers dégâts subis par un allié lié à chaque tour (transférés sur toi).",
        "descEn": "Revelation spell (1 Pt, Cursebound +1, Rank 2, 1 min): automatically redirects the first 3 damage a linked ally takes each round onto you.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2081"
    },
    "Earth's Bile": {
        "fr": "Bile de la terre (Sort de réceptacle)", "rank": "F", "act": "[1]", "range": "30 ft (9 m), expl. 10 pi",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "Sort focalisé d'Apparition (1 Pt, Maintien 1 min, Rang 2) : explosion de 10 pi à portée 30 pi infligeant 1d4 feu + 1d4 contondant + 1 feu persistant (intensif. +2), répétable chaque tour avec [1] Maintenir !",
        "descEn": "Apparition Vessel Spell (1 Pt, Sustain 1 min, Rank 2): 10-ft burst within 30 ft dealing 1d4 fire + 1d4 bludgeoning + 1 persistent fire (heightens +2), repeatable every turn with [1] Sustain!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2139"
    },
    "Garden of Healing": {
        "fr": "Jardin de guérison (Sort de réceptacle)", "rank": "F", "act": "[1]", "range": "Émanation 10 pi",
        "defense": "Soin", "defenseEn": "Healing",
        "descFr": "Sort focalisé d'Apparition (1 Pt, Maintien 1 min, Rang 2) : chaque tour où tu Maintiens, soigne 2d4 PV à TOUTES les créatures vivantes dans 10 pi (excellent hors combat !).",
        "descEn": "Apparition Vessel Spell (1 Pt, Sustain 1 min, Rank 2): every round you Sustain, heals 2d4 HP to ALL living creatures within 10 ft (amazing out-of-combat recovery!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2142"
    },
    "Shielding Strike": {
        "fr": "Frappe de bouclier (Sort de confluence)", "rank": "F", "act": "[1]", "range": "Mêlée",
        "defense": "Attaque", "defenseEn": "Strike",
        "descFr": "Sort focalisé du Magus (1 Pt) : effectue une Frappe d'arme, lève automatiquement ton bouclier (+2 CA) ET recharge ta Frappe de sort (Spellstrike) en 1 seule action !",
        "descEn": "Magus Conflux Spell (1 Pt): make a weapon Strike, automatically Raise your Shield (+2 AC), AND recharge your Spellstrike in 1 single action!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1037"
    },
    "Phase Familiar": {
        "fr": "Familier intangible", "rank": "F", "act": "[R]", "range": "60 ft (18 m)",
        "defense": "Réaction", "defenseEn": "Reaction",
        "descFr": "Sort focalisé (1 Pt) : en réaction quand ton familier subit des dégâts, lui confère Résistance 5 à tous les dégâts contre cette attaque.",
        "descEn": "Focus spell (1 Pt): as a reaction when your familiar takes damage, grants it Resistance 5 to all damage against that hit.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1902"
    },
    "Life Boost": {
        "fr": "Regain vital (Leçon de Vie)", "rank": "F", "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Soin", "defenseEn": "Healing",
        "descFr": "Sort focalisé de Sorcière (1 Pt, Rang 2) : un allié gagne Guérison rapide 4 pendant 4 rounds (= 16 PV soignés pour 1 action sans emplacement de sort !).",
        "descEn": "Witch Focus Spell (1 Pt, Rank 2): an ally gains Fast Healing 4 for 4 rounds (= 16 HP healed for 1 action without spending a spell slot!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1901"
    },
    "Force Bolt": {
        "fr": "Éclair de force (Magie de bataille)", "rank": "F", "act": "[1]", "range": "30 ft (9 m)",
        "defense": "Automatique", "defenseEn": "Auto-hit",
        "descFr": "Sort focalisé (1 Pt, Rang 2, 1 action) : inflige 2d4+2 dégâts de force GARANTIS sans jet d'attaque ni sauvegarde !",
        "descEn": "Focus spell (1 Pt, Rank 2, 1 action): deals 2d4+2 GUARANTEED force damage with no attack roll and no saving throw!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1907"
    },
    "Earthworks": {
        "fr": "Terrassement (Magie civique)", "rank": "F", "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Contrôle", "defenseEn": "Control",
        "descFr": "Sort focalisé (1 Pt, Rang 2) : façonne une tranchée ou un rempart de terre (terrain difficile + abri) pour bloquer les charges ennemies.",
        "descEn": "Focus spell (1 Pt, Rank 2): raises an earthen rampart or trench (difficult terrain + cover) to block enemy advances.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1905"
    },
    "Extend Boost": {
        "fr": "Stimulation prolongée", "rank": "F", "act": "[F]", "range": "Lanceur",
        "defense": "Test de Nature/Occultisme", "defenseEn": "Skill check",
        "descFr": "Sort focalisé (1 Pt, action gratuite avant Stimuler l'Eidolon) : test de compétence (DD standard) → Succès = dure 3 rounds (Critique = 4 rounds). Échec = ne coûte pas le Point de focalisation !",
        "descEn": "Focus spell (1 Pt, free action before Boost Eidolon): skill check (standard DC) → Success = lasts 3 rounds (Crit = 4 rounds). Failure does not spend the Focus Point!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1049"
    },
    "Evolution Surge": {
        "fr": "Poussée évolutive", "rank": "F", "act": "[2]", "range": "100 ft (30 m)",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Sort focalisé (1 Pt, Rang 2, dure 1 min) : donne à ton Eidolon un trait au choix (Vision dans le noir, +20 pi de Vitesse, nage, ou taille Grande avec allonge !).",
        "descEn": "Focus spell (1 Pt, Rank 2, 1 min): grants your Eidolon a chosen evolution (Darkvision, +20 ft Speed, swim, or Large size with Reach!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1048"
    },
    "Lay on Hands": {
        "fr": "Imposition des mains", "rank": "F", "act": "[1]", "range": "Contact",
        "defense": "Soin / Vigueur (mort-vivant)", "defenseEn": "Heal / Fort (undead)",
        "descFr": "Sort focalisé (1 Pt, Rang 2) : soigne 12 PV à un allié (ou toi) et lui donne +2 statut à la CA pendant 1 round (si allié). Contre mort-vivant : 2d6 vitalité + −2 CA sur échec Vigueur.",
        "descEn": "Focus spell (1 Pt, Rank 2): heals 12 HP to an ally (or yourself) and grants an ally +2 status AC for 1 round. Vs. undead: 2d6 vitality + −2 AC on failed Fortitude.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2047"
    },
    "Inner Upheaval": {
        "fr": "Bouleversement intérieur (Sort de Qi)", "rank": "F", "act": "[1]", "range": "Lanceur",
        "defense": "Frappe", "defenseEn": "Strike",
        "descFr": "Sort focalisé de Moine (1 Pt) : effectue un Déluge de coups avec +1 bonus de statut aux jets d'attaque et +1d6 dégâts bonus (force, esprit, vitalité ou vide) sur chaque coup !",
        "descEn": "Monk Qi Focus Spell (1 Pt): make a Flurry of Blows with +1 status bonus to attack rolls and +1d6 bonus damage (force, spirit, vitality, or void) on each hit!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=2062"
    },
    "Gravity Weapon": {
        "fr": "Arme gravitationnelle (Sort de gardien)", "rank": "F", "act": "[1]", "range": "Lanceur",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Sort focalisé de Rôdeur (1 Pt, dure 1 min) : ta première Frappe d'arme réussie chaque round inflige +2 bonus de statut aux dégâts par dé d'arme (+2 au Niv. 3).",
        "descEn": "Ranger Warden Focus Spell (1 Pt, 1 min): your first weapon Strike that hits each round deals +2 status bonus damage per weapon damage die (+2 at Lv 3).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1863"
    },

    # ===================== RANK 1 SPELLS =====================
    "Heal (R1)": {
        "fr": "Guérison (Rang 1)", "rank": 1, "act": "[1]–[3]", "range": "Contact / 30 pi / Éman. 30 pi",
        "defense": "Soin", "defenseEn": "Healing",
        "descFr": "[1] Contact : 1d8 PV ; [2] Portée 30 pi : 1d8+8 PV (1d10+8 avec Mains guérisseuses) ; [3] Zone 30 pi : 1d8 PV à tous les vivants (blesse les morts-vivants).",
        "descEn": "[1] Touch: 1d8 HP; [2] 30 ft: 1d8+8 HP (1d10+8 w/ Healing Hands); [3] 30-ft emanation: 1d8 HP to all living (harms undead).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1554"
    },
    "Soothe (R1)": {
        "fr": "Apaisement (Rang 1)", "rank": 1, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Soin", "defenseEn": "Healing",
        "descFr": "Soigne 1d10+4 PV à un allié et confère +2 bonus de statut aux jets contre les effets mentaux pendant 1 minute.",
        "descEn": "Heals 1d10+4 HP to an ally and grants +2 status bonus to saves vs. mental effects for 1 minute.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1678"
    },
    "Bless": {
        "fr": "Bénédiction", "rank": 1, "act": "[2]", "range": "Émanation 15 pi",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Dure 1 min : tous les alliés dans l'aura gagnent +1 bonus de statut aux jets d'attaque (+10 pi de rayon si Maintenu [1]).",
        "descEn": "Lasts 1 min: allies in the 15-ft aura gain +1 status bonus to attack rolls (+10 ft radius when Sustained [1]).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1451"
    },
    "Fear": {
        "fr": "Terreur", "rank": 1, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Succès = Effrayé 1 ; Échec = Effrayé 2 (−2 à TOUT !) ; Échec crit. = Effrayé 3 et En fuite 1 round.",
        "descEn": "Success = Frightened 1; Fail = Frightened 2 (−2 to EVERYTHING!); Crit fail = Frightened 3 and Fleeing 1 round.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1524"
    },
    "Command": {
        "fr": "Injonction", "rank": 1, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Échec : la cible doit dépenser sa 1re action à son tour pour se jeter À terre, lâcher son arme, s'approcher ou fuir (Échec crit. : tout son tour !).",
        "descEn": "Fail: target must spend its first action next turn to Drop Prone, Release, Approach, or Flee (Crit fail: spends its entire turn!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1470"
    },
    "Mystic Armor": {
        "fr": "Armure mystique", "rank": 1, "act": "[2]", "range": "Lanceur",
        "defense": "Défense", "defenseEn": "Defense",
        "descFr": "Jusqu'aux prochaines préparations quotidiennes : +1 bonus d'objet à la CA sans armure (limite Dex +5).",
        "descEn": "Until next daily preparations: +1 item bonus to unarmored AC (Dex cap +5).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1611"
    },
    "Force Barrage": {
        "fr": "Barrage de force", "rank": 1, "act": "[1]–[3]", "range": "120 ft (36 m)",
        "defense": "Automatique", "defenseEn": "Auto-hit",
        "descFr": "1 projectile par action dépensée (jusqu'à 3), chacun infligeant 1d4+1 dégâts de force GARANTIS (sans jet ni sauvegarde !).",
        "descEn": "1 dart per action spent (up to 3), each dealing 1d4+1 GUARANTEED force damage (no attack roll, no save!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1536"
    },
    "Sure Strike": {
        "fr": "Frappe assurée", "rank": 1, "act": "[1]", "range": "Lanceur",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Lance 2d20 pour ton prochain jet d'attaque ce tour et garde le meilleur résultat ; ignore les malus de circonstance et Masqué !",
        "descEn": "Roll twice on your next attack roll this turn and take the higher result; ignore circumstance penalties and Concealed!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1709"
    },
    "Grease": {
        "fr": "Graisse", "rank": 1, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Réflexes", "defenseEn": "Reflex",
        "descFr": "Graisse 4 cases de 5 pi pendant 1 min : les créatures dedans font un jet de Réflexes ou tombent À terre !",
        "descEn": "Coats four 5-ft squares for 1 min: creatures in the area must succeed at Reflex or fall Prone!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1547"
    },
    "Breathe Fire (R1)": {
        "fr": "Souffle de feu (Rang 1)", "rank": 1, "act": "[2]", "range": "Cône 15 pi",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "2d6 dégâts de feu dans un cône de 15 pi (+1 dégât avec Puissance d'ensorceleur).",
        "descEn": "2d6 fire damage in a 15-ft cone (+1 damage with Sorcerous Potency).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1457"
    },
    "Thunderstrike (R1)": {
        "fr": "Coup de tonnerre (Rang 1)", "rank": 1, "act": "[2]", "range": "120 ft (36 m)",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "1d12 électricité + 1d4 son sur 1 cible (−1 au jet si armure métallique) + Maladroit 1 sur échec.",
        "descEn": "1d12 electricity + 1d4 sonic to 1 target (−1 to save if in metal armor) + Clumsy 1 on failure.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1721"
    },
    "Sanctuary": {
        "fr": "Sanctuaire", "rank": 1, "act": "[2]", "range": "Contact",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Protège un allié pendant 1 min : tout ennemi voulant l'attaquer doit réussir un jet de Volonté (prend fin si l'allié attaque).",
        "descEn": "Wards an ally for 1 min: any foe trying to attack them must pass a Will save (ends if the ally takes a hostile action).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1660"
    },
    "Protection": {
        "fr": "Protection", "rank": 1, "act": "[2]", "range": "Contact",
        "defense": "Défense", "defenseEn": "Defense",
        "descFr": "Dure 1 min : confère +1 bonus de statut à la CA (+3 contre les créatures de sanctification opposée !).",
        "descEn": "Lasts 1 min: grants +1 status bonus to AC (+3 against creatures of opposing sanctification!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1641"
    },
    "Runic Weapon": {
        "fr": "Arme runique", "rank": 1, "act": "[2]", "range": "Contact",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Transforme pendant 1 min une arme non magique en arme +1 de Frappe (+1 toucher et DOUBLE les dés de dégâts d'arme !).",
        "descEn": "Turns a non-magical weapon into a +1 Striking weapon for 1 min (+1 to hit and DOUBLES weapon damage dice!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1658"
    },
    "Tailwind": {
        "fr": "Vent favorable", "rank": 1, "act": "[2]", "range": "Lanceur",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Dure 1 heure : +10 pi bonus de statut à ta Vitesse !",
        "descEn": "Lasts 1 hour: +10 ft status bonus to your Speed!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1711"
    },
    "Gust of Wind": {
        "fr": "Bourrasque", "rank": 1, "act": "[2]", "range": "Ligne 60 pi",
        "defense": "Vigueur", "defenseEn": "Fortitude",
        "descFr": "Échec : ne peut avancer contre le vent et repoussé ; Échec crit. : repoussé de 10 pi et À terre + 2d6 contondant !",
        "descEn": "Fail: pushed back / can't move into wind; Crit fail: pushed 10 ft, knocked Prone, and 2d6 bludgeoning!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1550"
    },
    "Hydraulic Push": {
        "fr": "Poussée hydraulique", "rank": 1, "act": "[2]", "range": "60 ft (18 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "3d6 dégâts contondants + repousse la cible de 5 pi (Critique : 6d6 + repousse de 10 pi !).",
        "descEn": "3d6 bludgeoning damage + pushes target 5 ft (Crit: 6d6 + pushes 10 ft!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1561"
    },
    "Interposing Earth": {
        "fr": "Terre interposée", "rank": 1, "act": "[R]", "range": "Lanceur",
        "defense": "Réaction", "defenseEn": "Reaction",
        "descFr": "En réaction à une attaque ou un effet de Réflexes : gagne un Abri standard (+2 circonstance CA et Réflexes) contre cet effet !",
        "descEn": "Reaction against an attack or Reflex effect: gain Standard Cover (+2 circumstance AC & Reflex) against that trigger!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1337"
    },
    "Phantom Pain": {
        "fr": "Douleur fantôme", "rank": 1, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "2d4 dégâts mentaux ; Échec = +1d4 mental persistant et Malade 1 (Échec crit. : Malade 2 !).",
        "descEn": "2d4 mental damage; Fail = +1d4 persistent mental and Sickened 1 (Crit fail: Sickened 2!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1632"
    },
    "Charm": {
        "fr": "Charme", "rank": 1, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Hors combat (1 heure) : rend un humanoïde Amical (Échec) ou Serviable (Échec crit.) envers toi.",
        "descEn": "Out of combat (1 hour): makes a humanoid Friendly (Fail) or Helpful (Crit fail) toward you.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1463"
    },
    "Spirit Link": {
        "fr": "Lien spirituel", "rank": 1, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Soin", "defenseEn": "Healing",
        "descFr": "Dure 10 min : au début de chacun de tes tours, transfère 2 de tes PV à l'allié lié (s'il est blessé).",
        "descEn": "Lasts 10 min: at the start of each of your turns, transfer 2 of your HP to the linked ally if they are hurt.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1684"
    },
    "Bane": {
        "fr": "Fléau", "rank": 1, "act": "[2]", "range": "Émanation 10 pi",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Dure 1 min : les ennemis dans l'aura qui ratent Volonté subissent −1 malus de statut aux jets d'attaque (+10 pi si Maintenu).",
        "descEn": "Lasts 1 min: foes in the aura who fail Will take −1 status penalty to attack rolls (+10 ft radius when Sustained).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1446"
    },

    # ===================== RANK 2 SPELLS =====================
    "Heal (R2)": {
        "fr": "Guérison (Rang 2)", "rank": 2, "act": "[1]–[3]", "range": "Contact / 30 pi / Éman. 30 pi",
        "defense": "Soin", "defenseEn": "Healing",
        "descFr": "[1] Contact : 2d8 PV ; [2] Portée 30 pi : 2d8+16 PV (2d10+16 avec Mains guérisseuses ; +2 Puissance d'ensorceleur) ; [3] Zone 30 pi : 2d8 PV à tous les vivants (blesse morts-vivants).",
        "descEn": "[1] Touch: 2d8 HP; [2] 30 ft: 2d8+16 HP (2d10+16 w/ Healing Hands; +2 Sorcerous Potency); [3] 30-ft emanation: 2d8 HP to all living (harms undead).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1554"
    },
    "Soothe (R2)": {
        "fr": "Apaisement (Rang 2)", "rank": 2, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Soin", "defenseEn": "Healing",
        "descFr": "Soigne 2d10+8 PV à un allié (portée 30 pi) + +2 statut aux sauvegardes contre les effets mentaux pendant 1 min.",
        "descEn": "Heals 2d10+8 HP to an ally within 30 ft + +2 status bonus to saves vs. mental effects for 1 min.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1678"
    },
    "Laughing Fit": {
        "fr": "Fou rire", "rank": 2, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Maintien 1 min — tueur de boss ! Succès : la cible perd TOUTES ses Réactions ! Échec : Ralenti 1 ET aucune Réaction ! Échec crit. : À terre + Ralenti 1.",
        "descEn": "Sustain 1 min — boss killer! Success: target loses ALL Reactions! Fail: Slowed 1 AND no Reactions! Crit fail: Prone + Slowed 1.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1583"
    },
    "Floating Flame": {
        "fr": "Flamme flottante", "rank": 2, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "Maintien 1 min : 3d6 dégâts de feu dans une case ; chaque tour, dépense [1] Maintenir pour déplacer la flamme de 10 pi et infliger de nouveau 3d6 feu !",
        "descEn": "Sustain 1 min: 3d6 fire damage in a 5-ft square; each turn spend [1] Sustain to move the flame 10 ft and deal 3d6 fire again!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1533"
    },
    "Breathe Fire (R2)": {
        "fr": "Souffle de feu (Rang 2)", "rank": 2, "act": "[2]", "range": "Cône 15 pi",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "4d6 dégâts de feu dans un cône de 15 pi (+2 avec Puissance d'ensorceleur ; alterne Feu/Froid pour Psychique Onde oscillante).",
        "descEn": "4d6 fire damage in a 15-ft cone (+2 w/ Sorcerous Potency; alternates Fire/Cold for Oscillating Wave Psychic).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1457"
    },
    "Thunderstrike (R2)": {
        "fr": "Coup de tonnerre (Rang 2)", "rank": 2, "act": "[2]", "range": "120 ft (36 m)",
        "defense": "Réflexes basique", "defenseEn": "Basic Reflex",
        "descFr": "2d12 électricité + 2d4 son sur 1 cible (−1 au jet si armure métallique) + Maladroit 1 sur échec.",
        "descEn": "2d12 electricity + 2d4 sonic to 1 target (−1 to save if in metal armor) + Clumsy 1 on failure.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1721"
    },
    "Mist": {
        "fr": "Brume", "rank": 2, "act": "[3]", "range": "120 ft (36 m), expl. 20 pi",
        "defense": "Contrôle", "defenseEn": "Control",
        "descFr": "Nuage de brume pendant 1 min (rayon 20 pi) : toutes les créatures dedans sont Masquées (test nu DD 5 pour toucher !).",
        "descEn": "Fog cloud for 1 min (20-ft burst): every creature inside is Concealed (DC 5 flat check to hit!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1606"
    },
    "Entangling Flora": {
        "fr": "Flore enchevêtrante", "rank": 2, "act": "[2]", "range": "120 ft (36 m), expl. 20 pi",
        "defense": "Réflexes", "defenseEn": "Reflex",
        "descFr": "Dure 1 min : terrain difficile dans un rayon de 20 pi + jet de Réflexes (Échec : −10 pi Vitesse ; Échec crit. : Immobilisé !).",
        "descEn": "Lasts 1 min: difficult terrain in a 20-ft burst + Reflex save (Fail: −10 ft Speed; Crit fail: Immobilized!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1515"
    },
    "Invisibility": {
        "fr": "Invisibilité", "rank": 2, "act": "[2]", "range": "Contact",
        "defense": "Utilitaire / Soutien", "defenseEn": "Utility / Support",
        "descFr": "Dure 10 min : la cible devient Invisible (Non détectée ; prend fin si elle effectue une action hostile).",
        "descEn": "Lasts 10 min: target becomes Invisible (Undetected; ends if target takes a hostile action).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1577"
    },
    "Blur": {
        "fr": "Flou", "rank": 2, "act": "[2]", "range": "Contact",
        "defense": "Défense", "defenseEn": "Defense",
        "descFr": "Dure 1 min : la cible devient Masquée (les ennemis doivent réussir un test nu DD 5 pour la toucher !).",
        "descEn": "Lasts 1 min: target becomes Concealed (foes must pass a DC 5 flat check to target them!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1455"
    },
    "Dispel Magic": {
        "fr": "Dissipation de la magie", "rank": 2, "act": "[2]", "range": "120 ft (36 m)",
        "defense": "Test de contre", "defenseEn": "Counteract",
        "descFr": "Tente de dissiper un sort actif ou un effet magique (test de contre avec ton modificateur d'attaque de sort).",
        "descEn": "Attempts to end an active spell or magical effect (counteract check using your spell attack modifier).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1493"
    },
    "Spiritual Armament": {
        "fr": "Armement spirituel", "rank": 2, "act": "[2]", "range": "120 ft (36 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "Maintien 1 min : arme spectrale infligeant 2d8 dégâts d'esprit (sanctifié) au lancement, puis 2d8 à chaque tour avec [1] Maintenir !",
        "descEn": "Sustain 1 min: spectral weapon deals 2d8 spirit damage (sanctified) on cast, then 2d8 every turn with [1] Sustain!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1687"
    },
    "Cleanse Affliction": {
        "fr": "Purification d'affliction", "rank": 2, "act": "[2]", "range": "Contact",
        "defense": "Soutien", "defenseEn": "Support",
        "descFr": "Réduit de 1 le stade d'un poison, d'une maladie ou d'une malédiction (et permet de les contrer aux rangs supérieurs).",
        "descEn": "Reduces the stage of a poison, disease, or curse by 1 (and counteracts them at higher ranks).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1467"
    },
    "Revealing Light": {
        "fr": "Lumière révélatrice", "rank": 2, "act": "[2]", "range": "120 ft (36 m), expl. 10 pi",
        "defense": "Réflexes", "defenseEn": "Reflex",
        "descFr": "Révèle les créatures Invisibles/Masquées et inflige Ébloui (2 rounds sur échec, 1 min sur échec crit.) !",
        "descEn": "Reveals Invisible/Concealed creatures and inflicts Dazzled (2 rounds on fail, 1 min on crit fail)!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1653"
    },
    "Silence": {
        "fr": "Silence", "rank": 2, "act": "[2]", "range": "Contact",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Dure 1 min : supprime tout son émis par un allié consentant (infiltration parfaite).",
        "descEn": "Lasts 1 min: prevents a willing creature from making any sound (perfect stealth infiltration).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1674"
    },
    "Web": {
        "fr": "Toile d'araignée", "rank": 2, "act": "[2]", "range": "30 ft (9 m), expl. 10 pi",
        "defense": "Réflexes / Athlétisme", "defenseEn": "Reflex / Athletics",
        "descFr": "Dure 1 min : terrain difficile collant ; Échec = −10 pi Vitesse, Échec crit. = Immobilisé !",
        "descEn": "Lasts 1 min: sticky difficult terrain; Fail = −10 ft Speed, Crit fail = Immobilized!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1757"
    },
    "See the Unseen": {
        "fr": "Voir l'invisible", "rank": 2, "act": "[2]", "range": "Lanceur",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Dure 10 min : tu vois les créatures et objets Invisibles comme s'ils étaient seulement Masqués.",
        "descEn": "Lasts 10 min: you see Invisible creatures and objects as if they were merely Concealed.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1663"
    },
    "Oaken Resilience": {
        "fr": "Résilience du chêne", "rank": 2, "act": "[2]", "range": "Contact",
        "defense": "Défense", "defenseEn": "Defense",
        "descFr": "Dure 10 min : Résistance 2 aux dégâts contondants et perforants (mais Faiblesse 3 au feu).",
        "descEn": "Lasts 10 min: Resistance 2 to bludgeoning and piercing damage (Weakness 3 to fire).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1617"
    },
    "Blazing Bolt": {
        "fr": "Trait incandescent", "rank": 2, "act": "[1]–[3]", "range": "60 ft (18 m)",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "[1] 1 cible : 2d6 feu ; [2] 2 cibles distinctes : 4d6 feu chacune ; [3] 3 cibles : 4d6 feu chacune (le PAM ne s'applique qu'après tous les tirs !).",
        "descEn": "[1] 1 target: 2d6 fire; [2] 2 distinct targets: 4d6 fire each; [3] 3 targets: 4d6 fire each (MAP increases only after all attacks!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1450"
    },
    "False Vitality": {
        "fr": "Fausse vitalité", "rank": 2, "act": "[2]", "range": "Lanceur",
        "defense": "Défense", "defenseEn": "Defense",
        "descFr": "Dure 8 heures : tu gagnes 10 Points de vie temporaires.",
        "descEn": "Lasts 8 hours: you gain 10 temporary Hit Points.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1523"
    },
    "Calm": {
        "fr": "Calme", "rank": 2, "act": "[2]", "range": "120 ft (36 m), expl. 10 pi",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Maintien 1 min : les ennemis qui ratent Volonté ne peuvent plus effectuer aucune action hostile tant que personne ne les attaque !",
        "descEn": "Sustain 1 min: foes who fail Will cannot take any hostile actions as long as nobody attacks them!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1458"
    },
    "Noise Blast": {
        "fr": "Déflagration sonore", "rank": 2, "act": "[2]", "range": "30 ft (9 m), expl. 10 pi",
        "defense": "Vigueur basique", "defenseEn": "Basic Fortitude",
        "descFr": "2d10 dégâts de son en zone de 10 pi (Échec = Assourdi 1 round ; Échec crit. = Assourdi 1 min + Étourdi 1 !).",
        "descEn": "2d10 sonic damage in a 10-ft burst (Fail = Deafened 1 round; Crit fail = Deafened 1 min + Stunned 1!).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1616"
    },
    "Mind Reading": {
        "fr": "Lecture des pensées", "rank": 2, "act": "[2]", "range": "30 ft (9 m)",
        "defense": "Volonté", "defenseEn": "Will",
        "descFr": "Lit les pensées de surface d'une créature (Échec : 1 round, Échec crit. : jusqu'à 1 min) — redoutable en enquête !",
        "descEn": "Reads surface thoughts of a creature (Fail: 1 round, Crit fail: up to 1 min) — devastating in investigations!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1602"
    },
    "Shocking Grasp": {
        "fr": "Poigne électrique", "rank": 2, "act": "[2]", "range": "Contact",
        "defense": "Attaque de sort", "defenseEn": "Spell Attack",
        "descFr": "3d12 dégâts d'électricité au Rang 2 (+1 circonstance si cible en armure métallique + 1d4+1 électricité persistants). Idéal en Frappe de sort !",
        "descEn": "3d12 electricity damage at Rank 2 (+1 circumstance if target wears metal armor + 1d4+1 persistent electricity). Premier Spellstrike burst!",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=283"
    },
    "Mirror Image": {
        "fr": "Image miroir", "rank": 2, "act": "[2]", "range": "Lanceur",
        "defense": "Défense", "defenseEn": "Defense",
        "descFr": "Dure 1 min : 3 doubles illusoires absorbent les attaques réussies contre toi (chaque coup détruit un double au lieu de te toucher).",
        "descEn": "Lasts 1 min: 3 illusory duplicates absorb hits targeting you (each hit destroys an image instead of hitting you).",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1604"
    },
    "Translate": {
        "fr": "Traduction", "rank": 2, "act": "[2]", "range": "Contact",
        "defense": "Utilitaire", "defenseEn": "Utility",
        "descFr": "Dure 1 heure : permet à la cible de comprendre une langue parlée ou écrite inconnue.",
        "descEn": "Lasts 1 hour: allows the target to understand one unknown spoken or written language.",
        "url": "https://2e.aonprd.com/Spells.aspx?ID=1723"
    },
}


# Per-build spell configurations (exact AoN PF2e Remaster Level 3 rules)
BUILD_SPELLS = {
    # === CLERIC ===
    "cleric-1": {
        "trad": "Divine", "type": "prepared", "key": "Wis",
        "focusPts": 1, "focus": ["Dazzling Flash"],
        "cantrips": ["Divine Lance", "Vitality Lash", "Guidance", "Stabilize", "Shield"],
        "r1Slots": 3, "r1": ["Bless", "Command", "Sanctuary"],
        "r2Slots": 2, "r2": ["Spiritual Armament", "Cleanse Affliction"],
        "extra": {
            "labelFr": "Fontaine de soins (4× Guérison Rang 2 gratuits — d10 via Mains guérisseuses !)",
            "labelEn": "Healing Font (4× Free Rank 2 Heal — d10 via Healing Hands!)",
            "count": 4, "spells": ["Heal (R2)"]
        },
        "noteFr": "Prêtre cloîtré préparé : 5 tours de magie (Rang 2), 3 sorts Rang 1, 2 sorts Rang 2 + 4 emplacements GRATUITS de Guérison Rang 2 (2d10+16 PV en [2] !).",
        "noteEn": "Prepared Cloistered Cleric: 5 cantrips (Rank 2), 3 Rank 1 slots, 2 Rank 2 slots + 4 FREE Rank 2 Heal Font slots (2d10+16 HP in [2]!)."
    },
    "cleric-2": {
        "trad": "Divine", "type": "prepared", "key": "Wis",
        "focusPts": 0, "focus": [],
        "cantrips": ["Divine Lance", "Guidance", "Shield", "Stabilize", "Detect Magic"],
        "r1Slots": 3, "r1": ["Bless", "Protection", "Command"],
        "r2Slots": 2, "r2": ["Spiritual Armament", "Cleanse Affliction"],
        "extra": {
            "labelFr": "Fontaine de soins (4× Guérison Rang 2 gratuits : 2d8+16 PV en [2])",
            "labelEn": "Healing Font (4× Free Rank 2 Heal: 2d8+16 HP in [2])",
            "count": 4, "spells": ["Heal (R2)"]
        },
        "noteFr": "Prêtre guerrier préparé : 5 tours de magie (Rang 2), 3 sorts Rang 1, 2 sorts Rang 2 + 4 emplacements GRATUITS de Guérison Rang 2.",
        "noteEn": "Prepared Warpriest: 5 cantrips (Rank 2), 3 Rank 1 slots, 2 Rank 2 slots + 4 FREE Rank 2 Heal Font slots."
    },

    # === BARD ===
    "bard-1": {
        "trad": "Occult", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Counter Performance", "Lingering Composition"],
        "cantrips": ["Courageous Anthem", "Telekinetic Projectile", "Daze", "Guidance", "Shield", "Detect Magic"],
        "r1Slots": 3, "r1": ["Soothe (R1)", "Fear", "Command"],
        "r2Slots": 2, "r2": ["Laughing Fit", "Invisibility"],
        "sigFr": "Sorts signature : Apaisement (Rang 1 → lançable au Rang 2 : 2d10+8 PV) & Fou rire (Rang 2).",
        "sigEn": "Signature Spells: Soothe (Rank 1 → castable at Rank 2: 2d10+8 HP) & Laughing Fit (Rank 2)."
    },
    "bard-2": {
        "trad": "Occult", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Counter Performance"],
        "cantrips": ["Courageous Anthem", "Telekinetic Projectile", "Guidance", "Shield", "Message", "Light"],
        "r1Slots": 3, "r1": ["Sure Strike", "Soothe (R1)", "Fear"],
        "r2Slots": 2, "r2": ["Blur", "Laughing Fit"],
        "sigFr": "Sorts signature : Apaisement (Rang 1 → lançable au Rang 2) & Flou (Rang 2).",
        "sigEn": "Signature Spells: Soothe (Rank 1 → castable at Rank 2) & Blur (Rank 2)."
    },
    "bard-3": {
        "trad": "Occult", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Counter Performance", "Loremaster's Etude"],
        "cantrips": ["Courageous Anthem", "Telekinetic Projectile", "Daze", "Detect Magic", "Read Aura", "Shield"],
        "r1Slots": 3, "r1": ["Soothe (R1)", "Fear", "Sure Strike"],
        "r2Slots": 2, "r2": ["Laughing Fit", "Dispel Magic"],
        "sigFr": "Sorts signature : Apaisement (Rang 1 → lançable au Rang 2) & Fou rire (Rang 2).",
        "sigEn": "Signature Spells: Soothe (Rank 1 → castable at Rank 2) & Laughing Fit (Rank 2)."
    },

    # === DRUID ===
    "druid-1": {
        "trad": "Primal", "type": "prepared", "key": "Wis",
        "focusPts": 1, "focus": ["Cornucopia"],
        "cantrips": ["Electric Arc", "Tangle Vine", "Guidance", "Stabilize", "Detect Magic"],
        "r1Slots": 3, "r1": ["Heal (R1)", "Tailwind", "Grease"],
        "r2Slots": 2, "r2": ["Floating Flame", "Heal (R2)"],
        "noteFr": "Druide de l'Ordre des Feuilles (Remaster) : 1 Point de focalisation (Corne d'abondance : 2d6+8 PV), 3 sorts Rang 1 + 2 sorts Rang 2 préparés.",
        "noteEn": "Leaf Order Druid (Remaster): 1 Focus Point (Cornucopia: 2d6+8 HP), 3 Rank 1 + 2 Rank 2 prepared spells."
    },
    "druid-2": {
        "trad": "Primal", "type": "prepared", "key": "Wis",
        "focusPts": 2, "focus": ["Untamed Form", "Untamed Shift"],
        "cantrips": ["Electric Arc", "Gouging Claw", "Guidance", "Stabilize", "Light"],
        "r1Slots": 3, "r1": ["Heal (R1)", "Tailwind", "Interposing Earth"],
        "r2Slots": 2, "r2": ["Oaken Resilience", "Mist"],
        "noteFr": "Druide Indompté : 2 Points de focalisation (connaît Forme indomptée + Mutation indomptée), 3 sorts Rang 1 + 2 sorts Rang 2 préparés.",
        "noteEn": "Untamed Druid: 2 Focus Points (knows Untamed Form + Untamed Shift), 3 Rank 1 + 2 Rank 2 prepared spells."
    },
    "druid-3": {
        "trad": "Primal", "type": "prepared", "key": "Wis",
        "focusPts": 1, "focus": ["Tempest Surge"],
        "cantrips": ["Electric Arc", "Frostbite", "Guidance", "Shield", "Know the Way"],
        "r1Slots": 3, "r1": ["Gust of Wind", "Heal (R1)", "Thunderstrike (R1)"],
        "r2Slots": 2, "r2": ["Floating Flame", "Thunderstrike (R2)"],
        "noteFr": "Druide de la Tempête (Remaster) : 1 Point de focalisation (Déferlement de tempête : 2d12 élec. + Maladroit 2), 3 sorts Rang 1 + 2 sorts Rang 2 préparés.",
        "noteEn": "Storm Order Druid (Remaster): 1 Focus Point (Tempest Surge: 2d12 elec. + Clumsy 2), 3 Rank 1 + 2 Rank 2 prepared spells."
    },

    # === SORCERER (Remaster PC2: 4 Rank 1 + 3 Rank 2) ===
    "sorcerer-1": {
        "trad": "Primal", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Elemental Toss"],
        "cantrips": ["Ignition", "Electric Arc", "Tangle Vine", "Shield", "Detect Magic"],
        "r1Slots": 4, "r1": ["Breathe Fire (R1)", "Heal (R1)", "Mystic Armor", "Interposing Earth"],
        "r2Slots": 3, "r2": ["Floating Flame", "Breathe Fire (R2)", "Entangling Flora"],
        "sigFr": "Puissance d'ensorceleur (+1 dégâts/soin au Rang 1, +2 au Rang 2) • Sorts signature : Guérison (Rang 1 → Rang 2) & Flamme flottante (Rang 2).",
        "sigEn": "Sorcerous Potency (+1 dmg/heal at Rank 1, +2 at Rank 2) • Signature Spells: Heal (Rank 1 → Rank 2) & Floating Flame (Rank 2)."
    },
    "sorcerer-2": {
        "trad": "Divine", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Angelic Halo"],
        "cantrips": ["Divine Lance", "Vitality Lash", "Guidance", "Shield", "Light"],
        "r1Slots": 4, "r1": ["Heal (R1)", "Bless", "Fear", "Spirit Link"],
        "r2Slots": 3, "r2": ["Heal (R2)", "Cleanse Affliction", "Spiritual Armament"],
        "sigFr": "Puissance d'ensorceleur (+2 au Rang 2) + Halo angélique (+4 PV sur Guérison Rang 2 = 2d8+22 PV !) • Sorts signature : Guérison & Purification d'affliction.",
        "sigEn": "Sorcerous Potency (+2 at Rank 2) + Angelic Halo (+4 HP on Rank 2 Heal = 2d8+22 HP!) • Signature Spells: Heal & Cleanse Affliction."
    },
    "sorcerer-3": {
        "trad": "Arcane", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Flurry of Claws"],
        "cantrips": ["Electric Arc", "Needle Darts", "Shield", "Telekinetic Hand", "Detect Magic"],
        "r1Slots": 4, "r1": ["Force Barrage", "Mystic Armor", "Grease", "Fear"],
        "r2Slots": 3, "r2": ["Laughing Fit", "Thunderstrike (R2)", "Invisibility"],
        "sigFr": "Puissance d'ensorceleur (+1 Rang 1, +2 Rang 2) • Sorts signature : Barrage de force & Coup de tonnerre.",
        "sigEn": "Sorcerous Potency (+1 Rank 1, +2 Rank 2) • Signature Spells: Force Barrage & Thunderstrike."
    },

    # === ORACLE (Remaster PC2: 4 Rank 1 + 3 Rank 2) ===
    "oracle-1": {
        "trad": "Divine", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Incendiary Aura"],
        "cantrips": ["Ignition", "Divine Lance", "Guidance", "Shield", "Light"],
        "r1Slots": 4, "r1": ["Breathe Fire (R1)", "Heal (R1)", "Fear", "Bless"],
        "r2Slots": 3, "r2": ["Floating Flame", "Blazing Bolt", "Breathe Fire (R2)"],
        "sigFr": "Oracle Remaster (PC2) : 4 emplacements Rang 1, 3 emplacements Rang 2 • Sorts signature : Souffle de feu & Flamme flottante.",
        "sigEn": "Remaster Oracle (PC2): 4 Rank 1 slots, 3 Rank 2 slots • Signature Spells: Breathe Fire & Floating Flame."
    },
    "oracle-2": {
        "trad": "Divine", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Spray of Stars"],
        "cantrips": ["Divine Lance", "Void Warp", "Guidance", "Shield", "Detect Magic"],
        "r1Slots": 4, "r1": ["Bless", "Fear", "Heal (R1)", "Sanctuary"],
        "r2Slots": 3, "r2": ["Revealing Light", "Silence", "Calm"],
        "sigFr": "Oracle Remaster (PC2) : 4 emplacements Rang 1, 3 emplacements Rang 2 • Sorts signature : Guérison & Lumière révélatrice.",
        "sigEn": "Remaster Oracle (PC2): 4 Rank 1 slots, 3 Rank 2 slots • Signature Spells: Heal & Revealing Light."
    },
    "oracle-3": {
        "trad": "Divine", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Life Link"],
        "cantrips": ["Vitality Lash", "Divine Lance", "Guidance", "Stabilize", "Shield"],
        "r1Slots": 4, "r1": ["Soothe (R1)", "Heal (R1)", "Bless", "Protection"],
        "r2Slots": 3, "r2": ["False Vitality", "Heal (R2)", "Cleanse Affliction"],
        "sigFr": "Oracle Remaster (PC2 — Mystère de la Vie : 8 PV/niv., Guérison d8) : 4 emplacements Rang 1, 3 Rang 2 • Sort signature : Guérison.",
        "sigEn": "Remaster Oracle (PC2 — Life Mystery: 8 HP/lv, d8 Heal): 4 Rank 1 slots, 3 Rank 2 slots • Signature Spell: Heal."
    },

    # === ANIMIST (War of Immortals: 2+2 Cantrips, 2+2 Rank 1, 1+1 Rank 2) ===
    "animist-1": {
        "trad": "Divine", "type": "dual", "key": "Wis",
        "focusPts": 1, "focus": ["Earth's Bile", "Garden of Healing"],
        "cantrips": ["Divine Lance", "Guidance", "Electric Arc", "Rousing Splash"],
        "r1Slots": 2, "r1": ["Heal (R1)", "Bless"],
        "r2Slots": 1, "r2": ["Cleanse Affliction"],
        "extra": {
            "labelFr": "Sorts spontanés d'Apparition (2× Rang 1 + 1× Rang 2)",
            "labelEn": "Spontaneous Apparition Slots (2× Rank 1 + 1× Rank 2)",
            "count": 3, "spells": ["Breathe Fire (R1)", "Interposing Earth", "Floating Flame"]
        },
        "noteFr": "Animiste (War of Immortals) : 2 tours de magie divins + 2 d'apparition ; 2 empl. Rang 1 + 1 Rang 2 préparés divins ET 2 empl. Rang 1 + 1 Rang 2 spontanés d'apparition !",
        "noteEn": "Animist (War of Immortals): 2 divine + 2 apparition cantrips; 2 Rank 1 + 1 Rank 2 prepared divine slots AND 2 Rank 1 + 1 Rank 2 spontaneous apparition slots!"
    },

    # === PSYCHIC (Dark Archive: 3+3 Psi Cantrips, 2 Rank 1, 1 Rank 2, 2 Focus Pts) ===
    "psychic-1": {
        "trad": "Occult", "type": "spontaneous", "key": "Cha",
        "focusPts": 2, "focus": ["Telekinetic Projectile (Psi)", "Telekinetic Rend (Psi)", "Telekinetic Hand (Psi)"],
        "cantrips": ["Shield", "Daze", "Detect Magic"],
        "r1Slots": 2, "r1": ["Force Barrage", "Soothe (R1)"],
        "r2Slots": 1, "r2": ["Laughing Fit"],
        "sigFr": "Esprit conscient Prise lointaine : 2 Points de focalisation pour Amplifier tes tours psi ! Sorts signature : Apaisement & Fou rire. (+4 dégâts de sort sous Psyché libérée au Rang 2 !)",
        "sigEn": "Distant Grasp Conscious Mind: 2 Focus Points to Amp your psi cantrips! Signature Spells: Soothe & Laughing Fit. (+4 spell damage while Unleashed at Rank 2!)"
    },
    "psychic-2": {
        "trad": "Occult", "type": "spontaneous", "key": "Int",
        "focusPts": 2, "focus": ["Ignition (Psi)", "Frostbite (Psi)", "Thermal Stasis (Psi)"],
        "cantrips": ["Shield", "Telekinetic Projectile", "Detect Magic"],
        "r1Slots": 2, "r1": ["Breathe Fire (R1)", "Soothe (R1)"],
        "r2Slots": 1, "r2": ["Breathe Fire (R2)", "Dispel Magic"],
        "sigFr": "Onde oscillante (Int) : alterne Feu et Froid sur Embrasement/Engelure/Souffle de feu ! 2 Points de focalisation, 2 empl. Rang 1 + 1 empl. Rang 2.",
        "sigEn": "Oscillating Wave (Int): alternates Fire & Cold on Ignition/Frostbite/Breathe Fire! 2 Focus Points, 2 Rank 1 + 1 Rank 2 slots."
    },

    # === SUMMONER (Bounded: 5 Cantrips, 2 Rank 1, 1 Rank 2) ===
    "summoner-1": {
        "trad": "Primal", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Extend Boost", "Evolution Surge"],
        "cantrips": ["Boost Eidolon", "Electric Arc", "Guidance", "Stabilize", "Detect Magic", "Tangle Vine"],
        "r1Slots": 2, "r1": ["Heal (R1)", "Grease"],
        "r2Slots": 1, "r2": ["Entangling Flora", "Floating Flame"],
        "sigFr": "Magie liée (Invocateur Niv. 3) : 2 emplacements Rang 1 + 1 emplacement Rang 2 spontanés (Guérison signature) + tour de magie Stimuler l'Eidolon à volonté !",
        "sigEn": "Bounded Spellcasting (Lv 3 Summoner): 2 Rank 1 + 1 Rank 2 spontaneous slots (Signature Heal) + at-will Boost Eidolon cantrip!"
    },
    "summoner-2": {
        "trad": "Divine", "type": "spontaneous", "key": "Cha",
        "focusPts": 1, "focus": ["Evolution Surge"],
        "cantrips": ["Boost Eidolon", "Protect Companion", "Divine Lance", "Guidance", "Stabilize", "Light"],
        "r1Slots": 2, "r1": ["Heal (R1)", "Bless"],
        "r2Slots": 1, "r2": ["Heal (R2)", "Cleanse Affliction"],
        "sigFr": "Magie liée (Invocateur Niv. 3) : 2 emplacements Rang 1 + 1 emplacement Rang 2 spontanés (Guérison signature) + Protéger le compagnon à volonté !",
        "sigEn": "Bounded Spellcasting (Lv 3 Summoner): 2 Rank 1 + 1 Rank 2 spontaneous slots (Signature Heal) + at-will Protect Companion!"
    },

    # === MAGUS (Bounded: 5 Cantrips, 2 Rank 1, 1 Rank 2) ===
    "magus-2": {
        "trad": "Arcane", "type": "prepared", "key": "Int",
        "focusPts": 1, "focus": ["Shielding Strike"],
        "cantrips": ["Gouging Claw", "Ignition", "Electric Arc", "Shield", "Detect Magic"],
        "r1Slots": 2, "r1": ["Sure Strike", "Runic Weapon"],
        "r2Slots": 1, "r2": ["Shocking Grasp"],
        "noteFr": "Magie liée (Magus Niv. 3) : 2 emplacements Rang 1 + 1 emplacement Rang 2 préparés ; utilise Griffe lacérante / Embrasement en Frappe de sort [2] à volonté et Poigne électrique (3d12 !) pour les pics de dégâts !",
        "noteEn": "Bounded Spellcasting (Lv 3 Magus): 2 Rank 1 + 1 Rank 2 prepared slots; use Gouging Claw / Ignition for at-will Spellstrikes [2] and Shocking Grasp (3d12!) for boss bursts!"
    },

    # === WITCH (Prepared Familiar: 5 Cantrips + Hex, 3 Rank 1, 2 Rank 2) ===
    "witch-1": {
        "trad": "Occult", "type": "prepared", "key": "Int",
        "focusPts": 2, "focus": ["Phase Familiar", "Life Boost"],
        "cantrips": ["Evil Eye", "Telekinetic Projectile", "Daze", "Guidance", "Shield", "Detect Magic"],
        "r1Slots": 3, "r1": ["Soothe (R1)", "Fear", "Mystic Armor"],
        "r2Slots": 2, "r2": ["Laughing Fit", "Mist"],
        "noteFr": "Sorcière du Ressentiment : Mauvais œil [1] + Familier (prolonge un état ennemi d'1 round sans sauvegarde !), 2 Pts de focalisation (Familier intangible + Regain vital).",
        "noteEn": "Resentment Witch: Evil Eye [1] + Familiar (extends an enemy debuff by 1 round with no save!), 2 Focus Points (Phase Familiar + Life Boost)."
    },
    "witch-3": {
        "trad": "Primal", "type": "prepared", "key": "Int",
        "focusPts": 1, "focus": ["Phase Familiar"],
        "cantrips": ["Clinging Ice", "Electric Arc", "Frostbite", "Guidance", "Shield", "Detect Magic"],
        "r1Slots": 3, "r1": ["Heal (R1)", "Grease", "Gust of Wind"],
        "r2Slots": 2, "r2": ["Entangling Flora", "Mist"],
        "noteFr": "Sorcière Silence dans la Neige : Glace collante [1] (2d4 froid + terrain glacé via Familier), 3 emplacements Rang 1 + 2 Rang 2 préparés.",
        "noteEn": "Silence in Snow Witch: Clinging Ice [1] (2d4 cold + icy terrain via Familiar), 3 Rank 1 + 2 Rank 2 prepared slots."
    },

    # === WIZARD (Remaster PC: 5+1 Cantrips, 3+1 Rank 1, 2+1 Rank 2 + Drain Bonded Item) ===
    "wizard-1": {
        "trad": "Arcane", "type": "prepared", "key": "Int",
        "focusPts": 1, "focus": ["Force Bolt"],
        "cantrips": ["Electric Arc", "Ignition", "Needle Darts", "Shield", "Detect Magic", "Telekinetic Hand"],
        "r1Slots": 4, "r1": ["Force Barrage", "Mystic Armor", "Grease", "Breathe Fire (R1)"],
        "r2Slots": 3, "r2": ["Floating Flame", "Laughing Fit", "Thunderstrike (R2)"],
        "extra": {
            "labelFr": "Drain d'objet lié (1×/jour : relance un sort déjà lancé !)",
            "labelEn": "Drain Bonded Item (1×/day: recast a spell already cast!)",
            "count": 1, "spells": []
        },
        "noteFr": "Magicien Magie de bataille (Remaster) : 3+1 emplacements Rang 1, 2+1 Rang 2 (programme d'école inclus) + Fusion de sorts (peut convertir 2× Rang 1 en 1× Rang 2 bonus !).",
        "noteEn": "Battle Magic Wizard (Remaster): 3+1 Rank 1 slots, 2+1 Rank 2 slots (curriculum included) + Spell Blending (can trade 2× Rank 1 for an extra Rank 2 slot!)."
    },
    "wizard-2": {
        "trad": "Arcane", "type": "prepared", "key": "Int",
        "focusPts": 1, "focus": ["Earthworks"],
        "cantrips": ["Electric Arc", "Telekinetic Projectile", "Shield", "Detect Magic", "Light", "Prestidigitation"],
        "r1Slots": 4, "r1": ["Grease", "Mystic Armor", "Force Barrage", "Command"],
        "r2Slots": 3, "r2": ["Web", "Mist", "Dispel Magic"],
        "extra": {
            "labelFr": "Drain d'objet lié (1×/jour : relance un sort déjà lancé !)",
            "labelEn": "Drain Bonded Item (1×/day: recast a spell already cast!)",
            "count": 1, "spells": []
        },
        "noteFr": "Magicien Magie civique (Remaster) : 3+1 emplacements Rang 1, 2+1 Rang 2 + Substitution de sorts (échange n'importe quel sort préparé en 10 min hors combat !).",
        "noteEn": "Civic Wizardry Wizard (Remaster): 3+1 Rank 1 slots, 2+1 Rank 2 slots + Spell Substitution (swap any prepared spell in 10 min out of combat!)."
    },

    # === FOCUS-ONLY MARTIALS (Champion, Monk, Ranger) ===
    "champion-1": {
        "trad": "Divine", "type": "focus_only", "key": "Cha",
        "focusPts": 1, "focus": ["Lay on Hands"],
        "cantrips": [], "r1Slots": 0, "r1": [], "r2Slots": 0, "r2": [],
        "noteFr": "Sort de dévotion (1 Point de focalisation, récupéré en 10 min de Refocalisation).",
        "noteEn": "Devotion Spell (1 Focus Point, recovered with 10 minutes of Refocusing)."
    },
    "champion-2": {
        "trad": "Divine", "type": "focus_only", "key": "Cha",
        "focusPts": 1, "focus": ["Lay on Hands"],
        "cantrips": [], "r1Slots": 0, "r1": [], "r2Slots": 0, "r2": [],
        "noteFr": "Sort de dévotion (1 Point de focalisation, récupéré en 10 min de Refocalisation).",
        "noteEn": "Devotion Spell (1 Focus Point, recovered with 10 minutes of Refocusing)."
    },
    "monk-2": {
        "trad": "Occult", "type": "focus_only", "key": "Wis",
        "focusPts": 1, "focus": ["Inner Upheaval"],
        "cantrips": [], "r1Slots": 0, "r1": [], "r2Slots": 0, "r2": [],
        "noteFr": "Sort de Qi (1 Point de focalisation, récupéré en 10 min de Refocalisation).",
        "noteEn": "Qi Spell (1 Focus Point, recovered with 10 minutes of Refocusing)."
    },
    "ranger-3": {
        "trad": "Primal", "type": "focus_only", "key": "Wis",
        "focusPts": 1, "focus": ["Gravity Weapon"],
        "cantrips": [], "r1Slots": 0, "r1": [], "r2Slots": 0, "r2": [],
        "noteFr": "Sort de gardien (1 Point de focalisation, récupéré en 10 min de Refocusing).",
        "noteEn": "Warden Spell (1 Focus Point, recovered with 10 minutes of Refocusing)."
    },
}


def pmod(s):
    return int(str(s).replace("+", "").replace("−", "-").strip())


def build_spellbook_for(build_obj):
    """Return a rich, self-contained spellbook dict for the sheet JSON, or None if non-caster."""
    bid = build_obj["id"]
    cfg = BUILD_SPELLS.get(bid)
    if not cfg:
        return None
    attrs = build_obj.get("attrs", {})
    key_mod = pmod(attrs.get(cfg["key"], "+0"))
    spell_atk = 5 + key_mod  # Trained (+2) + Level 3 = +5 + Key Attr
    spell_dc = 10 + spell_atk

    def hydrate(names):
        out = []
        for nm in names:
            sp = SPELLS[nm]
            out.append({
                "nameEn": nm,
                "nameFr": sp["fr"],
                "act": sp["act"],
                "range": sp["range"],
                "defenseFr": sp["defense"],
                "defenseEn": sp["defenseEn"],
                "descFr": sp["descFr"],
                "descEn": sp["descEn"],
                "url": sp["url"],
            })
        return out

    extra_block = None
    if cfg.get("extra"):
        ex = cfg["extra"]
        extra_block = {
            "labelFr": ex["labelFr"],
            "labelEn": ex["labelEn"],
            "count": ex["count"],
            "spells": hydrate(ex.get("spells", [])),
        }

    return {
        "trad": cfg["trad"],
        "type": cfg["type"],
        "keyAttr": cfg["key"],
        "atk": f"+{spell_atk}",
        "dc": spell_dc,
        "focusPts": cfg["focusPts"],
        "focus": hydrate(cfg.get("focus", [])),
        "cantrips": hydrate(cfg.get("cantrips", [])),
        "r1Slots": cfg.get("r1Slots", 0),
        "r1": hydrate(cfg.get("r1", [])),
        "r2Slots": cfg.get("r2Slots", 0),
        "r2": hydrate(cfg.get("r2", [])),
        "extra": extra_block,
        "sigFr": cfg.get("sigFr", ""),
        "sigEn": cfg.get("sigEn", ""),
        "noteFr": cfg.get("noteFr", ""),
        "noteEn": cfg.get("noteEn", ""),
    }
