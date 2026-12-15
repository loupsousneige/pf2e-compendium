#!/usr/bin/env python3
"""
Generate data/ancestries_data.js from authoritative Archives of Nethys PF2e Remaster JSON dumps.
Covers all 54 official Ancestries + all 18 Versatile Heritages + mapped Heritages,
with verified AoN stats, bilingual FR/EN names & lore, class synergies, and GM tips.
"""
import json
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = os.path.join(BASE, "data", "ancestries_data.js")

ATTR_MAP = {
    "Strength": "STR",
    "Dexterity": "DEX",
    "Constitution": "CON",
    "Intelligence": "INT",
    "Wisdom": "WIS",
    "Charisma": "CHA",
    "Free": "FREE",
}

# Hand-curated French metadata for all 54 Ancestries (names, crisp lore, GM tips, class synergies)
ANCESTRY_META = {
    "Anadi": {
        "fr": "Anadi",
        "loreFr": "Araignées humanoïdes métamorphes originaires de l'Étendue du Mwangi, réputées pour leur tissage magistral, leur entraide communautaire et leur forme humaine d'adoption.",
        "tipFr": "Possède deux formes (Araignée avec morsure venimeuse 1d6, et Humaine pour manipuler des objets). À clarifier avec le joueur : les mains d'araignée ne peuvent pas manier d'armes/objets sans dons.",
        "tipEn": "Has two forms (Spider with venomous 1d6 fangs, Human for manipulating items). Clarify early: spider form cannot use Manipulate actions with hands without specific feats.",
        "synergies": ["Rogue", "Ranger", "Druid", "Monk", "Witch"],
    },
    "Android": {
        "fr": "Androïde",
        "loreFr": "Êtres synthétiques issus de la technologie spatiale tombée en Numérie, dotés d'une âme véritable, de circuits lumineux sous la peau et d'une quête d'identité.",
        "tipFr": "Trait Rare (technologie de Numérie). Bonus +1 aux jets contre maladies, poisons et radiations, mais malus -1 en Diplomatie et Représentation (Émotionnellement détaché).",
        "tipEn": "Rare trait (Numerian sci-fantasy). Gains +1 vs diseases/poisons/radiation, but -1 circumstance penalty to Diplomacy and Performance (Emotionally Unaware).",
        "synergies": ["Inventor", "Wizard", "Rogue", "Investigator", "Gunslinger"],
    },
    "Athamaru": {
        "fr": "Athamaru",
        "loreFr": "Humanoïdes aquatiques pisciformes organisés en villages sous-marins soudés, éleveurs d'anguilles géantes et artisans du corail.",
        "tipFr": "Vitesse terrestre 20 ft (6 m) mais Nage 25 ft (7,5 m). Vérifie la compatibilité avec une campagne principalement terrestre (besoin d'eau ou dons adaptés).",
        "tipEn": "Land Speed 20 ft, Swim Speed 25 ft. Great in aquatic/coastal campaigns; watch the slower 20 ft land speed in pure landlocked dungeons.",
        "synergies": ["Ranger", "Druid", "Fighter", "Cleric", "Kineticist"],
    },
    "Automaton": {
        "fr": "Automate",
        "loreFr": "Âmes mortelles transférées dans des corps mécaniques forgés par l'ancien empire de Jistka, animés par un cœur planaire éternel.",
        "tipFr": "Trait Rare & Créature artificielle (Construct) : ne dort pas, ne mange pas et n'a pas besoin de respirer, mais se soigne normalement par magie vitale et Médecine (contrairement aux automates monstres).",
        "tipEn": "Rare Construct trait: doesn't need to eat, drink, or breathe, yet still receives standard vital healing and Medicine unlike monster constructs.",
        "synergies": ["Fighter", "Inventor", "Magus", "Champion", "Monk"],
    },
    "Awakened Animal": {
        "fr": "Animal éveillé",
        "loreFr": "Animaux autrefois ordinaires dotés soudainement de conscience et de parole, naviguant entre leurs instincts sauvages et la civilisation.",
        "tipFr": "PV (6/8/10) dépendent de la Taille choisie (Très petit/Petit = 6, Moyen = 8, Grand = 10) et la Vitesse dépend de l'héritage locomoteur (Grimpant, Volant, Coureur, Nageur).",
        "tipEn": "HP scales with chosen Size (Tiny/Small 6, Medium 8, Large 10) and Speed comes from the locomotion heritage (Climbing, Flying, Running, Swimming). Validate Tiny/Large constraints.",
        "synergies": ["Druid", "Ranger", "Monk", "Cleric", "Kineticist"],
    },
    "Azarketi": {
        "fr": "Azarketi",
        "loreFr": "Héritiers amphibies du royaume englouti d'Azlant, partagés entre leurs cités abyssales et les ports de la Mer Intérieure.",
        "tipFr": "Amphibie (Nage 30 ft / 9 m) mais Hydratation : doit s'immerger dans l'eau toutes les 24h sous peine de devenir Fatigué (sauf héritage/équipement adapté).",
        "tipEn": "Amphibious (Swim 30 ft) with Hydration: must submerge in water every 24 hours or become fatigued until hydrated.",
        "synergies": ["Kineticist", "Sorcerer", "Bard", "Champion", "Swashbuckler"],
    },
    "Bugbear": {
        "fr": "Gobelours (Bugbear)",
        "loreFr": "Gobelinoïdes massifs et farouchement obstinés, qui se dévouent corps et âme à une cause, une obsession ou un objectif précis.",
        "tipFr": "Ascendance Remaster (10 PV, Vision dans le noir). Excellent profil de cogneur intimidant ou de rôdeur embusqué.",
        "tipEn": "Remaster ancestry (10 HP, Darkvision). Strong intimidating frontliner or ambush skirmisher.",
        "synergies": ["Barbarian", "Fighter", "Champion", "Ranger", "Thaumaturge"],
    },
    "Catfolk": {
        "fr": "Homme-chat (Catfolk)",
        "loreFr": "Félins humanoïdes curieux, agiles et profondément sociables, toujours prêts à explorer de nouveaux horizons en comptant sur leur chance légendaire.",
        "tipFr": "Retombe toujours sur ses pattes (dégâts de chute divisés par 2 et n'atterrit pas À terre si les dégâts sont annulés). Très dynamique en combat mobile.",
        "tipEn": "Land on Your Feet halves falling damage and avoids landing Prone if damage is prevented. Great for acrobatic skirmishers.",
        "synergies": ["Swashbuckler", "Rogue", "Bard", "Sorcerer", "Monk"],
    },
    "Centaur": {
        "fr": "Centaure",
        "loreFr": "Nomades mi-humains mi-chevaux rapides et fiers, maîtres de l'archerie, de l'herboristerie et de la survie dans les grandes plaines.",
        "tipFr": "Taille Grande (Large) dès le niveau 1 et Vitesse 30 ft (9 m) ! Attention aux couloirs étroits (Terrain difficile / Se faufiler) et à la règle Monture si un allié chevauche le centaure.",
        "tipEn": "Starts Large with 30 ft Speed! Watch narrow 5-ft dungeon corridors (squeezing/difficult terrain) and check Mount action-sharing rules if an ally rides them.",
        "synergies": ["Ranger", "Fighter", "Druid", "Cleric", "Barbarian"],
    },
    "Conrasu": {
        "fr": "Conrasu",
        "loreFr": "Éclats de force cosmique issus du plan d'Axis, logés dans un exosquelette de bois vivant qu'ils sculptent au fil de leur existence.",
        "tipFr": "Trait Rare. Guérison solaire (1/jour) offre un soin autonome de 1d8 (évolutif). Esthétique très singulière (être d'ordre pur dans une armure végétale).",
        "tipEn": "Rare trait. Sunlight Healing gives a built-in 1/day self-heal. Unique cosmic-construct/plant flavor.",
        "synergies": ["Champion", "Cleric", "Druid", "Fighter", "Monk"],
    },
    "Dragonet": {
        "fr": "Dragonnet (Dragonet)",
        "loreFr": "Petits cousins draconiques malicieux (dragons féeriques, pseudo-dragons, drakes domestiques) dotés d'ailes, d'écailles vives et d'une grande fierté.",
        "tipFr": "Taille Très petite (Tiny, allonge 0 ft : doit entrer dans la case de l'ennemi en mêlée !). Les ailes n'accordent le vol complet qu'avec des dons de plus haut niveau.",
        "tipEn": "Tiny size (0 ft melee reach: must share enemy's square to Strike in melee!). Wings grant gliding/special mobility before full Flight feats unlock.",
        "synergies": ["Sorcerer", "Bard", "Rogue", "Swashbuckler", "Psychic"],
    },
    "Dwarf": {
        "fr": "Nain",
        "loreFr": "Peuple robuste, stoïque et attaché à l'honneur de son clan, légendaire pour sa forge, son endurance inébranlable et sa fidélité.",
        "tipFr": "10 PV et Vision dans le noir, mais Vitesse de base 20 ft (6 m) : rappelle au joueur le don Pied agile (Unburdened Iron) pour ignorer les malus d'armure lourde.",
        "tipEn": "10 HP and Darkvision, offset by 20 ft base Speed. Remind players of Unburdened Iron to ignore heavy armor speed penalties.",
        "synergies": ["Fighter", "Champion", "Cleric", "Druid", "Kineticist"],
    },
    "Elf": {
        "fr": "Elfe",
        "loreFr": "Peuple gracieux à la longévité extraordinaire, façonné par la magie, les arts et une connexion profonde avec son environnement.",
        "tipFr": "Vitesse 30 ft (9 m) exceptionnelle dès le niv. 1 (parfait pour kiter ou contourner), mais seulement 6 PV et défaut CON (sauf améliorations alternatives Remaster).",
        "tipEn": "30 ft Speed at level 1 is huge tactically, balanced by 6 HP and a CON flaw (unless using Remaster alternative boosts).",
        "synergies": ["Wizard", "Magus", "Ranger", "Rogue", "Investigator"],
    },
    "Faun": {
        "fr": "Faune",
        "loreFr": "Fées bondissantes aux jambes caprines et au rire contagieux, qui sèment musique, joie et insouciance partout où elles passent.",
        "tipFr": "Vitesse 30 ft (9 m) et trait Fée (Fey) : sensible aux effets ciblant les fées (ex. fer froid selon les dons/ennemis). Superbe barde ou bretteur.",
        "tipEn": "30 ft Speed and Fey trait (watch creature-type targeting like Humanoid vs Fey). Natural fit for Bards and Swashbucklers.",
        "synergies": ["Bard", "Swashbuckler", "Sorcerer", "Rogue", "Ranger"],
    },
    "Fetchling": {
        "fr": "Fetchling (Fils de l'Ombre)",
        "loreFr": "Anciens humains marqués par des générations passées dans le Plan de l'Ombre, au teint monochrome et au lien surnaturel avec les ténèbres.",
        "tipFr": "Vision dans le noir de base et accès à de puissants dons d'ombre et de discrétion. Seulement 2 boosts (DEX + Libre) sans défaut.",
        "tipEn": "Starts with Darkvision and strong shadow/stealth ancestry feats. Two boosts (DEX + Free) with no flaw.",
        "synergies": ["Rogue", "Monk", "Ranger", "Shadowcaster", "Swashbuckler"],
    },
    "Fleshwarp": {
        "fr": "Mutant (Fleshwarp)",
        "loreFr": "Êtres dont le corps a été radicalement transformé par la magie sauvage, l'alchimie ou des expériences interdites, faisant de leur singularité une force.",
        "tipFr": "10 PV et Anatomie inhabituelle (+2 aux sauvegardes contre maladies et poisons). Trait Rare : discute de l'accueil social des PNJ en ville.",
        "tipEn": "10 HP and Unusual Anatomy (+2 vs diseases/poisons). Rare trait: agree on how NPCs react to their mutated appearance.",
        "synergies": ["Barbarian", "Kineticist", "Alchemist", "Fighter", "Monk"],
    },
    "Ghoran": {
        "fr": "Ghoran",
        "loreFr": "Plantes humanoïdes créées jadis par un druide pour vaincre la famine, perpétuant leur mémoire de génération en génération via leur graine.",
        "tipFr": "Trait Plante (Plant) et Photosynthèse : se nourrit de lumière et d'eau. Rare : peut ressusciter via sa graine en fin de vie (roleplay très riche).",
        "tipEn": "Rare Plant ancestry with Photosynthesis. Strong roleplay hooks around reincarnation and memory.",
        "synergies": ["Druid", "Kineticist", "Bard", "Sorcerer", "Champion"],
    },
    "Gnome": {
        "fr": "Gnome",
        "loreFr": "Petits voyageurs excentriques originaires du Premier Monde, animés d'une curiosité insatiable pour repousser le Blanchiment (Bleaching).",
        "tipFr": "8 PV malgré la Taille Petite, excellents dons magiques (tours de magie innés, familier). Parfait pour tous les lanceurs de sorts basés sur le Charisme.",
        "tipEn": "8 HP despite Small size, plus strong innate magic & familiar feats. Top-tier for Charisma casters.",
        "synergies": ["Bard", "Sorcerer", "Oracle", "Summoner", "Psychic"],
    },
    "Goblin": {
        "fr": "Gobelin",
        "loreFr": "Petits humanoïdes débrouillards, téméraires et bruyants, amoureux du feu, des chansons improvisées et de la survie opportuniste.",
        "tipFr": "Vision dans le noir et dons cultes (Rebondissant, Chanson gobeline, Brûle !). 6 PV et défaut SAG : vigoureux offensivement mais fragile en Volonté.",
        "tipEn": "Darkvision and iconic feats (Bouncy Goblin, Burn It!, Goblin Song). 6 HP and WIS flaw means watch Will saves.",
        "synergies": ["Rogue", "Bard", "Alchemist", "Sorcerer", "Swashbuckler"],
    },
    "Goloma": {
        "fr": "Goloma",
        "loreFr": "Êtres rares aux huit yeux et au visage de chitine vivant dans les forêts du Mwangi, perpétuellement sur leurs gardes face aux prédateurs.",
        "tipFr": "Vitesse 30 ft (9 m) et Yeux dans le dos (dons anti-tenaille / Perception redoutables). Trait Rare avec un lore méfiant très marquant.",
        "tipEn": "30 ft Speed and Eyes in Back (anti-flanking/Perception tools). Rare Mwangi ancestry with strong paranoid-survivor lore.",
        "synergies": ["Ranger", "Cleric", "Druid", "Monk", "Investigator"],
    },
    "Gremlin": {
        "fr": "Gremlin",
        "loreFr": "Fées minuscules et espiègles spécialistes du sabotage, des pièges et des mauvais tours dans les recoins oubliés du monde.",
        "tipFr": "Taille Très petite (Tiny : allonge 0 ft en mêlée !) + Vision dans le noir + Trait Fée. Idéal pour un saboteur à distance ou lanceur de sorts.",
        "tipEn": "Tiny size (0 ft melee reach!), Darkvision, Fey trait. Best played as a ranged trickster or spellcaster.",
        "synergies": ["Rogue", "Wizard", "Witch", "Alchemist", "Inventor"],
    },
    "Halfling": {
        "fr": "Halfelin",
        "loreFr": "Peuple discret, optimiste et chanceux, qui compense sa petite taille par sa ruse, sa solidarité et une résilience mentale remarquable.",
        "tipFr": "Yeux perçants (+2 pour Chercher les créatures cachées/invisibles et jet nu réduit contre Masqué) + accès au fameux don Chance halfeline !",
        "tipEn": "Keen Eyes (+2 to Seek hidden/undetected creatures, lower flat check vs concealed) plus the iconic Halfling Luck feat line.",
        "synergies": ["Rogue", "Ranger", "Cleric", "Monk", "Druid"],
    },
    "Hobgoblin": {
        "fr": "Hobgobelin",
        "loreFr": "Gobelinoïdes disciplinés, tactiques et endurcis, bâtisseurs de citadelles militaires et maîtres de l'alchimie de guerre.",
        "tipFr": "Vision dans le noir + excellente synergie Intimidation/Alchimie (Remorseless Lash maintient Effrayé sur les ennemis touchés !).",
        "tipEn": "Darkvision and standout Intimidation/Alchemy feats (Remorseless Lash keeps Frightened active on hit!).",
        "synergies": ["Fighter", "Alchemist", "Inventor", "Wizard", "Commander"],
    },
    "Human": {
        "fr": "Humain",
        "loreFr": "Peuple le plus répandu et polyvalent de Golarion, porté par l'ambition, l'adaptabilité et la diversité de ses cultures.",
        "tipFr": "2 boosts libres sans défaut ! Dons d'ascendance parmi les plus puissants du jeu (Ambition naturelle = don de classe niv. 1 supplémentaire, Entraînement général).",
        "tipEn": "Two free boosts and no flaw! Features some of the strongest feats in PF2e (Natural Ambition, General Training, Cooperative Nature).",
        "synergies": ["Fighter", "Wizard", "Cleric", "Rogue", "Toutes classes / Any"],
    },
    "Jotunborn": {
        "fr": "Né-des-Jotuns (Jotunborn)",
        "loreFr": "Géants humanoïdes forgés à partir du sang des anciens titans pour veiller sur l'Univers, gardiens stoïques de l'équilibre cosmique.",
        "tipFr": "Ascendance Battlecry! de Taille Grande (Large, 10 PV) dès le niv. 1, avec le trait Géant. Vérifie l'encombrement dans les donjons étroits.",
        "tipEn": "Battlecry! Rare Large ancestry (10 HP) with Giant trait. Track Large-creature positioning in tight dungeons.",
        "synergies": ["Fighter", "Barbarian", "Champion", "Cleric", "Guardian"],
    },
    "Kashrishi": {
        "fr": "Kashrishi",
        "loreFr": "Petits humanoïdes empathiques évoquant des rhinocéros cristallins, doués d'une corne luminescente et d'une sensibilité psychique innée.",
        "tipFr": "Trait Rare. Sens empathique (perception imprécise des émotions à 15 ft) et Corne lumineuse (lumière gratuite à volonté).",
        "tipEn": "Rare ancestry with Empathic Sense (imprecise 15 ft emotion sense) and free Glowing Horn light source.",
        "synergies": ["Psychic", "Kineticist", "Monk", "Bard", "Druid"],
    },
    "Kholo": {
        "fr": "Kholo (Gnoll)",
        "loreFr": "Humanoïdes à tête de hyène pragmatiques et loyaux envers leur clan, chasseurs rusés et artisans d'os (anciennement appelés Gnolls).",
        "tipFr": "Remaster de Gnoll dans Player Core 2 ! Morsure (1d6 perforant) gratuite dès le niveau 1 et excellents dons de combat en meute / Lutte.",
        "tipEn": "Remastered Gnoll in Player Core 2! Free 1d6 Bite attack and great pack-tactics / Grappling feats.",
        "synergies": ["Fighter", "Barbarian", "Magus", "Inventor", "Ranger"],
    },
    "Kitsune": {
        "fr": "Kitsune",
        "loreFr": "Esprits renards charismatiques capables de prendre forme humaine ou hybride, amateurs d'illusions, d'intrigues et de magie spirituelle.",
        "tipFr": "Changement de forme gratuit (1 action) entre forme hybride et forme alternative (humaine ou renard sans queue). Très fort en infiltration sociale.",
        "tipEn": "Free 1-action Change Shape between hybrid form and alternate form (human or tailless). Great for social intrigue.",
        "synergies": ["Sorcerer", "Bard", "Thaumaturge", "Oracle", "Rogue"],
    },
    "Kobold": {
        "fr": "Kobold",
        "loreFr": "Petits reptiliens rusés et adaptables qui s'imprègnent de la magie d'un puissant patron (dragon, fée, élémentaire ou fiélon) dans le Remaster.",
        "tipFr": "Remaster Player Core 2 : les kobolds ne sont plus limités aux dragons (héritages Draconique, Élémentaire, Féerique, Fiélon, etc.). 6 PV et défaut CON : à jouer agile !",
        "tipEn": "Remastered in Player Core 2: heritage now ties to any mighty patron (dragon, fey, elemental, fiend). Fragile (6 HP, CON flaw).",
        "synergies": ["Rogue", "Sorcerer", "Bard", "Gunslinger", "Swashbuckler"],
    },
    "Leshy": {
        "fr": "Léshi",
        "loreFr": "Esprits immortels de la nature incarnés dans de petits corps végétaux ou fongiques, gardiens curieux et bienveillants du monde sauvage.",
        "tipFr": "Devenu ascendance Courante (Player Core Remaster) ! Trait Plante et Nutrition végétale (pas besoin de rations si exposé au soleil/eau). Héritage Feuille = pas de dégâts de chute !",
        "tipEn": "Promoted to Common in Player Core! Plant trait + Plant Nourishment. Leaf Leshy takes zero falling damage.",
        "synergies": ["Druid", "Cleric", "Kineticist", "Monk", "Ranger"],
    },
    "Lizardfolk": {
        "fr": "Homme-lézard (Iruxi)",
        "loreFr": "Reptiliens anciens et astrologues patients, fiers de leurs traditions ancestrales, de leurs griffes naturelles et de leur endurance aquatique.",
        "tipFr": "Griffes (1d4 agile/finesse) + Adaptation aquatique (retient son souffle 15 rounds !). Excellent combattant naturel ou druide.",
        "tipEn": "Built-in Claws (1d4 agile, finesse) and Aquatic Adaptation (holds breath 15 rounds). Strong natural-weapon martial or Druid.",
        "synergies": ["Fighter", "Barbarian", "Druid", "Ranger", "Monk"],
    },
    "Merfolk": {
        "fr": "Ondin / Sirène (Merfolk)",
        "loreFr": "Peuple aquatique mi-humain mi-poisson des océans de Golarion, maîtres de la magie des courants, des présages et des chants envoûtants.",
        "tipFr": "ATTENTION MJ : Vitesse terrestre de seulement 5 ft (1,5 m) pour Nage 25 ft (7,5 m) ! Sur terre, nécessite un fauteuil roulant/aide de mobilité, une monture ou de la magie.",
        "tipEn": "GM WATCH: Only 5 ft Land Speed (25 ft Swim)! Needs a mobility aid, mount, or aquatic magic in land-based adventures.",
        "synergies": ["Bard", "Sorcerer", "Oracle", "Kineticist", "Swashbuckler"],
    },
    "Minotaur": {
        "fr": "Minotaure",
        "loreFr": "Humanoïdes bovins puissants et bâtisseurs de labyrinthes, aussi redoutables par leurs cornes que par leur sens de l'architecture et de la logique.",
        "tipFr": "Taille Grande (Large), 10 PV, Vision dans le noir et Cornes (1d8 perforant) dès le niveau 1 ! Attention aux espaces étroits et à l'allonge.",
        "tipEn": "Large size, 10 HP, Darkvision, and 1d8 Horns unarmed Strike at level 1! Watch tight dungeon passages.",
        "synergies": ["Fighter", "Barbarian", "Champion", "Guardian", "Monk"],
    },
    "Nagaji": {
        "fr": "Nagaji",
        "loreFr": "Serviteurs et hérauts humanoïdes à tête de serpent des puissantes nagas, animés d'un profond respect pour les lieux sacrés et la sagesse.",
        "tipFr": "10 PV, Vision nocturne et Crocs (1d6 perforant finesse) sans défaut d'attribut. Très solide en ligne de front ou lanceur résistant.",
        "tipEn": "10 HP, Low-Light Vision, 1d6 finesse Fangs, and no attribute flaw. Very sturdy martial or frontline caster.",
        "synergies": ["Fighter", "Champion", "Monk", "Cleric", "Sorcerer"],
    },
    "Nymph": {
        "fr": "Nymphe",
        "loreFr": "Fées gracieuses à l'affinité profonde avec un lieu ou un élément naturel, rayonnant d'une beauté surnaturelle et de magie primordiale.",
        "tipFr": "Trait Fée (Fey) et Objet lié (Bonded Item) issu du supplément Feybound. Profil très fort pour Barde, Ensorceleur ou Druide.",
        "tipEn": "Fey ancestry from Feybound with Bonded Item and Low-Light Vision. Natural fit for Charisma casters and primal magic.",
        "synergies": ["Bard", "Sorcerer", "Druid", "Oracle", "Swashbuckler"],
    },
    "Orc": {
        "fr": "Orc",
        "loreFr": "Peuple fier, endurant et courageux qui valorise la force d'âme, la solidarité face à l'adversité et les exploits héroïques.",
        "tipFr": "Ascendance Courante Remaster (Player Core) : 10 PV, Vision dans le noir, 2 boosts libres sans défaut, et accès à Férocité orque (reste à 1 PV au lieu de tomber !).",
        "tipEn": "Common in Player Core Remaster! 10 HP, Darkvision, two free boosts (no flaw), and iconic Orc Ferocity.",
        "synergies": ["Barbarian", "Fighter", "Champion", "Monk", "Toutes classes / Any"],
    },
    "Poppet": {
        "fr": "Poupée (Poppet)",
        "loreFr": "Petites figurines de tissu, de bois ou de porcelaine éveillées à la conscience par la magie ou la dévotion de leur créateur.",
        "tipFr": "Créature artificielle (Construct) + Vision dans le noir, MAIS Inflammable (faiblesse au feu = 1/3 du niveau, min 1) ! Attention aux boules de feu.",
        "tipEn": "Rare Construct with Darkvision, BUT Flammable (weakness to fire = 1/3 level, min 1)! Watch fire hazards.",
        "synergies": ["Bard", "Sorcerer", "Summoner", "Thaumaturge", "Kineticist"],
    },
    "Ratfolk": {
        "fr": "Homme-rat (Ysoki)",
        "loreFr": "Petits humanoïdes vifs, ingénieux et très attachés à leur communauté, experts de la récupération, de l'alchimie et des souterrains.",
        "tipFr": "Dents acérées (1d4 agile/finesse) + dons cultes (Abajoues / Cheek Pouches pour stocker des objets !). Parfait pour Alchimiste, Roublard ou Inventeur.",
        "tipEn": "1d4 agile/finesse Bite plus fan-favorite Cheek Pouches feat. Superb Alchemist, Rogue, or Inventor.",
        "synergies": ["Alchemist", "Inventor", "Rogue", "Investigator", "Wizard"],
    },
    "Samsaran": {
        "fr": "Samsaran",
        "loreFr": "Peuple à la peau bleue originaire de Zi Ha qui se réincarne à travers les siècles, conservant des bribes de savoir de ses vies antérieures.",
        "tipFr": "Cryptomnésie et Âme errante (peut se réincarner / puiser dans ses vies passées). Très adapté aux lanceurs de sorts Sagesse ou aux personnages érudits.",
        "tipEn": "Cryptomnesia and Wanderer's Soul tie mechanics directly to past lives. Great for Wisdom casters and lore-rich campaigns.",
        "synergies": ["Cleric", "Animist", "Druid", "Monk", "Kineticist"],
    },
    "Sarangay": {
        "fr": "Sarangay",
        "loreFr": "Humanoïdes à tête de buffle issus de Tian Xia, porteurs d'une gemme frontale luisante héritée d'un serment ancestral lié à la lune.",
        "tipFr": "Cornes (1d8) et Gemme frontale (lumière lunaire magique pouvant être activée via dons). Trait Rare de Tian Xia.",
        "tipEn": "1d8 Horns and lunar Head Gem (built-in light & feat synergies). Rare Tian Xia ancestry.",
        "synergies": ["Champion", "Fighter", "Barbarian", "Thaumaturge", "Bard"],
    },
    "Shisk": {
        "fr": "Shisk",
        "loreFr": "Gardiens reclus des montagnes du Mwangi au dos couvert de piquants d'os, passionnés par la collecte de savoirs rares et de secrets oubliés.",
        "tipFr": "Vision dans le noir et boost INT + Libre sans défaut. Dons orientés connaissances et piquants défensifs.",
        "tipEn": "Darkvision, INT + Free with no flaw, and Lore/quill feats. Great scholar-adventurer option.",
        "synergies": ["Wizard", "Witch", "Investigator", "Inventor", "Psychic"],
    },
    "Shoony": {
        "fr": "Shoony",
        "loreFr": "Petits humanoïdes canins au museau aplati, réputés pour leur bienveillance, leur travail acharné et leur optimisme tenace.",
        "tipFr": "Trait Rare (issu de l'aventure Life's Long Shadows). 6 PV et défaut CON, Museau aplati (+2 Perception odorat mais -2 vs odeurs nocives).",
        "tipEn": "Rare ancestry (6 HP, CON flaw). Blunt Snout gives +2 Perception for scents but -2 vs inhaled/olfactory hazards.",
        "synergies": ["Bard", "Rogue", "Sorcerer", "Swashbuckler", "Ranger"],
    },
    "Skeleton": {
        "fr": "Squelette",
        "loreFr": "Ossements réanimés ayant recouvré leur libre arbitre, oscillant entre humour macabre et quête de rédemption au sein du monde des vivants.",
        "tipFr": "IMPORTANT MJ : Trait Mort-vivant (Undead) = Soin du Vide (Void Healing) ! Le sort Heal le blesse et Harm le soigne ; Médecine nécessite le don Recoudre la chair (Stitch Flesh).",
        "tipEn": "CRITICAL GM RULE: Undead trait = Void Healing! Vitality Heal hurts them, Harm heals them; Treat Wounds requires Stitch Flesh feat.",
        "synergies": ["Rogue", "Swashbuckler", "Sorcerer", "Bard", "Oracle"],
    },
    "Sprite": {
        "fr": "Fée (Sprite)",
        "loreFr": "Fées minuscules et étincelantes liées au Premier Monde, dotées de magie naturelle et d'un sens aigu de l'honneur féerique.",
        "tipFr": "Taille Très petite (Tiny : allonge 0 ft en mêlée !) + Frappes magiques (attaques comptent comme magiques). Remasterisé dans Feybound (20 ft).",
        "tipEn": "Tiny size (0 ft melee reach!) + Magical Strikes. Remastered in Feybound; ideal for casters or ranged builds (or Corgi Mount!).",
        "synergies": ["Wizard", "Witch", "Psychic", "Rogue", "Summoner"],
    },
    "Strix": {
        "fr": "Strix",
        "loreFr": "Humanoïdes ailés nocturnes originaires des pics du Chéliax, fiers protecteurs de leurs nids et longtemps méfiants envers les humains.",
        "tipFr": "Remasterisé dans Cheliax, Infernal Inheritance ! Ailes (+1 aux tests de Saut, vol complet accessible via dons de plus haut niveau).",
        "tipEn": "Remastered in Cheliax! Wings boost Leap early and unlock sustained Flight at higher levels.",
        "synergies": ["Ranger", "Rogue", "Fighter", "Monk", "Gunslinger"],
    },
    "Surki": {
        "fr": "Surki",
        "loreFr": "Insectoïdes souterrains issus de Howl of the Wild, se nourrissant d'énergie magique ambiante pour muter et se renforcer.",
        "tipFr": "Vision dans le noir et Magiphage (absorbe l'énergie magique pour obtenir des avantages via ses dons). Trait Rare.",
        "tipEn": "Rare Howl of the Wild ancestry with Darkvision and Magiphage (magic-eating adaptation feats).",
        "synergies": ["Kineticist", "Barbarian", "Fighter", "Druid", "Monk"],
    },
    "Tanuki": {
        "fr": "Tanuki",
        "loreFr": "Esprits chiens viverrins joviaux de Tian Xia, farceurs épicuriens capables de se métamorphoser en objets ou en humains.",
        "tipFr": "10 PV malgré la Taille Petite ! Changement de forme intégré (forme de statue/objet ou humanoïde). Excellent tank ou barde décalé.",
        "tipEn": "10 HP despite Small size! Built-in Change Shape (including mundane object disguise). Surprisingly tough frontliner or Bard.",
        "synergies": ["Bard", "Champion", "Kineticist", "Sorcerer", "Barbarian"],
    },
    "Tengu": {
        "fr": "Tengu",
        "loreFr": "Humanoïdes corvidés voyageurs, marins superstitieux et collectionneurs de lames ou de curiosités magiques.",
        "tipFr": "Remaster Player Core 2 : 6 PV, DEX + Libre (sans défaut), Bec acéré (1d6 perforant finesse) et accès aux dons d'épées/tempêtes.",
        "tipEn": "Remastered in Player Core 2: 6 HP, DEX + Free (no flaw), 1d6 finesse Sharp Beak, plus sword & storm feats.",
        "synergies": ["Rogue", "Swashbuckler", "Ranger", "Fighter", "Gunslinger"],
    },
    "Tripkee": {
        "fr": "Tripkee (Grippli)",
        "loreFr": "Petits humanoïdes batraciens agiles des canopées et marécages, grimpeurs nés et défenseurs discrets de leurs communautés (ex-Grippli).",
        "tipFr": "Remaster de Grippli dans Player Core 2 ! Grimpeur naturel (+2 Athlétisme pour Escalader / dons de langue préhensile et saut).",
        "tipEn": "Remastered Grippli in Player Core 2! Natural Climber and great leaping/tongue-utility feats.",
        "synergies": ["Ranger", "Rogue", "Monk", "Druid", "Cleric"],
    },
    "Vanara": {
        "fr": "Vanara",
        "loreFr": "Humanoïdes simiesques espiègles et philosophes dotés d'une queue préhensile, amateurs d'acrobaties et de sagesse pragmatique.",
        "tipFr": "Queue préhensile (peut accomplir des actions Interagir simples comme ouvrir une porte, mais pas manier d'armes/boucliers). DEX + Libre, sans défaut.",
        "tipEn": "Prehensile Tail (simple Interact actions like opening doors, cannot wield weapons/shields). DEX + Free, no flaw.",
        "synergies": ["Monk", "Rogue", "Ranger", "Swashbuckler", "Druid"],
    },
    "Vishkanya": {
        "fr": "Vishkanya",
        "loreFr": "Humanoïdes ophidiens gracieux au sang naturellement venimeux, héritiers d'une culture secrète d'artistes, d'espions et d'érudits.",
        "tipFr": "Venin inné utilisable 1/jour dès le niv. 1 pour empoisonner une arme ou une attaque à mains nues. DEX + Libre, sans défaut.",
        "tipEn": "Innate Venom usable 1/day at level 1 to coat weapons/unarmed attacks. DEX + Free, no flaw.",
        "synergies": ["Rogue", "Ranger", "Swashbuckler", "Alchemist", "Monk"],
    },
    "Wayang": {
        "fr": "Wayang",
        "loreFr": "Petits êtres d'ombre issus de Tian Xia, artistes de marionnettes et philosophes entretenant un lien intime avec leur propre ombre vivante.",
        "tipFr": "Vision dans le noir et héritages liés à leur Ombre (marche sur l'eau, +5 ft Vitesse, dons de Représentation). 8 PV mais défaut CON.",
        "tipEn": "Darkvision and shadow-themed heritages (+5 ft Speed, water-walking, performance). 8 HP with CON flaw.",
        "synergies": ["Bard", "Rogue", "Sorcerer", "Swashbuckler", "Shadowcaster"],
    },
    "Yaksha": {
        "fr": "Yaksha",
        "loreFr": "Gardiens liés par des vœux sacrés et marqués par des énergies spirituelles de Tian Xia, protecteurs des voyageurs et des sanctuaires.",
        "tipFr": "Héritages fondés sur des Vœux (Vows) octroyant des résistances ou bonus précis. Trait Rare, profil robuste CON/CHA.",
        "tipEn": "Rare Tian Xia ancestry whose heritages are sacred Vows granting targeted protections. Sturdy CON/CHA profile.",
        "synergies": ["Champion", "Sorcerer", "Bard", "Kineticist", "Oracle"],
    },
    "Yaoguai": {
        "fr": "Yaoguai",
        "loreFr": "Animaux, plantes, éléments ou objets jadis ordinaires ayant atteint l'éveil spirituel et la forme humanoïde à force de méditation ou de magie.",
        "tipFr": "Changement de forme intégré entre forme humanoïde et forme originelle (animal, plante, élément, objet ou céleste selon l'héritage). Trait Rare.",
        "tipEn": "Rare Tian Xia ancestry with Change Shape tied to origin heritage (Animal, Vegetation, Elements, Item, Celestial).",
        "synergies": ["Sorcerer", "Kineticist", "Bard", "Oracle", "Monk"],
    },
}

# Hand-curated French metadata for all 18 Versatile Heritages
VERSATILE_META = {
    "Aiuvarin": {
        "fr": "Aiuvarin (Demi-elfe)",
        "loreFr": "Personnage d'ascendance mixte portant du sang elfique (remplace le « Demi-elfe » Legacy, désormais applicable à N'IMPORTE quelle ascendance !).",
        "mechFr": "Traits Elfe & Aiuvarin, Vision nocturne, accès aux dons d'ascendance Elfe et Aiuvarin.",
        "mechEn": "Elf & Aiuvarin traits, Low-Light Vision, access to Elf and Aiuvarin ancestry feats.",
        "tipFr": "Remaster Player Core : un Nain, un Orc ou un Gobelin peut désormais être Aiuvarin (pas seulement un Humain) !",
        "tipEn": "Player Core Remaster: ANY ancestry (not just Human) can take Aiuvarin to gain Elf traits and feats.",
    },
    "Dromaar": {
        "fr": "Dromaar (Demi-orc)",
        "loreFr": "Personnage d'ascendance mixte portant du sang orc (remplace le « Demi-orc » Legacy, désormais applicable à toute ascendance).",
        "mechFr": "Traits Orc & Dromaar, Vision nocturne, accès aux dons d'ascendance Orc (dont Férocité orque) et Dromaar.",
        "mechEn": "Orc & Dromaar traits, Low-Light Vision, access to Orc (e.g. Orc Ferocity) and Dromaar ancestry feats.",
        "tipFr": "Permet à n'importe quelle ascendance d'obtenir les dons ultra-résistants des Orcs (Férocité orque, Vision dans le noir).",
        "tipEn": "Lets any ancestry tap into Orc toughness feats like Orc Ferocity and Darkvision.",
    },
    "Nephilim": {
        "fr": "Néphilim (Aasimar / Tieffelin)",
        "loreFr": "Descendant planaire touché par la magie des plans extérieurs : célestes, fiélons ou moniteurs (fusionne Aasimar, Tieffelin, Aphorite et Ganzi dans le Remaster).",
        "mechFr": "Trait Néphilim, Vision nocturne (ou Vision dans le noir si déjà Vision nocturne), accès aux lignages célestes, fiélons et moniteurs.",
        "mechEn": "Nephilim trait, Low-Light Vision (or Darkvision if you already have Low-Light), access to celestial, fiendish, and monitor lineages.",
        "tipFr": "Player Core Remaster : remplace Aasimar et Tieffelin sous un seul héritage polyvalent unifié, très populaire et flexible.",
        "tipEn": "Player Core Remaster unified planar scion replacing legacy Aasimar, Tiefling, Aphorite, and Ganzi.",
    },
    "Changeling": {
        "fr": "Changelin (Changeling)",
        "loreFr": "Enfant d'une guenaude (hag) reconnaissable à ses yeux vairons, attiré par l'Appel occulte de sa mère mais libre de tracer sa propre voie.",
        "mechFr": "Trait Changelin, Vision nocturne (ou Vision dans le noir), griffes/lignages occultes via dons.",
        "mechEn": "Changeling trait, Low-Light Vision (or Darkvision), hag-lineage occult ancestry feats.",
        "tipFr": "Superbe accroche narrative pour le MJ autour de l'Appel de la guenaude et des dons de sorcellerie/griffes.",
        "tipEn": "Rich GM plot hook via the Hag's Call, with strong occult and claw feat options.",
    },
    "Dhampir": {
        "fr": "Dhampir",
        "loreFr": "Descendant mortel d'un vampire, mi-vivant mi-mort-vivant, doté d'une pâleur sépulcrale et d'un magnétisme troublant.",
        "mechFr": "Trait Dhampir, Vision nocturne (ou Vision dans le noir), Soin du Vide (Void Healing) !",
        "mechEn": "Dhampir trait, Low-Light Vision (or Darkvision), Void Healing!",
        "tipFr": "ATTENTION MJ : possède Void Healing (Soin du Vide) ! Le sort Heal le blesse et Harm le soigne ; Médecine fonctionne normalement car il est vivant (contrairement au Squelette).",
        "tipEn": "GM WATCH: Has Void Healing (Heal hurts, Harm heals), though Treat Wounds still works since dhampirs are living creatures.",
    },
    "Dragonblood": {
        "fr": "Sang-de-Dragon (Dragonblood)",
        "loreFr": "Mortel portant l'empreinte d'un dragon (cornes, écailles, queue ou souffle draconique), introduit dans Player Core 2.",
        "mechFr": "Trait Sang-de-Dragon, choix d'un modèle draconique (résistance élémentaire + accès au souffle, écailles et ailes via dons).",
        "mechEn": "Dragonblood trait, pick a dragon exemplar (energy resistance + breath weapon, scales, and wings via feats).",
        "tipFr": "Nouvel héritage phare de Player Core 2 : fonctionne avec les nouveaux dragons Remaster (Fortune, Mirage, Empyréen, Diabolique, Corrompu, etc.).",
        "tipEn": "Flagship Player Core 2 versatile heritage supporting all Remaster dragon types (Fortune, Mirage, Empyreal, Diabolic, etc.).",
    },
    "Duskwalker": {
        "fr": "Marcheur du Crépuscule (Duskwalker)",
        "loreFr": "Âme réincarnée grâce à un pacte avec les psychopompes du Cimetière, vouée à préserver le cycle de la vie et de la mort.",
        "mechFr": "Trait Duskwalker, Vision dans le noir (si déjà Vision nocturne), bonus +1 aux sauvegardes contre les effets de Mort et d'énergie du Vide.",
        "mechEn": "Duskwalker trait, Low-Light Vision (or Darkvision), +1 circumstance bonus to saves vs death effects and void damage/effects.",
        "tipFr": "Remasterisé dans Player Core 2 ! Idéal pour les campagnes contre les morts-vivants.",
        "tipEn": "Remastered in Player Core 2! Standout pick for undead-heavy campaigns.",
    },
    "Ardande": {
        "fr": "Ardande (Génie-kin du Bois)",
        "loreFr": "Génie-kin lié au Plan élémentaire du Bois, à la peau moussue ou aux cheveux parcourus de lianes vivantes.",
        "mechFr": "Trait Ardande, Vision nocturne, accès aux dons élémentaires du Bois (Rage of Elements).",
        "mechEn": "Ardande trait, Low-Light Vision, access to Plane of Wood elemental feats (Rage of Elements).",
        "tipFr": "Introduit dans Rage of Elements avec le retour des plans du Bois et du Métal.",
        "tipEn": "Introduced in Rage of Elements alongside the Plane of Wood.",
    },
    "Talos": {
        "fr": "Talos (Génie-kin du Métal)",
        "loreFr": "Génie-kin issu du Plan élémentaire du Métal, dont la peau brille de reflets d'or, de fer ou de minerai brut.",
        "mechFr": "Trait Talos, Vision nocturne, accès aux dons élémentaires du Métal (armure métallique, fer froid, électricité).",
        "mechEn": "Talos trait, Low-Light Vision, access to Plane of Metal feats (metallic skin, cold iron, magnetism).",
        "tipFr": "Introduit dans Rage of Elements : excellente synergie avec Kinétiste Métal, Guerrier ou Forgeron.",
        "tipEn": "From Rage of Elements: natural synergy with Metal Kineticist, Fighter, or crafting builds.",
    },
    "Ifrit": {
        "fr": "Ifrit (Génie-kin du Feu)",
        "loreFr": "Descendant d'éfrits, de salamandres ou de créatures du Plan du Feu, animé d'une passion ardente.",
        "mechFr": "Trait Ifrit, Vision nocturne, accès aux dons élémentaires du Feu (résistance feu, flammes).",
        "mechEn": "Ifrit trait, Low-Light Vision, access to Fire geniekin feats (fire resistance, flame magic).",
        "tipFr": "Classique parmi les génies-kin : très polyvalent pour les lanceurs de feu ou martiaux flamboyants.",
        "tipEn": "Classic Fire geniekin offering fire resistance and flame-themed ancestry feats.",
    },
    "Oread": {
        "fr": "Oréade (Génie-kin de la Terre)",
        "loreFr": "Descendant d'élémentaires de Terre ou de dragons de cristal, stoïque, patient et solide comme le roc.",
        "mechFr": "Trait Oréade, Vision nocturne, accès aux dons de Terre (résistance physique, terrain difficile rocheux).",
        "mechEn": "Oread trait, Low-Light Vision, access to Earth geniekin feats (steady footing, stone defenses).",
        "tipFr": "Très solide pour les défenseurs et guerriers cherchant de la stabilité tactique.",
        "tipEn": "Great defensive/stability feats for tanks and frontline martials.",
    },
    "Sylph": {
        "fr": "Sylphe (Génie-kin de l'Air)",
        "loreFr": "Descendant de djinns ou d'êtres du Plan de l'Air, vif, curieux et porté par les courants célestes.",
        "mechFr": "Trait Sylphe, Vision nocturne, accès aux dons de l'Air (+5 ft Vitesse via Swift, vol à haut niveau).",
        "mechEn": "Sylph trait, Low-Light Vision, access to Air geniekin feats (+5 ft Speed via Swift, flight later).",
        "tipFr": "Le don Swift (+5 ft Vitesse) est l'un des meilleurs choix de mobilité de niveau 1 du jeu.",
        "tipEn": "The Swift feat (+5 ft Speed) makes Sylph a top mobility pick for slower ancestries like Dwarf.",
    },
    "Undine": {
        "fr": "Ondin (Génie-kin de l'Eau)",
        "loreFr": "Mortel lié au Plan de l'Eau et aux marids, fluide, adaptable et à l'aise dans les profondeurs.",
        "mechFr": "Trait Ondin, trait Amphibie et Vitesse de Nage 10 ft (3 m) dès le niveau 1 !",
        "mechEn": "Undine trait, Amphibious trait, and Swim Speed 10 ft right at level 1!",
        "tipFr": "L'un des rares héritages polyvalents donnant immédiatement la respiration aquatique et une vitesse de nage.",
        "tipEn": "One of the few versatile heritages granting Amphibious and a Swim Speed immediately at level 1.",
    },
    "Suli": {
        "fr": "Suli (Génie-kin Multi-éléments)",
        "loreFr": "Descendant de janns incarnant l'équilibre changeant des quatre éléments primordiaux (air, terre, feu, eau).",
        "mechFr": "Trait Suli, Vision nocturne, accès aux dons élémentaires polyvalents (assaut élémentaire).",
        "mechEn": "Suli trait, Low-Light Vision, access to multi-elemental geniekin feats (Elemental Assault).",
        "tipFr": "Assaut élémentaire permet d'ajouter des dégâts d'énergie adaptables aux faiblesses des ennemis.",
        "tipEn": "Elemental Assault lets martials trigger elemental weaknesses on demand.",
    },
    "Fadrim": {
        "fr": "Fadrim (Touché par le Premier Monde)",
        "loreFr": "Mortel imprégné par la magie chaotique et primordiale du Premier Monde (introduit dans Feybound).",
        "mechFr": "Trait Fadrim, Faiblesse au fer froid (1/2 niveau), accès aux dons féeriques de mutabilité.",
        "mechEn": "Fadrim trait, Cold Iron weakness (half level), access to First World fey-touched feats.",
        "tipFr": "Attention à la faiblesse au fer froid dès le niveau 1, compensée par des pouvoirs féeriques uniques.",
        "tipEn": "Watch the built-in Cold Iron weakness, balanced by unique First World feats from Feybound.",
    },
    "Hungerseed": {
        "fr": "Graine-de-Faim / Demi-Oni (Hungerseed)",
        "loreFr": "Descendant d'un oni issu de Tian Xia, porteur de cornes et d'un appétit surnaturel qu'il apprend à maîtriser.",
        "mechFr": "Trait Hungerseed, Vision nocturne, forme d'oni grandie / dons de force et d'armes d'oni.",
        "mechEn": "Hungerseed trait, Low-Light Vision, oni-form growth & martial ancestry feats.",
        "tipFr": "Issu du Tian Xia Character Guide : excellent choix martial avec transformation en forme d'oni.",
        "tipEn": "From Tian Xia Character Guide: awesome martial versatile heritage with an oni-form transformation.",
    },
    "Beastkin": {
        "fr": "Sang-de-Bête (Beastkin)",
        "loreFr": "Humanoïde animé par le sang d'une bête sauvage, capable de prendre une forme hybride dotée de mâchoires et de sens animaux.",
        "mechFr": "Trait Rare & Beastkin (humanoïdes uniquement), Changement de forme (hybride avec attaque Mâchoires 1d4 agile/finesse).",
        "mechEn": "Rare Beastkin trait (humanoids only), Change Shape into hybrid form with 1d4 agile/finesse Jaws.",
        "tipFr": "Réservé aux ascendances ayant le trait Humanoïde. Permet de jouer un lycanthrope/métamorphe équilibré.",
        "tipEn": "Humanoids only. The cleanest way to play a balanced shifter/were-touched hero.",
    },
    "Reflection": {
        "fr": "Reflet (Reflection)",
        "loreFr": "Double magique ou miroir né d'un rituel raté ou d'un artefact planaire, cherchant sa propre destinée loin de son original.",
        "mechFr": "Trait Rare & Reflet, Vision nocturne (ou bonus clones/miroirs via dons de Dark Archive Remastered).",
        "mechEn": "Rare Reflection trait, mirror/clone-themed ancestry feats from Dark Archive (Remastered).",
        "tipFr": "Remasterisé dans Dark Archive (Remastered) : immense potentiel dramatique autour de l'original du PJ.",
        "tipEn": "Remastered in Dark Archive (Remastered): huge campaign drama if the PC's original ever shows up.",
    },
}

# Explicit heritage overrides for non-suffix heritage names
HERITAGE_EXPLICIT = {
    "Ancient Ash": "Ghoran",
    "Enchanting Lily": "Ghoran",
    "Strong Oak": "Ghoran",
    "Thorned Rose": "Ghoran",
    "Athamasi": "Kashrishi",
    "Lethoci": "Kashrishi",
    "Nascent": "Kashrishi",
    "Trogloshi": "Kashrishi",
    "Xyloshi": "Kashrishi",
    "Born of Animal": "Yaoguai",
    "Born of Celestial": "Yaoguai",
    "Born of Elements": "Yaoguai",
    "Born of Item": "Yaoguai",
    "Born of Vegetation": "Yaoguai",
    "Dijiang": "Yaoguai",
    "Climbing Animal": "Awakened Animal",
    "Flying Animal": "Awakened Animal",
    "Running Animal": "Awakened Animal",
    "Swimming Animal": "Awakened Animal",
    "Deep Rat": "Ratfolk",
    "Desert Rat": "Ratfolk",
    "Longsnout Rat": "Ratfolk",
    "Sewer Rat": "Ratfolk",
    "Shadow Rat": "Ratfolk",
    "Snow Rat": "Ratfolk",
    "Tunnel Rat": "Ratfolk",
    "Homing Drake": "Dragonet",
    "House Drake": "Dragonet",
    "Rite of Invocation": "Conrasu",
    "Rite of Knowing": "Conrasu",
    "Rite of Light": "Conrasu",
    "Rite of Passage": "Conrasu",
    "Rite of Reinforcement": "Conrasu",
    "Shadow of the Courtier": "Wayang",
    "Shadow of the Hermit": "Wayang",
    "Shadow of the Sailor": "Wayang",
    "Shadow of the Smith": "Wayang",
    "Shadow of the Wanderer": "Wayang",
    "Deny Lady Nanbyo's Charity": "Yaksha",
    "Deny the Firstborn Pursuit": "Yaksha",
    "Deny the Traitor's Rebirth": "Yaksha",
    "Respite of Cloudless Paths": "Yaksha",
    "Respite of Loam and Leaf": "Yaksha",
    "Respite of a Thousand Roofs": "Yaksha",
}

SPEED_OVERRIDES = {
    "Athamaru": {"land": 20, "swim": 25, "labelEn": "20 ft, Swim 25 ft", "labelFr": "20 ft (6 m), Nage 25 ft (7,5 m)"},
    "Azarketi": {"land": 20, "swim": 30, "labelEn": "20 ft, Swim 30 ft", "labelFr": "20 ft (6 m), Nage 30 ft (9 m)"},
    "Merfolk": {"land": 5, "swim": 25, "labelEn": "5 ft, Swim 25 ft", "labelFr": "5 ft (1,5 m), Nage 25 ft (7,5 m)"},
    "Awakened Animal": {"land": 0, "labelEn": "By heritage (20–30 ft)", "labelFr": "Selon héritage (20–30 ft)"},
}

HP_OVERRIDES = {
    "Awakened Animal": "6/8/10",
}

STD_SIDEBAR_KEYS = {
    "Hit Points", "Size", "Speed", "Attribute Boosts", "Attribute Flaws",
    "Ability Boosts", "Ability Flaw", "Languages"
}


def clean_md_text(s):
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = re.sub(r"\[([^\]]+)\]\([^\)]+\)", r"\1", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def extract_sidebar(md):
    idx = (md or "").find('<title level="3">Hit Points</title>')
    if idx == -1:
        return []
    sub = md[idx:]
    blocks = re.findall(r'<title level="3">(.*?)</title>\s*(.*?)(?=<title level="3">|\Z)', sub, re.S)
    return [(clean_md_text(t), clean_md_text(b)) for t, b in blocks]


def parse_boosts(raw_attr):
    if not raw_attr:
        return ["FREE", "FREE"]
    out = []
    for item in raw_attr:
        low = item.lower()
        if "two free" in low:
            return ["FREE", "FREE"]
        mapped = ATTR_MAP.get(item)
        if mapped:
            out.append(mapped)
    return out or ["FREE", "FREE"]


def parse_vision(a, sidebar):
    v = a.get("vision")
    if v:
        return v
    for title, _ in sidebar:
        tl = title.lower()
        if "darkvision" in tl:
            return "Darkvision"
        if "low-light" in tl or "low light" in tl:
            return "Low-Light Vision"
    return "Normal"


def format_speed(name, speed_obj, speed_raw):
    if name in SPEED_OVERRIDES:
        return SPEED_OVERRIDES[name]
    land = (speed_obj or {}).get("land")
    if not land and speed_raw:
        m = re.search(r"(\d+)", str(speed_raw))
        if m:
            land = int(m.group(1))
    land = land or 25
    meters = str(round(land * 0.3, 1)).replace(".0", "").replace(".", ",")
    return {
        "land": land,
        "labelEn": f"{land} ft",
        "labelFr": f"{land} ft ({meters} m)",
    }


def main():
    with open("/tmp/aon_es_ancestries.json", encoding="utf-8") as f:
        raw_ancs = [h["_source"] for h in json.load(f)["hits"]["hits"] if not h["_source"].get("remaster_id")]
    with open("/tmp/aon_es_heritages_all.json", encoding="utf-8") as f:
        raw_hers = [h["_source"] for h in json.load(f)["hits"]["hits"] if not h["_source"].get("remaster_id")]

    real_ancs = sorted([a for a in raw_ancs if a.get("type") == "Ancestry"], key=lambda x: x["name"])
    raw_vhs = sorted([a for a in raw_ancs if a.get("type") == "Versatile Heritage"], key=lambda x: x["name"])

    anc_names = [a["name"] for a in real_ancs]
    vh_names = {v["name"] for v in raw_vhs}
    skip_hers = vh_names | {"Aasimar", "Tiefling", "Aphorite", "Ganzi", "Half-Elf", "Half-Orc", "Three Kobolds in a Trench Coat"}

    # Map heritages to ancestries
    hers_by_anc = {n: [] for n in anc_names}
    for h in sorted(raw_hers, key=lambda x: x["name"]):
        nm = h["name"]
        if nm in skip_hers:
            continue
        target = HERITAGE_EXPLICIT.get(nm)
        if not target:
            for an in sorted(anc_names, key=len, reverse=True):
                if nm.endswith(" " + an) or nm == an:
                    target = an
                    break
        if target and target in hers_by_anc:
            # Avoid duplicates by name (prefer newer release)
            existing = {x["name"]: idx for idx, x in enumerate(hers_by_anc[target])}
            entry = {
                "name": nm,
                "rarity": h.get("rarity") or "common",
                "summary": (h.get("summary") or "").strip(),
                "source": h.get("primary_source") or "",
                "url": "https://2e.aonprd.com" + h.get("url", ""),
                "_rel": h.get("release_date") or "",
            }
            if nm in existing:
                old = hers_by_anc[target][existing[nm]]
                if entry["_rel"] >= old["_rel"]:
                    hers_by_anc[target][existing[nm]] = entry
            else:
                hers_by_anc[target].append(entry)

    # Strip internal _rel
    for k in hers_by_anc:
        for item in hers_by_anc[k]:
            item.pop("_rel", None)

    ancestries_out = []
    for a in real_ancs:
        nm = a["name"]
        meta = ANCESTRY_META[nm]
        sb = extract_sidebar(a.get("markdown", ""))
        vision = parse_vision(a, sb)
        spd = format_speed(nm, a.get("speed"), a.get("speed_raw"))
        hp = HP_OVERRIDES.get(nm, a.get("hp") or 8)
        boosts = parse_boosts(a.get("attribute"))
        flaw_raw = a.get("attribute_flaw") or []
        flaw = ATTR_MAP.get(flaw_raw[0]) if flaw_raw else None
        specials = [
            {"name": t, "text": b[:260] + ("…" if len(b) > 260 else "")}
            for t, b in sb
            if t not in STD_SIDEBAR_KEYS and t.lower() not in ("darkvision", "low-light vision", "low light vision")
        ]
        ancestries_out.append({
            "id": re.sub(r"[^a-z0-9]+", "-", nm.lower()).strip("-"),
            "name": nm,
            "nameFr": meta["fr"],
            "rarity": a.get("rarity") or "common",
            "hp": hp,
            "sizes": a.get("size") or ["Medium"],
            "speedLand": spd["land"],
            "speedSwim": spd.get("swim", 0),
            "speedEn": spd["labelEn"],
            "speedFr": spd["labelFr"],
            "boosts": boosts,
            "flaw": flaw,
            "vision": vision,
            "languages": a.get("language") or ["Common"],
            "traits": [t for t in (a.get("trait") or []) if t.lower() not in ("uncommon", "rare", "common")],
            "specials": specials,
            "heritages": hers_by_anc.get(nm, []),
            "source": (a.get("primary_source_raw") or a.get("primary_source") or ""),
            "sourceBook": a.get("primary_source") or "",
            "aonUrl": "https://2e.aonprd.com" + a.get("url", ""),
            "loreFr": meta["loreFr"],
            "loreEn": (a.get("summary") or "").strip(),
            "tipFr": meta["tipFr"],
            "tipEn": meta["tipEn"],
            "synergies": meta["synergies"],
        })

    versatile_out = []
    for v in raw_vhs:
        nm = v["name"]
        meta = VERSATILE_META[nm]
        # find matching heritage entry for exact Heritage URL & full mechanics
        h_matches = [h for h in raw_hers if h["name"] == nm]
        h_best = sorted(h_matches, key=lambda x: x.get("release_date") or "", reverse=True)[0] if h_matches else None
        versatile_out.append({
            "id": "vh-" + re.sub(r"[^a-z0-9]+", "-", nm.lower()).strip("-"),
            "name": nm,
            "nameFr": meta["fr"],
            "rarity": v.get("rarity") or "uncommon",
            "traits": [t for t in (v.get("trait") or []) if t.lower() not in ("uncommon", "rare", "common")],
            "mechFr": meta["mechFr"],
            "mechEn": meta["mechEn"],
            "loreFr": meta["loreFr"],
            "loreEn": (v.get("summary") or "").strip(),
            "tipFr": meta["tipFr"],
            "tipEn": meta["tipEn"],
            "source": (v.get("primary_source_raw") or v.get("primary_source") or ""),
            "sourceBook": v.get("primary_source") or "",
            "aonUrl": "https://2e.aonprd.com" + v.get("url", ""),
            "heritageUrl": ("https://2e.aonprd.com" + h_best["url"]) if h_best else ("https://2e.aonprd.com" + v.get("url", "")),
        })

    payload = {
        "meta": {
            "source": "Archives of Nethys (2e.aonprd.com) — Pathfinder 2e Remaster",
            "ancestryCount": len(ancestries_out),
            "versatileCount": len(versatile_out),
            "heritageCount": sum(len(a["heritages"]) for a in ancestries_out),
        },
        "ancestries": ancestries_out,
        "versatileHeritages": versatile_out,
    }

    js = (
        "/* Auto-generated from Archives of Nethys PF2e Remaster data */\n"
        "window.PF2E_DATA = window.PF2E_DATA || {};\n"
        "window.PF2E_DATA.ANCESTRIES_DICT = "
        + json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(js)

    print(f"Wrote {OUT_PATH}: {len(ancestries_out)} ancestries, {len(versatile_out)} versatile heritages, {payload['meta']['heritageCount']} mapped heritages ({os.path.getsize(OUT_PATH)/1024:.1f} KB)")


if __name__ == "__main__":
    main()
