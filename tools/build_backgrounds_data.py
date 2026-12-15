#!/usr/bin/env python3
"""
Generate data/backgrounds_data.js from authoritative Archives of Nethys PF2e Remaster JSON dumps.
Covers all 166 unique Rulebooks Backgrounds (Player Core, Player Core 2, Guns & Gears Remastered,
Secrets of Magic, Battlecry!, Rage of Elements, Book of the Dead, Feybound, Dark Archive Remastered,
Beginner Box) with verified boosts, skills, lore, feats, rare special abilities, FR/EN names & lore.
"""
import json
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = os.path.join(BASE, "data", "backgrounds_data.js")

ATTR_MAP = {
    "Strength": "STR",
    "Dexterity": "DEX",
    "Constitution": "CON",
    "Intelligence": "INT",
    "Wisdom": "WIS",
    "Charisma": "CHA",
}

ATTR_FR = {
    "STR": "FOR",
    "DEX": "DEX",
    "CON": "CON",
    "INT": "INT",
    "WIS": "SAG",
    "CHA": "CHA",
}

SKILL_FR = {
    "Acrobatics": "Acrobaties",
    "Arcana": "Arcanes",
    "Athletics": "Athlétisme",
    "Crafting": "Artisanat",
    "Deception": "Duperie",
    "Diplomacy": "Diplomatie",
    "Intimidation": "Intimidation",
    "Medicine": "Médecine",
    "Nature": "Nature",
    "Occultism": "Occultisme",
    "Performance": "Représentation",
    "Religion": "Religion",
    "Society": "Société",
    "Stealth": "Discrétion",
    "Survival": "Survie",
    "Thievery": "Larcin",
}

FEAT_FR = {
    "Alchemical Crafting": "Artisanat alchimique",
    "Armor Assist": "Aide à l'armure",
    "Assurance": "Assurance",
    "Bargain Hunter": "Chasseur de bonnes affaires",
    "Battle Medicine": "Médecine de bataille",
    "Breath Control": "Contrôle de la respiration",
    "Cat Fall": "Chute féline",
    "Charming Liar": "Menteur charmant",
    "Concealing Legerdemain": "Escamotage discret",
    "Courtly Graces": "Grâces de la cour",
    "Crafter's Appraisal": "Estimation d'artisan",
    "Deceptive Worship": "Culte trompeur",
    "Diehard": "Dur à cuire",
    "Dirty Trick": "Coup bas",
    "Dubious Knowledge": "Savoir douteux",
    "Experienced Professional": "Professionnel aguerri",
    "Experienced Smuggler": "Contrebandier aguerri",
    "Experienced Tracker": "Pisteur aguerri",
    "Express Rider": "Cavalier express",
    "Eye for Numbers": "Œil pour les chiffres",
    "Fascinating Performance": "Représentation fascinante",
    "Forager": "Glaneur",
    "Forensic Acumen": "Perspicacité légiste",
    "Glean Contents": "Lecture rapide",
    "Group Coercion": "Contrainte de groupe",
    "Group Impression": "Impression de groupe",
    "Hefty Hauler": "Porteur robuste",
    "Hobnobber": "Mondain",
    "Impressive Performance": "Représentation impressionnante",
    "Improvise Tool": "Outil improvisé",
    "Inoculation": "Inoculation",
    "Intimidating Glare": "Regard intimidant",
    "Lengthy Diversion": "Diversion prolongée",
    "Lie to Me": "Mentez-moi",
    "Multilingual": "Polyglotte",
    "Natural Medicine": "Médecine naturelle",
    "No Cause for Alarm": "Pas de panique",
    "Oddity Identification": "Identification d'étrangetés",
    "Pickpocket": "Pickpocket",
    "Pilgrim's Token": "Gage du pèlerin",
    "Quick Coercion": "Contrainte rapide",
    "Quick Identification": "Identification rapide",
    "Quick Jump": "Saut rapide",
    "Quick Repair": "Réparation rapide",
    "Read Lips": "Lecture sur les lèvres",
    "Recognize Spell": "Reconnaissance de sort",
    "Risky Surgery": "Chirurgie risquée",
    "Root Magic": "Magie des racines",
    "Schooled in Secrets": "Initié aux secrets",
    "Seasoned": "Cordon-bleu",
    "Specialty Crafting": "Spécialité d'artisanat",
    "Steady Balance": "Équilibre parfait",
    "Streetwise": "Débrouillard",
    "Student of the Canon": "Étudiant du canon",
    "Subtle Theft": "Vol discret",
    "Survey Wildlife": "Observation de la faune",
    "Terrain Expertise": "Expertise de terrain",
    "Terrain Stalker": "Traqueur de terrain",
    "Train Animal": "Dressage animal",
    "Trick Magic Item": "Tromper un objet magique",
    "Underwater Marauder": "Maraudeur aquatique",
    "Virtuosic Performer": "Artiste virtuose",
    "Additional Lore": "Connaissance supplémentaire",
}

# Idiomatic French titles for all 166 Rulebooks backgrounds
BG_NAME_FR = {
    "Academy Dropout": "Étudiant en rupture d'académie",
    "Acolyte": "Acolyte",
    "Acrobat": "Acrobate",
    "Aeronaut": "Aéronaute",
    "Alkenstar Outlaw": "Hors-la-loi d'Alkenstar",
    "Alkenstar Sojourner": "Voyageur d'Alkenstar",
    "Alloysmith": "Forgeron d'alliages",
    "Amnesiac": "Amnésique",
    "Animal Whisperer": "Murmureur animal",
    "Anti-Magical": "Anti-magie",
    "Anti-Tech Activist": "Militant anti-technologie",
    "Arcane Revolutionary": "Révolutionnaire arcanique",
    "Artisan": "Artisan",
    "Artist": "Artiste",
    "Astrologer": "Astrologue",
    "Back-Alley Doctor": "Médecin de ruelle",
    "Bandit": "Bandit",
    "Barber": "Barbier-chirurgien",
    "Barkeep": "Tavernier",
    "Barrister": "Avocat",
    "Battle Mechanic": "Mécanicien de combat",
    "Battlefield Scrounger": "Pilleur de champ de bataille",
    "Blessed": "Béni",
    "Bookkeeper": "Comptable",
    "Borderborn": "Né de la Frontière",
    "Bounty Hunter": "Chasseur de primes",
    "Cannoneer": "Canonnier",
    "Charlatan": "Charlatan",
    "Child of the Twin Village": "Enfant du village jumeau",
    "Chosen One": "Élu",
    "Circuit Judge": "Juge itinérant",
    "Clockfighter": "Combattant mécanique",
    "Clockwork Researcher": "Chercheur en mécanismes",
    "Codebreaker": "Décrypteur",
    "Combat Carpenter": "Charpentier de combat",
    "Combat Chaplain": "Aumônier de combat",
    "Concordance Researcher": "Chercheur de la Concordance",
    "Concordance Scout": "Éclaireur de la Concordance",
    "Conscript": "Conscrit",
    "Cook": "Cuisinier",
    "Courier": "Courrier",
    "Criminal": "Criminel",
    "Crystal Healer": "Guérisseur cristallin",
    "Cultist": "Cultiste",
    "Curandero": "Guérisseur traditionnel (Curandero)",
    "Cursed": "Maudit",
    "Deckhand": "Matelot de pont",
    "Deep-Sea Diver": "Plongeur abyssal",
    "Dendrologist": "Dendrologue",
    "Deputy": "Adjoint du shérif",
    "Detective": "Détective",
    "Discarded Duplicate": "Double rejeté",
    "Disciple of the Gear": "Disciple de l'Engrenage",
    "Driver": "Conducteur / Pilote",
    "Eidolon Contact": "Contact d'éidolon",
    "Elementally Infused": "Imprégné d'élément",
    "Emissary": "Émissaire",
    "Empty Whispers": "Murmures du Vide",
    "Energy Scarred": "Cicatrisé d'énergie",
    "Entertainer": "Artiste de spectacle",
    "False Medium": "Faux médium",
    "Farmhand": "Ouvrier agricole",
    "Farmsteader": "Colon fermier",
    "Feral Child": "Enfant sauvage",
    "Feybound": "Lié aux Fées",
    "Field Medic": "Médecin de terrain",
    "Fire Warden": "Gardien du feu",
    "Fireworks Performer": "Artificier de spectacle",
    "Fortune Teller": "Diseur de bonne aventure",
    "Gambler": "Joueur",
    "Genie-Blessed": "Béni par un génie",
    "Gladiator": "Gladiateur",
    "Goldhand Arms Dealer": "Marchand d'armes Main-d'Or",
    "Grave Robber": "Pilleur de tombes",
    "Green Touched": "Touché par la Verdure",
    "Guard": "Garde",
    "Gunsmith": "Armurier à poudre",
    "Haunted": "Hanté",
    "Haunted Citizen": "Citoyen hanté",
    "Herbalist": "Herboriste",
    "Hermit": "Ermite",
    "Hired Killer": "Tueur à gages",
    "Hounded Thief": "Voleur traqué",
    "Hunter": "Chasseur",
    "Insurgent": "Insurgé",
    "Junk Collector": "Collectionneur de ferraille",
    "Junker": "Ferrailleur",
    "Laborer": "Ouvrier",
    "Legacy of the Hammer": "Héritage du Marteau",
    "Lost Performer": "Artiste égaré",
    "Magical Experiment": "Expérience magique",
    "Magical Merchant": "Marchand d'objets magiques",
    "Magical Misfit": "Marginal magique",
    "Martial Disciple": "Disciple martial",
    "Martial Musician": "Musicien militaire",
    "Mechanic": "Mécanicien",
    "Mechanical Symbiosis": "Symbiose mécanique",
    "Medicinal Clocksmith": "Horloger médical",
    "Merchant": "Marchand",
    "Miner": "Mineur",
    "Musical Prodigy": "Prodige musical",
    "Mystic Tutor": "Tuteur mystique",
    "Necromancer's Apprentice": "Apprenti nécromancien",
    "Night Watch": "Garde de nuit",
    "Noble": "Noble",
    "Nomad": "Nomade",
    "Occult Librarian": "Bibliothécaire occulte",
    "Otherworldly Mission": "Mission d'un autre monde",
    "Outrider": "Éclaireur monté",
    "Pilgrim": "Pèlerin",
    "Plague Doctor": "Médecin de peste",
    "Planar Migrant": "Migrant planaire",
    "Plant Whisperer": "Murmureur végétal",
    "Press-Ganged (G&G)": "Enrôlé de force",
    "Printer": "Imprimeur",
    "Prisoner": "Prisonnier",
    "Pyre Tender": "Gardien du bûcher",
    "Quartermaster": "Quartier-maître",
    "Raised by Belief": "Élevé dans la foi",
    "Reborn Soul": "Âme réincarnée",
    "Refugee": "Réfugié",
    "Report Runner": "Estafette",
    "Returned": "Revenu d'entre les morts",
    "Revenant": "Revenant",
    "Root Worker": "Guérisseur de racines",
    "Royalty": "Sang royal",
    "Saboteur": "Saboteur",
    "Sailor": "Marin",
    "Saloon Entertainer": "Artiste de saloon",
    "Saved by Clockwork": "Sauvé par la mécanique",
    "Scavenger": "Récupérateur",
    "Scholar": "Érudit",
    "Scion of Slayers": "Héritier de chasseurs de monstres",
    "Scout": "Éclaireur",
    "Seer of the Dead": "Voyant des morts",
    "Servant": "Serviteur",
    "Sheriff": "Shérif",
    "Sky Rider": "Cavalier du ciel",
    "Song of the Deep": "Chant des profondeurs",
    "Spotter": "Observateur d'artillerie",
    "Squire": "Écuyer",
    "Star-Browed": "Front étoilé",
    "Street Preacher": "Prêcheur de rue",
    "Street Urchin": "Gamin des rues",
    "Student of Magic": "Étudiant en magie",
    "Surge Investigator": "Enquêteur de surges magiques",
    "Tall Tale": "Légende vivante",
    "Tax Collector": "Collecteur d'impôts",
    "Teacher": "Enseignant",
    "Tech-Reliant": "Dépendant de la technologie",
    "The Godchild": "L'Enfant-Dieu",
    "The Hunted": "Le Traqué",
    "The Returned": "Le Revenant du Premier Monde",
    "Time Traveler": "Voyageur temporel",
    "Tinker": "Bricoleur",
    "Tomb Born": "Né dans un tombeau",
    "Toymaker": "Fabricant de jouets",
    "Undertaker": "Croque-mort",
    "Veteran": "Vétéran",
    "Wandering Preacher": "Prêcheur errant",
    "War Orphan": "Orphelin de guerre",
    "Ward": "Pupille",
    "Warrior": "Guerrier",
    "Waste Walker": "Marcheur des Désolations",
    "Willing Host": "Hôte volontaire",
    "Wished Alive": "Né d'un souhait",
}

# Explicit overrides for complex / rare / multi-choice backgrounds
SPECIAL_OVERRIDES = {
    "Amnesiac": {
        "boosts": ["ANY"],
        "boostRuleFr": "3 améliorations : 2 Libres + 1 choisie en secret par le MJ (sans compétence ni don)",
        "boostRuleEn": "3 boosts: 2 Free + 1 chosen by the GM (no starting skill/feat)",
        "specialFr": "Aucune compétence ni don de départ en échange d'une 3e amélioration d'attribut (gérée avec le MJ pour les souvenirs perdus).",
        "specialEn": "Gains a 3rd attribute boost (GM-chosen) instead of trained skills or a skill feat.",
    },
    "Discarded Duplicate": {
        "boosts": ["ANY"],
        "boostRuleFr": "3 améliorations : 2 Libres + 1 choisie par le MJ",
        "boostRuleEn": "3 boosts: 2 Free + 1 chosen by the GM",
        "specialFr": "Clone/double mécanique ou alchimique abandonné : 3e boost d'attribut à la place des compétences/don.",
        "specialEn": "Abandoned duplicate: gains a 3rd attribute boost instead of trained skills or a skill feat.",
    },
    "Feral Child": {
        "boosts": ["STR", "DEX", "CON"],
        "boostRuleFr": "1 seule amélioration (FOR, DEX ou CON) — en échange de sens sauvages",
        "boostRuleEn": "1 attribute boost only (STR, DEX, or CON) — trades 2nd boost for wild senses",
        "specialFr": "Obtient Vision nocturne (ou Vision dans le noir si déjà acquise), Odorat imprécis (30 ft) + Nature, Survie et don Glaneur.",
        "specialEn": "Gains Low-Light Vision (or Darkvision), imprecise Scent 30 ft, Nature, Survival, and Forager.",
    },
    "Martial Disciple": {
        "skills": ["Acrobatics", "Athletics"],
        "feats": ["Cat Fall", "Quick Jump"],
        "specialFr": "Choix : Acrobaties + Chute féline OU Athlétisme + Saut rapide (plus Connaissance : guerre).",
        "specialEn": "Choose Acrobatics + Cat Fall OR Athletics + Quick Jump (plus Warfare Lore).",
    },
    "Raised by Belief": {
        "boosts": ["DEITY"],
        "boostRuleFr": "1 choix parmi les Attributs divins de ta divinité + 1 Libre",
        "boostRuleEn": "1 boost from your deity's Divine Attribute + 1 Free",
        "specialFr": "Entraîné dans la compétence associée à ta divinité + don Assurance pour cette compétence + Connaissance de ta divinité.",
        "specialEn": "Trained in your deity's skill + Assurance for that skill + Deity Lore.",
    },
    "Scholar": {
        "skills": ["Arcana", "Nature", "Occultism", "Religion"],
        "specialFr": "Choix d'une compétence parmi Arcanes, Nature, Occultisme ou Religion + don Assurance pour cette compétence + Connaissance : académique.",
        "specialEn": "Choose Arcana, Nature, Occultism, or Religion + Assurance in that skill + Academia Lore.",
    },
    "Hired Killer": {
        "feats": ["Terrain Stalker"],
        "specialFr": "Accorde Traqueur de terrain (décombres / rubble) + Discrétion et Connaissance : pègre.",
        "specialEn": "Grants Terrain Stalker (rubble) + Stealth and Underworld Lore.",
    },
    "Toymaker": {
        "feats": ["Specialty Crafting"],
        "specialFr": "Accorde Spécialité d'artisanat (travail du bois ou mécanismes) + Artisanat et Connaissance : commerce.",
        "specialEn": "Grants Specialty Crafting (woodworking or clockwork) + Crafting and Mercantile Lore.",
    },
    "Surge Investigator": {
        "feats": ["Terrain Expertise"],
        "specialFr": "Choix entre Nature ou Occultisme + Expertise de terrain + Connaissance : terrain magique.",
        "specialEn": "Choose Nature or Occultism + Terrain Expertise + Magical Terrain Lore.",
    },
    "Tech-Reliant": {
        "feats": ["Battle Medicine"],
        "specialFr": "Accorde Médecine de bataille + bonus de circonstance +1 en Artisanat/Médecine avec des outils technologiques.",
        "specialEn": "Grants Battle Medicine + +1 circumstance bonus to Crafting/Medicine with tech tools.",
    },
    "Returned": {
        "feats": ["Diehard", "Additional Lore"],
        "lore": ["Boneyard Lore"],
        "specialFr": "Accorde le don général Dur à cuire (Diehard) + Connaissance supplémentaire (Cimetière / Boneyard Lore).",
        "specialEn": "Grants Diehard general feat + Additional Lore (Boneyard Lore).",
    },
    "The Hunted": {
        "boosts": ["DEX", "CON", "WIS"],
        "boostRuleFr": "2 améliorations parmi DEX, CON ou SAG (pas de boost libre)",
        "boostRuleEn": "2 boosts from DEX, CON, or WIS (no free boost)",
        "skills": ["Stealth", "Survival"],
        "feats": ["Terrain Expertise", "Terrain Stalker"],
        "specialFr": "Entraîné en Discrétion ET Survie + choix entre Expertise de terrain ou Traqueur de terrain.",
        "specialEn": "Trained in both Stealth and Survival + choice of Terrain Expertise or Terrain Stalker.",
    },
    "Song of the Deep": {
        "boosts": ["STR", "CON", "CHA"],
        "boostRuleFr": "1 seule amélioration (FOR, CON ou CHA) — en échange de la respiration aquatique",
        "boostRuleEn": "1 attribute boost (STR, CON, or CHA) — trades 2nd boost for water breathing",
        "specialFr": "Permet de respirer sous l'eau naturellement (+ Athlétisme et Connaissance : océan).",
        "specialEn": "Can breathe underwater naturally (+ Athletics and Ocean Lore).",
    },
    "Seer of the Dead": {
        "boosts": ["CON", "WIS"],
        "boostRuleFr": "1 seule amélioration (CON ou SAG) — en échange du lien spirituel avec les morts",
        "boostRuleEn": "1 attribute boost (CON or WIS) — trades 2nd boost for spirit sight",
        "specialFr": "Peut détecter et communiquer avec les esprits/morts-vivants (+ Religion et Connaissance : morts-vivants).",
        "specialEn": "Can perceive and communicate with spirits of the dead (+ Religion and Undead Lore).",
    },
    "Blessed": {
        "specialFr": "Accorde le sort inné Guidance (Assistance) à volonté + Connaissance de la divinité qui t'a béni.",
        "specialEn": "Grants Guidance as an innate divine cantrip + Deity Lore.",
    },
    "Cursed": {
        "specialFr": "Accorde la réaction Signe protecteur (Warding Sign, 1/min) + une malédiction narrative définie avec le MJ.",
        "specialEn": "Grants Warding Sign reaction (1/min) + a narrative curse decided with the GM.",
    },
    "Feybound": {
        "specialFr": "Accorde l'action libre Fortune féerique (Fey's Fortune, 1/jour : relancer un jet avec effet de fortune) + un anathème féerique.",
        "specialEn": "Grants Fey's Fortune free action (1/day reroll) + a fey pact anathema.",
    },
    "Anti-Magical": {
        "specialFr": "Peut tenter un test de contre-magie (Disrupt Magic) contre un sort qui te cible, mais subit un risque sur les sorts alliés.",
        "specialEn": "Can resist/disrupt incoming spells targeting you, including potentially friendly magic.",
    },
    "Chosen One": {
        "specialFr": "Choix d'une compétence liée à ta prophétie + Connaissance : divination + capacité Fortune du destin (1/jour).",
        "specialEn": "Trained in a prophecy-related skill + Fortune-Teller Lore + fated reroll ability.",
    },
    "Energy Scarred": {
        "specialFr": "Résistance permanente (1/2 niveau, min 1) à un type d'énergie choisi (feu, froid, acide, électricité, etc.) + Connaissance associée.",
        "specialEn": "Grants permanent energy resistance (half level, min 1) to chosen damage type + matching Lore.",
    },
    "Genie-Blessed": {
        "specialFr": "Action libre Souhait de chance (Wish for Luck, 1/jour : lancer 2d20 et garder le meilleur en Diplomatie/sauvegarde).",
        "specialEn": "Grants Wish for Luck free action (1/day fortune reroll).",
    },
    "Magical Experiment": {
        "specialFr": "Choix d'une modification magique (télépathie par toucher, résistance ou détection de la magie innée).",
        "specialEn": "Choose an experimental magical boon (touch telepathy, enhanced senses, or resistance).",
    },
    "Time Traveler": {
        "specialFr": "Entraîné dans 3 Connaissances au choix de ton époque + action spéciale Saut temporel mineur (Bend Time).",
        "specialEn": "Trained in 3 Lore skills from your era + Bend Time special ability.",
    },
    "Revenant": {
        "specialFr": "Vivant mais possède Soin du Vide (Void Healing) ! Attention : Heal blesse, Harm soigne.",
        "specialEn": "Still living, yet has Void Healing (Vitality Heal hurts, Void Harm heals).",
    },
    "Saved by Clockwork": {
        "specialFr": "Organes mécaniques nécessitant 10 min de remontage/jour ; octroie résistance et bonus de survie mécaniques.",
        "specialEn": "Clockwork prosthetics/organs requiring 10 min daily winding; grants mechanical resilience.",
    },
    "Scion of Slayers": {
        "specialFr": "Permet de lancer Disruption des morts-vivants (Vitality Lash) comme tour de magie divin inné.",
        "specialEn": "Grants Vitality Lash / Disrupt Undead as an innate divine cantrip.",
    },
    "Tomb Born": {
        "specialFr": "Réaction Dernier dépit (Final Spite, 1/jour) lorsqu'on tombe à 0 PV.",
        "specialEn": "Grants Final Spite reaction (1/day) when reduced to 0 HP.",
    },
    "Willing Host": {
        "specialFr": "Action Accueillir un esprit (Host Spirit) pour obtenir temporairement un bonus via un esprit allié.",
        "specialEn": "Grants Host Spirit exploration activity to channel an allied spirit.",
    },
    "Wished Alive": {
        "specialFr": "Action 1/jour Souhait fervent accordant un bonus de statut pour accomplir une tâche déclarée.",
        "specialEn": "1/day fervent wish granting a status bonus toward a declared goal.",
    },
    "Concordance Researcher": {
        "specialFr": "Entraîné dans 4 Connaissances de Plans élémentaires au choix (Air, Terre, Feu, Métal, Eau, Bois).",
        "specialEn": "Trained in four Elemental Plane Lore skills of your choice.",
    },
    "Elementally Infused": {
        "specialFr": "Lié à un Plan élémentaire : Connaissance du plan + tour de magie ou capacité élémentaire mineure.",
        "specialEn": "Tied to an Elemental Plane: Plane Lore + minor elemental ability.",
    },
    "Planar Migrant": {
        "specialFr": "Originaire d'un Plan élémentaire : Athlétisme + Connaissance du plan + adaptation environnementale.",
        "specialEn": "Native to an Elemental Plane: Athletics + Plane Lore + planar adaptation.",
    },
    "Borderborn": {
        "specialFr": "Capacité Widdershins Thrice (Feybound) liée au Premier Monde + Occultisme et Connaissance : Premier Monde.",
        "specialEn": "Grants Widdershins Thrice ability (Feybound) + Occultism and First World Lore.",
    },
    "Green Touched": {
        "specialFr": "Action Main verte (Green Thumb, Feybound) + Nature et Connaissance : herboristerie.",
        "specialEn": "Grants Green Thumb action (Feybound) + Nature and Herbology Lore.",
    },
    "Star-Browed": {
        "specialFr": "Lance Lumière révélatrice (Revealing Light) 1/jour en sort occulte inné + Occultisme et Connaissance : Fées.",
        "specialEn": "Cast Revealing Light 1/day as an innate occult spell + Occultism and Fey Lore.",
    },
    "The Godchild": {
        "specialFr": "Réaction Invoquer la bénédiction (Invoke Blessing, Feybound) + Occultisme et Connaissance : astrologie.",
        "specialEn": "Grants Invoke Blessing reaction (Feybound) + Occultism and Astrology Lore.",
    },
    "The Returned": {
        "specialFr": "Entraîné en Connaissance : Premier Monde + 1 compétence au choix + don/capacité féerique (Feybound).",
        "specialEn": "Trained in First World Lore + 1 skill of choice + fey-touched return ability (Feybound).",
    },
    "Child of the Twin Village": {
        "specialFr": "Communication télépathique en rêve avec son jumeau des Terres du Rêve + Diplomatie et Connaissance : Terres du Rêve.",
        "specialEn": "Dream-link communication with your Dreamlands twin + Diplomacy and Dreamlands Lore.",
    },
    "Empty Whispers": {
        "specialFr": "Test de Connaissance : failles planaires pour détecter les anomalies spatiales + capacité planaire (Dark Archive).",
        "specialEn": "Planar Rift Lore sense for spatial rifts + occult whisper ability (Dark Archive).",
    },
    "Reborn Soul": {
        "specialFr": "Entraîné dans 2 Connaissances de vies passées au choix avec le MJ + capacité de mémoire antérieure.",
        "specialEn": "Trained in two past-life Lore skills + ancestral memory ability (Dark Archive).",
    },
    "Mechanical Symbiosis": {
        "specialFr": "Implant/symbiose technologique avec bonus occulte/arcanique (Guns & Gears Remastered).",
        "specialEn": "Technological symbiosis implant granting special arcane/tech utility (Guns & Gears).",
    },
    "Otherworldly Mission": {
        "specialFr": "Mission cosmique confiée par une entité extérieure + Religion et pouvoir de missionnaire.",
        "specialEn": "Cosmic directive from an otherworldly patron + Religion and special mission boon.",
    },
}

CLASS_BY_ATTR = {
    "STR": ["Fighter", "Barbarian", "Champion", "Monk"],
    "DEX": ["Rogue", "Ranger", "Gunslinger", "Swashbuckler"],
    "CON": ["Kineticist", "Barbarian", "Fighter", "Guardian"],
    "INT": ["Wizard", "Inventor", "Alchemist", "Investigator", "Witch"],
    "WIS": ["Cleric", "Druid", "Animist", "Ranger", "Monk"],
    "CHA": ["Bard", "Sorcerer", "Oracle", "Thaumaturge", "Summoner"],
}


def clean_summary(text):
    t = re.sub(r"\s+", " ", (text or "")).strip()
    # remove boilerplate prefix
    t = re.sub(r"^Background\s+.*?Source\s+.*?(?:pg\.\s*\d+)\s*", "", t)
    # stop before "Choose two" / "Choose one" / "You gain three"
    m = re.search(r"\b(Choose two|Choose one|You gain three|You're trained|You are trained)", t)
    if m and m.start() > 25:
        t = t[:m.start()].strip()
    return t[:260] + ("…" if len(t) > 260 else "")


def classify_category(b, skills, feats, rarity):
    if rarity == "rare":
        return "rare"
    s = set(skills)
    src = b.get("primary_source") or ""
    if s & {"Arcana", "Occultism", "Religion"}:
        return "magie"
    if s & {"Athletics", "Intimidation"} or src == "Battlecry!":
        return "combat"
    if s & {"Stealth", "Thievery", "Deception"}:
        return "furtivite"
    if s & {"Diplomacy", "Performance", "Society"}:
        return "social"
    if s & {"Nature", "Survival", "Medicine"}:
        return "nature"
    if s & {"Crafting"} or src == "Guns & Gears (Remastered)":
        return "artisanat"
    return "social"


def translate_lore_fr(lore_str):
    if not lore_str:
        return ""
    # Handle descriptive lores
    low = lore_str.lower()
    if "deity" in low:
        return "Connaissance liée à ta divinité"
    if "terrain" in low:
        return "Connaissance d'un terrain au choix (Forêt, Désert, Marais...)"
    if "city" in low or "settlement" in low:
        return "Connaissance d'une ville / communauté au choix"
    if "lore of your choice" in low:
        return "Connaissance au choix (non magique)"
    if "chosen energy" in low:
        return "Connaissance liée à l'énergie choisie"
    # Direct replacements for common Lore names
    lore_map = {
        "Academia Lore": "Connaissance : Académique",
        "Accounting Lore": "Connaissance : Comptabilité",
        "Alcohol Lore": "Connaissance : Alcools",
        "Architecture Lore": "Connaissance : Architecture",
        "Art Lore": "Connaissance : Art",
        "Astrology Lore": "Connaissance : Astrologie",
        "Boneyard Lore": "Connaissance : Cimetière",
        "Circus Lore": "Connaissance : Cirque",
        "Cooking Lore": "Connaissance : Cuisine",
        "Curse Lore": "Connaissance : Malédictions",
        "Dreamlands Lore": "Connaissance : Terres du Rêve",
        "Driving Lore or Piloting Lore": "Connaissance : Conduite ou Pilotage",
        "Engineering Lore": "Connaissance : Ingénierie",
        "Farming Lore": "Connaissance : Agriculture",
        "Fey Lore": "Connaissance : Fées",
        "First World Lore": "Connaissance : Premier Monde",
        "Fortune-Telling Lore": "Connaissance : Divination",
        "Fortune-Teller Lore": "Connaissance : Divination",
        "Games Lore": "Connaissance : Jeux",
        "Genealogy Lore": "Connaissance : Généalogie",
        "Genealogy Lore or Heraldry Lore skill.": "Connaissance : Généalogie ou Héraldique",
        "Genie Lore": "Connaissance : Génies",
        "Gladiatorial Lore": "Connaissance : Gladiateurs",
        "Guild Lore": "Connaissance : Guildes",
        "Heraldry Lore or Warfare Lore skill.": "Connaissance : Héraldique ou Guerre",
        "Herbalism Lore": "Connaissance : Herboristerie",
        "Herbology Lore": "Connaissance : Herboristerie",
        "Labor Lore": "Connaissance : Travail manuel",
        "Legal Lore": "Connaissance : Droit",
        "Legal Lore or Warfare Lore skill.": "Connaissance : Droit ou Guerre",
        "Library Lore": "Connaissance : Bibliothèques",
        "Magical Terrain Lore": "Connaissance : Terrains magiques",
        "Mercantile Lore": "Connaissance : Commerce",
        "Mining Lore": "Connaissance : Mines",
        "Ocean Lore": "Connaissance : Océan",
        "Plains Lore": "Connaissance : Plaines",
        "Planar Rift Lore": "Connaissance : Failles planaires",
        "Sailing Lore": "Connaissance : Navigation",
        "Scribing Lore": "Connaissance : Scribe",
        "Spirit Lore": "Connaissance : Esprits",
        "Surgery Lore": "Connaissance : Chirurgie",
        "Tanning Lore": "Connaissance : Tannage",
        "Theater Lore": "Connaissance : Théâtre",
        "Undead Lore": "Connaissance : Morts-vivants",
        "Underworld Lore": "Connaissance : Pègre",
        "Warfare Lore": "Connaissance : Guerre",
    }
    if lore_str in lore_map:
        return lore_map[lore_str]
    clean = re.sub(r"\s+Lore(\s+skill\.?)?$", "", lore_str).strip()
    return f"Connaissance : {clean}"


def build_summary_fr(name_fr, boosts, skills, lores_fr, feats_fr, special_fr, rarity):
    parts = []
    if rarity == "rare":
        parts.append(f"Historique Rare ({name_fr}).")
    elif rarity == "uncommon":
        parts.append(f"Historique Peu courant ({name_fr}).")
    if skills:
        sk_str = " / ".join(SKILL_FR.get(s, s) for s in skills)
        parts.append(f"Formé en {sk_str}")
    if lores_fr:
        parts.append(f"({', '.join(lores_fr)})")
    if feats_fr:
        parts.append(f"avec le don {', '.join(feats_fr)}.")
    elif special_fr:
        parts.append(f"— {special_fr}")
    else:
        parts.append(".")
    return " ".join(parts).replace(" .", ".")


def infer_synergies(boosts, skills):
    syns = []
    for a in boosts:
        for c in CLASS_BY_ATTR.get(a, []):
            if c not in syns:
                syns.append(c)
    if "Medicine" in skills and "Cleric" not in syns:
        syns.insert(0, "Cleric")
    if "Stealth" in skills and "Rogue" not in syns:
        syns.insert(0, "Rogue")
    if "Crafting" in skills and "Inventor" not in syns:
        syns.insert(0, "Inventor")
    return syns[:5] if syns else ["Toutes classes / Any"]


def main():
    with open("/tmp/aon_es_backgrounds_rb_exact.json", encoding="utf-8") as f:
        raw = [h["_source"] for h in json.load(f)["hits"]["hits"] if not h["_source"].get("remaster_id")]

    # Deduplicate preferring Player Core / Player Core 2
    prio = {"Player Core": 0, "Player Core 2": 1}
    by_name = {}
    for b in raw:
        nm = b["name"]
        if nm not in by_name or prio.get(b.get("primary_source"), 9) < prio.get(by_name[nm].get("primary_source"), 9):
            by_name[nm] = b

    items = sorted(by_name.values(), key=lambda x: x["name"])
    out = []
    sources_set = set()

    for b in items:
        nm = b["name"]
        ov = SPECIAL_OVERRIDES.get(nm, {})
        rarity = b.get("rarity") or "common"
        name_fr = BG_NAME_FR.get(nm, nm)

        # Boosts
        if "boosts" in ov:
            boosts = ov["boosts"]
        else:
            raw_attr = b.get("attribute") or []
            boosts = [ATTR_MAP[a] for a in raw_attr if a in ATTR_MAP]

        if "boostRuleFr" in ov:
            boost_fr = ov["boostRuleFr"]
            boost_en = ov["boostRuleEn"]
        elif len(boosts) == 2:
            boost_fr = f"1 choix ({ATTR_FR[boosts[0]]} ou {ATTR_FR[boosts[1]]}) + 1 Libre"
            boost_en = f"1 choice ({boosts[0]} or {boosts[1]}) + 1 Free"
        elif len(boosts) == 1 and boosts[0] in ATTR_FR:
            boost_fr = f"{ATTR_FR[boosts[0]]} + 1 Libre"
            boost_en = f"{boosts[0]} + 1 Free"
        else:
            boost_fr = "2 améliorations (voir règles AoN)"
            boost_en = "2 attribute boosts (see AoN)"

        # Skills & Lore
        raw_skills = b.get("skill") or []
        skills = ov.get("skills") or [s for s in raw_skills if s in SKILL_FR]
        lores_en = ov.get("lore") or [s for s in raw_skills if s not in SKILL_FR]
        lores_fr = [translate_lore_fr(l) for l in lores_en]

        # Feats
        feats_en = ov.get("feats") or list(b.get("feat") or [])
        feats_fr = [FEAT_FR.get(ft, ft) for ft in feats_en]

        special_fr = ov.get("specialFr", "")
        special_en = ov.get("specialEn", "")

        src_book = b.get("primary_source") or ""
        if src_book == "Pathfinder Beginner Box: Hero's Handbook":
            src_book = "Beginner Box"
        sources_set.add(src_book)

        cat = classify_category(b, skills, feats_en, rarity)
        summary_en = clean_summary(b.get("text") or b.get("summary") or "")
        summary_fr = build_summary_fr(name_fr, boosts, skills, lores_fr, feats_fr, special_fr, rarity)

        out.append({
            "id": re.sub(r"[^a-z0-9]+", "-", nm.lower()).strip("-"),
            "name": nm,
            "nameFr": name_fr,
            "rarity": rarity,
            "category": cat,
            "boosts": boosts,
            "boostRuleFr": boost_fr,
            "boostRuleEn": boost_en,
            "skills": skills,
            "skillsFr": [SKILL_FR.get(s, s) for s in skills],
            "loresEn": lores_en,
            "loresFr": lores_fr,
            "featsEn": feats_en,
            "featsFr": feats_fr,
            "specialFr": special_fr,
            "specialEn": special_en,
            "source": b.get("primary_source_raw") or src_book,
            "sourceBook": src_book,
            "aonUrl": "https://2e.aonprd.com" + b.get("url", ""),
            "summaryFr": summary_fr,
            "summaryEn": summary_en,
            "synergies": infer_synergies(boosts, skills),
        })

    payload = {
        "meta": {
            "source": "Archives of Nethys (2e.aonprd.com) — Pathfinder 2e Remaster Rulebooks",
            "count": len(out),
            "books": sorted(sources_set),
        },
        "backgrounds": out,
    }

    js = (
        "/* Auto-generated from Archives of Nethys PF2e Remaster Rulebooks data */\n"
        "window.PF2E_DATA = window.PF2E_DATA || {};\n"
        "window.PF2E_DATA.BACKGROUNDS_DICT = "
        + json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(js)

    print(f"Wrote {OUT_PATH}: {len(out)} backgrounds across {len(sources_set)} books ({os.path.getsize(OUT_PATH)/1024:.1f} KB)")


if __name__ == "__main__":
    main()
