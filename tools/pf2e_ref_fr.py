#!/usr/bin/env python3
"""
Shared offline bilingual (FR/EN) reference encyclopedia for Traits, Skills,
Attributes, Saves & Conditions — embedded into standalone boss & character
sheets so every term is clickable with instant rules + links to local guides & AoN.
"""

REF_DATA = {
    # === CARACTÉRISTIQUES / ATTRIBUTES ===
    "str": {
        "cat": "Caractéristique", "cat_en": "Attribute",
        "title": "Force (Strength)", "title_en": "Strength", "en": "Strength",
        "desc": "Mesure ta puissance physique. Détermine tes jets d'attaque et de dégâts au corps à corps (sauf armes Finesse pour l'attaque), les manœuvres d'Athlétisme (Empoigner, Croc-en-jambe, Pousser, Escalader) et ta capacité de charge (Encombrement).",
        "desc_en": "Measures physical power. Governs melee attack and damage rolls (except Finesse weapons for attack rolls), Athletics maneuvers (Grapple, Trip, Shove, Climb), and carrying capacity (Bulk).",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "dex": {
        "cat": "Caractéristique", "cat_en": "Attribute",
        "title": "Dextérité (Dexterity)", "title_en": "Dexterity", "en": "Dexterity",
        "desc": "Mesure ton agilité, ton équilibre et tes réflexes. Détermine ta Classe d'Armure (jusqu'au Cap Dex de ton armure), tes jets de Réflexes, les attaques à distance et Finesse, ainsi qu'Acrobaties, Discrétion et Vol.",
        "desc_en": "Measures agility, balance, and reflexes. Governs Armor Class (up to your armor's Dex Cap), Reflex saves, ranged and Finesse attack rolls, and Acrobatics, Stealth, and Thievery.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "con": {
        "cat": "Caractéristique", "cat_en": "Attribute",
        "title": "Constitution (Constitution)", "title_en": "Constitution", "en": "Constitution",
        "desc": "Mesure ton endurance et ta vitalité. Ajoute directement ton modificateur à tes Points de Vie à CHAQUE niveau et régit tes jets de sauvegarde de Vigueur (contre poisons, maladies, effets physiques et mort).",
        "desc_en": "Measures stamina and vitality. Adds directly to your Hit Points at EVERY level and governs Fortitude saving throws (against poisons, diseases, physical trauma, and death effects).",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "int": {
        "cat": "Caractéristique", "cat_en": "Attribute",
        "title": "Intelligence (Intelligence)", "title_en": "Intelligence", "en": "Intelligence",
        "desc": "Mesure ton raisonnement, ta mémoire et ton érudition. Donne des compétences qualifiées et langues bonus, régit Arcanes, Artisanat, Occultisme, Société et toutes les Connaissances (Lores), ainsi que la magie des Magiciens/Sorcières/Runesmiths/Alchimistes.",
        "desc_en": "Measures reasoning, memory, and scholarship. Grants bonus trained skills and languages; governs Arcana, Crafting, Occultism, Society, and all Lore skills, plus Wizard, Witch, Inventor, Investigator, and Alchemist abilities.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "wis": {
        "cat": "Caractéristique", "cat_en": "Attribute",
        "title": "Sagesse (Wisdom)", "title_en": "Wisdom", "en": "Wisdom",
        "desc": "Mesure ton intuition, ta vigilance et ta force mentale. Régit la Perception (et donc la plupart des jets d'Initiative !), les jets de Volonté, ainsi que Médecine, Nature, Religion et Survie.",
        "desc_en": "Measures intuition, awareness, and mental fortitude. Governs Perception (and therefore most Initiative rolls!), Will saving throws, and Medicine, Nature, Religion, and Survival.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "cha": {
        "cat": "Caractéristique", "cat_en": "Attribute",
        "title": "Charisme (Charisma)", "title_en": "Charisma", "en": "Charisma",
        "desc": "Mesure ta présence, ta force de personnalité et ton éloquence. Régit Diplomatie, Duperie, Intimidation (Démoraliser !) et Représentation, ainsi que la magie des Bardes, Ensorceleurs, Oracles, Invocateurs et Thaumaturges.",
        "desc_en": "Measures presence, force of personality, and eloquence. Governs Diplomacy, Deception, Intimidation (Demoralize!), and Performance, plus Bard, Sorcerer, Oracle, Summoner, and Thaumaturge abilities.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },

    # === SAUVEGARDES & PERCEPTION / SAVES & PERCEPTION ===
    "fort": {
        "cat": "Jet de sauvegarde", "cat_en": "Saving Throw",
        "title": "Vigueur (Fortitude — Constitution)", "title_en": "Fortitude (Constitution)", "en": "Fortitude",
        "desc": "Résistance physique du corps : utilisé contre les poisons, maladies, dégâts de froid/nécrotique, paralysies physiques, drain de vie et effets qui altèrent le corps.",
        "desc_en": "Physical resilience of the body: rolled against poisons, diseases, cold/void hazards, physical paralysis, life drain, and effects that transform or injure your body.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2296"
    },
    "ref": {
        "cat": "Jet de sauvegarde", "cat_en": "Saving Throw",
        "title": "Réflexes (Reflex — Dextérité)", "title_en": "Reflex (Dexterity)", "en": "Reflex",
        "desc": "Vitesse d'esquive : utilisé contre les explosions (Boule de feu, Sursaut solaire), souffles, pièges mécaniques et effets de zone. Souvent une sauvegarde basique (0 / demi / pleins / doubles dégâts).",
        "desc_en": "Dodging speed: rolled against blasts (Fireball, area spells), breath weapons, mechanical traps, and area effects. Usually a basic save (0 / half / full / double damage).",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2296"
    },
    "will": {
        "cat": "Jet de sauvegarde", "cat_en": "Saving Throw",
        "title": "Volonté (Will — Sagesse)", "title_en": "Will (Wisdom)", "en": "Will",
        "desc": "Solidité de l'esprit : utilisé contre la Peur (Terreur, Démoraliser), les charmes, illusions, effets mentaux et contrôles d'esprit.",
        "desc_en": "Mental resilience: rolled against fear (Fear spell, Demoralize), charms, illusions, mental attacks, and mind-control effects.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2296"
    },
    "perception": {
        "cat": "Sens & Initiative", "cat_en": "Senses & Initiative",
        "title": "Perception (Sagesse)", "title_en": "Perception (Wisdom)", "en": "Perception",
        "desc": "Sert par défaut pour lancer l'Initiative au début d'un combat, Chercher [1 action] des créatures cachées ou des pièges, et Détecter un mensonge (Sense Motive).",
        "desc_en": "Default check for Initiative when combat starts, Seek [1 action] to spot hidden creatures or traps, and Sense Motive [1 action] to detect lies or unusual behavior.",
        "local": "dictionnaire_mj_pf2e.html", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2405"
    },

    # === COMPÉTENCES / SKILLS ===
    "acrobatics": {
        "cat": "Compétence (Dextérité)", "cat_en": "Skill (Dexterity)",
        "title": "Acrobaties (Acrobatics)", "title_en": "Acrobatics", "en": "Acrobatics",
        "desc": "Actions clés : Traverser en roulade [1 action] (Tumble Through : passe à travers la case d'un ennemi contre son Degré de difficulté de Réflexes), Garder l'équilibre [1 action], Se faufiler, Échapper [1 action] (Escape) à une empoignade.",
        "desc_en": "Key actions: Tumble Through [1 action] (move through an enemy's space vs. their Reflex DC), Balance [1 action], Squeeze, and Escape [1 action] from being grabbed or restrained.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=34"
    },
    "arcana": {
        "cat": "Compétence (Intelligence)", "cat_en": "Skill (Intelligence)",
        "title": "Arcanes (Arcana)", "title_en": "Arcana", "en": "Arcana",
        "desc": "Actions clés : Se souvenir [1 action] (Recall Knowledge) sur les Bêtes, Créatures artificielles (Constructs), Dragons et phénomènes arcaniques ; Identifier la magie ; Apprendre un sort.",
        "desc_en": "Key actions: Recall Knowledge [1 action] about Beasts, Constructs, Dragons, and arcane phenomena; Identify Magic; Borrow an Arcane Spell; Learn a Spell.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=35"
    },
    "athletics": {
        "cat": "Compétence (Force)", "cat_en": "Skill (Strength)",
        "title": "Athlétisme (Athletics)", "title_en": "Athletics", "en": "Athletics",
        "desc": "Actions clés en combat (trait Attaque → compte dans le Malus d'attaques multiples) : Empoigner [1 action] (contre Degré de difficulté de Vigueur), Croc-en-jambe [1 action] (contre Réflexes → À terre), Pousser [1 action] (contre Vigueur), Désarmer [1 action], Escalader, Nager, Sauter.",
        "desc_en": "Key combat actions (Attack trait → affected by Multiple Attack Penalty): Grapple [1 action] (vs. Fortitude DC), Trip [1 action] (vs. Reflex DC → Prone), Shove [1 action] (vs. Fortitude DC), Disarm [1 action], plus Climb, Swim, and Long/High Jump.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=36"
    },
    "crafting": {
        "cat": "Compétence (Intelligence)", "cat_en": "Skill (Intelligence)",
        "title": "Artisanat (Crafting)", "title_en": "Crafting", "en": "Crafting",
        "desc": "Actions clés : Réparer un bouclier ou objet brisé (10 minutes, ou 1 minute avec Réparation rapide), Fabriquer objets, alchimie ou runes, Se souvenir [1 action] sur les créatures artificielles et mécanismes.",
        "desc_en": "Key actions: Repair a damaged shield or item (10 minutes, or 1 minute with Quick Repair), Craft items, alchemy, or runes, and Recall Knowledge [1 action] on constructs and mechanisms.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=37"
    },
    "deception": {
        "cat": "Compétence (Charisme)", "cat_en": "Skill (Charisma)",
        "title": "Duperie (Deception)", "title_en": "Deception", "en": "Deception",
        "desc": "Actions clés : Feinter [1 action] (contre le Degré de difficulté de Perception → ennemi Pris par surprise contre ta prochaine attaque en mêlée), Créer une diversion [1 action] (pour te cacher), Mentir, Se déguiser.",
        "desc_en": "Key actions: Feint [1 action] (vs. Perception DC → target is Off-Guard against your next melee Strike), Create a Diversion [1 action] (become Hidden), Lie, and Impersonate.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=38"
    },
    "diplomacy": {
        "cat": "Compétence (Charisme)", "cat_en": "Skill (Charisma)",
        "title": "Diplomatie (Diplomacy)", "title_en": "Diplomacy", "en": "Diplomacy",
        "desc": "Actions clés : Faire bonne impression (1 minute), Solliciter [1 action] une faveur ou négociation, Recueillir des informations en ville (2 heures).",
        "desc_en": "Key actions: Make an Impression (1 minute), Request [1 action] a favor or negotiation, and Gather Information in a settlement (2 hours).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=39"
    },
    "intimidation": {
        "cat": "Compétence (Charisme)", "cat_en": "Skill (Charisma)",
        "title": "Intimidation (Intimidation)", "title_en": "Intimidation", "en": "Intimidation",
        "desc": "Action reine en combat : Démoraliser [1 action] (contre le Degré de difficulté de Volonté à 30 pieds / 9 m, sans malus d'attaques multiples) → inflige Effrayé 1 (Effrayé 2 sur succès critique), soit -1 ou -2 à tous les jets et à la Classe d'armure de la cible ! Aussi Contraindre hors combat.",
        "desc_en": "Premier combat third action: Demoralize [1 action] (vs. Will DC within 30 ft, no MAP) → inflicts Frightened 1 (Frightened 2 on a critical success), giving -1 or -2 to all the target's checks and DCs including AC! Also Coerce out of combat.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=40"
    },
    "medicine": {
        "cat": "Compétence (Sagesse)", "cat_en": "Skill (Wisdom)",
        "title": "Médecine (Medicine)", "title_en": "Medicine", "en": "Medicine",
        "desc": "Indispensable dans Pathfinder 2e ! Soigner les blessures (10 minutes, Degré de difficulté 15 → 2d8 Points de vie, retire l'état Blessé), Premiers secours [2 actions] (stabiliser un allié), et Médecine de combat [1 action] (avec le don) pour soigner en plein combat.",
        "desc_en": "Essential in Pathfinder 2e! Treat Wounds (10 minutes, DC 15 → 2d8 HP, clears Wounded), Administer First Aid [2 actions] (stabilize or stop bleeding), and Battle Medicine [1 action] (with the feat) for in-combat healing.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=42"
    },
    "nature": {
        "cat": "Compétence (Sagesse)", "cat_en": "Skill (Wisdom)",
        "title": "Nature (Nature)", "title_en": "Nature", "en": "Nature",
        "desc": "Actions clés : Se souvenir [1 action] sur les Animaux, Bêtes, Fées, Champignons, Leshys et Plantes ; Diriger un animal [1 action] ; Identifier la magie primale.",
        "desc_en": "Key actions: Recall Knowledge [1 action] about Animals, Beasts, Fey, Fungi, Leshy, and Plants; Command an Animal [1 action]; Identify primal magic.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=43"
    },
    "occultism": {
        "cat": "Compétence (Intelligence)", "cat_en": "Skill (Intelligence)",
        "title": "Occultisme (Occultism)", "title_en": "Occultism", "en": "Occultism",
        "desc": "Actions clés : Se souvenir [1 action] sur les Aberrations, Esprits, Vases (Oozes), Ombres et plans astraux ou éthérés ; Identifier la magie occulte ; Déchiffrer des textes ésotériques.",
        "desc_en": "Key actions: Recall Knowledge [1 action] about Aberrations, Spirits, Oozes, Shadows, and Astral/Ethereal planes; Identify occult magic; Decipher esoteric writing.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=44"
    },
    "performance": {
        "cat": "Compétence (Charisme)", "cat_en": "Skill (Charisma)",
        "title": "Représentation (Performance)", "title_en": "Performance", "en": "Performance",
        "desc": "Actions clés : Représenter [1 action] (chants, danses, musique), alimenter les compositions et la Contre-représentation du Barde, Chant gobelin [1 action], et Gagner sa vie.",
        "desc_en": "Key actions: Perform [1 action] (song, dance, music), fuel Bard Lingering Composition and Counter Performance, Goblin Song [1 action], and Earn Income.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=45"
    },
    "religion": {
        "cat": "Compétence (Sagesse)", "cat_en": "Skill (Wisdom)",
        "title": "Religion (Religion)", "title_en": "Religion", "en": "Religion",
        "desc": "Actions clés : Se souvenir [1 action] sur les Célestes (Anges, Solars), Fiélons (Démons, Daemons, Diables), Morts-vivants et Veilleurs ; Identifier la magie divine.",
        "desc_en": "Key actions: Recall Knowledge [1 action] about Celestials (Angels, Solars), Fiends (Demons, Daemons, Devils), Undead, and Monitors; Identify divine magic.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=46"
    },
    "society": {
        "cat": "Compétence (Intelligence)", "cat_en": "Skill (Intelligence)",
        "title": "Société (Society)", "title_en": "Society", "en": "Society",
        "desc": "Actions clés : Se souvenir [1 action] sur les Humanoïdes, l'histoire, la noblesse et les lois ; Déchiffrer un écrit ; Créer un faux document ; Subsistance urbaine.",
        "desc_en": "Key actions: Recall Knowledge [1 action] about Humanoids, history, nobility, and local laws; Decipher Writing; Create Forgery; Subsist in settlements.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=47"
    },
    "stealth": {
        "cat": "Compétence (Dextérité)", "cat_en": "Skill (Dexterity)",
        "title": "Discrétion (Stealth)", "title_en": "Stealth", "en": "Stealth",
        "desc": "Actions clés : Se cacher [1 action] (contre Perception), Se faufiler [1 action] (à demi-vitesse tout en restant non détecté), Dissimuler un objet, Éviter d'être repéré (permet de lancer l'Initiative en Discrétion).",
        "desc_en": "Key actions: Hide [1 action] (vs. Perception DC), Sneak [1 action] (move at half Speed while remaining undetected), Conceal an Object, and Avoid Notice (lets you roll Stealth for Initiative).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=48"
    },
    "survival": {
        "cat": "Compétence (Sagesse)", "cat_en": "Skill (Wisdom)",
        "title": "Survie (Survival)", "title_en": "Survival", "en": "Survival",
        "desc": "Actions clés : Pister une créature (Track), S'orienter, Subsister en milieu sauvage, Couvrir des traces.",
        "desc_en": "Key actions: Track creatures, Sense Direction, Subsist in the wilderness, and Cover Tracks.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=49"
    },
    "thievery": {
        "cat": "Compétence (Dextérité)", "cat_en": "Skill (Dexterity)",
        "title": "Vol (Thievery)", "title_en": "Thievery", "en": "Thievery",
        "desc": "Actions clés : Crocheter une serrure [2 actions], Désamorcer un dispositif ou un piège [2 actions], Escamoter (Palm an Object), Voler à la tire.",
        "desc_en": "Key actions: Pick a Lock [2 actions], Disable a Device or trap [2 actions], Palm an Object, and Steal.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=50"
    },

    # === CONDITIONS ===
    "off-guard": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Pris par surprise (Off-Guard)", "title_en": "Off-Guard", "en": "Off-Guard",
        "desc": "Anciennement Pris au dépourvu (Flat-Footed) : malus de circonstance de -2 à la Classe d'armure. Déclenché par la tenaille (flanking), l'état À terre, Empoigné, Feinter ou attaquer en étant Caché.",
        "desc_en": "Formerly Flat-Footed: -2 circumstance penalty to Armor Class. Triggered by flanking, being Prone or Grabbed, Feinting, or attacking while Hidden.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=58"
    },
    "frightened": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Effrayé X (Frightened)", "title_en": "Frightened X", "en": "Frightened",
        "desc": "Malus de statut de -X à tous tes jets et Degrés de difficulté (attaques, Classe d'armure, jets de sauvegarde, compétences, sorts). Diminue automatiquement de 1 à la fin de chacun de tes tours.",
        "desc_en": "-X status penalty to all checks and DCs (attacks, AC, saving throws, skills, spell DCs). Automatically decreases by 1 at the end of each of your turns.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=76"
    },
    "prone": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "À terre (Prone)", "title_en": "Prone", "en": "Prone",
        "desc": "Tu es Pris par surprise (-2 à la Classe d'armure) et subis un malus de circonstance de -2 aux jets d'attaque. Se relever coûte 1 action avec le trait Mouvement (déclenche Frappe réactive).",
        "desc_en": "You are Off-Guard (-2 AC) and take a -2 circumstance penalty to attack rolls. Standing up costs 1 action with the Move trait (triggering Reactive Strike).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=88"
    },
    "clumsy": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Maladroit X (Clumsy)", "title_en": "Clumsy X", "en": "Clumsy",
        "desc": "Malus de statut de -X à tous les jets et Degrés de difficulté basés sur la Dextérité : Classe d'armure, Réflexes, attaques à distance ou Finesse, Acrobaties, Discrétion et Vol.",
        "desc_en": "-X status penalty to Dexterity-based checks and DCs: AC, Reflex saves, ranged and Finesse attacks, Acrobatics, Stealth, and Thievery.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=61"
    },
    "enfeebled": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Affaibli X (Enfeebled)", "title_en": "Enfeebled X", "en": "Enfeebled",
        "desc": "Malus de statut de -X aux jets et Degrés de difficulté basés sur la Force : attaques au corps à corps (Force), dégâts au corps à corps (Force) et Athlétisme.",
        "desc_en": "-X status penalty to Strength-based rolls and DCs: Strength melee attack rolls, Strength melee damage rolls, and Athletics checks.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=71"
    },
    "slowed": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Ralenti X (Slowed)", "title_en": "Slowed X", "en": "Slowed",
        "desc": "Au début de ton tour, tu gagnes X actions de moins que la normale (Ralenti 1 = 2 actions au lieu de 3). Extrêmement fort contre un boss solo !",
        "desc_en": "At the start of your turn, you regain X fewer actions than normal (Slowed 1 = 2 actions instead of 3). Extremely powerful against solo bosses!",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=92"
    },
    "stunned": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Étourdi X (Stunned)", "title_en": "Stunned X", "en": "Stunned",
        "desc": "Tu ne peux pas agir (ni utiliser de réactions) et perds X actions au début de ton tour (Étourdi 1 consomme 1 action puis disparaît).",
        "desc_en": "You can't act (or use reactions) and lose X actions at the start of your turn (Stunned 1 removes 1 action, then ends).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=93"
    },
    "dazzled": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Ébloui (Dazzled)", "title_en": "Dazzled", "en": "Dazzled",
        "desc": "Toutes les créatures et objets sont Masqués (Concealed) pour toi : tu dois réussir un test plat Degré de difficulté 5 avant de cibler quelqu'un, sinon ton attaque ou sort échoue.",
        "desc_en": "All creatures and objects are Concealed from you: you must succeed at a DC 5 flat check to target them, or your attack or spell misses automatically.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=65"
    },
    "blinded": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Aveuglé (Blinded)", "title_en": "Blinded", "en": "Blinded",
        "desc": "Tu ne vois plus rien : toutes les cibles sont Cachées (test plat Degré de difficulté 11 pour toucher), le terrain est difficile pour toi, et tu rates automatiquement les tests de Perception visuels.",
        "desc_en": "You can't see: all targets are Hidden from you (DC 11 flat check to target), all terrain is difficult terrain for you, and you automatically critically fail visual Perception checks.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=59"
    },
    "grabbed": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Empoigné (Grabbed)", "title_en": "Grabbed", "en": "Grabbed",
        "desc": "Tu es Immobilisé (ne peux plus te déplacer) et Pris par surprise (-2 à la Classe d'armure). Toute action avec le trait Manipulation exige un test plat Degré de difficulté 5 pour ne pas être perdue.",
        "desc_en": "You are Immobilized (cannot use Move actions) and Off-Guard (-2 AC). Any action with the Manipulate trait requires a DC 5 flat check or the action is lost.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=77"
    },
    "persistent": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Dégâts persistants (Persistent Damage)", "title_en": "Persistent Damage", "en": "Persistent Damage",
        "desc": "À la fin de chacun de tes tours, tu subis ces dégâts (par exemple 2d4 feu), puis tu fais un test plat Degré de difficulté 15 pour les stopper (Degré de difficulté 10 si un allié t'aide ou avec une méthode adaptée).",
        "desc_en": "At the end of each of your turns, take the listed damage (e.g. 2d4 fire), then roll a DC 15 flat check to end it (DC 10 with assisted recovery or an appropriate countermeasure).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=86"
    },
    "wounded": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Blessé X (Wounded)", "title_en": "Wounded X", "en": "Wounded",
        "desc": "Augmente de +1 chaque fois que tu reviens de 0 Point de vie. La prochaine fois que tu tombes à 0 Point de vie, ton état critique démarre plus gravement (+X). Se retire entièrement avec Soigner les blessures (Médecine) ou en remontant aux Points de vie maximum avec 10 minutes de repos.",
        "desc_en": "Increases by 1 each time you recover from 0 HP. If you drop to 0 HP again, your Dying value starts higher (+X). Removed completely by Treat Wounds (Medicine) or restoring to full HP and resting 10 minutes.",
        "local": "guide_nouveau_mj_pf2e.html#soins-mort", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=99"
    },
    "hidden": {
        "cat": "Condition", "cat_en": "Condition",
        "title": "Invisible / Caché (Hidden)", "title_en": "Invisible / Hidden", "en": "Hidden",
        "desc": "Les ennemis connaissent ta case mais ne te voient pas : ils sont Pris par surprise (-2 CA) face à tes attaques et doivent réussir un test plat Degré de difficulté 11 pour te cibler. Si tu es Invisible, tu es Caché ou Non détecté (Undetected) jusqu'à ce que l'ennemi te localise via Chercher [1].",
        "desc_en": "Enemies know your space but cannot see you: they are Off-Guard (-2 AC) against your attacks and must succeed at a DC 11 flat check to target you. While Invisible, you are Undetected until foes pinpoint you with Seek [1].",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=79"
    },

    # === TRAITS COURANTS / COMMON TRAITS ===
    "unique": {
        "cat": "Trait (Rareté)", "cat_en": "Trait (Rarity)",
        "title": "Unique", "title_en": "Unique", "en": "Unique",
        "desc": "Entité singulière dans le monde : DD de Recall Knowledge majoré de +10 selon la règle stricte (le MJ peut l'assouplir pour un boss narratif).",
        "desc_en": "One-of-a-kind entity or option in the world: Recall Knowledge DC increases by +10 under strict rules (the GM may soften this for story bosses).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=723"
    },
    "large": {
        "cat": "Trait (Taille)", "cat_en": "Trait (Size)",
        "title": "Grande (Large)", "title_en": "Large", "en": "Large",
        "desc": "Occupe un espace de 2×2 cases (10 ft × 10 ft) sur la grille tactique et dispose souvent d'une allonge de 10 pieds.",
        "desc_en": "Occupies a 2×2 square space (10 ft × 10 ft) on the tactical grid and typically has 10-foot melee reach.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2367"
    },
    "angel": {
        "cat": "Trait (Créature)", "cat_en": "Trait (Creature)",
        "title": "Ange (Angel)", "title_en": "Angel", "en": "Angel",
        "desc": "Messager céleste des plans supérieurs (Nirvana). Identifié via Religion ; porte presque toujours Céleste + Holy et Faiblesse Unholy.",
        "desc_en": "Celestial messenger from the upper planes (Nirvana). Identified with Religion; almost always Celestial + Holy with Weakness to Unholy.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=532"
    },
    "celestial": {
        "cat": "Trait (Créature)", "cat_en": "Trait (Creature)",
        "title": "Céleste (Celestial)", "title_en": "Celestial", "en": "Celestial",
        "desc": "Créature extraplanaire des plans bienveillants (Anges, Archons, Azatas). Identifiée avec Religion ; typiquement sanctifiée Holy.",
        "desc_en": "Extraplanar creature from benevolent planes (Angels, Archons, Azatas). Identified with Religion; typically sanctified Holy.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=552"
    },
    "holy": {
        "cat": "Trait (Sanctification)", "cat_en": "Trait (Sanctification)",
        "title": "Sacré (Holy)", "title_en": "Holy", "en": "Holy",
        "desc": "Sanctification Remaster : déclenche les faiblesses Holy des Fiélons (Démons, Daemons, Diables) et de nombreux Morts-vivants !",
        "desc_en": "Remaster sanctification: triggers Holy weaknesses on Fiends (Demons, Daemons, Devils) and many Undead!",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=517"
    },
    "unholy": {
        "cat": "Trait (Sanctification)", "cat_en": "Trait (Sanctification)",
        "title": "Impie (Unholy)", "title_en": "Unholy", "en": "Unholy",
        "desc": "Sanctification Remaster : déclenche les faiblesses Unholy des Célestes (comme le Solar !) et des Champions/Prêtres sacrés.",
        "desc_en": "Remaster sanctification: triggers Unholy weaknesses on Celestials and holy Champions/Clerics.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=521"
    },
    "fire": {
        "cat": "Trait (Élément)", "cat_en": "Trait (Element)",
        "title": "Feu (Fire)", "title_en": "Fire", "en": "Fire",
        "desc": "Effet infligeant des dégâts de feu ou manipulant les flammes. Déclenche les faiblesses/résistances au Feu (et la synergie Brûle tout ! / Aura incendiaire).",
        "desc_en": "Effect dealing fire damage or manipulating flames. Triggers Fire weaknesses/resistances (and synergies like Burn It! or Incendiary Aura).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=604"
    },
    "light": {
        "cat": "Trait (Magie)", "cat_en": "Trait (Magic)",
        "title": "Lumière (Light)", "title_en": "Light", "en": "Light",
        "desc": "Effet lumineux qui peut dissiper ou contrer les effets de Ténèbres (Darkness) de rang inférieur ou égal.",
        "desc_en": "Luminous effect that can counteract or suppress Darkness effects of equal or lower rank.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=640"
    },
    "concentrate": {
        "cat": "Trait (Action)", "cat_en": "Trait (Action)",
        "title": "Concentrer (Concentrate)", "title_en": "Concentrate", "en": "Concentrate",
        "desc": "Exige une attention mentale : impossible à utiliser en Rage (sauf exceptions comme Démoraliser/Chercher) et perturbé par Fasciné.",
        "desc_en": "Requires mental focus: cannot be used while Raging (unless an ability explicitly allows it, like Raging Intimidation) and restricted while Fascinated.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=561"
    },
    "manipulate": {
        "cat": "Trait (Action)", "cat_en": "Trait (Action)",
        "title": "Manipulation (Manipulate)", "title_en": "Manipulate", "en": "Manipulate",
        "desc": "Exige un geste physique : déclenche Frappe réactive (Reactive Strike) des ennemis à portée, et exige un test plat DD 5 si tu es Empoigné !",
        "desc_en": "Requires physical hand gestures: triggers Reactive Strike from enemies within reach, and requires a DC 5 flat check if you are Grabbed!",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=645"
    },
    "versatile": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Polyvalente (Versatile)", "title_en": "Versatile", "en": "Versatile",
        "desc": "Permet de choisir un second type de dégâts (ex. Versatile P = perforant au lieu de tranchant) à chaque attaque pour contourner les résistances.",
        "desc_en": "Lets you choose a secondary damage type (e.g. Versatile P = piercing instead of slashing) on each Strike to bypass resistances.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=724"
    },
    "agile": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Agile", "title_en": "Agile", "en": "Agile",
        "desc": "Réduit le malus d'attaques multiples (MAP) à -4 sur la 2e attaque et -8 sur la 3e+ (au lieu de -5 / -10) !",
        "desc_en": "Reduces Multiple Attack Penalty (MAP) to -4 on your 2nd attack and -8 on your 3rd+ (instead of -5 / -10)!",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=526"
    },
    "finesse": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Finesse", "title_en": "Finesse", "en": "Finesse",
        "desc": "Permet d'utiliser ta Dextérité à la place de ta Force sur le jet d'attaque (les dégâts restent basés sur la Force, sauf Roublard Voleur).",
        "desc_en": "Lets you use Dexterity instead of Strength on attack rolls (damage still uses Strength, except for Thief Rogues).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=602"
    },
    "backstabber": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Sournoise (Backstabber)", "title_en": "Backstabber", "en": "Backstabber",
        "desc": "Ajoute +1 dégât de précision (+2 avec une rune de puissance +3) lorsque la cible est Prise par surprise (Off-Guard).",
        "desc_en": "Adds +1 precision damage (+2 with a +3 weapon potency rune) whenever the target is Off-Guard.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=541"
    },
    "reach": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Allonge (Reach)", "title_en": "Reach", "en": "Reach",
        "desc": "Augmente ta portée de mêlée de +5 pieds (généralement 10 pieds / 3 m) : permet de frapper et déclencher Frappe réactive à distance sûre !",
        "desc_en": "Increases melee reach by +5 feet (typically 10 ft): lets you Strike and trigger Reactive Strike from a safer distance!",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=684"
    },
    "deadly": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Mortelle (Deadly)", "title_en": "Deadly", "en": "Deadly",
        "desc": "Sur un coup critique, ajoute un dé de dégâts supplémentaire (ex. Deadly d8 → +1d8 après doublement des dégâts normaux !).",
        "desc_en": "On a critical hit, adds an extra damage die (e.g. Deadly d8 → +1d8 added after doubling normal damage!).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=570"
    },
    "fatal": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Fatale (Fatal)", "title_en": "Fatal", "en": "Fatal",
        "desc": "Sur un coup critique, TOUS les dés d'arme passent au dé indiqué (ex. d6 → d10), puis on ajoute encore 1 dé bonus après doublement !",
        "desc_en": "On a critical hit, ALL weapon damage dice upgrade to the listed die size (e.g. d6 → d10), plus you add 1 extra die of that size after doubling!",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=597"
    },
    "two-hand": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Deux mains (Two-Hand)", "title_en": "Two-Hand", "en": "Two-Hand",
        "desc": "Arme utilisable à 1 main (avec bouclier) ou à 2 mains pour passer à un dé de dégâts supérieur (ex. Épée bâtarde d8 → d12).",
        "desc_en": "Can be wielded one-handed (with a shield or free hand) or two-handed to upgrade its damage die (e.g. Bastard Sword d8 → d12).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=718"
    },
    "sweep": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Balayage (Sweep)", "title_en": "Sweep", "en": "Sweep",
        "desc": "Bonus de circonstance de +1 au jet d'attaque si tu as déjà attaqué une autre créature différente pendant ce tour.",
        "desc_en": "+1 circumstance bonus to your attack roll if you already attempted to attack a different creature this turn.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=708"
    },
    "shove": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Bousculade (Shove)", "title_en": "Shove", "en": "Shove",
        "desc": "Permet d'utiliser l'action Pousser (Athlétisme) avec cette arme même sans main libre, en ajoutant son bonus d'objet.",
        "desc_en": "Lets you use the Shove Athletics maneuver with this weapon without needing a free hand, adding the weapon's item bonus.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=693"
    },
    "trip": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Croc-en-jambe (Trip)", "title_en": "Trip", "en": "Trip",
        "desc": "Permet de faire un Croc-en-jambe (Athlétisme) avec cette arme sans main libre (et à 10 ft si l'arme a Allonge !).",
        "desc_en": "Lets you use the Trip Athletics maneuver with this weapon without a free hand (and at 10-ft reach if the weapon has Reach!), adding its item bonus.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=716"
    },
    "parry": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Parade (Parry)", "title_en": "Parry", "en": "Parry",
        "desc": "Action [1] : positionne l'arme défensivement pour gagner +1 circonstance à la CA jusqu'au début de ton prochain tour.",
        "desc_en": "[1] action: position the weapon defensively to gain a +1 circumstance bonus to AC until the start of your next turn.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=667"
    },
    "forceful": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Puissante (Forceful)", "title_en": "Forceful", "en": "Forceful",
        "desc": "Ajoute +1 dégât de circonstance par dé d'arme sur la 2e attaque du tour, et +2 par dé sur la 3e+ attaque.",
        "desc_en": "Adds +1 circumstance damage per weapon damage die on your 2nd attack this turn, and +2 per die on your 3rd+ attack.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=611"
    },
    "unarmed": {
        "cat": "Trait (Attaque)", "cat_en": "Trait (Attack)",
        "title": "Mains nues (Unarmed)", "title_en": "Unarmed", "en": "Unarmed",
        "desc": "Attaque naturelle (mâchoires, poings, griffes) qui ne nécessite pas d'arme tenue et ne peut pas être désarmée.",
        "desc_en": "Natural body attack (jaws, fists, claws) that requires no held weapon and cannot be disarmed.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=719"
    },
    "splash": {
        "cat": "Trait (Alchimie)", "cat_en": "Trait (Alchemy)",
        "title": "Éclaboussure (Splash)", "title_en": "Splash", "en": "Splash",
        "desc": "Inflige des dégâts de zone à la cible ET toutes les créatures adjacentes (même sur un échec normal !). Le Bombardier peut restreindre à la cible seule.",
        "desc_en": "Deals area damage to the target AND all adjacent creatures (even on a regular miss!). Bomber Alchemists can restrict splash to the primary target only.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=699"
    },
    "alchemical": {
        "cat": "Trait (Objet)", "cat_en": "Trait (Item)",
        "title": "Alchimique (Alchemical)", "title_en": "Alchemical", "en": "Alchemical",
        "desc": "Objet non magique créé par chimie/alchimie (bombes, élixirs, mutagènes, poisons) : fonctionne même dans une zone d'antimagie.",
        "desc_en": "Non-magical item crafted through alchemy (bombs, elixirs, mutagens, poisons): works even inside antimagic fields.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=528"
    },
    "focus": {
        "cat": "Trait (Magie)", "cat_en": "Trait (Magic)",
        "title": "Sort focalisé (Focus)", "title_en": "Focus Spell", "en": "Focus",
        "desc": "Sort spécial coûtant 1 Point de Focalisation (rechargé en 10 min de Refocalisation entre deux combats) et automatiquement intensifié à moitié du niveau arrondi au supérieur.",
        "desc_en": "Special spell costing 1 Focus Point (recharged via 10 minutes of Refocusing between fights) and automatically heightened to half your level rounded up.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=608"
    },
    "divine": {
        "cat": "Trait (Tradition)", "cat_en": "Trait (Tradition)",
        "title": "Divine", "title_en": "Divine", "en": "Divine",
        "desc": "Magie issue des dieux et des plans extérieurs : reine des soins, protections, bénédictions et dégâts sanctifiés (Holy/Unholy).",
        "desc_en": "Magic drawn from deities and outer planes: excels at healing, buffs, wards, and sanctified spirit damage (Holy/Unholy).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=579"
    },
    "arcane": {
        "cat": "Trait (Tradition)", "cat_en": "Trait (Tradition)",
        "title": "Arcanique (Arcane)", "title_en": "Arcane", "en": "Arcane",
        "desc": "Magie savante et polyvalente : excelle en dégâts de zone, contrôle du terrain, buffs et utilitaires (mais quasiment aucun soin).",
        "desc_en": "Scholarly, ultra-versatile magic: excels at area damage, battlefield control, buffs, and utility (with virtually no healing).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=534"
    },
    "occult": {
        "cat": "Trait (Tradition)", "cat_en": "Trait (Tradition)",
        "title": "Occulte (Occult)", "title_en": "Occult", "en": "Occult",
        "desc": "Magie de l'esprit, du son et du mystère : reine des buffs/debuffs mentaux, illusions, peurs et sorts de soutien.",
        "desc_en": "Magic of mind, sound, and mystery: excels at buffs, mental debuffs, illusions, fear effects, and party support.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=662"
    },
    "primal": {
        "cat": "Trait (Tradition)", "cat_en": "Trait (Tradition)",
        "title": "Primale (Primal)", "title_en": "Primal", "en": "Primal",
        "desc": "Magie de la nature et des éléments : combine gros dégâts élémentaires, contrôle de terrain et accès à Guérison (Heal).",
        "desc_en": "Magic of nature and the elements: blends heavy elemental blasting, terrain control, and full access to Heal.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=676"
    },
    "spirit": {
        "cat": "Trait (Dégâts)", "cat_en": "Trait (Damage)",
        "title": "Esprit (Spirit)", "title_en": "Spirit", "en": "Spirit",
        "desc": "Dégâts Remaster touchant directement l'âme/l'essence spirituelle (remplace les anciens dégâts d'alignement) : touche les créatures incorporelles !",
        "desc_en": "Remaster damage striking the soul directly (replaces legacy alignment damage): fully affects incorporeal creatures!",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=737"
    },
    "impulse": {
        "cat": "Trait (Kinétiste)", "cat_en": "Trait (Kineticist)",
        "title": "Impulsion (Impulse)", "title_en": "Impulse", "en": "Impulse",
        "desc": "Capacité élémentaire à volonté du Kinétiste (ne coûte aucun emplacement de sort) ; porte le trait Concentration.",
        "desc_en": "At-will elemental Kineticist ability (costs no spell slots); carries the Concentrate trait and scales with your Kineticist class DC.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=502"
    },
    "overflow": {
        "cat": "Trait (Kinétiste)", "cat_en": "Trait (Kineticist)",
        "title": "Débordement (Overflow)", "title_en": "Overflow", "en": "Overflow",
        "desc": "Impulsion très puissante qui éteint ton Aura cinétique après usage : il faudra utiliser Canaliser les éléments [1] pour la rallumer.",
        "desc_en": "High-impact Kineticist impulse that extinguishes your Kinetic Aura after use: spend Channel Elements [1] to reactivate it.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=505"
    },
    "goblin": {
        "cat": "Trait (Ascendance)", "cat_en": "Trait (Ancestry)",
        "title": "Gobelin (Goblin)", "title_en": "Goblin", "en": "Goblin",
        "desc": "Élément lié à la culture ou biologie gobeline (armes, dons ou capacités accessibles aux Gobelins).",
        "desc_en": "Item, weapon, feat, or ability tied to Goblin ancestry and culture.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=617"
    },
    "combination": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Combinée (Combination)", "title_en": "Combination", "en": "Combination",
        "desc": "Arme disposant d'un mode mêlée et d'un mode distance (1 action [1] pour basculer entre les deux formes).",
        "desc_en": "Weapon with both a melee form and a ranged form (spend 1 Interact action [1] to switch modes).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=417"
    },
    "thrown": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Lancer (Thrown)", "title_en": "Thrown", "en": "Thrown",
        "desc": "Arme de mêlée qui peut être lancée à distance (attaque Dextérité, mais garde ton modificateur de Force aux dégâts !).",
        "desc_en": "Melee weapon that can be hurled as a ranged Strike (uses Dexterity to hit, but still adds full Strength to damage!).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=711"
    },
    "propulsive": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Propulsive", "title_en": "Propulsive", "en": "Propulsive",
        "desc": "Ajoute la moitié de ton modificateur de Force (arrondi à l'inférieur) aux dégâts de cette arme à distance (ex. arcs longs/courts).",
        "desc_en": "Adds half your Strength modifier (rounded down) to damage rolls with this ranged weapon (e.g. composite bows).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=677"
    },
    "concussive": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Commotion (Concussive)", "title_en": "Concussive", "en": "Concussive",
        "desc": "Applique automatiquement la résistance ou faiblesse la plus avantageuse pour l'attaquant entre Perforant et Contondant.",
        "desc_en": "Automatically uses whichever resistance or weakness is more favorable to the attacker between Piercing and Bludgeoning.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=401"
    },
    "nonlethal": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Non létal (Nonlethal)", "title_en": "Nonlethal", "en": "Nonlethal",
        "desc": "Met la cible inconsciente à 0 PV au lieu de la tuer (tu peux choisir d'infliger des dégâts létaux avec un malus de -2 à l'attaque).",
        "desc_en": "Knocks the target unconscious at 0 HP instead of killing them (you can opt for lethal damage at a -2 attack penalty).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=661"
    },
    "free-hand": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Main libre (Free-Hand)", "title_en": "Free-Hand", "en": "Free-Hand",
        "desc": "L'arme laisse ta main libre pour tenir un objet, lancer un sort, utiliser Médecine ou Empoigner (tant que tu n'attaques pas avec en même temps).",
        "desc_en": "Leaves your hand free to hold items, cast spells, use Medicine, or Grapple (as long as you aren't attacking with the weapon simultaneously).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=613"
    },
    "unstable": {
        "cat": "Trait (Inventeur)", "cat_en": "Trait (Inventor)",
        "title": "Instable (Unstable)", "title_en": "Unstable", "en": "Unstable",
        "desc": "Action puissante d'Inventeur : après usage, lance un test plat DD 15 ; en cas d'échec, tes fonctions instables surchauffent jusqu'à 10 min de réparation.",
        "desc_en": "High-power Inventor action: after using it, roll a DC 15 flat check; on a failure, your innovation overheats until you spend 10 minutes retuning it.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=416"
    },
    "modular": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Modulaire (Modular)", "title_en": "Modular", "en": "Modular",
        "desc": "Action [1] pour changer la configuration de l'arme et basculer entre plusieurs types de dégâts (contondant, perforant, tranchant).",
        "desc_en": "Spend 1 Interact action [1] to reconfigure the weapon and switch between multiple damage types (bludgeoning, piercing, slashing).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=653"
    },
    "volley": {
        "cat": "Trait (Arme)", "cat_en": "Trait (Weapon)",
        "title": "Volée (Volley)", "title_en": "Volley", "en": "Volley",
        "desc": "Arme longue portée (ex. Arc long) subissant un malus de -2 aux attaques contre des cibles trop proches (dans la distance indiquée, ex. ≤ 30 ft).",
        "desc_en": "Long-range weapon (e.g. Longbow) that takes a -2 penalty to attacks against targets within the listed close range (e.g. ≤ 30 ft).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=730"
    },
    "mental": {
        "cat": "Trait (Effet)", "cat_en": "Trait (Effect)",
        "title": "Mental", "title_en": "Mental", "en": "Mental",
        "desc": "Affecte l'esprit de la cible : sans effet contre les créatures Dénuées d'esprit (Mindless) comme de nombreux squelettes, zombies ou automates.",
        "desc_en": "Targets the creature's mind: has no effect against Mindless creatures such as many skeletons, zombies, oozes, or constructs.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=647"
    },
    "healing": {
        "cat": "Trait (Magie)", "cat_en": "Trait (Magic)",
        "title": "Guérison (Healing)", "title_en": "Healing", "en": "Healing",
        "desc": "Restaure des Points de Vie ou soigne une affliction.",
        "desc_en": "Restores Hit Points or cures an affliction or condition.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=623"
    },
    "cold": {
        "cat": "Trait (Élément)", "cat_en": "Trait (Element)",
        "title": "Froid (Cold)", "title_en": "Cold", "en": "Cold",
        "desc": "Inflige des dégâts de froid / glace ; déclenche les faiblesses et résistances au Froid.",
        "desc_en": "Deals cold / frost damage; triggers Cold weaknesses and resistances.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=555"
    },
    "acid": {
        "cat": "Trait (Élément)", "cat_en": "Trait (Element)",
        "title": "Acide (Acid)", "title_en": "Acid", "en": "Acid",
        "desc": "Inflige des dégâts d'acide corrosif ; déclenche les faiblesses et résistances à l'Acide.",
        "desc_en": "Deals corrosive acid damage; triggers Acid weaknesses and resistances.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=524"
    },
    "electricity": {
        "cat": "Trait (Élément)", "cat_en": "Trait (Element)",
        "title": "Électricité (Electricity)", "title_en": "Electricity", "en": "Electricity",
        "desc": "Inflige des dégâts électriques / foudre ; déclenche les faiblesses et résistances à l'Électricité.",
        "desc_en": "Deals electrical / lightning damage; triggers Electricity weaknesses and resistances.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=586"
    },
    "sonic": {
        "cat": "Trait (Élément)", "cat_en": "Trait (Element)",
        "title": "Son (Sonic)", "title_en": "Sonic", "en": "Sonic",
        "desc": "Inflige des dégâts soniques (très rarement résistés dans le Bestiaire !).",
        "desc_en": "Deals sonic / thunder damage (one of the rarest damage types to be resisted in the Bestiary!).",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=697"
    },
    "void": {
        "cat": "Trait (Énergie)", "cat_en": "Trait (Energy)",
        "title": "Vide (Void)", "title_en": "Void", "en": "Void",
        "desc": "Ex-Énergie négative (Remaster) : blesse les vivants (et déclenche la faiblesse Vide de certains célestes/créatures), soigne souvent les morts-vivants.",
        "desc_en": "Formerly Negative energy (Remaster): harms living creatures (and triggers Void weaknesses) while often healing Undead.",
        "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=510"
    },
}

# Shared CSS & JS snippet for clickable references + instant bilingual popup modal
REF_MODAL_CSS = """
.ref-link{cursor:pointer; text-decoration:underline dotted; text-underline-offset:3px; transition:.12s}
.ref-link:hover{color:var(--gold-bright) !important; text-decoration-style:solid}
.ref-clickable{cursor:pointer; transition:transform .12s, border-color .12s}
.ref-clickable:hover{transform:translateY(-1px); border-color:var(--gold) !important}
.ref-modal-bg{
  position:fixed; inset:0; z-index:90; background:rgba(0,0,0,.62); backdrop-filter:blur(3px);
  display:none; align-items:center; justify-content:center; padding:16px;
}
.ref-modal-bg.open{display:flex}
.ref-modal{
  background:var(--card); color:var(--ink); border:1px solid var(--gold-border);
  border-radius:16px; max-width:520px; width:100%; padding:18px 20px; box-shadow:0 20px 50px rgba(0,0,0,.45);
}
.ref-modal-head{display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px}
.ref-modal-cat{font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:.05em; color:var(--gold-bright)}
.ref-modal-title{margin:2px 0 0; font-family:Cinzel,Georgia,serif; font-size:1.25rem; color:var(--ink-strong)}
.ref-modal-desc{font-size:13.5px; color:var(--ink-soft); line-height:1.58; margin:10px 0 14px}
.ref-modal-links{display:flex; flex-wrap:wrap; gap:8px; justify-content:flex-end; border-top:1px solid var(--border); padding-top:12px}
"""

def build_ref_modal_js(root_prefix):
    """Return JS helper snippet registering openRef(keyOrLabel) and modal delegation."""
    return f"""
  const ROOT_PREFIX = {root_prefix!r};
  const REF_ALIASES = {{
    "for":"str","force":"str","str":"str","strength":"str",
    "dex":"dex","dextérité":"dex","dexterity":"dex",
    "con":"con","constitution":"con",
    "int":"int","intelligence":"int",
    "sag":"wis","sagesse":"wis","wis":"wis","wisdom":"wis",
    "cha":"cha","charisme":"cha","charisma":"cha",
    "vigueur":"fort","fortitude":"fort","vig":"fort","fort":"fort",
    "réflexes":"ref","reflex":"ref","réf":"ref","ref":"ref",
    "volonté":"will","will":"will","vol":"will",
    "perception":"perception","perc":"perception","perc.":"perception",
    "acrobaties":"acrobatics","acrobatics":"acrobatics",
    "arcanes":"arcana","arcana":"arcana",
    "artisanat":"crafting","crafting":"crafting",
    "athlétisme":"athletics","athletics":"athletics",
    "diplomatie":"diplomacy","diplomacy":"diplomacy",
    "discrétion":"stealth","stealth":"stealth",
    "duperie":"deception","deception":"deception",
    "intimidation":"intimidation",
    "médecine":"medicine","medicine":"medicine",
    "nature":"nature",
    "occultisme":"occultism","occultism":"occultism",
    "religion":"religion",
    "représentation":"performance","performance":"performance",
    "société":"society","society":"society",
    "survie":"survival","survival":"survival",
    "vol (comp)":"thievery","thievery":"thievery",
    "grande":"large","ange":"angel","céleste":"celestial","feu":"fire","lumière":"light",
    "concentrer":"concentrate","concentration":"concentrate","manipulation":"manipulate",
    "ébloui":"dazzled","aveuglé":"blinded","maladroit":"clumsy","affaibli":"enfeebled",
    "ralenti":"slowed","étourdi":"stunned","effrayé":"frightened","à terre":"prone",
    "pris par surprise":"off-guard","flat-footed":"off-guard","off guard":"off-guard",
    "empoigné":"grabbed","blessé":"wounded","dégâts persistants":"persistent","persistent damage":"persistent",
    "invisible":"hidden","caché":"hidden","invisible / caché":"hidden","invisible / hidden":"hidden",
    "sacré":"holy","impie":"unholy","vide":"void","esprit":"spirit","froid":"cold","acide":"acid",
    "électricité":"electricity","son":"sonic","polyvalente":"versatile","allonge":"reach","mortelle":"deadly",
    "fatale":"fatal","deux mains":"two-hand","two hand":"two-hand","main libre":"free-hand","free hand":"free-hand",
    "balayage":"sweep","bousculade":"shove","croc-en-jambe":"trip","parade":"parry","puissante":"forceful",
    "mains nues":"unarmed","éclaboussure":"splash","alchimique":"alchemical","guérison":"healing",
    "arcanique":"arcane","occulte":"occult","primale":"primal","lancer":"thrown","gobelin":"goblin",
    "combinée":"combination","commotion":"concussive","non létal":"nonlethal","instable":"unstable",
    "modulaire":"modular","volée":"volley","impulsion":"impulse","débordement":"overflow"
  }};

  function ensureRefModal() {{
    let bg = document.getElementById("refModalBg");
    if (bg) return bg;
    bg = document.createElement("div");
    bg.id = "refModalBg";
    bg.className = "ref-modal-bg no-print";
    bg.innerHTML = '<div class="ref-modal" role="dialog" aria-modal="true"><div class="ref-modal-head"><div><div class="ref-modal-cat" id="refModalCat"></div><h3 class="ref-modal-title" id="refModalTitle"></h3></div><button type="button" class="btn btn-xs" id="refModalClose" aria-label="Fermer">✕</button></div><p class="ref-modal-desc" id="refModalDesc"></p><div class="ref-modal-links" id="refModalLinks"></div></div>';
    document.body.appendChild(bg);
    bg.addEventListener("click", e => {{ if (e.target === bg) bg.classList.remove("open"); }});
    bg.querySelector("#refModalClose").addEventListener("click", () => bg.classList.remove("open"));
    document.addEventListener("keydown", e => {{ if (e.key === "Escape") bg.classList.remove("open"); }});
    return bg;
  }}

  function openRef(rawKey) {{
    const raw = String(rawKey || "").trim();
    if (!raw) return;
    const isEn = (document.documentElement.getAttribute("data-lang") || document.documentElement.lang || (function(){{ try {{ return localStorage.getItem("pf2e-lang"); }} catch(e){{ return "fr"; }} }})()) === "en";
    const low = raw.toLowerCase();
    const firstWord = low.split(/[\\s(\\[]/)[0];
    const twoWords = low.split(/[\\s(\\[]/).slice(0, 2).join(" ");
    const resolvedKey =
      (REF[low] && low) ||
      (REF_ALIASES[low] && REF_ALIASES[low]) ||
      (REF[twoWords] && twoWords) ||
      (REF_ALIASES[twoWords] && REF_ALIASES[twoWords]) ||
      (REF[firstWord] && firstWord) ||
      (REF_ALIASES[firstWord] && REF_ALIASES[firstWord]) ||
      null;

    const entry = resolvedKey ? REF[resolvedKey] : {{
      cat: "Référence PF2e",
      cat_en: "PF2e Reference",
      title: raw,
      title_en: raw,
      en: raw,
      desc: "Consulte la définition officielle dans le Guide des 561 Traits ou sur Archives of Nethys pour les règles détaillées.",
      desc_en: "Check the official definition in the 561 Traits Guide or on Archives of Nethys for detailed rules.",
      local: "guide_traits_pf2e.html",
      aon: "https://2e.aonprd.com/Search.aspx?q=" + encodeURIComponent(raw)
    }};

    const bg = ensureRefModal();
    bg.querySelector("#refModalClose").setAttribute("aria-label", isEn ? "Close" : "Fermer");
    bg.querySelector("#refModalCat").textContent = isEn ? (entry.cat_en || entry.cat || "PF2e Reference") : (entry.cat || "Référence PF2e");
    bg.querySelector("#refModalTitle").textContent = isEn ? (entry.title_en || entry.en || entry.title || raw) : (entry.title || raw);
    bg.querySelector("#refModalDesc").textContent = isEn ? (entry.desc_en || entry.desc || "") : (entry.desc || "");
    const links = [];
    if (entry.local) {{
      const localLabel = isEn
        ? (entry.local.includes("traits") ? "📖 561 Traits Guide ↗"
          : entry.local.includes("skills") ? "📖 Skills (Encyclopedia) ↗"
          : entry.local.includes("conditions") ? "📖 Conditions (Encyclopedia) ↗"
          : entry.local.includes("dictionnaire") ? "📖 GM Dictionary ↗"
          : "📖 New GM Guide ↗")
        : (entry.local.includes("traits") ? "📖 Guide des 561 Traits ↗"
          : entry.local.includes("skills") ? "📖 Compétences (Encyclopédie) ↗"
          : entry.local.includes("conditions") ? "📖 Conditions (Encyclopédie) ↗"
          : entry.local.includes("dictionnaire") ? "📖 Dictionnaire du Maître du Jeu ↗"
          : "📖 Guide du Maître du Jeu ↗");
      links.push('<a class="btn btn-gold" href="' + ROOT_PREFIX + entry.local + '" target="_blank" rel="noopener">' + localLabel + '</a>');
    }}
    links.push('<a class="btn" href="' + ROOT_PREFIX + 'dictionnaire_mj_pf2e.html" target="_blank" rel="noopener">' + (isEn ? 'GM Dictionary ↗' : 'Dictionnaire du Maître du Jeu ↗') + '</a>');
    if (entry.aon) {{
      links.push('<a class="btn" href="' + entry.aon + '" target="_blank" rel="noopener">Archives of Nethys ↗</a>');
    }}
    bg.querySelector("#refModalLinks").innerHTML = links.join("");
    bg.classList.add("open");
  }}

  document.addEventListener("click", e => {{
    const el = e.target.closest("[data-ref]");
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    openRef(el.getAttribute("data-ref"));
  }});
"""
