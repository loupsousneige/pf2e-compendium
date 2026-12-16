#!/usr/bin/env python3
"""
Generator for the 6 enriched, 100%-offline standalone PF2e Remaster character sheets
in fiches/fiche-*.html (Goblin Lv.3 Party).

Each generated HTML file is completely self-contained (inline PF2e Dark-Gold CSS,
clean @media print stylesheet, offline French descriptions for every feat, spell,
special ability, weapon & gear item, interactive tabs, live HP/MAP/class toggles,
and localStorage persistence).
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pf2e_ref_fr import REF_DATA, REF_MODAL_CSS, build_ref_modal_js

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(BASE, "fiches")

# ---------------------------------------------------------------------------
# OFFLINE BILINGUAL ENCYCLOPEDIA (FR & EN — Feats, Abilities, Spells, Gear)
# ---------------------------------------------------------------------------
GLOSSARY = {
    # === ARMES / WEAPONS ===
    "Dogslicer": {
        "fr": "Tranche-chien",
        "tag": "Arme Gobelin • 1 main",
        "tag_en": "Goblin Weapon • 1-handed",
        "traits": ["Agile", "Backstabber", "Finesse", "Goblin"],
        "desc": "Lame courte et recourbée typique des gobelins. Agile (MAP -4/-8), Finesse (peut utiliser Dex) et Backstabber (+1 dégât de précision contre cible Prise par surprise / Off-Guard).",
        "desc_en": "Classic short, curved goblin blade. Agile (MAP -4/-8), Finesse (can use Dex to hit), and Backstabber (+1 precision damage against an Off-Guard target)."
    },
    "Hatchet": {
        "fr": "Hachette",
        "tag": "Arme simple/martiale • 1 main",
        "tag_en": "Martial Weapon • 1-handed",
        "traits": ["Agile", "Sweep", "Thrown 10 ft"],
        "desc": "Hache légère polyvalente : Agile (MAP -4/-8), Balayage (+1 circonstance à l'attaque si tu as déjà attaqué une autre cible ce tour) et Lancer 10 pieds (3 m).",
        "desc_en": "Versatile light axe: Agile (MAP -4/-8), Sweep (+1 circumstance bonus to hit if you already attacked a different target this turn), and Thrown 10 ft."
    },
    "Jaws": {
        "fr": "Mâchoires",
        "tag": "Attaque à mains nues",
        "tag_en": "Unarmed Attack",
        "traits": ["Finesse", "Unarmed"],
        "desc": "Morsure vicieuse de Gobelin Dents-rasoirs améliorée par Affûteur de crocs (d8). Laisse tes mains libres et inflige des dégâts contondants, perforants ou tranchants au choix.",
        "desc_en": "Vicious Razortooth Goblin bite upgraded by Fang Sharpener (d8). Keeps your hands free and deals bludgeoning, piercing, or slashing damage of your choice."
    },
    "Greatsword": {
        "fr": "Épée à deux mains",
        "tag": "Arme martiale • 2 mains",
        "tag_en": "Martial Weapon • 2-handed",
        "traits": ["Versatile P"],
        "desc": "Grosse lame dévastatrice (1d12 tranchant) capable aussi de frapper en estoc (perforant grâce à Versatile P). Idéale avec Frappe vicieuse (Vicious Swing).",
        "desc_en": "Devastating heavy blade (1d12 slashing) that can also thrust for piercing damage via Versatile P. Ideal with Vicious Swing."
    },
    "Bow Staff": {
        "fr": "Bâton-arc",
        "tag": "Arme combinée • 2 mains",
        "tag_en": "Combination Weapon • 2-handed",
        "traits": ["Combination", "Deadly d8", "Finesse", "Parry", "Range 60 ft"],
        "desc": "Arme hybride : utilisable à distance comme un arc (1d6 perforant, portée 18 m, Mortel d8 sur critique) ou en mêlée comme un bâton (1d6 contondant, Finesse, Parade). Changement de mode pour 1 action [1].",
        "desc_en": "Hybrid weapon: fires at range as a bow (1d6 piercing, 60 ft range, Deadly d8 on crits) or strikes in melee as a staff (1d6 bludgeoning, Finesse, Parry). Switch forms with 1 Interact action [1]."
    },
    "Warhammer": {
        "fr": "Marteau de guerre",
        "tag": "Arme martiale • 1 main",
        "tag_en": "Martial Weapon • 1-handed",
        "traits": ["Shove"],
        "desc": "Marteau solide à une main (1d8 contondant) permettant de Pousser (Shove) même avec une main occupée par le bouclier.",
        "desc_en": "Sturdy one-handed hammer (1d8 bludgeoning) that lets you Shove even with your other hand holding a shield."
    },
    "Staff": {
        "fr": "Bâton",
        "tag": "Arme simple • 1 ou 2 mains",
        "tag_en": "Simple Weapon • 1 or 2 hands",
        "traits": ["Two-Hand d8"],
        "desc": "Bâton simple (1d4 contondant à une main, 1d8 à deux mains). Sert avant tout d'outil de secours ou de support magique pour un lanceur de sorts.",
        "desc_en": "Simple quarterstaff (1d4 bludgeoning one-handed, 1d8 two-handed). Primarily a backup melee weapon or magical focus for a spellcaster."
    },
    "Bastard Sword": {
        "fr": "Épée bâtarde",
        "tag": "Arme martiale • 1 ou 2 mains",
        "tag_en": "Martial Weapon • 1 or 2 hands",
        "traits": ["Two-Hand d12"],
        "desc": "Épée ultra-polyvalente : 1d8 tranchant à une main (avec ton bouclier en bois levé) ou 1d12 tranchant si tu la tiens à deux mains !",
        "desc_en": "Highly versatile sword: 1d8 slashing in one hand (paired with your raised Wooden Shield) or 1d12 slashing when gripped two-handed!"
    },

    # === DONS & CAPACITÉS — COMMUNS / COMMON ===
    "Darkvision": {
        "fr": "Vision dans le noir",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu vois parfaitement dans l'obscurité totale (en noir et blanc) ainsi qu'en lumière faible.",
        "desc_en": "You can see clearly in total darkness (in black and white) as well as in dim light."
    },
    "Shield Block": {
        "fr": "Blocage au bouclier",
        "act": "[R]",
        "act_en": "[R]",
        "desc": "Déclencheur : tu subis des dégâts physiques d'une attaque alors que ton bouclier est levé. Tu réduis les dégâts subis de la Solidité du bouclier ; toi et le bouclier subissez le surplus restant.",
        "desc_en": "Trigger: you would take physical damage from an attack while your shield is raised. Reduce the damage by your shield's Hardness; both you and the shield take any remaining damage."
    },

    # === BERSERKER (BARBARE / BARBARIAN) ===
    "Rage": {
        "fr": "Rage",
        "act": "[1]",
        "act_en": "[1]",
        "desc": "Entre dans une fureur destructrice pendant 1 minute : tu gagnes +5 PV temporaires (Niv + Con), +6 dégâts en mêlée avec une arme Grande non-Agile (+3 seulement si l'arme a le trait Agile comme le Dogslicer ; +2/+1 sinon), et +10 ft de Vitesse (Foulées furieuses). Tu ne peux pas utiliser d'actions avec le trait Concentration (sauf Chercher / Démoraliser). Remaster : plus de pénalité de -1 CA de base !",
        "desc_en": "Enter a destructive fury for 1 minute: gain +5 temporary HP (Lv + Con), +6 melee damage with a non-agile Large weapon (halved to +3 on Agile weapons like your Dogslicer; +2/+1 otherwise), and +10 ft Speed (Furious Footfalls). You can't use Concentrate actions (except Seek / Demoralize). Remaster: no base -1 AC penalty!"
    },
    "Quick-Tempered": {
        "fr": "Sang chaud",
        "act": "[F]",
        "act_en": "[F]",
        "desc": "Capacité Remaster du Barbare : quand tu lances l'Initiative, tu peux entrer en Rage par une action gratuite — MAIS impossible si tu es encombré ou portes une armure lourde (ex. Demi-plate, sauf avec le don Invulnerable Rager au niv. 8). En Demi-plate, entre en Rage avec 1 action [1] au Tour 1 !",
        "desc_en": "Remaster Barbarian feature: when you roll Initiative, you can Rage as a free action — HOWEVER it cannot be used while encumbered or wearing heavy armor (like Half Plate, unless you take Invulnerable Rager at Lv 8). In Half Plate, spend 1 action [1] to Rage on Turn 1!"
    },
    "Giant Instinct": {
        "fr": "Instinct de géant",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu manies une arme conçue pour une créature d'une taille supérieure (ici taille Grande pour un Gobelin de taille Petite). En Rage, tes dégâts bonus passent à +6 (au lieu de +2), mais tu es Maladroit 1 (Clumsy 1 : -1 CA, -1 Réflexes, -1 attaques/compétences Dex) tant que tu tiens cette arme.",
        "desc_en": "You wield an oversized weapon built for a larger creature (Large size for a Small Goblin). While Raging, your bonus damage increases to +6 (instead of +2), but you are Clumsy 1 (-1 AC, -1 Reflex, -1 Dex attacks/skills) while wielding it."
    },
    "Furious Footfalls": {
        "fr": "Foulées furieuses",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Bonus de statut de +5 pieds (+1,5 m) à ta Vitesse en permanence, qui passe à +10 pieds (+3 m) lorsque tu es en Rage !",
        "desc_en": "Permanent +5-foot status bonus to Speed, increasing to +10 feet while you are Raging!"
    },
    "Hungerseed": {
        "fr": "Graine-de-faim (Héritage Oni)",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Héritage polyvalent d'ascendance Oni (Tian Xia) : tu portes le trait Hungerseed, gagnes la Vision nocturne (ou conserves Darkvision) et un accès aux dons d'Oni comme Forme d'Oni.",
        "desc_en": "Versatile Oni heritage (Tian Xia): you gain the Hungerseed trait, low-light vision (or keep Darkvision), and access to Oni feats like Oni Form."
    },
    "Oni Form": {
        "fr": "Forme d'Oni",
        "act": "[2]",
        "act_en": "[2]",
        "desc": "1 fois par jour (ou selon conditions), tu libères ta nature d'Oni pendant 1 minute : tu grandis d'une catégorie de taille (allonge augmentée) et gagnes des effets physiques intimidants liés à ton héritage.",
        "desc_en": "Unleash your Oni nature for 1 minute: grow in size category (increasing reach) and manifest intimidating physical traits tied to your heritage."
    },
    "Seasoned": {
        "fr": "Assaisonné",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don d'historique Cuisinier : bonus de circonstance de +1 aux tests d'Artisanat pour préparer de la nourriture, des boissons ou des potions (+2 en Maître).",
        "desc_en": "Cook background feat: +1 circumstance bonus to Crafting checks to prepare food, drinks, or potions (+2 if Master)."
    },
    "Sudden Charge": {
        "fr": "Charge soudaine",
        "act": "[2]",
        "act_en": "[2]",
        "desc": "Tu te déplaces deux fois (Double Marcher rapide / Stride) puis tu portes une Frappe au corps à corps. Gain net d'une action complète pour engager le combat !",
        "desc_en": "Stride twice and then make a melee Strike. Saves a full action when closing the distance!"
    },
    "Titan Wrestler": {
        "fr": "Lutteur de titans",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu peux Désarmer, Empoigner, Repousser, Pousser ou Faire un croc-en-jambe à des créatures jusqu'à 2 tailles plus grandes que toi (donc jusqu'à Grande pour un Gobelin, et Très Grande en Maître !).",
        "desc_en": "You can Disarm, Grapple, Reposition, Shove, or Trip creatures up to 2 sizes larger than you (up to Large for a Small Goblin, and Huge at Master!)."
    },
    "No Escape": {
        "fr": "Aucune échappatoire",
        "act": "[R]",
        "act_en": "[R]",
        "desc": "En Rage, lorsqu'un ennemi adjacent se déplace pour s'éloigner de toi, tu peux utiliser ta réaction pour le suivre jusqu'à ta Vitesse (sans déclencher de réactions s'il reste à portée de suivi).",
        "desc_en": "While Raging, when an adjacent foe moves away from you, use your reaction to Stride up to your Speed to follow them and stay adjacent."
    },
    "Armor Proficiency": {
        "fr": "Maîtrise des armures",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu es désormais Qualifié en armures lourdes (ce qui te permet de porter ta Demi-plate / Half Plate !).",
        "desc_en": "You become Trained in heavy armor, letting you wear your Half Plate!"
    },

    # === CROQUEACIER (GUERRIER / FIGHTER) ===
    "Reactive Strike": {
        "fr": "Frappe réactive",
        "act": "[R]",
        "act_en": "[R]",
        "desc": "Signature du Guerrier : quand un ennemi à portée utilise une action de Manipulation, une attaque à distance ou quitte une case de ton allonge, tu lui portes une Frappe gratuite sans malus de MAP ! Interrompt l'action sur un succès critique.",
        "desc_en": "Signature Fighter reaction: when a foe within reach uses a Manipulate action, makes a ranged attack, or leaves a square during a Move action, make a free melee Strike with no MAP! Disrupts Manipulate actions on a critical hit."
    },
    "Bravery": {
        "fr": "Bravoure",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Volonté passe Expert. Chaque fois que tu réussis un jet de sauvegarde contre un effet de Peur, tu obtiens un Succès critique. De plus, quand tu deviens Effrayé, réduis la valeur de 1.",
        "desc_en": "Your Will proficiency becomes Expert. Whenever you succeed at a save against a Fear effect, you get a critical success instead, and reduce any Frightened value you gain by 1."
    },
    "Razortooth Goblin": {
        "fr": "Gobelin dents-rasoirs",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu possèdes une attaque à mains nues de Mâchoires (1d6 perforant de base, Finesse, mains libres) que tu améliores grâce à Affûteur de crocs.",
        "desc_en": "Grants a Jaws unarmed attack (base 1d6 piercing, Finesse, hands-free), further enhanced by Fang Sharpener."
    },
    "Fang Sharpener": {
        "fr": "Affûteur de crocs",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tes Mâchoires passent à 1d8 dégâts et gagnent l'effet de spécialisation critique des couteaux (dégâts de saignement persistants sur critique) ; tu peux varier le type de dégâts.",
        "desc_en": "Your Jaws increase to 1d8 damage and gain the knife critical specialization effect (persistent bleed damage on a crit); you can vary the physical damage type."
    },
    "Vicious Swing": {
        "fr": "Frappe vicieuse",
        "act": "[2]",
        "act_en": "[2]",
        "desc": "Ex-Attaque en puissance : tu portes une Frappe au corps à corps qui ajoute +1 dé de dégâts d'arme (soit 2d12+4 à l'Épée à deux mains !). Compte pour 2 attaques dans le calcul du MAP.",
        "desc_en": "Formerly Power Attack: make a melee Strike that adds +1 weapon damage die (2d12+4 with your Greatsword!). Counts as 2 attacks toward MAP."
    },
    "Lunge": {
        "fr": "Fente",
        "act": "[1]",
        "act_en": "[1]",
        "desc": "Tu étends ton corps pour porter une Frappe au corps à corps en augmentant ton allonge de +5 pieds (+1,5 m) pour cette attaque.",
        "desc_en": "Extend your body to make a melee Strike with +5 feet of reach for that attack."
    },
    "Impressive Performance": {
        "fr": "Représentation impressionnante",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don d'historique Gladiateur : tu peux utiliser Représentation (Performance) à la place de Diplomatie pour Faire bonne impression devant un public.",
        "desc_en": "Gladiator background feat: you can use Performance instead of Diplomacy to Make an Impression before an audience."
    },
    "Slippery Prey": {
        "fr": "Proie glissante",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu es expert pour te libérer : quand tu tentes de t'Échapper (Escape), la pénalité d'attaques multiples (MAP) ne s'applique pas sur ta deuxième tentative.",
        "desc_en": "You're hard to pin down: when you attempt to Escape, your second Escape attempt doesn't increase your Multiple Attack Penalty."
    },
    "Fast Recovery": {
        "fr": "Récupération rapide",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu récupères le double de PV lors d'une nuit de repos, réduis plus vite l'état Drainé, et améliores tes sauvegardes contre les poisons et maladies.",
        "desc_en": "Regain double HP from overnight rest, reduce the Drained condition faster, and improve recovery against poisons and diseases."
    },

    # === DANCEGUERRE (BARDE / BARD) ===
    "Trickster": {
        "fr": "Muse : Farceur / Escroc (Trickster)",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Ta muse inspire la ruse, la déstabilisation et les tours de passe-passe occultes qui désorientent tes ennemis.",
        "desc_en": "Your muse inspires cunning, misdirection, and occult trickery that throws foes off balance."
    },
    "Composition Spells": {
        "fr": "Sorts de composition",
        "act": "Spécial",
        "act_en": "Special",
        "desc": "Sorts magiques joués/chantés en combat. Une seule composition active à la fois (lancer une nouvelle composition met fin à la précédente).",
        "desc_en": "Magical performances cast in combat. Only one composition can be active at a time (casting a new one ends the previous one)."
    },
    "Composition Cantrips": {
        "fr": "Tours de magie de composition",
        "act": "[1]",
        "act_en": "[1]",
        "desc": "Tours de magie gratuits (ne coûtent PAS de Point de Focalisation) comme Hymne de courage (Courageous Anthem), que tu peux lancer à chaque tour !",
        "desc_en": "At-will composition cantrips (cost NO Focus Point) like Courageous Anthem, ready to cast every single round!"
    },
    "Bard Spellcasting": {
        "fr": "Incantation de barde",
        "act": "Spécial",
        "act_en": "Special",
        "desc": "Lanceur de sorts spontanés de tradition Occulte (Charisme). Tu lances librement n'importe quel sort connu du rang correspondant tant qu'il te reste des emplacements.",
        "desc_en": "Spontaneous Occult spellcaster (Charisma). Cast any spell in your repertoire of the appropriate rank as long as you have slots remaining."
    },
    "Reflex Expertise": {
        "fr": "Expertise en Réflexes",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Au niveau 3, ta maîtrise des jets de sauvegarde de Réflexes passe au rang Expert.",
        "desc_en": "At level 3, your proficiency rank for Reflex saves increases to Expert."
    },
    "Signature Spells": {
        "fr": "Sorts signature",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Pour chaque rang de sort que tu peux lancer, tu choisis un sort connu qui peut être lancé librement à des rangs supérieurs (intensifié) sans avoir besoin de le réapprendre.",
        "desc_en": "For each spell rank you can cast, designate one repertoire spell that you can freely heighten to higher ranks without learning it separately."
    },
    "Unbreakable Goblin": {
        "fr": "Gobelin incassable",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu commences avec 10 PV d'ascendance (au lieu de 6, soit +4 PV !), réduis les dégâts de chute comme si la hauteur était divisée par deux, et n'atterris jamais À terre si la chute ne t'inflige aucun dégât.",
        "desc_en": "Start with 10 Ancestry HP (instead of 6 — a +4 HP boost!), treat falls as half their height for damage, and don't land Prone if you take no falling damage."
    },
    "Goblin Song": {
        "fr": "Chant gobelin",
        "act": "[1]",
        "act_en": "[1]",
        "desc": "Test de Représentation contre le DD de Volonté d'un ennemi à 30 pieds (9 m) : en cas de succès, la cible subit un malus de statut de -1 en Perception et en Volonté pendant 1 round (-2 sur critique !).",
        "desc_en": "Roll Performance against the Will DC of a foe within 30 ft: on a success, the target takes a -1 status penalty to Perception and Will saves for 1 round (-2 on a critical success!)."
    },
    "Fascinating Performance": {
        "fr": "Représentation fascinante",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Lorsque tu fais une Représentation, tu peux comparer ton résultat au DD de Volonté d'un observateur pour le rendre Fasciné pendant 1 round (en combat, uniquement sur un Succès critique).",
        "desc_en": "When you Perform, compare your result to an observer's Will DC to make them Fascinated for 1 round (in combat, only on a critical success)."
    },
    "Bamboozling Performance": {
        "fr": "Représentation déroutante",
        "act": "Spécial",
        "act_en": "Special",
        "desc": "Permet d'utiliser ton sens du spectacle et de la mise en scène pour embrouiller, distraire ou détourner l'attention de tes cibles lors d'une Représentation.",
        "desc_en": "Use showmanship and misdirection during a Performance to befuddle, distract, or throw off your targets."
    },
    "Glean Contents": {
        "fr": "Deviner le contenu",
        "act": "Exploration",
        "act_en": "Exploration",
        "desc": "Don d'historique Coursier : en manipulant brièvement un paquet, un coffre ou une enveloppe scellée (Société/Perception), tu devines sa nature, son poids et son contenu sans l'ouvrir.",
        "desc_en": "Courier background feat: by briefly handling a sealed package, chest, or envelope, deduce its weight, nature, and contents without opening it."
    },
    "Emotional Push": {
        "fr": "Poussée émotionnelle",
        "act": "Spécial",
        "act_en": "Special",
        "desc": "Don de Barde (niveau 2) : manipule l'état émotionnel d'une cible via ta magie ou ta performance pour la pousser à réagir impulsivement ou amplifier les effets mentaux/émotionnels.",
        "desc_en": "Level 2 Bard feat: nudge a target's emotional state with magic or performance to provoke impulsive reactions or amplify mental/emotion effects."
    },
    "Canny Acumen (Fortitude)": {
        "fr": "Perspicacité avisée (Vigueur)",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Fait passer ta maîtrise en jets de sauvegarde de Vigueur au rang Expert (au lieu de Qualifié).",
        "desc_en": "Increases your Fortitude saving throw proficiency from Trained to Expert."
    },

    # === FORGELAME (RUNESMITH) ===
    "Runes": {
        "fr": "Runes",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Cœur de la classe Runesmith (Playtest) : tu connais des runes dotées de deux effets — un effet passif tant que la rune est gravée sur un objet ou une créature, et un effet actif déclenché quand tu l'Invoques.",
        "desc_en": "Core Runesmith (Playtest) mechanic: each rune you know has two effects — a passive benefit while etched onto an item or creature, and an active discharge when you Invoke it."
    },
    "Trace Runes": {
        "fr": "Tracer des runes",
        "act": "[1] ou [2]",
        "act_en": "[1] or [2]",
        "desc": "Tu traces une rune de ton répertoire sur un objet, une arme, un bouclier ou un ennemi au toucher (1 action en mêlée, ou 2 actions pour toucher une cible jusqu'à 30 pieds / graver plusieurs runes).",
        "desc_en": "Trace a rune from your repertoire onto an item, weapon, shield, or foe (1 action in melee touch, or 2 actions to reach up to 30 ft / etch multiple runes)."
    },
    "Invoke Rune": {
        "fr": "Invoquer une rune",
        "act": "[1]",
        "act_en": "[1]",
        "desc": "Tu prononces le mot de pouvoir d'une ou plusieurs de tes runes actives (à portée) : elles s'effacent dans une décharge magique déclenchant leur effet d'Invocation (dégâts, malus, protection…).",
        "desc_en": "Speak the word of power for one or more active runes within range: they vanish in a burst of magic triggering their Invocation effect (damage, debuffs, wards…)."
    },
    "Runic Magic": {
        "fr": "Magie runique",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tes runes utilisent ton DD de classe (Intelligence : DD 19) pour les jets de sauvegarde ennemis et comptent comme des effets magiques.",
        "desc_en": "Your runes use your Intelligence-based Class DC (DC 19) for enemy saving throws and count as magical effects."
    },
    "Runic Repertoire": {
        "fr": "Répertoire runique",
        "act": "Préparation",
        "act_en": "Preparation",
        "desc": "Ensemble des runes que tu maîtrises et peux graver chaque jour. Utilise l'onglet « Runes & Répertoire » de cette fiche pour noter et cocher tes runes actives !",
        "desc_en": "The set of runes you know and can etch each day. Use this sheet's \"Runes & Repertoire\" tab to track your known and currently etched runes!"
    },
    "Runic Crafter": {
        "fr": "Artisan runique",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Au niveau 3, ton expertise en Artisanat et en gravure runique te donne Artisanat Expert et des facilités pour graver et entretenir tes objets.",
        "desc_en": "At level 3, your mastery of smithing and rune-etching grants Expert Crafting and makes maintaining etched gear easier."
    },
    "Irongut Goblin": {
        "fr": "Gobelin ventre-de-fer",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu peux digérer la nourriture avariée sans risque. Bonus de circonstance de +2 aux sauvegardes contre les maladies et contre l'état Nauséeux (Sickened), et réduction des dégâts de poison ingéré.",
        "desc_en": "You can eat spoiled food safely, gain a +2 circumstance bonus to saves against diseases and the Sickened condition, and resist ingested poisons."
    },
    "Smithing Weapons": {
        "fr": "Armes de forge",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don de Runesmith : expertise accrue avec les armes de forgeron (marteaux, pics…) permettant d'y tracer ou d'y canaliser tes runes plus efficacement au combat.",
        "desc_en": "Runesmith feat: specialized skill with smithing weapons (hammers, picks…), letting you etch and channel runes through them more effectively in battle."
    },
    "Fortifying Knock": {
        "fr": "Frappe fortifiante",
        "act": "[1]",
        "act_en": "[1]",
        "desc": "Don de Runesmith : un coup sec sur un bouclier ou une armure renforce temporairement sa protection ou permet de lever le bouclier tout en appliquant une rune défensive.",
        "desc_en": "Runesmith feat: strike your shield or armor sharply to reinforce its protection or Raise a Shield while etching a defensive rune."
    },
    "Junk Tinker": {
        "fr": "Bricoleur de ferraille",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu fabriques des objets communs de niveau 0 (outils, pièges basiques, armes de fortune) à partir de déchets/ferraille sans frais de matières premières, et tu ne subis pas de pénalité pour les objets de mauvaise qualité que tu fabriques.",
        "desc_en": "Craft level-0 common items (tools, simple traps, makeshift weapons) out of scrap at no material cost, and ignore penalties from shoddy items you craft."
    },
    "Group Coercion": {
        "fr": "Coercition de groupe",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don d'historique Bandit : tu peux intimider/Contraindre jusqu'à 2 créatures à la fois avec un seul test d'Intimidation (4 en Expert, 10 en Maître).",
        "desc_en": "Bandit background feat: Coerce up to 2 targets at once with a single Intimidation check (4 at Expert, 10 at Master)."
    },
    "Magical Crafting": {
        "fr": "Artisanat magique",
        "act": "Intermède",
        "act_en": "Downtime",
        "desc": "Te permet de fabriquer des objets magiques (potions, parchemins, runes d'arme/armure, talismans) via Artisanat.",
        "desc_en": "Allows you to Craft magic items (potions, scrolls, weapon/armor runes, talismans) using Crafting."
    },
    "Quick Repair": {
        "fr": "Réparation rapide",
        "act": "1 min",
        "act_en": "1 min",
        "desc": "Réduire le temps de l'action Réparer (Repair) de 10 minutes à 1 minute seulement — idéal pour réparer ton Bouclier en acier entre deux combats !",
        "desc_en": "Reduces the Repair activity from 10 minutes down to just 1 minute — perfect for patching up your Steel Shield between fights!"
    },
    "Improvised Repair": {
        "fr": "Réparation improvisée",
        "act": "[3]",
        "act_en": "[3]",
        "desc": "Don général : pour 3 actions en plein combat (sans kit d'artisan requis), tu bricoles un objet Brisé (comme ton bouclier !) pour le rendre utilisable à nouveau à 1 PV au-dessus de son seuil de rupture.",
        "desc_en": "General feat: spend 3 actions in combat (no toolkit needed) to jury-rig a Broken item (like your shield!) back to 1 HP above its Broken Threshold."
    },

    # === PYROCHAMAN (ORACLE) ===
    "Flames Mystery": {
        "fr": "Mystère des Flammes",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu incarnes le feu purificateur et dévorant. Tu accèdes aux sorts de feu (Ignition, Breathe Fire, Blazing Bolt…) et au sort de révélation Aura incendiaire.",
        "desc_en": "You channel purifying, consuming flame. Grants access to fire spells (Ignition, Breathe Fire, Blazing Bolt…) and the Incendiary Aura revelation spell."
    },
    "Curse of Engulfing Flames": {
        "fr": "Malédiction des flammes dévorantes",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Malédiction d'Oracle Remaster (stades Maudi / Cursebound 1 à 4) : plus tu utilises tes capacités liées à la malédiction (comme Annoncer le mal), plus les flammes t'entourent — te rendant vulnérable au feu ou réduisant ta visibilité au-delà de 30 pieds, jusqu'à te Refocaliser 10 minutes.",
        "desc_en": "Remaster Oracle curse (Cursebound 1–4): using Cursebound abilities (like Foretell Harm) intensifies flames around you — increasing fire vulnerability or obscuring sight beyond 30 ft until you Refocus for 10 minutes."
    },
    "Oracular Curse": {
        "fr": "Malédiction oraculaire",
        "act": "Spécial",
        "act_en": "Special",
        "desc": "Utiliser un don/sort avec le trait Cursebound augmente ta valeur de Cursebound de +1 (max 2 au niv. 3). Se reposer / Refocaliser (10 min) réduit Cursebound de 1.",
        "desc_en": "Using a Cursebound feat or spell increases your Cursebound value by 1 (max 2 at level 3). Refocusing for 10 minutes reduces Cursebound by 1."
    },
    "Revelation Spells": {
        "fr": "Sorts de révélation",
        "act": "Focus",
        "act_en": "Focus",
        "desc": "Sorts focalisés uniques à ton Mystère (ici Aura incendiaire). Ils coûtent 1 Point de Focalisation (récupérable en 10 min de Refocalisation).",
        "desc_en": "Focus spells unique to your Mystery (here Incendiary Aura). Cost 1 Focus Point, recovered with 10 minutes of Refocusing."
    },
    "Oracle Spellcasting": {
        "fr": "Incantation d'oracle",
        "act": "Spécial",
        "act_en": "Special",
        "desc": "Lanceur de sorts spontanés de tradition Divine (Charisme), avec 4 emplacements/jour au rang 1 et 3 au rang 2 (Remaster PC2).",
        "desc_en": "Spontaneous Divine spellcaster (Charisma) with 4 Rank 1 slots and 3 Rank 2 slots per day (Remaster PC2)."
    },
    "Charhide Goblin": {
        "fr": "Gobelin peau-brûlée",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu gagnes une Résistance au feu égale à la moitié de ton niveau (minimum 1 → Feu 1). De plus, ton test plat pour éteindre des dégâts de feu persistants est DD 10 au lieu de 15 (et DD 5 si aidé !).",
        "desc_en": "Gain Fire resistance equal to half your level (min 1 → Fire 1). Also, your flat check to end persistent fire damage is DC 10 instead of 15 (and DC 5 with help!)."
    },
    "Burn It!": {
        "fr": "Brûle tout !",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don emblématique de Pyrochaman ! Tes sorts et objets alchimiques qui infligent des dégâts de feu gagnent un bonus de statut égal à la moitié du rang du sort (min. +1) aux dégâts de feu, ET +1 aux dégâts de feu persistants !",
        "desc_en": "Pyrochaman's signature feat! Your spells and alchemical items that deal fire damage gain a status bonus equal to half the spell's rank (min +1) to fire damage, PLUS +1 to persistent fire damage!"
    },
    "Foretell Harm": {
        "fr": "Annoncer le mal",
        "act": "[F] Cursebound",
        "act_en": "[F] Cursebound",
        "desc": "Don d'Oracle Remaster : juste après avoir lancé un sort (non tour de magie) qui inflige des dégâts à un ennemi, tu augmentes Cursebound de +1 pour maudire la cible : elle subit des dégâts bonus égaux à 2 × rang du sort (2 au rang 1, 4 au rang 2) au début de son prochain tour !",
        "desc_en": "Remaster Oracle feat: right after casting a non-cantrip spell that damages a foe, increase Cursebound by 1 to curse them for extra damage equal to 2 × spell rank (2 at Rank 1, 4 at Rank 2) at the start of their next turn!"
    },
    "Widen Spell": {
        "fr": "Sort étendu",
        "act": "[1] Façonnage",
        "act_en": "[1] Spellshape",
        "desc": "Si ta prochaine action est de lancer un sort de zone (comme Souffle de feu / Breathe Fire), tu agrandis sa zone : +5 pieds au rayon d'une explosion, ou +5 pieds à un cône de 15 ft (passe à 20 ft !).",
        "desc_en": "If your next action is to Cast an area spell (like Breathe Fire), expand its area: +5 ft radius to a burst, or +5 ft to a 15-ft cone (now 20 ft!)."
    },
    "Lie to Me": {
        "fr": "Mens-moi",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don d'historique Joueur : tu peux utiliser ton modificateur de Duperie (au lieu de Perception) pour détecter si quelqu'un te ment.",
        "desc_en": "Gambler background feat: use your Deception modifier instead of Perception to detect when someone is lying to you."
    },
    "Pilgrim's Token": {
        "fr": "Jeton de pèlerin",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tant que tu portes ton talisman sacré, tu gagnes automatiquement toutes les égalités aux jets d'Initiative !",
        "desc_en": "While carrying your sacred token, you automatically win all ties on Initiative rolls!"
    },
    "Ancestral Paragon": {
        "fr": "Parangon ancestral",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don général niveau 3 : t'octroie un don d'ascendance supplémentaire de niveau 1 (ici Course gobeline / Goblin Scuttle).",
        "desc_en": "Level 3 General feat: grants an extra 1st-level Ancestry feat (here Goblin Scuttle)."
    },
    "Goblin Scuttle": {
        "fr": "Course gobeline",
        "act": "[R]",
        "act_en": "[R]",
        "desc": "Déclencheur : un allié termine une action de déplacement sur une case adjacente à toi. Tu peux immédiatement faire un Pas (Step) de 5 pieds en réaction (sans provoquer de Frappe réactive) !",
        "desc_en": "Trigger: an ally ends a move action adjacent to you. Immediately Step 5 feet as a reaction (without triggering Reactive Strikes)!"
    },

    # === TRAQUEUR (RÔDEUR / RANGER) ===
    "Hunt Prey": {
        "fr": "Chasser une proie",
        "act": "[1]",
        "act_en": "[1]",
        "desc": "Tu désignes une créature visible (ou dont tu suis la piste) comme ta Proie : +2 circonstance en Perception pour la Chercher et en Survie pour la Pister, tu ignores le malus du 2e facteur de portée, et tu actives ton Avantage de chasseur (Outwit) contre elle !",
        "desc_en": "Designate a visible creature (or one you're Tracking) as your Prey: +2 circumstance bonus to Perception to Seek it and Survival to Track it, ignore the penalty for your 2nd range increment, and activate your Outwit Hunter's Edge against it!"
    },
    "Hunter's Edge: Outwit": {
        "fr": "Avantage : Surpasser (Outwit)",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Contre ta Proie chassée, tu gagnes un bonus de circonstance de +2 en Duperie, Intimidation, Discrétion et pour Se souvenir (Recall Knowledge), AINSI QU'UN +1 circonstance à la CA !",
        "desc_en": "Against your hunted prey, gain a +2 circumstance bonus to Deception, Intimidation, Stealth, and Recall Knowledge checks, PLUS a +1 circumstance bonus to AC!"
    },
    "Will Expertise": {
        "fr": "Expertise en Volonté",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Au niveau 3, ta maîtrise des jets de sauvegarde de Volonté passe au rang Expert.",
        "desc_en": "At level 3, your proficiency rank for Will saves increases to Expert."
    },
    "Treedweller Goblin": {
        "fr": "Gobelin arboricole",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu es parfaitement à l'aise dans la canopée : bonus de circonstance de +2 en Discrétion pour Te cacher et Te faufiler en forêt ou jungle, et +2 aux tests pour ne pas être repéré dans les arbres.",
        "desc_en": "At home in the canopy: +2 circumstance bonus to Stealth checks to Hide and Sneak in forests or jungles, and +2 to stay undetected in trees."
    },
    "Initiate Warden": {
        "fr": "Gardien initié",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don de Rôdeur niveau 1 : t'accorde une réserve de 1 Point de Focalisation et un sort de gardien primal (ici Leurre distrayant / Distracting Decoy).",
        "desc_en": "Level 1 Ranger feat: grants a Focus Pool of 1 Focus Point and a primal warden spell (here Distracting Decoy)."
    },
    "Very Sneaky": {
        "fr": "Très furtif",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Lorsque tu te Faufiles (Sneak), tu te déplaces de +5 pieds supplémentaires, et tu n'as plus besoin de finir ton mouvement à couvert ou dissimulé tant que tu termines dans un endroit où tu peux te cacher.",
        "desc_en": "Move +5 extra feet when you Sneak, and you don't need to end your movement in cover or concealed as long as you finish somewhere you can Hide."
    },
    "Quick Coercion": {
        "fr": "Coercition rapide",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Don d'historique Garde de nuit : tu peux Contraindre une cible en seulement 1 round de conversation au lieu d'une minute entière.",
        "desc_en": "Night Watch background feat: Coerce a creature after just 1 round of conversation instead of a full minute."
    },
    "Experienced Tracker": {
        "fr": "Pisteur expérimenté",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Tu peux Pister à ta pleine Vitesse (avec -5 au test ; sans pénalité au rang Maître) au lieu de la demi-vitesse.",
        "desc_en": "You can Track while moving at full Speed (at a -5 penalty; no penalty at Master) instead of half Speed."
    },
    "Relentless Stalker": {
        "fr": "Traqueur implacable",
        "act": "[R]",
        "act_en": "[R]",
        "desc": "Déclencheur : ta Proie chassée adjacente s'éloigne de toi. Tu peux utiliser ta réaction pour Marcher (Stride) jusqu'à ta Vitesse en la suivant, tant que tu termines adjacent à elle.",
        "desc_en": "Trigger: your adjacent hunted prey moves away from you. Use your reaction to Stride up to your Speed to follow it, ending adjacent to it."
    },
    "Incredible Initiative": {
        "fr": "Initiative incroyable",
        "act": "Passif",
        "act_en": "Passive",
        "desc": "Bonus de circonstance permanent de +2 à TOUS tes jets d'Initiative ! (Ton jet d'Initiative en Perception passe donc à +10 !)",
        "desc_en": "Permanent +2 circumstance bonus to ALL Initiative rolls! (Brings your Perception Initiative to +10!)"
    },

    # === SORTS — DANCEGUERRE (BARDE / BARD) ===
    "Courageous Anthem": {
        "fr": "Hymne de courage",
        "act": "[1] Tour de magie (Composition)",
        "act_en": "[1] Composition Cantrip",
        "tag": "Émanation 60 ft • 1 round",
        "tag_en": "60-ft Emanation • 1 round",
        "desc": "Ton sort phare gratuit à chaque tour ! Toi et tous tes alliés dans un rayon de 60 pieds (18 m) gagnez un bonus de statut de +1 aux jets d'attaque, aux jets de dégâts et aux sauvegardes contre la Peur !",
        "desc_en": "Your signature free buff every round! You and all allies in a 60-ft emanation gain a +1 status bonus to attack rolls, damage rolls, and saves against Fear!"
    },
    "Counter Performance": {
        "fr": "Contre-représentation",
        "act": "[R] 1 Pt Focus (Composition)",
        "act_en": "[R] 1 Focus Pt (Composition)",
        "tag": "Portée 60 ft",
        "tag_en": "Range 60 ft",
        "desc": "Déclencheur : toi ou un allié à 60 pieds devez faire une sauvegarde contre un effet auditif ou visuel. Tu fais un test de Représentation (+11 !) et chaque allié concerné peut utiliser ton résultat à la place de son jet de sauvegarde !",
        "desc_en": "Trigger: you or an ally within 60 ft rolls a save against an auditory or visual effect. Roll Performance (+11!) and affected allies can use your result instead of their own save!"
    },
    "Wash Your Luck": {
        "fr": "Laver sa malchance",
        "act": "[1] Tour de magie",
        "act_en": "[1] Cantrip",
        "tag": "Portée personnel • 1 min",
        "tag_en": "Self • 1 min",
        "desc": "Chasse la mauvaise fortune : la prochaine fois que tu devrais subir un effet de Malchance (Misfortune), tu l'annules en lançant normalement le dé (puis le sort se termine).",
        "desc_en": "Shake off bad luck: the next time you would suffer a Misfortune effect, cancel it out and roll normally (ending the spell)."
    },
    "Guidance": {
        "fr": "Assistance",
        "act": "[1] Tour de magie",
        "act_en": "[1] Cantrip",
        "tag": "Portée 30 ft • 1 round",
        "tag_en": "Range 30 ft • 1 round",
        "desc": "Accorde à un allié un bonus de statut de +1 sur son prochain jet d'attaque, de Perception, de sauvegarde ou de compétence avant la fin du tour. (La cible devient immunisée 1 heure.)",
        "desc_en": "Grant an ally a +1 status bonus to one attack roll, Perception check, saving throw, or skill check before the end of their turn. (Target is immune for 1 hour.)"
    },
    "Daze": {
        "fr": "Hébétement",
        "act": "[2] Tour de magie (Rang 2)",
        "act_en": "[2] Cantrip (Rank 2)",
        "tag": "Portée 60 ft • Volonté basique",
        "tag_en": "Range 60 ft • Basic Will",
        "desc": "Inflige 1d6 dégâts mentaux (non létaux) sur un jet de Volonté basique. En cas d'échec critique de la cible, elle est en plus Étourdie 1 (Stunned 1) !",
        "desc_en": "Deals 1d6 nonlethal mental damage (basic Will save). On a critical failure, the target is also Stunned 1!"
    },
    "Eat Fire": {
        "fr": "Manger le feu",
        "act": "[R] Tour de magie (Rang 2)",
        "act_en": "[R] Cantrip (Rank 2)",
        "tag": "Déclencheur : tu subis du Feu",
        "tag_en": "Trigger: you take Fire damage",
        "desc": "Tu avales une partie des flammes : tu gagnes une Résistance au feu de 5 contre l'effet déclencheur, puis tu peux cracher un nuage de fumée (action [1] au tour suivant, masque la vue dans un cube de 5 ft).",
        "desc_en": "Swallow incoming flames: gain Fire resistance 5 against the triggering effect, then belch a 5-ft cube of smoke as a [1] action on your next turn to conceal vision."
    },
    "Message": {
        "fr": "Message",
        "act": "[1] Tour de magie",
        "act_en": "[1] Cantrip",
        "tag": "Portée 120 ft",
        "tag_en": "Range 120 ft",
        "desc": "Tu chuchotes un message discret entendu uniquement par la cible à 120 pieds (36 m), qui peut te répondre brièvement.",
        "desc_en": "Whisper a quiet message heard only by the target within 120 ft, who can send a brief whispered reply."
    },
    "Alarm": {
        "fr": "Alarme",
        "act": "10 min (Rang 1)",
        "act_en": "10 min (Rank 1)",
        "tag": "Explosion 20 ft • 8 heures",
        "tag_en": "20-ft Burst • 8 hours",
        "desc": "Protège un campement ou un couloir : t'alerte mentalement (ou par une cloche audible) dès qu'une créature de taille Petite ou plus pénètre dans la zone sans le mot de passe.",
        "desc_en": "Ward a campsite or hallway: mentally alerts you (or rings an audible bell) if any Small or larger creature enters without speaking the password."
    },
    "Fear": {
        "fr": "Terreur",
        "act": "[2] Rang 1",
        "act_en": "[2] Rank 1",
        "tag": "Portée 30 ft • Volonté",
        "tag_en": "Range 30 ft • Will",
        "desc": "L'un des meilleurs sorts de debuff du jeu ! Volonté — Succès : Effrayé 1 ; Échec : Effrayé 2 ; Échec critique : Effrayé 3 et En fuite 1 round. (-1/-2 à TOUS les jets et la CA de la cible !)",
        "desc_en": "One of PF2e's premier debuffs! Will save — Success: Frightened 1; Failure: Frightened 2; Crit Failure: Frightened 3 & Fleeing 1 round. (-1/-2 to ALL the target's rolls and AC!)"
    },
    "Kinetic Ram": {
        "fr": "Bélier cinétique",
        "act": "[1] à [3] Rang 1",
        "act_en": "[1] to [3] Rank 1",
        "tag": "Portée 60 ft • Vigueur",
        "tag_en": "Range 60 ft • Fortitude",
        "desc": "Force télékinétique qui repousse une créature (Vigueur) : 1 action = pousse de 10 ft ; 2 actions = 20 ft (ou 30 ft / chute sur échec critique) ; 3 actions = repousse en zone. Super pour casser un encerclement !",
        "desc_en": "Telekinetic force shoves a foe (Fortitude): 1 action = 10 ft push; 2 actions = 20 ft (30 ft & Prone on crit fail); 3 actions = area push. Great for breaking up flanks!"
    },
    "Biting Words": {
        "fr": "Mots mordants",
        "act": "[2] Rang 1",
        "act_en": "[2] Rank 1",
        "tag": "Portée 30 ft • Attaque de sort",
        "tag_en": "Range 30 ft • Spell Attack",
        "desc": "Tu lances une insulte sonique tranchante (2d6 dégâts de son sur attaque de sort). Pendant la durée du sort (1 min), tu peux réutiliser 1 action [1] (jusqu'à 2 fois supplémentaires) pour relancer une nouvelle attaque d'insulte !",
        "desc_en": "Hurl a cutting sonic insult (2d6 sonic damage on a spell attack). For 1 minute, spend 1 action [1] (up to 2 extra times) to fire another insult attack!"
    },
    "Feral Shades": {
        "fr": "Ombres féroces",
        "act": "[2] Rang 2",
        "act_en": "[2] Rank 2",
        "tag": "Cône 30 ft • Réflexes basique",
        "tag_en": "30-ft Cone • Basic Reflex",
        "desc": "Invoque une meute d'ombres griffues dans un cône de 30 pieds : inflige 3d6 dégâts tranchants (Réflexes basique) ; les cibles ayant échoué peuvent subir un malus/effroi selon l'ombre.",
        "desc_en": "Conjure a pack of clawing shadows in a 30-ft cone dealing 3d6 slashing damage (basic Reflex); foes that fail suffer additional shadowy debuffs."
    },
    "Illusory Shroud": {
        "fr": "Linceul illusoire",
        "act": "[2] Rang 2",
        "act_en": "[2] Rank 2",
        "tag": "Portée contact / zone • 10 min",
        "tag_en": "Touch / Area • 10 min",
        "desc": "Enveloppe une créature ou une petite zone d'un voile illusoire qui masque sa présence, altère son apparence ou la rend difficile à repérer (test de Perception pour douter).",
        "desc_en": "Veil a creature or small area in an illusory shroud that conceals its presence, disguises its appearance, or makes it hard to spot (Perception check to disbelieve)."
    },

    # === SORTS — PYROCHAMAN (ORACLE) ===
    "Incendiary Aura": {
        "fr": "Aura incendiaire",
        "act": "[2] 1 Pt Focus (Révélation)",
        "act_en": "[2] 1 Focus Pt (Revelation)",
        "tag": "Émanation 10 ft • 1 min",
        "tag_en": "10-ft Emanation • 1 min",
        "desc": "Combo signature de Pyrochaman ! Tant que l'aura est active (10 ft autour de toi), TOUTE créature qui subit des dégâts de feu dans la zone s'enflamme et subit en plus 2d4 dégâts de feu persistants (+1 avec Burn It! = 2d4+1 !).",
        "desc_en": "Pyrochaman's signature combo! While active (10-ft emanation), ANY creature taking fire damage inside the aura catches fire for an extra 2d4 persistent fire damage (+1 with Burn It! = 2d4+1!)."
    },
    "Illuminate": {
        "fr": "Illuminer / Lumière",
        "act": "[2] Tour de magie",
        "act_en": "[2] Cantrip",
        "tag": "Portée 120 ft • Jusqu'aux prépas",
        "tag_en": "Range 120 ft • Until daily prep",
        "desc": "Crée un orbe lumineux (ou illumine un objet) diffusant une lumière vive sur 20 pieds et faible sur 20 pieds supplémentaires. Tu peux déplacer l'orbe.",
        "desc_en": "Create a glowing orb (or illuminate an object) shedding bright light in 20 ft and dim light for another 20 ft. You can Sustain to move it."
    },
    "Detect Magic": {
        "fr": "Détection de la magie",
        "act": "[2] Tour de magie (Rang 2)",
        "act_en": "[2] Cantrip (Rank 2)",
        "tag": "Émanation 30 ft",
        "tag_en": "30-ft Emanation",
        "desc": "Détecte la présence d'auras magiques dans un rayon de 30 pieds (9 m) et indique le rang le plus élevé présent.",
        "desc_en": "Detect magical auras within a 30-ft emanation and learn the highest spell rank present."
    },
    "Shield": {
        "fr": "Bouclier",
        "act": "[1] Tour de magie (Rang 2)",
        "act_en": "[1] Cantrip (Rank 2)",
        "tag": "Personnel • 1 round",
        "tag_en": "Self • 1 round",
        "desc": "Te donne +1 circonstance à la CA pendant 1 round. Tu peux aussi utiliser la réaction Blocage de bouclier pour réduire des dégâts de 5 (Solidité 5), mais le sort ne peut plus être relancé pendant 10 minutes ensuite.",
        "desc_en": "Gain a +1 circumstance bonus to AC for 1 round. You can also use the Shield Block reaction to reduce damage by 5 (Hardness 5), after which the spell is unavailable for 10 minutes."
    },
    "Read Aura": {
        "fr": "Lire l'aura",
        "act": "1 min • Tour de magie",
        "act_en": "1 min • Cantrip",
        "tag": "Portée 30 ft",
        "tag_en": "Range 30 ft",
        "desc": "Analyse un objet précis pendant 1 minute pour confirmer s'il est magique et identifier son type d'aura.",
        "desc_en": "Examine a specific object for 1 minute to confirm whether it is magical and identify its aura."
    },
    "Draw Moisture": {
        "fr": "Aspirer l'humidité",
        "act": "[2] Tour de magie",
        "act_en": "[2] Cantrip",
        "tag": "Portée 30 ft",
        "tag_en": "Range 30 ft",
        "desc": "Assèche instantanément un objet, un vêtement ou une petite surface (ou extrait une tasse d'eau potable de l'air/des objets humides).",
        "desc_en": "Instantly dry an object, garment, or small surface (or draw a cup of clean water from damp air or items)."
    },
    "Ignition": {
        "fr": "Ignition",
        "act": "[2] Tour de magie (Rang 2)",
        "act_en": "[2] Cantrip (Rank 2)",
        "tag": "Portée 30 ft • Attaque de sort",
        "tag_en": "Range 30 ft • Spell Attack",
        "desc": "Sort offensif principal à volonté ! Au niveau 3 (Rang 2) : 3d4+1 feu à distance (avec Burn It!), ou 3d6+1 feu en mêlée ! Sur un succès critique, double les dégâts + 2d4+1 dégâts de feu persistants !",
        "desc_en": "Primary at-will fire attack! At level 3 (Rank 2): 3d4+1 fire at range (with Burn It!), or 3d6+1 fire in melee! On a crit, double damage + 2d4+1 persistent fire damage!"
    },
    "Funeral Flames": {
        "fr": "Flammes funéraires",
        "act": "[2] Rang 1",
        "act_en": "[2] Rank 1",
        "tag": "Portée 30 ft • Feu / Esprit",
        "tag_en": "Range 30 ft • Fire / Spirit",
        "desc": "Enflamme une cible de flammes rituelles sacrées (dégâts de feu + bonus contre les morts-vivants ; bénéficie de Burn It! pour +1 dégât).",
        "desc_en": "Wreathe a target in sacred pyre flames (fire damage + bonus against undead; gains +1 damage from Burn It!)."
    },
    "Bless": {
        "fr": "Bénédiction",
        "act": "[2] Rang 1",
        "act_en": "[2] Rank 1",
        "tag": "Émanation 15 ft • 1 min",
        "tag_en": "15-ft Emanation • 1 min",
        "desc": "Toi et tes alliés dans l'émanation gagnez +1 statut aux jets d'attaque ! Action [1] Sustainer pour étendre le rayon de +10 pieds.",
        "desc_en": "You and allies in the emanation gain a +1 status bonus to attack rolls! Spend [1] Sustain to expand the radius by +10 ft."
    },
    "Heal": {
        "fr": "Guérison",
        "act": "[1], [2] ou [3] Rang 1",
        "act_en": "[1], [2], or [3] Rank 1",
        "tag": "Soins • Vitalité",
        "tag_en": "Healing • Vitality",
        "desc": "Le meilleur sort de soin de PF2e ! [1] toucher : 1d8 PV ; [2] 30 ft : 1d8+8 PV (le plus rentable !) ; [3] émanation 30 ft : 1d8 PV à tous les vivants (et dégâts aux morts-vivants). En sort signature Rang 2 : 2d8+16 PV !",
        "desc_en": "PF2e's gold-standard heal! [1] touch: 1d8 HP; [2] 30 ft: 1d8+8 HP (best value!); [3] 30-ft emanation: 1d8 HP to all living creatures (damages undead). Heightened to Rank 2: 2d8+16 HP!"
    },
    "Sky Sight": {
        "fr": "Vision céleste",
        "act": "[2] Rang 1",
        "act_en": "[2] Rank 1",
        "tag": "Personnel / Détection",
        "tag_en": "Self / Detection",
        "desc": "Tu élèves brièvement ta perception vers le ciel pour observer les environs d'en haut, repérer des ennemis cachés ou anticiper une embuscade.",
        "desc_en": "Briefly lift your sight skyward to survey the surroundings from above, spot hidden foes, or anticipate ambushes."
    },
    "Breathe Fire": {
        "fr": "Souffle de feu",
        "act": "[2] Rang 1",
        "act_en": "[2] Rank 1",
        "tag": "Cône 15 ft • Réflexes basique",
        "tag_en": "15-ft Cone • Basic Reflex",
        "desc": "Ex-Mains brûlantes : cône de flammes de 15 pieds (20 pieds avec Sort étendu !) infligeant 2d6+1 dégâts de feu (avec Burn It!). Parfait en combo avec Aura incendiaire !",
        "desc_en": "Formerly Burning Hands: 15-ft cone of fire (20 ft with Widen Spell!) dealing 2d6+1 fire damage (with Burn It!). Pairs devastatingly with Incendiary Aura!"
    },
    "Blazing Armory": {
        "fr": "Armurerie ardente",
        "act": "[2] Rang 2",
        "act_en": "[2] Rank 2",
        "tag": "Portée 30 ft • 1 min",
        "tag_en": "Range 30 ft • 1 min",
        "desc": "Fait apparaître une arme de feu pur dans les mains d'un allié (ou les tiennes) : l'arme est +1 frappe et inflige des dégâts de feu !",
        "desc_en": "Conjure a weapon of pure flame into an ally's (or your own) hands: functions as a +1 weapon dealing fire damage!"
    },
    "Fear the Sun": {
        "fr": "Craindre le soleil",
        "act": "[2] Rang 2",
        "act_en": "[2] Rank 2",
        "tag": "Portée 30 ft • Vigueur",
        "tag_en": "Range 30 ft • Fortitude",
        "desc": "Maudit une cible d'une sensibilité brûlante à la lumière vive : en lumière vive elle est Éblouie (Dazzled) et peut subir des brûlures solaires.",
        "desc_en": "Curse a foe with scorching light sensitivity: while in bright light they are Dazzled and can take searing solar damage."
    },
    "Status": {
        "fr": "État",
        "act": "[2] Rang 2",
        "act_en": "[2] Rank 2",
        "tag": "Contact • 1 jour",
        "tag_en": "Touch • 1 day",
        "desc": "Tu connais en permanence la direction, la distance, les PV approximatifs et les conditions qui affectent un allié pendant toute la journée.",
        "desc_en": "Continuously sense a touched ally's direction, distance, approximate HP, and active conditions for an entire day."
    },
    "Blazing Bolt": {
        "fr": "Éclair ardent",
        "act": "[1], [2] ou [3] Rang 2",
        "act_en": "[1], [2], or [3] Rank 2",
        "tag": "Portée 60 ft • Attaque de sort",
        "tag_en": "Range 60 ft • Spell Attack",
        "desc": "Sort de burst de feu ultra-flexible ! 1 action = 1 rayon (2d6+1 feu) ; 2 actions = 1 ou 2 rayons sur des cibles différentes (4d6+1 feu chacun !) ; 3 actions = jusqu'à 3 rayons (4d6+1 feu chacun, le MAP ne s'applique qu'après tous les rayons !).",
        "desc_en": "Hyper-flexible fire burst! 1 action = 1 ray (2d6+1 fire); 2 actions = 1–2 rays on different targets (4d6+1 fire each!); 3 actions = up to 3 rays (4d6+1 fire each; MAP only increases after all rays resolve!)."
    },

    # === SORTS — TRAQUEUR (RÔDEUR / RANGER) ===
    "Distracting Decoy": {
        "fr": "Leurre distrayant",
        "act": "[1] 1 Pt Focus (Gardien)",
        "act_en": "[1] 1 Focus Pt (Warden)",
        "tag": "Portée 30 ft • Illusion",
        "tag_en": "Range 30 ft • Illusion",
        "desc": "Tu crées un double illusoire sonore/visuel pour détourner l'attention de ta Proie, faciliter ta Discrétion ou ouvrir une brèche tactique à tes alliés.",
        "desc_en": "Create an audiovisual illusory decoy to divert your Prey's attention, support your Stealth, or open a tactical window for allies."
    },

    # === ÉQUIPEMENT / EQUIPMENT ===
    "Half Plate": {
        "fr": "Demi-plate",
        "desc": "Armure lourde : +5 objet à la CA, Cap Dex +1, Encombrement 3, Rempart (Bulwark : +3 aux Réflexes contre les dégâts).",
        "desc_en": "Heavy armor: +5 item bonus to AC, Dex Cap +1, Bulk 3, Bulwark (+3 to Reflex saves against damaging effects)."
    },
    "Breastplate": {
        "fr": "Cuirasse",
        "desc": "Armure intermédiaire : +4 objet à la CA, Cap Dex +1, Encombrement 2.",
        "desc_en": "Medium armor: +4 item bonus to AC, Dex Cap +1, Bulk 2."
    },
    "Leather Armor": {
        "fr": "Armure de cuir",
        "desc": "Armure légère : +1 objet à la CA, Cap Dex +4, Encombrement 1.",
        "desc_en": "Light armor: +1 item bonus to AC, Dex Cap +4, Bulk 1."
    },
    "Studded Leather Armor": {
        "fr": "Armure de cuir clouté",
        "desc": "Armure légère : +2 objet à la CA, Cap Dex +3, Encombrement 1.",
        "desc_en": "Light armor: +2 item bonus to AC, Dex Cap +3, Bulk 1."
    },
    "Hide": {
        "fr": "Armure de peaux",
        "desc": "Armure intermédiaire : +3 objet à la CA, Cap Dex +2, Encombrement 2.",
        "desc_en": "Medium armor: +3 item bonus to AC, Dex Cap +2, Bulk 2."
    },
    "Steel Shield": {
        "fr": "Bouclier en acier",
        "desc": "Action Lever un bouclier [1] → +2 circonstance à la CA. Solidité 5, 20 PV, Seuil de rupture (SR) 10.",
        "desc_en": "Raise a Shield [1] → +2 circumstance bonus to AC. Hardness 5, 20 HP, Broken Threshold (BT) 10."
    },
    "Wooden Shield": {
        "fr": "Bouclier en bois",
        "desc": "Action Lever un bouclier [1] → +2 circonstance à la CA. Solidité 3, 12 PV, Seuil de rupture (SR) 6.",
        "desc_en": "Raise a Shield [1] → +2 circumstance bonus to AC. Hardness 3, 12 HP, Broken Threshold (BT) 6."
    },
    "Artisan's Toolkit": {
        "fr": "Outils d'artisan",
        "desc": "Indispensable pour utiliser Artisanat (Réparer un bouclier, fabriquer des objets ou travailler tes runes).",
        "desc_en": "Required for Crafting checks (Repairing your shield, crafting items, or working on your runes)."
    },
    "Backpack": {
        "fr": "Sac à dos",
        "desc": "Contient jusqu'à 4 d'Encombrement (les 2 premiers ne comptent pas dans ta limite).",
        "desc_en": "Holds up to 4 Bulk (the first 2 Bulk stored inside don't count toward your Bulk limit)."
    },
    "Bedroll": {
        "fr": "Sac de couchage",
        "desc": "Équipement de bivouac standard pour le repos de nuit.",
        "desc_en": "Standard camping gear for overnight rest."
    },
    "Chalk": {
        "fr": "Craie",
        "desc": "Utile pour marquer un chemin dans un donjon ou dessiner un symbole rapide.",
        "desc_en": "Handy for marking dungeon paths or sketching quick symbols."
    },
    "Flint and Steel": {
        "fr": "Silex et amadou",
        "desc": "Permet d'allumer un feu de camp ou une torche.",
        "desc_en": "Used to light a campfire or torch."
    },
    "Rope": {
        "fr": "Corde (15 m)",
        "desc": "Corde de 50 pieds (15 m) pour escalader, attacher ou sécuriser un passage.",
        "desc_en": "50 feet of rope for climbing, tying, or securing a passage."
    },
    "Rations": {
        "fr": "Rations (semaines)",
        "desc": "Provisions séchées de voyage.",
        "desc_en": "Dried trail rations (weeks)."
    },
    "Torch": {
        "fr": "Torche",
        "desc": "Brûle 1 heure (lumière vive 20 ft, faible 20 ft). Utile pour tes alliés sans Darkvision.",
        "desc_en": "Burns for 1 hour (20 ft bright light, 20 ft dim light). Helpful for allies without Darkvision."
    },
    "Waterskin": {
        "fr": "Gourde",
        "desc": "Contient l'eau nécessaire pour une journée d'aventure.",
        "desc_en": "Holds enough drinking water for a day of adventuring."
    },
    "Soap": {
        "fr": "Savon",
        "desc": "Utile pour se nettoyer… ou rendre un sol légèrement glissant.",
        "desc_en": "Useful for washing up… or making a patch of floor slightly slippery."
    }
}

# ---------------------------------------------------------------------------
# LES 6 GOBELINS NIVEAU 3 / THE 6 LEVEL-3 GOBLINS
# ---------------------------------------------------------------------------
CHARACTERS = [
    {
        "file": "fiche-berserker.html",
        "accent": "#ef4444",
        "accentSoft": "rgba(239,68,68,0.16)",
        "accentBorder": "rgba(239,68,68,0.55)",
        "role": "Striker Mêlée • Tank Fureur",
        "role_en": "Melee Striker • Fury Tank",
        "tagline": "Un petit gobelin en demi-plate maniant une lame de géant : énorme réserve de PV et dégâts colossaux en Rage.",
        "tagline_en": "A tiny goblin in half plate swinging a giant-sized blade: huge HP pool and colossal Rage damage.",
        "name": "Berserker", "cls": "Barbare", "cls_en": "Barbarian", "L": 3, "anc": "Gobelin", "anc_en": "Goblin", "her": "Hungerseed", "bg": "Cook", "align": "N", "size": "Petite", "size_en": "Small",
        "ancHP": 6, "clsHP": 12, "hpPerLvl": 0, "hpFlat": 0, "speed": 20, "res": "", "res_en": "",
        "ab": {"str": 18, "dex": 14, "con": 14, "int": 10, "wis": 10, "cha": 12},
        "r": {
            "perc": 4, "fort": 4, "ref": 2, "will": 4, "cdc": 2, "armor": 2,
            "acrobatics": 0, "arcana": 0, "athletics": 4, "crafting": 0, "deception": 0, "diplomacy": 0,
            "intimidation": 0, "medicine": 2, "nature": 2, "occultism": 0, "performance": 0, "religion": 0,
            "society": 0, "stealth": 2, "survival": 2, "thievery": 0
        },
        "cdcAb": "str",
        "lores": [["Cooking", 2]],
        "ac": {"dexCap": 1, "item": 5, "shield": 0},
        "weapons": [
            {"n": "Dogslicer (taille Grande)", "n_en": "Dogslicer (Large size)", "rank": 2, "pot": 0, "die": "d6", "t": "tranchants", "t_en": "slashing", "ab": "str", "dm": 4, "agile": True, "giant": True, "traits": "Agile, Backstabber (+1), Finesse, Goblin • Arme Grande (Clumsy 1)", "traits_en": "Agile, Backstabber (+1), Finesse, Goblin • Oversized Weapon (Clumsy 1)"},
            {"n": "Hatchet", "n_en": "Hatchet", "rank": 2, "pot": 0, "die": "d6", "t": "tranchants", "t_en": "slashing", "ab": "str", "dm": 4, "agile": True, "giant": False, "traits": "Agile, Sweep, Lancer 10 ft", "traits_en": "Agile, Sweep, Thrown 10 ft"}
        ],
        "specialMode": "rage",
        "note": "Utilise le bouton « Mode Rage » ci-dessous pour appliquer instantanément tes bonus de Rage (+3 dégâts avec le Dogslicer de taille Grande — divisé par 2 car Agile ! — +1 avec la Hachette Agile, +5 PV temp, et +10 ft de Vitesse avec Foulées furieuses pour 30 ft malgré la Demi-plate −5 ft). Rappels : la Demi-plate empêche Sang chaud [F] (entre en Rage pour [1]) et le Dogslicer de taille Grande applique Maladroit 1 (−1 CA / −1 Réf).",
        "note_en": "Use the \"Rage Mode\" button above to apply your Rage bonuses instantly (+3 damage with your Large Dogslicer — halved because it is Agile! — +1 with your Agile Hatchet, +5 temp HP, and +10 ft Speed via Furious Footfalls for 30 ft net despite Half Plate −5 ft). Reminders: Half Plate disables Quick-Tempered [F] (Rage costs [1]), and wielding your Large Dogslicer makes you Clumsy 1 (−1 AC / −1 Reflex).",
        "tactics": [
            "Début du combat : en armure lourde (Demi-plate), Sang chaud [F] est indisponible — dépense [1] pour entrer en Rage, puis Charge soudaine [2] (double déplacement + Frappe) !",
            "Tour suivant : Frappe + Frappe (MAP −4 seulement grâce à Agile) ou Empoigner/Croc-en-jambe avec Lutteur de titans ! (Astuce : une arme Grande non-Agile comme une Épée longue ou Grande hache donnerait le plein +6 dégâts de Rage.)",
            "Hors de ton tour : garde ta réaction pour Aucune échappatoire [R] si un ennemi tente de fuir."
        ],
        "tactics_en": [
            "Opening turn: heavy armor (Half Plate) disables Quick-Tempered [F] — spend [1] to Rage, then Sudden Charge [2] (double Stride + Strike)!",
            "Following turns: Strike + Strike (only −4 MAP thanks to Agile) or Grapple/Trip with Titan Wrestler! (Tip: a non-agile Large weapon like a Longsword or Greataxe unlocks the full +6 Giant Rage damage.)",
            "Off-turn: save your reaction for No Escape [R] if an adjacent enemy tries to flee."
        ],
        "feats": [
            ["Seasoned", "Don octroyé", 1], ["Hungerseed", "Héritage", 1], ["Sudden Charge", "Don de classe", 1],
            ["Oni Form", "Don d'ascendance", 1], ["Titan Wrestler", "Don de compétence", 2],
            ["No Escape", "Don de classe", 2], ["Armor Proficiency", "Don général", 3]
        ],
        "specials": ["Rage", "Quick-Tempered", "Giant Instinct", "Darkvision", "Furious Footfalls", "Hungerseed"],
        "gear": [
            ["Half Plate", 1, "Portée"], ["Backpack", 1, ""], ["Bedroll", 1, "Sac à dos"],
            ["Chalk", 10, "Sac à dos"], ["Flint and Steel", 1, "Sac à dos"], ["Rope", 1, "Sac à dos"],
            ["Rations", 2, "Sac à dos"], ["Torch", 5, "Sac à dos"], ["Waterskin", 1, "Sac à dos"], ["Soap", 1, "Sac à dos"]
        ],
        "money": {"pc": 0, "pa": 1, "po": 13, "pp": 0}
    },
    {
        "file": "fiche-croqueacier.html",
        "accent": "#f97316",
        "accentSoft": "rgba(249,115,22,0.16)",
        "accentBorder": "rgba(249,115,22,0.55)",
        "role": "Maître d'Armes • Critiques & Contrôle Mêlée",
        "role_en": "Weapon Master • Crits & Melee Control",
        "tagline": "Précision de Guerrier (+11 dès le niveau 3 !), épée à deux mains colossale et mâchoires d'acier pour croquer quiconque approche.",
        "tagline_en": "Fighter accuracy (+11 at level 3!), massive greatsword, and steel-chomping jaws for anyone who gets close.",
        "name": "Croqueacier", "cls": "Guerrier", "cls_en": "Fighter", "L": 3, "anc": "Gobelin", "anc_en": "Goblin", "her": "Razortooth Goblin", "bg": "Gladiator", "align": "N", "size": "Petite", "size_en": "Small",
        "ancHP": 6, "clsHP": 10, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "", "res_en": "",
        "ab": {"str": 18, "dex": 14, "con": 14, "int": 10, "wis": 10, "cha": 12},
        "r": {
            "perc": 4, "fort": 4, "ref": 4, "will": 4, "cdc": 2, "armor": 2,
            "acrobatics": 2, "arcana": 0, "athletics": 4, "crafting": 0, "deception": 2, "diplomacy": 0,
            "intimidation": 2, "medicine": 0, "nature": 0, "occultism": 0, "performance": 2, "religion": 0,
            "society": 0, "stealth": 0, "survival": 0, "thievery": 0
        },
        "cdcAb": "str",
        "lores": [["Gladiatorial", 2]],
        "ac": {"dexCap": 1, "item": 4, "shield": 0},
        "weapons": [
            {"n": "Greatsword", "n_en": "Greatsword", "rank": 4, "pot": 0, "die": "d12", "t": "tranchants (ou perforants)", "t_en": "slashing (or piercing)", "ab": "str", "dm": 4, "agile": False, "traits": "Versatile P • 2 mains • Vicious Swing = 2d12+4", "traits_en": "Versatile P • 2-handed • Vicious Swing = 2d12+4"},
            {"n": "Jaws", "n_en": "Jaws", "rank": 4, "pot": 0, "die": "d8", "t": "contondants, perforants ou tranchants (au choix)", "t_en": "bludgeoning, piercing, or slashing (your choice)", "ab": "str", "dm": 4, "agile": False, "traits": "Finesse, Mains nues, Affûteur de crocs (d8)", "traits_en": "Finesse, Unarmed, Fang Sharpener (d8)"}
        ],
        "specialMode": "fighter",
        "note": "Rappel équipement : Blocage au bouclier (Shield Block) est un don de classe gratuit du Guerrier, mais tu combats actuellement à l'Épée à deux mains (sans bouclier dans l'équipement).",
        "note_en": "Gear reminder: Shield Block is a free Fighter class feat, though you currently fight two-handed with your Greatsword (no shield in your gear).",
        "tactics": [
            "Ton +11 à l'attaque (Expert !) te donne +10 % de critiques par rapport aux autres classes : place-toi en tenaille (Off-Guard) pour maximiser les coups critiques !",
            "Contre un ennemi résistant (ou s'il te reste 2 actions) : Frappe vicieuse [2] à l'Épée à deux mains (2d12+4 !) ou Fente [1] pour frapper à 10 pieds sans provoquer de réaction.",
            "Garde TOUJOURS ta réaction pour Frappe réactive [R] : une attaque supplémentaire à +11 sans aucun malus de MAP !"
        ],
        "tactics_en": [
            "Your +11 attack bonus (Expert!) gives you +10% crit chance over other classes: move into Flanking (Off-Guard) to maximize critical hits!",
            "Against a high-resistance foe (or with 2 actions left): use Vicious Swing [2] with your Greatsword (2d12+4!) or Lunge [1] to Strike at 10 ft reach without provoking.",
            "ALWAYS keep your reaction ready for Reactive Strike [R]: an extra +11 Strike with zero MAP!"
        ],
        "feats": [
            ["Shield Block", "Don octroyé", 1], ["Impressive Performance", "Don octroyé", 1], ["Razortooth Goblin", "Héritage", 1],
            ["Vicious Swing", "Don de classe", 1], ["Fang Sharpener", "Don d'ascendance", 1],
            ["Slippery Prey", "Don de compétence", 2], ["Lunge", "Don de classe", 2], ["Fast Recovery", "Don général", 3]
        ],
        "specials": ["Reactive Strike", "Darkvision", "Bravery", "Razortooth Goblin"],
        "gear": [
            ["Breastplate", 1, "Portée"], ["Backpack", 1, ""], ["Bedroll", 1, "Sac à dos"],
            ["Chalk", 10, "Sac à dos"], ["Flint and Steel", 1, "Sac à dos"], ["Rope", 1, "Sac à dos"],
            ["Rations", 2, "Sac à dos"], ["Torch", 5, "Sac à dos"], ["Waterskin", 1, "Sac à dos"], ["Soap", 1, "Sac à dos"]
        ],
        "money": {"pc": 0, "pa": 5, "po": 3, "pp": 0}
    },
    {
        "file": "fiche-danceguerre.html",
        "accent": "#a855f7",
        "accentSoft": "rgba(168,85,247,0.16)",
        "accentBorder": "rgba(168,85,247,0.55)",
        "role": "Soutien Tactique • Buffs, Debuffs & Magie Occulte",
        "role_en": "Tactical Support • Buffs, Debuffs & Occult Magic",
        "tagline": "Le chef d'orchestre de la bande : +1 attaque/dégâts à toute l'équipe chaque tour, Terreur sur les boss et tours de farceur gobelin.",
        "tagline_en": "The warband's conductor: +1 attack & damage for the whole party every turn, Fear on bosses, and goblin trickery.",
        "name": "Danceguerre", "cls": "Barde", "cls_en": "Bard", "L": 3, "anc": "Gobelin", "anc_en": "Goblin", "her": "Unbreakable Goblin", "bg": "Courier", "align": "N", "size": "Petite", "size_en": "Small",
        "ancHP": 6, "clsHP": 8, "hpPerLvl": 0, "hpFlat": 4, "speed": 25, "res": "", "res_en": "",
        "ab": {"str": 12, "dex": 16, "con": 12, "int": 12, "wis": 8, "cha": 18},
        "r": {
            "perc": 4, "fort": 4, "ref": 4, "will": 4, "cdc": 2, "armor": 2,
            "acrobatics": 2, "arcana": 0, "athletics": 0, "crafting": 0, "deception": 2, "diplomacy": 2,
            "intimidation": 0, "medicine": 2, "nature": 0, "occultism": 2, "performance": 4, "religion": 0,
            "society": 2, "stealth": 2, "survival": 0, "thievery": 0
        },
        "cdcAb": "cha",
        "lores": [["City", 2]],
        "ac": {"dexCap": 4, "item": 1, "shield": 0},
        "weapons": [
            {"n": "Bow Staff (à distance)", "n_en": "Bow Staff (ranged)", "rank": 2, "pot": 0, "die": "d6", "t": "perforants", "t_en": "piercing", "ab": "dex", "dm": 0, "agile": False, "traits": "Portée 60 ft, Deadly d8, Combination (Bâton 1d6 cont. en mêlée)", "traits_en": "Range 60 ft, Deadly d8, Combination (Staff 1d6 bludgeoning in melee)"}
        ],
        "casters": [{
            "n": "Barde", "n_en": "Bard", "trad": "occult", "ab": "cha", "rank": 2, "type": "Spontanés", "type_en": "Spontaneous", "perDay": [5, 3, 2],
            "known": [
                ["Wash Your Luck", "Guidance", "Daze", "Eat Fire", "Message"],
                ["Alarm", "Fear", "Kinetic Ram", "Biting Words"],
                ["Feral Shades", "Illusory Shroud"]
            ]
        }],
        "focus": {
            "spells": ["Courageous Anthem", "Counter Performance"],
            "ab": "cha", "rank": 2,
            "note": "Hymne de courage (Courageous Anthem) est un tour de magie de composition : il ne coûte AUCUN Point de Focalisation !",
            "note_en": "Courageous Anthem is a composition cantrip: it costs NO Focus Points!"
        },
        "specialMode": "bard",
        "note": "Grâce à Gobelin incassable, tu possèdes +4 PV bonus (37 PV max) et tous tes jets de sauvegarde sont Expert (+4) dès le niveau 3 grâce à Perspicacité avisée (Vigueur) !",
        "note_en": "Thanks to Unbreakable Goblin, you have +4 bonus HP (37 max HP), and all three of your saving throws are Expert at level 3 via Canny Acumen (Fortitude)!",
        "tactics": [
            "Action [1] presque obligatoire chaque tour : Hymne de courage (Courageous Anthem) → +1 attaque & +1 dégâts à TOUS les 6 gobelins !",
            "Actions [2] restantes : lance Terreur (Fear) pour affaiblir un boss, Mots mordants (Biting Words) pour attaquer à distance, ou Ombres féroces en cône !",
            "Garde ta réaction [R] pour Contre-représentation (avec Représentation +11 !) ou Manger le feu si une attaque de feu te vise."
        ],
        "tactics_en": [
            "Near-mandatory [1] action every turn: Courageous Anthem → +1 attack & +1 damage to ALL 6 goblins!",
            "Remaining [2] actions: cast Fear to cripple a boss, Biting Words for ranged damage, or Feral Shades in a 30-ft cone!",
            "Save your reaction [R] for Counter Performance (rolling Performance +11!) or Eat Fire if targeted by fire damage."
        ],
        "feats": [
            ["Bamboozling Performance", "Don octroyé", 1], ["Glean Contents", "Don octroyé", 1], ["Unbreakable Goblin", "Héritage", 1],
            ["Goblin Song", "Don d'ascendance", 1], ["Fascinating Performance", "Don de compétence", 2],
            ["Emotional Push", "Don de classe", 2], ["Canny Acumen (Fortitude)", "Don général", 3]
        ],
        "specials": ["Trickster", "Composition Spells", "Composition Cantrips", "Bard Spellcasting", "Darkvision", "Reflex Expertise", "Signature Spells", "Unbreakable Goblin"],
        "gear": [
            ["Leather Armor", 1, "Portée"], ["Backpack", 1, ""], ["Bedroll", 1, "Sac à dos"],
            ["Chalk", 10, "Sac à dos"], ["Flint and Steel", 1, "Sac à dos"], ["Rope", 1, "Sac à dos"],
            ["Rations", 2, "Sac à dos"], ["Torch", 5, "Sac à dos"], ["Waterskin", 1, "Sac à dos"], ["Soap", 1, "Sac à dos"]
        ],
        "money": {"pc": 0, "pa": 5, "po": 3, "pp": 0}
    },
    {
        "file": "fiche-forgelame.html",
        "accent": "#38bdf8",
        "accentSoft": "rgba(56,189,248,0.16)",
        "accentBorder": "rgba(56,189,248,0.55)",
        "role": "Artisan Runique • Défenseur & Soutien Tactique",
        "role_en": "Runic Artisan • Defender & Tactical Support",
        "tagline": "Maître de la forge et des runes gravées (Artisanat +11 !), il renforce l'équipement de la bande et déclenche ses runes au moment critique.",
        "tagline_en": "Master of forge and etched runes (Crafting +11!), upgrading the warband's gear and detonating runes at the crucial moment.",
        "name": "Forgelame", "cls": "Runesmith", "cls_en": "Runesmith", "L": 3, "anc": "Gobelin", "anc_en": "Goblin", "her": "Irongut Goblin", "bg": "Bandit", "align": "N", "size": "Petite", "size_en": "Small",
        "ancHP": 6, "clsHP": 8, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "", "res_en": "",
        "ab": {"str": 12, "dex": 16, "con": 12, "int": 18, "wis": 8, "cha": 12},
        "r": {
            "perc": 2, "fort": 4, "ref": 2, "will": 4, "cdc": 2, "armor": 2,
            "acrobatics": 2, "arcana": 2, "athletics": 2, "crafting": 4, "deception": 2, "diplomacy": 0,
            "intimidation": 2, "medicine": 0, "nature": 0, "occultism": 0, "performance": 0, "religion": 0,
            "society": 0, "stealth": 2, "survival": 2, "thievery": 2
        },
        "cdcAb": "int",
        "lores": [["Terrain", 2]],
        "ac": {"dexCap": 3, "item": 2, "shield": 2},
        "weapons": [
            {"n": "Warhammer", "n_en": "Warhammer", "rank": 2, "pot": 0, "die": "d8", "t": "contondants", "t_en": "bludgeoning", "ab": "str", "dm": 1, "agile": False, "traits": "Shove • Arme de forge (1 main)", "traits_en": "Shove • Smithing weapon (1-handed)"}
        ],
        "specialMode": "runesmith",
        "shieldStats": {"name": "Bouclier en acier", "name_en": "Steel Shield", "hardness": 5, "hpMax": 20, "bt": 10},
        "note": "Le JSON d'origine ne listait pas les runes choisies pour ton Répertoire runique : un onglet dédié « Runes & Répertoire » te permet de les saisir et suivre tes runes gravées (sauvegardées dans ton navigateur).",
        "note_en": "The original character export didn't list chosen runes for your Runic Repertoire: use the dedicated \"Runes & Repertoire\" tab to record your known runes and track active etchings (saved in your browser).",
        "tactics": [
            "Avant le combat : grave tes runes passives sur les armes de Croqueacier / Berserker ou sur ton propre Bouclier en acier.",
            "En combat : utilise Tracer des runes [1]/[2] pour marquer un ennemi ou un objet, puis Invoquer une rune [1] (DD 19 !) pour déclencher l'effet explosif.",
            "Défense : utilise Frappe fortifiante / Lever un bouclier (+2 CA → CA 22) + Blocage au bouclier [R] (Solidité 5), puis Réparation rapide (1 min) après le combat !"
        ],
        "tactics_en": [
            "Before combat: etch passive runes onto Croqueacier's or Berserker's weapons, or onto your own Steel Shield.",
            "In combat: use Trace Runes [1]/[2] to mark a foe or item, then Invoke Rune [1] (DC 19!) to detonate its active effect.",
            "Defense: use Fortifying Knock / Raise a Shield (+2 AC → AC 22) + Shield Block [R] (Hardness 5), then Quick Repair (1 min) after the fight!"
        ],
        "feats": [
            ["Shield Block", "Don octroyé", 1], ["Group Coercion", "Don octroyé", 1], ["Magical Crafting", "Don octroyé", 2],
            ["Irongut Goblin", "Héritage", 1], ["Smithing Weapons", "Don de classe", 1], ["Junk Tinker", "Don d'ascendance", 1],
            ["Quick Repair", "Don de compétence", 2], ["Fortifying Knock", "Don de classe", 2], ["Improvised Repair", "Don général", 3]
        ],
        "specials": ["Runes", "Trace Runes", "Invoke Rune", "Runic Magic", "Runic Repertoire", "Darkvision", "Runic Crafter", "Irongut Goblin"],
        "gear": [
            ["Studded Leather Armor", 1, "Portée"], ["Steel Shield", 1, "Portée"], ["Artisan's Toolkit", 1, ""],
            ["Backpack", 1, ""], ["Bedroll", 1, "Sac à dos"], ["Chalk", 10, "Sac à dos"],
            ["Flint and Steel", 1, "Sac à dos"], ["Rope", 1, "Sac à dos"], ["Rations", 2, "Sac à dos"],
            ["Torch", 5, "Sac à dos"], ["Waterskin", 1, "Sac à dos"], ["Soap", 1, "Sac à dos"]
        ],
        "money": {"pc": 0, "pa": 5, "po": 3, "pp": 0}
    },
    {
        "file": "fiche-pyrochaman.html",
        "accent": "#f59e0b",
        "accentSoft": "rgba(245,158,11,0.16)",
        "accentBorder": "rgba(245,158,11,0.55)",
        "role": "Blaster Feu & Soigneur Divin",
        "role_en": "Fire Blaster & Divine Healer",
        "tagline": "Pyromancien gobelin béni (et maudit) par les flammes : dégâts de feu amplifiés par Brûle tout !, Aura incendiaire et Guérison d'urgence.",
        "tagline_en": "Goblin pyromancer blessed (and cursed) by flame: fire damage supercharged by Burn It!, Incendiary Aura, and emergency Heal.",
        "name": "Pyrochaman", "cls": "Oracle", "cls_en": "Oracle", "L": 3, "anc": "Gobelin", "anc_en": "Goblin", "her": "Charhide Goblin", "bg": "Gambler", "align": "N", "size": "Petite", "size_en": "Small",
        "ancHP": 6, "clsHP": 8, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "Feu 1 (Peau-brûlée)", "res_en": "Fire 1 (Charhide)",
        "ab": {"str": 10, "dex": 12, "con": 12, "int": 14, "wis": 12, "cha": 18},
        "r": {
            "perc": 2, "fort": 2, "ref": 2, "will": 4, "cdc": 2, "armor": 2,
            "acrobatics": 2, "arcana": 2, "athletics": 0, "crafting": 0, "deception": 2, "diplomacy": 2,
            "intimidation": 2, "medicine": 0, "nature": 0, "occultism": 2, "performance": 0, "religion": 4,
            "society": 2, "stealth": 0, "survival": 0, "thievery": 0
        },
        "cdcAb": "cha",
        "lores": [["Games", 2]],
        "ac": {"dexCap": 4, "item": 1, "shield": 0},
        "weapons": [
            {"n": "Staff", "n_en": "Staff", "rank": 2, "pot": 0, "die": "d4", "t": "contondants", "t_en": "bludgeoning", "ab": "str", "dm": 0, "agile": False, "traits": "Two-Hand d8 • Secours mêlée (préférer Ignition)", "traits_en": "Two-Hand d8 • Melee backup (prefer Ignition)"}
        ],
        "casters": [{
            "n": "Oracle", "n_en": "Oracle", "trad": "divine", "ab": "cha", "rank": 2, "type": "Spontanés", "type_en": "Spontaneous", "perDay": [5, 4, 3],
            "known": [
                ["Illuminate", "Detect Magic", "Shield", "Read Aura", "Draw Moisture", "Ignition"],
                ["Funeral Flames", "Bless", "Heal", "Sky Sight", "Breathe Fire"],
                ["Blazing Armory", "Fear the Sun", "Status", "Blazing Bolt"]
            ]
        }],
        "focus": {
            "spells": ["Incendiary Aura"],
            "ab": "cha", "rank": 2,
            "note": "Synergie : Aura incendiaire + Souffle de feu / Éclair ardent + Brûle tout ! = +1 aux dégâts de feu et 2d4+1 feu persistant !",
            "note_en": "Synergy: Incendiary Aura + Breathe Fire / Blazing Bolt + Burn It! = +1 fire damage and 2d4+1 persistent fire!"
        },
        "specialMode": "oracle",
        "note": "Rappel Brûle tout ! (Burn It!) : ajoute +1 aux dégâts de feu de tes sorts (rang 1-2) et +1 aux dégâts de feu persistants ! Tu gagnes aussi les égalités d'Initiative (Jeton de pèlerin).",
        "note_en": "Burn It! reminder: add +1 status bonus to fire damage from your Rank 1–2 spells and +1 to persistent fire damage! You also win all Initiative ties (Pilgrim's Token).",
        "tactics": [
            "Combo explosif : lance Éclair ardent (Blazing Bolt [2] ou [3]) ou Souffle de feu (+ Sort étendu [1] → cône de 20 ft), puis déclenche Annoncer le mal [F] pour des dégâts bonus !",
            "Garde toujours au moins 1 emplacement de sort pour Guérison [2] (1d8+8 PV à 30 ft, ou 2d8+16 au rang 2 si sort signature !).",
            "Pense à ton tour de magie Bouclier [1] (+1 CA → 18) et à Course gobeline [R] pour te repositionner gratuitement quand un allié te rejoint !"
        ],
        "tactics_en": [
            "Explosive combo: cast Blazing Bolt [2]/[3] or Breathe Fire (+ Widen Spell [1] → 20-ft cone), then trigger Foretell Harm [F] for extra damage!",
            "Always save at least 1 spell slot for 2-action Heal [2] (1d8+8 HP at 30 ft, or 2d8+16 at Rank 2 as a signature spell!).",
            "Remember your Shield cantrip [1] (+1 AC → 18) and Goblin Scuttle [R] to Step for free whenever an ally moves next to you!"
        ],
        "feats": [
            ["Foretell Harm", "Don octroyé", 1], ["Lie to Me", "Don octroyé", 1], ["Charhide Goblin", "Héritage", 1],
            ["Burn It!", "Don d'ascendance", 1], ["Pilgrim's Token", "Don de compétence", 2], ["Widen Spell", "Don de classe", 2],
            ["Ancestral Paragon", "Don général", 3], ["Goblin Scuttle", "Don d'ascendance, via Ancestral Paragon", 3]
        ],
        "specials": ["Flames Mystery", "Curse of Engulfing Flames", "Revelation Spells", "Oracular Curse", "Oracle Spellcasting", "Darkvision", "Signature Spells", "Charhide Goblin"],
        "gear": [
            ["Leather Armor", 1, "Portée"], ["Backpack", 1, ""], ["Bedroll", 1, "Sac à dos"],
            ["Chalk", 10, "Sac à dos"], ["Flint and Steel", 1, "Sac à dos"], ["Rope", 1, "Sac à dos"],
            ["Rations", 2, "Sac à dos"], ["Torch", 5, "Sac à dos"], ["Waterskin", 1, "Sac à dos"], ["Soap", 1, "Sac à dos"]
        ],
        "money": {"pc": 0, "pa": 5, "po": 11, "pp": 0}
    },
    {
        "file": "fiche-traqueur.html",
        "accent": "#10b981",
        "accentSoft": "rgba(16,185,129,0.16)",
        "accentBorder": "rgba(16,185,129,0.55)",
        "role": "Éclaireur Tactique • Combattant Polyvalent",
        "role_en": "Tactical Scout • Versatile Skirmisher",
        "tagline": "Toujours premier à agir (+10 Initiative !), il marque sa Proie pour gagner +1 CA et +2 aux ruses, puis tranche à l'Épée bâtarde.",
        "tagline_en": "Almost always first to act (+10 Initiative!), marks his Prey for +1 AC and +2 to trickery, then cleaves with a Bastard Sword.",
        "name": "Traqueur", "cls": "Rôdeur", "cls_en": "Ranger", "L": 3, "anc": "Gobelin", "anc_en": "Goblin", "her": "Treedweller Goblin", "bg": "Night Watch", "align": "N", "size": "Petite", "size_en": "Small",
        "ancHP": 6, "clsHP": 10, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "", "res_en": "",
        "ab": {"str": 18, "dex": 14, "con": 12, "int": 10, "wis": 12, "cha": 12},
        "r": {
            "perc": 4, "fort": 4, "ref": 4, "will": 4, "cdc": 2, "armor": 2,
            "acrobatics": 2, "arcana": 0, "athletics": 2, "crafting": 0, "deception": 0, "diplomacy": 0,
            "intimidation": 2, "medicine": 0, "nature": 4, "occultism": 0, "performance": 0, "religion": 0,
            "society": 0, "stealth": 2, "survival": 2, "thievery": 2
        },
        "cdcAb": "str",
        "lores": [["Legal", 2]],
        "ac": {"dexCap": 2, "item": 3, "shield": 2},
        "weapons": [
            {"n": "Bastard Sword (1 main + bouclier)", "n_en": "Bastard Sword (1-hand + shield)", "rank": 2, "pot": 0, "die": "d8", "t": "tranchants", "t_en": "slashing", "ab": "str", "dm": 4, "agile": False, "traits": "Two-Hand d12 • Utilisable avec Bouclier en bois", "traits_en": "Two-Hand d12 • Pairs with Wooden Shield"},
            {"n": "Bastard Sword (2 mains)", "n_en": "Bastard Sword (2-handed)", "rank": 2, "pot": 0, "die": "d12", "t": "tranchants", "t_en": "slashing", "ab": "str", "dm": 4, "agile": False, "traits": "Two-Hand d12 • Dégâts maximum sans bouclier", "traits_en": "Two-Hand d12 • Maximum damage without shield"}
        ],
        "casters": [],
        "focus": {
            "spells": ["Distracting Decoy"],
            "ab": "wis", "rank": 2,
            "note": "Sort de gardien (Gardien initié) : crée un leurre illusoire pour distraire et prendre l'avantage sur ta Proie.",
            "note_en": "Warden spell (Initiate Warden): conjure an illusory decoy to distract your Prey and gain the tactical edge."
        },
        "specialMode": "ranger",
        "shieldStats": {"name": "Bouclier en bois", "name_en": "Wooden Shield", "hardness": 3, "hpMax": 12, "bt": 6},
        "initBonus": 2,
        "note": "Initiative incroyable : ajoute +2 circonstance à tous tes jets d'Initiative (soit +10 en Perception !). Utilise le bouton « Proie chassée (Outwit) » pour afficher tes bonus (+1 CA, +2 Discrétion/Intimidation/Duperie/Se souvenir).",
        "note_en": "Incredible Initiative: adds a +2 circumstance bonus to all Initiative rolls (+10 with Perception!). Toggle \"Hunted Prey (Outwit)\" above to display your bonuses (+1 AC, +2 Stealth/Intimidation/Deception/Recall Knowledge).",
        "tactics": [
            "Tour 1 : tu agis souvent en premier (+10 Initiative !). Chasser une proie [1] sur la cible prioritaire → tu gagnes immédiatement +1 CA et +2 Intimidation/Discrétion/Recall Knowledge contre elle !",
            "Enchaîne avec Démoraliser [1] (+8 contre ta Proie !) ou Leurre distrayant [1], puis Frappe à l'Épée bâtarde (1d8+4 + Lever bouclier [1] → CA 23 contre ta Proie !).",
            "Garde ta réaction pour Traqueur implacable [R] : si ta Proie tente de reculer, tu la suis gratuitement !"
        ],
        "tactics_en": [
            "Turn 1: you usually go first (+10 Initiative!). Hunt Prey [1] on the priority target → immediate +1 AC and +2 Intimidation/Stealth/Recall Knowledge against it!",
            "Follow up with Demoralize [1] (+8 against your Prey!) or Distracting Decoy [1], then Strike with your Bastard Sword (1d8+4) + Raise a Shield [1] → AC 23 against your Prey!",
            "Hold your reaction for Relentless Stalker [R]: if your Prey tries to retreat, follow it for free!"
        ],
        "feats": [
            ["Quick Coercion", "Don octroyé", 1], ["Treedweller Goblin", "Héritage", 1], ["Initiate Warden", "Don de classe", 1],
            ["Very Sneaky", "Don d'ascendance", 1], ["Experienced Tracker", "Don de compétence", 2],
            ["Relentless Stalker", "Don de classe", 2], ["Incredible Initiative", "Don général", 3]
        ],
        "specials": ["Hunt Prey", "Hunter's Edge: Outwit", "Darkvision", "Distracting Decoy", "Will Expertise", "Treedweller Goblin"],
        "gear": [
            ["Hide", 1, "Portée"], ["Wooden Shield", 1, "Portée"], ["Backpack", 1, ""],
            ["Bedroll", 1, "Sac à dos"], ["Chalk", 10, "Sac à dos"], ["Flint and Steel", 1, "Sac à dos"],
            ["Rope", 1, "Sac à dos"], ["Rations", 2, "Sac à dos"], ["Torch", 5, "Sac à dos"],
            ["Waterskin", 1, "Sac à dos"], ["Soap", 1, "Sac à dos"]
        ],
        "money": {"pc": 0, "pa": 5, "po": 6, "pp": 0}
    }
]

TEAM_LINKS = [(c["name"], c["cls"], c["file"], c["accent"], c["cls_en"]) for c in CHARACTERS]


def collect_glossary_for(char):
    """Return only the glossary entries relevant to this character (keeps each file compact & self-contained)."""
    keys = set()
    for w in char.get("weapons", []):
        keys.add(w["n"].split(" (")[0])
    for f in char.get("feats", []):
        keys.add(f[0])
    for s in char.get("specials", []):
        keys.add(s)
    for g in char.get("gear", []):
        keys.add(g[0])
    for c in char.get("casters", []):
        for rank_list in c.get("known", []):
            for sp in rank_list:
                keys.add(sp)
    if char.get("focus"):
        for sp in char["focus"].get("spells", []):
            keys.add(sp)

    missing = [k for k in sorted(keys) if k not in GLOSSARY]
    if missing:
        raise ValueError(f"Missing glossary entries for {char['name']}: {missing}")
    return {k: GLOSSARY[k] for k in sorted(keys)}


HTML_TEMPLATE = r"""<!DOCTYPE html>
<html lang="fr">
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
  --map1-fg:#065f46; --map2-fg:#92400e; --map3-fg:#991b1b;
  --rk2-fg:#92400e; --rk2-bg:rgba(180,83,9,.10); --rk2-bd:rgba(180,83,9,.35);
  --rk4-fg:#075985; --rk4-bg:rgba(3,105,161,.10); --rk4-bd:rgba(3,105,161,.35);
  --rk6-fg:#065f46; --rk6-bg:rgba(4,120,87,.10); --rk6-bd:rgba(4,120,87,.35);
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
  --map1-fg:#6ee7b7; --map2-fg:#fcd34d; --map3-fg:#fca5a5;
  --rk2-fg:#f6c874; --rk2-bg:rgba(234,179,8,.14); --rk2-bd:rgba(234,179,8,.4);
  --rk4-fg:#7dd3fc; --rk4-bg:rgba(56,189,248,.16); --rk4-bd:rgba(56,189,248,.45);
  --rk6-fg:#6ee7b7; --rk6-bg:rgba(52,211,153,.16); --rk6-bd:rgba(52,211,153,.45);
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

/* Top Team Bar */
.topbar{
  position:sticky; top:0; z-index:40;
  background:var(--topbar-bg); backdrop-filter:blur(8px);
  border-bottom:1px solid var(--border);
}
.topbar-in{
  max-width:1040px; margin:0 auto; padding:10px 16px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;
}
.team-nav{display:flex; flex-wrap:wrap; align-items:center; gap:6px}
.team-pill{
  font-size:12px; font-weight:600; padding:5px 10px; border-radius:8px;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; text-decoration:none;
}
.team-pill:hover{border-color:var(--gold); color:var(--gold-bright); text-decoration:none}
.team-pill.current{background:var(--accent-soft); border-color:var(--accent-border); color:var(--on-accent); font-weight:700}
.top-actions{display:flex; flex-wrap:wrap; gap:6px}

/* Buttons & Inputs */
.btn{
  font:600 12px/1.2 inherit; padding:6px 11px; border-radius:8px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; display:inline-flex; align-items:center; gap:5px;
}
.btn:hover{border-color:var(--gold); color:var(--gold-bright)}
.btn-accent{background:var(--accent-soft); border-color:var(--accent-border); color:var(--on-accent); font-weight:700}
.btn-accent:hover{filter:brightness(1.08); color:var(--on-accent)}
.btn-gold{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright)}
.btn-danger{background:rgba(185,28,28,.11); border-color:rgba(185,28,28,.45); color:var(--danger)}
.btn-xs{font-size:11px; padding:4px 8px; border-radius:6px}
input,textarea,select{
  font:inherit; color:var(--ink); background:var(--card-alt);
  border:1px solid var(--border); border-radius:8px; padding:5px 8px;
}
input:focus,textarea:focus{outline:none; border-color:var(--gold)}
input[type=number]{width:4.4em; font-variant-numeric:tabular-nums; text-align:center}
textarea{width:100%; min-height:92px; resize:vertical}

/* Main container */
main{max-width:1040px; margin:0 auto; padding:20px 16px 64px}

/* Hero Card */
.hero{
  background:linear-gradient(135deg, var(--card) 0%, var(--card-alt) 62%, var(--accent-soft) 100%);
  border:1px solid var(--gold-border); border-radius:16px;
  padding:20px 22px; box-shadow:var(--shadow);
  margin-bottom:16px;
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
  font-size:clamp(1.65rem,3.4vw,2.3rem); font-weight:800; color:var(--ink-strong); letter-spacing:.01em;
}
.name-row{display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:2px 0 4px}
.name-input{
  font-family:Cinzel,Georgia,"Times New Roman",serif;
  font-size:clamp(1.45rem,3.1vw,2.1rem); font-weight:800; color:var(--ink-strong);
  background:transparent; border:none; border-bottom:2px dashed var(--gold-border);
  border-radius:4px 4px 0 0; padding:2px 8px 2px 0; min-width:210px; width:min(100%, 420px);
  transition:.15s;
}
.name-input::placeholder{color:var(--mute); opacity:.72; font-weight:600; font-size:clamp(1rem,2vw,1.28rem)}
.name-input:focus{outline:none; border-bottom-style:solid; border-bottom-color:var(--gold); background:var(--card-alt); padding-left:6px}
.hero-sub{margin:4px 0 0; color:var(--ink-soft); font-size:14px}
.hero-tagline{margin:8px 0 0; color:var(--mute); font-size:13px; max-width:740px}

/* Always-visible Combat Dashboard */
.dash{
  display:grid; grid-template-columns:repeat(12,1fr); gap:10px;
  margin-bottom:16px;
}
.stat-card{
  min-width:0; background:var(--card); border:1px solid var(--border); border-radius:12px;
  padding:11px 13px; display:flex; flex-direction:column; justify-content:space-between; gap:6px;
  box-shadow:var(--shadow);
}
.span-4{grid-column:span 4}
.span-3{grid-column:span 3}
.span-2{grid-column:span 2}
.span-6{grid-column:span 6}
.span-12{grid-column:span 12}
@media (max-width:860px){
  .span-4,.span-3,.span-2{grid-column:span 6}
}
@media (max-width:520px){
  .span-4,.span-3,.span-2,.span-6{grid-column:span 12}
}
.stat-lbl{font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; color:var(--mute)}
.stat-val{font-family:Cinzel,Georgia,serif; font-size:1.55rem; font-weight:800; color:var(--ink-strong); line-height:1.15}
.stat-sub{font-size:11.5px; color:var(--mute)}
.hp-bar-wrap{height:7px; background:var(--bg-deep); border-radius:999px; overflow:hidden; border:1px solid var(--border)}
.hp-bar{height:100%; background:var(--ok); transition:width .2s, background .2s}
.hp-controls{display:flex; flex-wrap:wrap; align-items:center; gap:5px}
.hp-input{font-size:1.25rem; font-weight:800; width:3.6em !important; font-family:Cinzel,Georgia,serif; padding:2px 6px}
.pips{display:flex; gap:6px; align-items:center}
.pip{
  width:24px; height:24px; border-radius:999px; border:2px solid var(--border);
  background:var(--bg-deep); cursor:pointer; display:inline-flex; align-items:center; justify-content:center;
  font-size:11px; font-weight:800; color:var(--mute); transition:.15s;
}
.pip.on{background:var(--gold-soft); border-color:var(--gold-bright); color:var(--gold-bright)}
.pip.danger.on{background:rgba(185,28,28,.20); border-color:var(--danger); color:var(--danger)}

/* Class Mode Banner */
.mode-bar{
  background:var(--card); border:1px solid var(--accent-border); border-radius:12px;
  padding:11px 14px; margin-bottom:16px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;
  box-shadow:var(--shadow);
}
.mode-active{
  background:linear-gradient(90deg, var(--accent-soft), var(--card));
  box-shadow:0 0 0 1px var(--accent-border), var(--shadow);
}

/* Quick Conditions Strip */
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

/* Tabs */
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

/* Sections & Cards */
.sec-title{
  font-family:Cinzel,Georgia,serif; font-size:1.18rem; font-weight:700; color:var(--gold);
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
.mini-box .v{font-family:Cinzel,Georgia,serif; font-size:1.35rem; font-weight:800; color:var(--ink-strong); margin:2px 0}
.mini-box .s{font-size:11px; color:var(--mute)}

/* Proficiency Badges */
.rk{
  display:inline-block; font-size:10.5px; font-weight:800; padding:2px 7px; border-radius:6px;
  text-transform:uppercase; letter-spacing:.03em;
}
.rk-0{background:rgba(148,163,184,.12); color:var(--mute); border:1px solid var(--border)}
.rk-2{background:var(--rk2-bg); color:var(--rk2-fg); border:1px solid var(--rk2-bd)}
.rk-4{background:var(--rk4-bg); color:var(--rk4-fg); border:1px solid var(--rk4-bd)}
.rk-6{background:var(--rk6-bg); color:var(--rk6-fg); border:1px solid var(--rk6-bd)}
.rk-8{background:var(--gold-soft); color:var(--gold-bright); border:1px solid var(--gold-border)}

/* Tables */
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
.map-pills{display:inline-flex; gap:4px; flex-wrap:wrap; justify-content:flex-end}
.map-pill{
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:12px; font-weight:700;
  padding:2px 6px; border-radius:6px; background:var(--card-alt); border:1px solid var(--border);
}
.map-1{color:var(--map1-fg); border-color:var(--rk6-bd)}
.map-2{color:var(--map2-fg); border-color:var(--rk2-bd)}
.map-3{color:var(--map3-fg); border-color:rgba(185,28,28,.35)}

/* Action & Trait badges */
.act-tag{
  display:inline-block; font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
  font-size:11px; font-weight:800; padding:1px 6px; border-radius:5px;
  color:var(--gold-bright); background:var(--gold-soft); border:1px solid var(--gold-border);
  white-space:nowrap;
}
.trait-tag{
  display:inline-block; font-size:10px; font-weight:700; text-transform:uppercase;
  padding:1px 6px; border-radius:4px; letter-spacing:.03em;
  color:#fff8e7; background:#7f1d1d; border:1px solid #b48332;
}
.entry-card{
  background:var(--card-alt); border:1px solid var(--border); border-radius:11px;
  padding:11px 13px; display:flex; flex-direction:column; gap:5px;
}
.entry-head{display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px}
.entry-title{font-weight:700; color:var(--ink-strong); font-size:14px}
.entry-en{font-size:11.5px; color:var(--mute); font-weight:500}
.entry-desc{font-size:12.5px; color:var(--ink-soft); line-height:1.5; margin:0}
.aon-link{font-size:11px; color:var(--mute); border:1px solid var(--border); padding:1px 6px; border-radius:5px}
.aon-link:hover{color:var(--gold-bright); border-color:var(--gold); text-decoration:none}

/* Spell slots */
.slot-row{display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:6px 0 10px}
.slot-chk{
  display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:600;
  background:var(--card-alt); border:1px solid var(--border); padding:4px 9px; border-radius:8px; cursor:pointer;
}
.slot-chk input{margin:0; accent-color:var(--gold)}

/* Tactics box */
.tactic-list{margin:0; padding-left:18px; display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--ink-soft)}
.note-banner{
  background:var(--note-bg); border:1px solid var(--note-bd);
  border-radius:10px; padding:10px 13px; font-size:12.5px; color:var(--note-fg); margin-top:10px;
}

/* Money row */
.money-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:10px}
.money-item{
  display:flex; align-items:center; gap:8px; background:var(--card-alt);
  border:1px solid var(--border); padding:7px 10px; border-radius:9px; font-size:13px; font-weight:700;
}

/* Filter bar */
.filter-bar{display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:12px}
.filter-bar input[type=search]{flex:1; min-width:180px}

__REF_MODAL_CSS__
/* Print optimization: crisp paper sheet showing ALL tabs */
@media print{
  @page{margin:12mm; size:A4}
  body{background:#fff !important; color:#111 !important; font-size:11pt}
  .topbar,.tabs,.no-print,.hp-controls,.cond-strip,.filter-bar,.aon-link,.tactics-gate{display:none !important}
  main{max-width:100%; padding:0}
  .tab-panel{display:block !important; margin-bottom:14px !important}
  .hero,.card,.stat-card,.entry-card,.mini-box,.mode-bar{
    background:#fff !important; color:#111 !important; border:1px solid #bbb !important;
    box-shadow:none !important; break-inside:avoid;
  }
  h1,.stat-val,.entry-title,.mini-box .v{color:#000 !important}
  .name-input{color:#000 !important; background:transparent !important; border-bottom:1.5px solid #555 !important; width:100% !important}
  .name-input::placeholder{color:transparent !important}
  .sec-title{color:#7f1d1d !important; border-bottom:1px solid #999 !important}
  .hero-sub,.hero-tagline,.stat-lbl,.stat-sub,.entry-desc,.entry-en,.tactic-list,td,th{color:#222 !important}
  .note-banner{background:#f8f6ee !important; color:#222 !important; border:1px solid #b5942d !important}
  th{background:#f3f3f3 !important}
  .map-pill,.act-tag,.rk,.pill{background:#f5f5f5 !important; color:#111 !important; border:1px solid #999 !important}
  input,textarea{background:#fff !important; color:#000 !important; border:1px solid #999 !important}
}
</style>
</head>
<body>
<div id="root"></div>
<script>
const D = __CHAR_JSON__;
const G = __GLOSSARY_JSON__;
const TEAM = __TEAM_JSON__;
const REF = __REF_JSON__;

(function(){
  "use strict";
__REF_MODAL_JS__
  const AB_FR = {str:"Force",dex:"Dextérité",con:"Constitution",int:"Intelligence",wis:"Sagesse",cha:"Charisme"};
  const AB_EN = {str:"Strength",dex:"Dexterity",con:"Constitution",int:"Intelligence",wis:"Wisdom",cha:"Charisma"};
  const RK_FR = {0:"Non formé",2:"Qualifié",4:"Expert",6:"Maître",8:"Légendaire"};
  const RK_EN = {0:"Untrained",2:"Trained",4:"Expert",6:"Master",8:"Legendary"};
  const TR_FR = {arcane:"Arcanique",primal:"Primordiale",divine:"Divine",occult:"Occulte"};
  const TR_EN = {arcane:"Arcane",primal:"Primal",divine:"Divine",occult:"Occult"};
  const SK_FR = [
    ["Acrobaties","acrobatics","dex","Équilibre, Roulade, Échapper"],
    ["Arcanes","arcana","int","Se souvenir (Magie/Dragons), Identifier magie"],
    ["Artisanat","crafting","int","Réparer bouclier/objet, Fabriquer, Se souvenir"],
    ["Athlétisme","athletics","str","Empoigner, Croc-en-jambe, Pousser, Escalader"],
    ["Diplomatie","diplomacy","cha","Faire bonne impression, Solliciter, Infos"],
    ["Discrétion","stealth","dex","Se cacher, Se faufiler (Sneak), Dissimuler"],
    ["Duperie","deception","cha","Feinter, Mentir, Créer une diversion"],
    ["Intimidation","intimidation","cha","Démoraliser (-1/-2 ennemi !), Contraindre"],
    ["Médecine","medicine","wis","Soigner les blessures (10 min), Premiers secours"],
    ["Nature","nature","wis","Se souvenir (Bêtes/Plantes/Fées), Diriger animal"],
    ["Occultisme","occultism","int","Se souvenir (Aberrations/Esprits), Identifier"],
    ["Religion","religion","wis","Se souvenir (Morts-vivants/Fiélons/Célestes)"],
    ["Représentation","performance","cha","Représenter, Chant gobelin, Fasciner"],
    ["Société","society","int","Se souvenir (Humanoïdes), Déchiffrer, Faux"],
    ["Survie","survival","wis","Pister, S'orienter, Subsister, Couvrir traces"],
    ["Vol","thievery","dex","Crocheter, Désamorcer piège, Vol à la tire"]
  ];
  const SK_EN = [
    ["Acrobatics","acrobatics","dex","Balance, Tumble Through, Escape"],
    ["Arcana","arcana","int","Recall Knowledge (Arcane/Dragons), Identify Magic"],
    ["Athletics","athletics","str","Grapple, Trip, Shove, Climb"],
    ["Crafting","crafting","int","Repair shield/item, Craft, Recall Knowledge"],
    ["Deception","deception","cha","Feint, Lie, Create a Diversion"],
    ["Diplomacy","diplomacy","cha","Make an Impression, Request, Gather Info"],
    ["Intimidation","intimidation","cha","Demoralize (-1/-2 to foe!), Coerce"],
    ["Medicine","medicine","wis","Treat Wounds (10 min), Administer First Aid"],
    ["Nature","nature","wis","Recall Knowledge (Beasts/Plants/Fey), Command Animal"],
    ["Occultism","occultism","int","Recall Knowledge (Aberrations/Spirits), Identify"],
    ["Performance","performance","cha","Perform, Goblin Song, Fascinate"],
    ["Religion","religion","wis","Recall Knowledge (Undead/Fiends/Celestials)"],
    ["Society","society","int","Recall Knowledge (Humanoids), Decipher, Forgery"],
    ["Stealth","stealth","dex","Hide, Sneak, Conceal an Object"],
    ["Survival","survival","wis","Track, Sense Direction, Subsist, Cover Tracks"],
    ["Thievery","thievery","dex","Pick a Lock, Disable a Device, Steal"]
  ];
  const QUICK_CONDS = [
    ["Pris par surprise", "Off-Guard"],
    ["Effrayé 1", "Frightened 1"],
    ["Effrayé 2", "Frightened 2"],
    ["À terre", "Prone"],
    ["Maladroit 1", "Clumsy 1"],
    ["Affaibli 1", "Enfeebled 1"],
    ["Empoigné", "Grabbed"],
    ["Ralenti 1", "Slowed 1"],
    ["Dégâts persistants", "Persistent Damage"],
    ["Invisible / Caché", "Invisible / Hidden"]
  ];
  const FEAT_CAT_EN = {
    "Don octroyé": "Granted Feat",
    "Héritage": "Heritage",
    "Don de classe": "Class Feat",
    "Don d'ascendance": "Ancestry Feat",
    "Don de compétence": "Skill Feat",
    "Don général": "General Feat",
    "Don d'ascendance, via Ancestral Paragon": "Ancestry Feat, via Ancestral Paragon"
  };
  const GEAR_LOC_EN = {
    "Portée": "Worn",
    "Sac à dos": "Backpack"
  };

  const MOD = s => Math.floor((s - 10) / 2);
  const sg = n => (n < 0 ? "−" : "+") + Math.abs(n);
  const L = D.L;
  const m = k => MOD(D.ab[k]);
  const P = r => (r ? L + r : 0);
  const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const baseKey = en => en.replace(/ \(.*\)$/,"");
  const aonUrl = en => "https://2e.aonprd.com/Search.aspx?q=" + encodeURIComponent(baseKey(en));

  const STORAGE_KEY = "pf2e-fiche-" + D.name;
  const THEME_KEY = "pf2e-theme";
  const LANG_KEY = "pf2e-lang";
  let S = {};
  try { S = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch(e) { S = {}; }
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); } catch(e) {} };
  const val = (k, def) => (k in S ? S[k] : def);
  const getLang = () => {
    try { const l = localStorage.getItem(LANG_KEY); if (l === "en" || l === "fr") return l; } catch(e) {}
    return "fr";
  };
  const applyLang = lang => {
    const clean = lang === "en" ? "en" : "fr";
    document.documentElement.lang = clean;
    document.documentElement.setAttribute("data-lang", clean);
    document.title = clean === "en"
      ? `${D.name} — ${D.cls_en || D.cls} Lv. ${L} (PF2e Remaster)`
      : `${D.name} — ${D.cls} Niv. ${L} (PF2e Remaster)`;
    try { localStorage.setItem(LANG_KEY, clean); } catch(e) {}
    return clean;
  };
  const isEn = () => getLang() === "en";
  const tx = (fr, en) => (isEn() ? en : fr);
  const feetToMeters = ft => {
    const s = String((ft * 3) / 10);
    return isEn() ? s : s.replace(".", ",");
  };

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
  applyLang(getLang());
  const LABELS_KEY = "pf2e-labels";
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

  const hpMax = D.ancHP + (D.clsHP + m("con") + (D.hpPerLvl || 0)) * L + (D.hpFlat || 0);
  const baseAc = 10 + P(D.r.armor) + Math.min(m("dex"), D.ac.dexCap) + D.ac.item;
  const basePerc = P(D.r.perc) + m("wis");
  const classDc = 10 + P(D.r.cdc) + m(D.cdcAb || "str");

  const hasSpells = (D.casters && D.casters.length > 0) || Boolean(D.focus);
  const isRunesmith = D.specialMode === "runesmith";

  let activeTab = val("_tab", "combat");
  if (activeTab === "tactics") activeTab = "combat";
  let tacticsOpen = false;
  let showAll = false;
  let skillMode = "all";
  let skillQuery = "";

  function getActiveModifiers() {
    let acMod = 0, speedMod = 0, dmgBonusGiant = 0, dmgBonusOther = 0;
    const notes = [];
    if (D.specialMode === "rage") {
      if (val("m_giant", true)) {
        acMod -= 1;
        notes.push(tx("Arme Grande : Maladroit 1 (-1 CA, -1 Réf)", "Large Weapon: Clumsy 1 (-1 AC, -1 Ref)"));
      }
      if (val("m_rage", false)) {
        speedMod += 10;
        dmgBonusGiant += 6;
        dmgBonusOther += 2;
        notes.push(tx(
          "Rage active : +6/+2 dégâts (÷2 si arme Agile : +3/+1), +10 ft Vitesse (Foulées furieuses), +5 PV temp",
          "Rage active: +6/+2 damage (halved if Agile: +3/+1), +10 ft Speed (Furious Footfalls), +5 temp HP"
        ));
      } else {
        speedMod += 5;
        notes.push(tx(
          "Foulées furieuses : +5 ft Vitesse (+10 ft en Rage)",
          "Furious Footfalls: +5 ft Speed (+10 ft while Raging)"
        ));
      }
    }
    if (D.ac.shield && val("m_shield", false)) {
      acMod += D.ac.shield;
      notes.push(tx(
        "Bouclier levé : +" + D.ac.shield + " CA (Blocage prêt)",
        "Shield raised: +" + D.ac.shield + " AC (Shield Block ready)"
      ));
    }
    if (D.specialMode === "ranger" && val("m_prey", false)) {
      acMod += 1;
      notes.push(tx(
        "Vs Proie chassée (Outwit) : +1 CA, +2 Discrétion/Intimidation/Duperie/Se souvenir",
        "Vs Hunted Prey (Outwit): +1 AC, +2 Stealth/Intimidation/Deception/Recall Knowledge"
      ));
    }
    if (D.specialMode === "oracle") {
      const cb = Number(val("m_curse", 0));
      if (cb > 0) notes.push(tx(
        "Cursebound " + cb + " : Flammes dévorantes actives (Refocalise 10 min pour réduire de 1)",
        "Cursebound " + cb + ": Engulfing Flames active (Refocus 10 min to reduce by 1)"
      ));
      if (val("m_shield_spell", false)) {
        acMod += 1;
        notes.push(tx("Sort Bouclier actif : +1 CA (Solidité 5)", "Shield cantrip active: +1 AC (Hardness 5)"));
      }
    }
    if (D.specialMode === "bard" && val("m_anthem", false)) {
      notes.push(tx(
        "Hymne de courage actif : +1 statut attaque, dégâts & saves vs Peur (toute l'équipe !)",
        "Courageous Anthem active: +1 status to attacks, damage & Fear saves (whole party!)"
      ));
    }
    return { acMod, speedMod, dmgBonusGiant, dmgBonusOther, notes };
  }

  function renderEntryCard(enName, metaText) {
    const en = isEn();
    const k = baseKey(enName);
    const sfx = enName.slice(k.length);
    const info = G[enName] || G[k] || {};
    const titlePrimary = en ? k : (info.fr ? info.fr : k);
    const showEn = !en && info.fr && info.fr.toLowerCase() !== k.toLowerCase();
    const actVal = en ? (info.act_en || info.act) : info.act;
    const tagVal = en ? (info.tag_en || info.tag) : info.tag;
    const descVal = en ? (info.desc_en || info.desc) : info.desc;
    const actHtml = actVal ? `<span class="act-tag">${esc(actVal)}</span>` : "";
    const tagHtml = tagVal ? `<span class="pill">${esc(tagVal)}</span>` : "";
    const metaHtml = metaText ? `<span class="pill">${esc(metaText)}</span>` : "";
    return `
      <article class="entry-card">
        <div class="entry-head">
          <div>
            <span class="entry-title">${esc(titlePrimary)}${esc(sfx)}</span>
            ${showEn ? `<span class="entry-en"> (${esc(k)})</span>` : ""}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center">
            ${actHtml}${tagHtml}${metaHtml}
            <a class="aon-link" href="${aonUrl(enName)}" target="_blank" rel="noopener">${T("Archives of Nethys", "AoN")} ↗</a>
          </div>
        </div>
        ${descVal ? `<p class="entry-desc">${esc(descVal)}</p>` : ""}
      </article>`;
  }

  function renderModeBar(mods) {
    if (D.specialMode === "rage") {
      const rOn = Boolean(val("m_rage", false));
      const gOn = Boolean(val("m_giant", true));
      return `
        <div class="mode-bar ${rOn ? "mode-active" : ""}">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
            <button type="button" class="btn ${rOn ? "btn-accent" : ""}" data-toggle="m_rage">
              🔥 ${tx("Mode Rage", "Rage Mode")} : ${rOn ? tx("ACTIF (+3 Agile / +10 ft)", "ACTIVE (+3 Agile / +10 ft)") : tx("Inactif", "Inactive")}
            </button>
            <button type="button" class="btn ${gOn ? "btn-gold" : ""}" data-toggle="m_giant">
              🗡 ${tx("Arme Grande tenue (Clumsy 1)", "Wielding Large Weapon (Clumsy 1)")} : ${gOn ? tx("OUI (-1 CA)", "YES (-1 AC)") : tx("NON", "NO")}
            </button>
            ${rOn ? `<button type="button" class="btn btn-xs" id="applyRageThp">${tx("+5 PV temp", "+5 Temp HP")}</button>` : ""}
          </div>
          <div class="stat-sub">${mods.notes.map(esc).join(" • ")}</div>
        </div>`;
    }
    if (D.specialMode === "ranger") {
      const pOn = Boolean(val("m_prey", false));
      const shOn = Boolean(val("m_shield", false));
      return `
        <div class="mode-bar ${(pOn || shOn) ? "mode-active" : ""}">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
            <button type="button" class="btn ${pOn ? "btn-accent" : ""}" data-toggle="m_prey">
              🎯 ${tx("Proie chassée (Outwit)", "Hunted Prey (Outwit)")} : ${pOn ? tx("ACTIVE (+1 CA / +2 ruses)", "ACTIVE (+1 AC / +2 skills)") : tx("Inactive", "Inactive")}
            </button>
            <button type="button" class="btn ${shOn ? "btn-gold" : ""}" data-toggle="m_shield">
              🛡 ${tx("Bouclier en bois levé", "Wooden Shield Raised")} : ${shOn ? tx("OUI (+2 CA)", "YES (+2 AC)") : tx("NON", "NO")}
            </button>
          </div>
          <div class="stat-sub">${mods.notes.length ? mods.notes.map(esc).join(" • ") : tx("Clique pour appliquer Outwit ou Lever le bouclier en direct.", "Click to toggle Outwit or Raise a Shield live.")}</div>
        </div>`;
    }
    if (D.specialMode === "runesmith") {
      const shOn = Boolean(val("m_shield", false));
      const shHp = val("shield_hp", D.shieldStats.hpMax);
      return `
        <div class="mode-bar ${shOn ? "mode-active" : ""}">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">
            <button type="button" class="btn ${shOn ? "btn-accent" : ""}" data-toggle="m_shield">
              🛡 ${tx("Bouclier en acier levé", "Steel Shield Raised")} : ${shOn ? tx("OUI (+2 CA)", "YES (+2 AC)") : tx("NON", "NO")}
            </button>
            <span class="stat-sub">${tx("PV Bouclier", "Shield HP")} : <input type="number" data-k="shield_hp" value="${esc(shHp)}" min="0" max="${D.shieldStats.hpMax}" style="width:3.8em"> / ${D.shieldStats.hpMax} (${tx("Solidité", "Hardness")} ${D.shieldStats.hardness}, ${tx("SR", "BT")} ${D.shieldStats.bt})</span>
          </div>
          <div class="stat-sub">${tx("DD Runes (Int)", "Rune DC (Int)")} : <strong style="color:var(--ink-strong)">${classDc}</strong> • ${tx("Artisanat", "Crafting")} : <strong style="color:var(--ink-strong)">${sg(P(D.r.crafting)+m("int"))}</strong></div>
        </div>`;
    }
    if (D.specialMode === "oracle") {
      const cb = Number(val("m_curse", 0));
      const shOn = Boolean(val("m_shield_spell", false));
      return `
        <div class="mode-bar ${(cb > 0 || shOn) ? "mode-active" : ""}">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">
            <span class="stat-lbl" style="color:var(--gold-bright)">🔥 ${tx("Malédiction (Cursebound) :", "Curse (Cursebound):")}</span>
            <div class="pips">
              ${[0,1,2,3].map(n => `<button type="button" class="pip danger ${cb === n ? "on" : ""}" data-set="m_curse" data-val="${n}" title="${tx("Stade Cursebound", "Cursebound Stage")} ${n}">${n}</button>`).join("")}
            </div>
            <button type="button" class="btn ${shOn ? "btn-gold" : ""}" data-toggle="m_shield_spell">
              ✨ ${tx("Sort Bouclier [1]", "Shield Cantrip [1]")} : ${shOn ? tx("ACTIF (+1 CA)", "ACTIVE (+1 AC)") : tx("Inactif", "Inactive")}
            </button>
          </div>
          <div class="stat-sub">${mods.notes.length ? mods.notes.map(esc).join(" • ") : tx("Brûle tout ! actif (+1 feu / +1 feu persistant).", "Burn It! active (+1 fire / +1 persistent fire).")}</div>
        </div>`;
    }
    if (D.specialMode === "bard") {
      const aOn = Boolean(val("m_anthem", false));
      return `
        <div class="mode-bar ${aOn ? "mode-active" : ""}">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
            <button type="button" class="btn ${aOn ? "btn-accent" : ""}" data-toggle="m_anthem">
              🎵 ${tx("Hymne de courage [1]", "Courageous Anthem [1]")} : ${aOn ? tx("ACTIF (+1 att. / +1 dég. équipe)", "ACTIVE (+1 atk / +1 dmg party)") : tx("Inactif", "Inactive")}
            </button>
          </div>
          <div class="stat-sub">${mods.notes.length ? mods.notes.map(esc).join(" • ") : tx("Tour de magie de composition gratuit (60 ft) — aucun Point de Focalisation requis !", "Free composition cantrip (60 ft) — no Focus Point required!")}</div>
        </div>`;
    }
    return "";
  }

  function renderCombatTab(mods) {
    const en = isEn();
    const AB = en ? AB_EN : AB_FR;
    const RK = en ? RK_EN : RK_FR;
    const anthemAtk = (D.specialMode === "bard" && val("m_anthem", false)) ? 1 : 0;
    const anthemDmg = anthemAtk;
    const clumsyAtk = (D.specialMode === "rage" && val("m_giant", true)) ? -1 : 0;

    const weaponsRows = D.weapons.map(w => {
      const baseAtk = P(w.rank) + m(w.ab) + (w.pot || 0) + anthemAtk + (w.ab === "dex" ? clumsyAtk : 0);
      const step = w.agile ? 4 : 5;
      const rawRageDmg = (D.specialMode === "rage" && val("m_rage", false)) ? (w.giant ? mods.dmgBonusGiant : mods.dmgBonusOther) : 0;
      const rageDmg = w.agile ? Math.floor(rawRageDmg / 2) : rawRageDmg;
      const totDm = (w.dm || 0) + rageDmg + anthemDmg;
      const info = G[baseKey(w.n)] || {};
      const titleDisplay = en
        ? (w.n_en || w.n)
        : (info.fr ? `${info.fr}${w.n.slice(baseKey(w.n).length)}` : w.n);
      const traitBadges = (info.traits || []).map(tr => `<span class="trait-tag ref-clickable" data-ref="${esc(tr)}" title="${tx("Cliquer pour la règle du trait", "Click for trait rule")}">${esc(tr)}</span>`).join(" ");
      const traitsLine = en ? (w.traits_en || info.desc_en || w.traits || info.desc || "") : (w.traits || info.desc || "");
      const dmgType = en ? (w.t_en || w.t) : w.t;
      return `
        <tr>
          <td>
            <div style="font-weight:700;color:var(--ink-strong)">${w.pot ? "+" + w.pot + " " : ""}${esc(titleDisplay)}${!en ? ` <span class="entry-en">(${esc(baseKey(w.n))})</span>` : ""}</div>
            ${traitBadges ? `<div style="margin:3px 0 2px;display:flex;flex-wrap:wrap;gap:4px">${traitBadges}</div>` : ""}
            <div class="stat-sub">${esc(traitsLine)}</div>
          </td>
          <td class="num">
            <div class="map-pills">
              <span class="map-pill map-1" title="${tx("1re attaque", "1st attack")}">${sg(baseAtk)}</span>
              <span class="map-pill map-2" title="${tx("2e attaque", "2nd attack")} (${w.agile ? "Agile -4" : "-5"})">${sg(baseAtk - step)}</span>
              <span class="map-pill map-3" title="${tx("3e attaque", "3rd attack")} (${w.agile ? "Agile -8" : "-10"})">${sg(baseAtk - step * 2)}</span>
            </div>
          </td>
          <td class="num" style="color:var(--gold-bright)">
            ${esc(w.die)}${totDm ? sg(totDm) : ""} <span style="font-weight:500;color:var(--ink-soft)">${esc(dmgType)}</span>
            ${rageDmg ? `<div class="stat-sub" style="color:var(--danger)">incl. +${rageDmg} Rage</div>` : ""}
          </td>
        </tr>`;
    }).join("");

    const saves = [
      ["fort", "con", tx("Vigueur", "Fortitude"), tx("Vig", "Fort"), 0],
      ["ref", "dex", tx("Réflexes", "Reflex"), tx("Réf", "Ref"), (D.specialMode === "rage" && val("m_giant", true)) ? -1 : 0],
      ["will", "wis", tx("Volonté", "Will"), tx("Vol", "Will"), 0]
    ];

    const noteText = en ? (D.note_en || D.note) : D.note;

    return `
      <div class="card">
        <h2 class="sec-title"><span>⚔ ${tx(T("Attaques &amp; Malus d'attaques multiples pré-calculé", "Attaques &amp; MAP"), T("Attacks &amp; Pre-Calculated Multiple Attack Penalty", "Attacks &amp; MAP"))}</span><span class="stat-sub">${tx("1re / 2e / 3e attaque", "1st / 2nd / 3rd attack")}</span></h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${tx("Arme &amp; Traits", "Weapon &amp; Traits")}</th><th class="num">${tx(T("Bonus d'attaque (1re / 2e / 3e)", "Attaque (MAP)"), T("Attack Bonus (1st / 2nd / 3rd)", "Attack (MAP)"))}</th><th class="num">${tx("Dégâts", "Damage")}</th></tr></thead>
            <tbody>${weaponsRows}</tbody>
          </table>
        </div>
        ${noteText ? `<div class="note-banner">💡 ${esc(noteText)}</div>` : ""}
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="sec-title"><span>📊 ${tx("Caractéristiques", "Attributes")}</span></h2>
          <div class="grid-6 ${getLabelMode() === "abbr" ? "is-abbr" : ""}">
            ${Object.keys(AB).map(k => `
              <div class="mini-box ref-clickable" data-ref="${k}" title="${tx("Cliquer pour la règle de ", "Click for rule on ")}${AB[k]}">
                <div class="k">${T(AB[k], AB[k].slice(0,3))} ⓘ</div>
                <div class="v">${sg(m(k))}</div>
                <div class="s">${T("Score " + D.ab[k], String(D.ab[k]))}</div>
              </div>`).join("")}
          </div>
        </div>
        <div class="card">
          <h2 class="sec-title"><span>🛡 ${tx("Jets de sauvegarde", "Saving Throws")}</span></h2>
          <div class="grid-3">
            ${saves.map(([k, a, label, shortLbl, mod]) => {
              const tot = P(D.r[k]) + m(a) + mod;
              return `
                <div class="mini-box ref-clickable" data-ref="${k}" title="${tx("Cliquer pour la règle de ", "Click for rule on ")}${label}">
                  <div class="k">${T(label, shortLbl)} ⓘ</div>
                  <div class="v">${sg(tot)}</div>
                  <div class="s"><span class="rk rk-${D.r[k]}">${RK[D.r[k]]}</span>${mod ? ` <span style="color:var(--danger)">(${sg(mod)})</span>` : ""}</div>
                </div>`;
            }).join("")}
          </div>
        </div>
      </div>`;
  }

  function renderTacticsTab() {
    const en = isEn();
    const tacticsList = en ? (D.tactics_en || D.tactics) : D.tactics;
    if (!tacticsOpen) {
      return `
        <div class="card tactics-gate" style="text-align:center;padding:28px 20px;border-color:var(--gold-border)">
          <div style="font-size:2rem;line-height:1;margin-bottom:10px">🔒</div>
          <h2 class="sec-title" style="justify-content:center;border:none;margin-bottom:6px"><span>${tx("Confirmation d'ouverture — Boucle de tour conseillée", "Unlock Confirmation — Recommended Turn Loop")}</span></h2>
          <p class="stat-sub" style="max-width:520px;margin:0 auto 18px;font-size:13px;color:var(--ink-soft)">
            ${tx(
              `Cet onglet contient des conseils tactiques et une boucle de tour recommandée (3 actions) pour jouer <strong>${esc(D.name)}</strong>. Veux-tu confirmer l'ouverture de cette aide ?`,
              `This tab contains tactical advice and a recommended 3-action turn loop for playing <strong>${esc(D.name)}</strong>. Confirm that you want to reveal this guide?`
            )}
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
            <button type="button" class="btn btn-gold" id="unlockTacticsBtn">${tx("✓ Oui, afficher la boucle de tour", "✓ Yes, show turn loop")}</button>
            <button type="button" class="btn" id="cancelTacticsBtn">${tx("← Non, retour au Combat", "← No, back to Combat")}</button>
          </div>
        </div>`;
    }
    return `
      <div class="card">
        <h2 class="sec-title">
          <span>🧭 ${tx("Boucle de tour conseillée (3 actions)", "Recommended Turn Loop (3 Actions)")}</span>
          <button type="button" class="btn btn-xs no-print" id="lockTacticsBtn">${tx("🔒 Masquer à nouveau", "🔒 Hide again")}</button>
        </h2>
        <ul class="tactic-list">${tacticsList.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`;
  }

  function renderMagicOrRunesTab() {
    const en = isEn();
    const TR = en ? TR_EN : TR_FR;
    if (isRunesmith) {
      const defKnown = tx(
        "Exemples à compléter selon ton choix de playtest :\n• Rune offensive (dégâts feu / foudre / entrave)\n• Rune défensive (bouclier / résistance)\n• Rune utilitaire (lumière / alarme)",
        "Examples to fill in based on your playtest build:\n• Offensive rune (fire / lightning / debuff)\n• Defensive rune (shield / resistance)\n• Utility rune (light / alarm)"
      );
      const defActive = tx(
        "Arme de Croqueacier : ...\nMon bouclier en acier : ...\nEnnemi marqué : ...",
        "Croqueacier's weapon: ...\nMy Steel Shield: ...\nMarked enemy: ..."
      );
      const runeKnown = val("runes_known", defKnown);
      const runeActive = val("runes_active", defActive);
      return `
        <div class="card">
          <h2 class="sec-title"><span>ᚱ ${tx("Magie Runique (Runesmith)", "Runic Magic (Runesmith)")}</span><span class="pill pill-gold">${tx("DD Runes", "Rune DC")} : ${classDc} (Int)</span></h2>
          <div class="grid-2" style="margin-bottom:14px">
            ${renderEntryCard("Trace Runes", tx("Action clé", "Key Action"))}
            ${renderEntryCard("Invoke Rune", tx("Déclenchement", "Trigger"))}
          </div>
          <div class="grid-2">
            <div>
              <label class="stat-lbl" style="display:block;margin-bottom:6px">${tx("Mon Répertoire Runique (runes connues)", "My Runic Repertoire (known runes)")}</label>
              <textarea data-k="runes_known" style="min-height:130px">${esc(runeKnown)}</textarea>
            </div>
            <div>
              <label class="stat-lbl" style="display:block;margin-bottom:6px">${tx("Runes actuellement gravées (sur alliés / objets / ennemis)", "Currently Etched Runes (on allies / items / foes)")}</label>
              <textarea data-k="runes_active" style="min-height:130px">${esc(runeActive)}</textarea>
            </div>
          </div>
        </div>`;
    }

    if (!hasSpells) return "";
    let out = "";

    if (D.focus) {
      const fa = P(D.focus.rank) + m(D.focus.ab);
      const focusUsed = Boolean(val("focus_used", false));
      const focusNote = en ? (D.focus.note_en || D.focus.note) : D.focus.note;
      out += `
        <div class="card">
          <h2 class="sec-title">
            <span>🔮 ${tx("Sorts focalisés &amp; Compositions", "Focus Spells &amp; Compositions")}</span>
            <span class="pill pill-gold">${tx("Attaque", "Attack")} ${sg(fa)} • ${tx("DD", "DC")} ${10 + fa}</span>
          </h2>
          <div class="slot-row">
            <label class="slot-chk">
              <input type="checkbox" data-k="focus_used" ${focusUsed ? "checked" : ""}>
              <span>${tx("Point de Focalisation dépensé (1 / 1 — Refocalise 10 min pour recharger)", "Focus Point spent (1 / 1 — Refocus 10 min to recharge)")}</span>
            </label>
          </div>
          ${focusNote ? `<div class="note-banner" style="margin:0 0 12px">✨ ${esc(focusNote)}</div>` : ""}
          <div class="grid-2">${D.focus.spells.map(sp => renderEntryCard(sp)).join("")}</div>
        </div>`;
    }

    (D.casters || []).forEach((c, ci) => {
      const atk = P(c.rank) + m(c.ab);
      const casterName = en ? (c.n_en || c.n) : c.n;
      const casterType = en ? (c.type_en || c.type) : c.type;
      out += `
        <div class="card">
          <h2 class="sec-title">
            <span>✨ ${en ? `${esc(casterName)} Spells` : `Sorts de ${esc(casterName)}`} (${TR[c.trad]}, ${casterType})</span>
            <span class="pill pill-gold">${tx("Attaque", "Attack")} ${sg(atk)} • ${tx("DD", "DC")} ${10 + atk}</span>
          </h2>`;
      c.known.forEach((list, rankIdx) => {
        const label = rankIdx === 0
          ? tx("Tours de magie (à volonté • montés Rang 2 au niv. 3)", "Cantrips (at-will • heightened to Rank 2 at Lv. 3)")
          : tx(`Sorts de Rang ${rankIdx}`, `Rank ${rankIdx} Spells`);
        let slotsHtml = "";
        if (rankIdx > 0) {
          slotsHtml = `<div class="slot-row"><span class="stat-sub">${tx(`Emplacements utilisés (${c.perDay[rankIdx]}/jour) :`, `Slots used (${c.perDay[rankIdx]}/day):`)}</span>` +
            Array.from({length: c.perDay[rankIdx]}, (_, j) => {
              const sk = `s${ci}_${rankIdx}_${j}`;
              return `<label class="slot-chk"><input type="checkbox" data-k="${sk}" ${val(sk, false) ? "checked" : ""}> #${j + 1}</label>`;
            }).join("") + `</div>`;
        }
        out += `
          <div style="margin-bottom:16px">
            <h3 style="margin:0 0 6px;font-size:14px;color:var(--gold-bright);font-family:Cinzel,Georgia,serif">${label}</h3>
            ${slotsHtml}
            <div class="grid-2">${list.map(sp => renderEntryCard(sp)).join("")}</div>
          </div>`;
      });
      out += `</div>`;
    });

    return out;
  }

  function renderSkillsTab() {
    const en = isEn();
    const AB = en ? AB_EN : AB_FR;
    const RK = en ? RK_EN : RK_FR;
    const SK = en ? SK_EN : SK_FR;
    const outwit = (D.specialMode === "ranger" && val("m_prey", false));
    const clumsy = (D.specialMode === "rage" && val("m_giant", true));
    const outwitKeys = new Set(["deception","intimidation","stealth"]);

    const rows = [];
    SK.forEach(([label, key, ab, hint]) => {
      const rank = D.r[key] || 0;
      if (skillMode === "trained" && rank === 0) return;
      if (skillQuery && !(label + " " + hint).toLowerCase().includes(skillQuery.toLowerCase())) return;
      let bonus = P(rank) + m(ab);
      let modNote = "";
      if (clumsy && ab === "dex") { bonus -= 1; modNote += " (Clumsy -1)"; }
      if (outwit && outwitKeys.has(key)) { bonus += 2; modNote += " (+2 Outwit)"; }
      rows.push(`
        <tr>
          <td>
            <strong class="ref-link" data-ref="${key}" style="color:${rank ? "var(--ink-strong)" : "var(--mute)"}" title="${tx("Cliquer pour la règle de ", "Click for rule on ")}${label}">${label} ⓘ</strong>
            <span class="entry-en ref-link" data-ref="${ab}" title="${tx("Caractéristique liée", "Key Attribute")}"> (${T(AB[ab], AB[ab].slice(0,3))})</span>
            <div class="stat-sub">${hint}</div>
          </td>
          <td><span class="rk rk-${rank}">${RK[rank]}</span></td>
          <td class="num" style="color:${rank >= 4 ? "var(--rk4-fg)" : (rank ? "var(--rk2-fg)" : "var(--mute)")}">
            ${sg(bonus)}${modNote ? `<div class="stat-sub" style="color:var(--ok)">${modNote}</div>` : ""}
          </td>
        </tr>`);
    });

    D.lores.forEach(([ln, lr]) => {
      const lorePrefix = tx("Connaissances : ", "Lore: ");
      if (skillQuery && !(lorePrefix + ln + " lore").toLowerCase().includes(skillQuery.toLowerCase())) return;
      const bonus = P(lr) + m("int");
      rows.push(`
        <tr>
          <td><strong style="color:var(--ink-strong)">${lorePrefix}${esc(ln)}</strong> <span class="entry-en ref-link" data-ref="int">(${T("Intelligence", "Int")})</span><div class="stat-sub">${tx(`Se souvenir (${T("Degré de difficulté", "DD")} réduit) / Gagner sa vie`, `Recall Knowledge (reduced ${T("Difficulty Class", "DC")}) / Earn Income`)}</div></td>
          <td><span class="rk rk-${lr}">${RK[lr]}</span></td>
          <td class="num" style="color:var(--rk2-fg)">${sg(bonus)}</td>
        </tr>`);
    });

    return `
      <div class="card">
        <h2 class="sec-title"><span>🎯 ${tx("Compétences &amp; Connaissances", "Skills &amp; Lores")}</span></h2>
        <div class="filter-bar">
          <button type="button" class="btn ${skillMode === "all" ? "btn-gold" : ""}" data-skmode="all">${tx("Toutes", "All")} (${SK.length + D.lores.length})</button>
          <button type="button" class="btn ${skillMode === "trained" ? "btn-gold" : ""}" data-skmode="trained">${tx("Qualifiées et +", "Trained+")}</button>
          <input type="search" id="skillSearch" placeholder="${tx("Filtrer une compétence ou une action (ex: Empoigner, Démoraliser)...", "Filter a skill or action (e.g., Grapple, Demoralize)...")}" value="${esc(skillQuery)}">
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${tx("Compétence &amp; Usages clés", "Skill &amp; Key Uses")}</th><th>${tx("Maîtrise", "Proficiency")}</th><th class="num">${tx("Bonus", "Bonus")}</th></tr></thead>
            <tbody>${rows.join("") || `<tr><td colspan="3" class="stat-sub">${tx("Aucune compétence ne correspond à ce filtre.", "No skill matches this filter.")}</td></tr>`}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderFeatsTab() {
    const en = isEn();
    const seen = new Set();
    const uniqueSpecials = D.specials.filter(s => {
      if (seen.has(s)) return false;
      seen.add(s);
      return true;
    });
    return `
      <div class="card">
        <h2 class="sec-title"><span>📜 ${tx("Dons", "Feats")} (${D.feats.length})</span><span class="stat-sub">${tx("Descriptions complètes hors ligne + lien Archives of Nethys", "Full offline descriptions + Archives of Nethys link")}</span></h2>
        <div class="grid-2">
          ${D.feats.map(f => {
            const cat = en ? (FEAT_CAT_EN[f[1]] || f[1]) : f[1];
            const lvlLbl = en ? T("Level", "Lv.") : T("Niveau", "Niv.");
            return renderEntryCard(f[0], `${cat} • ${lvlLbl} ${f[2]}`);
          }).join("")}
        </div>
      </div>
      <div class="card">
        <h2 class="sec-title"><span>⚡ ${tx("Capacités de classe &amp; d'ascendance", "Class &amp; Ancestry Features")} (${uniqueSpecials.length})</span></h2>
        <div class="grid-2">
          ${uniqueSpecials.map(s => renderEntryCard(s)).join("")}
        </div>
      </div>`;
  }

  function renderGearTab() {
    const en = isEn();
    const condTxt = val("cond", "");
    const notesTxt = val("notes", "");
    const coins = en
      ? [["pp","Platinum Pieces (pp)","pp"],["po","Gold Pieces (gp)","gp"],["pa","Silver Pieces (sp)","sp"],["pc","Copper Pieces (cp)","cp"]]
      : [["pp","Pièces de platine (PP)","PP"],["po","Pièces d'or (PO)","PO"],["pa","Pièces d'argent (PA)","PA"],["pc","Pièces de cuivre (PC)","PC"]];
    return `
      <div class="card">
        <h2 class="sec-title"><span>💰 ${tx("Bourse", "Coin Purse")}</span><span class="stat-sub">${tx("Sauvegardée automatiquement", "Auto-saved")}</span></h2>
        <div class="money-grid">
          ${coins.map(([k, fullLbl, shortLbl]) => `
            <label class="money-item">
              <input type="number" data-k="m${k}" value="${esc(val("m" + k, D.money[k]))}" min="0">
              <span>${T(fullLbl, shortLbl)}</span>
            </label>`).join("")}
        </div>
      </div>

      <div class="card">
        <h2 class="sec-title"><span>🎒 ${tx("Équipement", "Equipment")}</span></h2>
        <div class="grid-2">
          ${D.gear.map(g => {
            const loc = en ? (GEAR_LOC_EN[g[2]] || g[2]) : g[2];
            return renderEntryCard(g[0], (g[1] > 1 ? "×" + g[1] + (loc ? " • " : "") : "") + (loc || ""));
          }).join("")}
        </div>
      </div>

      <div class="card">
        <h2 class="sec-title"><span>📝 ${tx("Conditions libres &amp; Notes de partie", "Custom Conditions &amp; Session Notes")}</span></h2>
        <div class="grid-2">
          <div>
            <label class="stat-lbl" style="display:block;margin-bottom:5px">${tx("Conditions / effets en cours", "Active conditions / effects")}</label>
            <textarea data-k="cond" placeholder="${tx("Ex: Empoisonné stade 1, Bénédiction (+1 att.)...", "E.g., Poisoned stage 1, Bless (+1 atk)...")}">${esc(condTxt)}</textarea>
          </div>
          <div>
            <label class="stat-lbl" style="display:block;margin-bottom:5px">${tx("Notes de session, loot &amp; quêtes", "Session notes, loot &amp; quests")}</label>
            <textarea data-k="notes" placeholder="${tx("Notes de jeu, PNJ rencontrés, idées tactiques...", "Play notes, NPCs met, tactical ideas...")}">${esc(notesTxt)}</textarea>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px" class="no-print">
          <span class="stat-sub">${tx("Toutes les modifications (PV, sorts, conditions, bourse, notes) sont enregistrées localement dans ce navigateur.", "All edits (HP, spells, conditions, coin purse, notes) are saved locally in this browser.")}</span>
          <button type="button" class="btn btn-danger" id="resetBtn">${tx("↺ Réinitialiser la fiche", "↺ Reset Sheet")}</button>
        </div>
      </div>`;
  }

  function render() {
    const en = isEn();
    const RK = en ? RK_EN : RK_FR;
    const mods = getActiveModifiers();
    const curHp = Number(val("hp", hpMax));
    const thp = Number(val("thp", 0));
    const hero = Number(val("hero", 1));
    const wounded = Number(val("wounded", 0));
    const hpPct = Math.max(0, Math.min(100, Math.round((curHp / hpMax) * 100)));
    const hpColor = hpPct > 55 ? "var(--ok)" : (hpPct > 25 ? "var(--warn)" : "var(--danger)");
    const effAc = baseAc + mods.acMod;
    const effSpeed = D.speed + mods.speedMod;
    const activeConds = val("quick_conds", []);
    const initTotal = basePerc + (D.initBonus || 0);

    const tabs = [
      { id: "combat", label: tx("⚔ Combat & Statistiques", "⚔ Combat & Stats") },
      ...(hasSpells ? [{ id: "magic", label: tx("✨ Sorts & Focalisation", "✨ Spells & Focus") }] : []),
      ...(isRunesmith ? [{ id: "magic", label: tx("ᚱ Runes & Répertoire", "ᚱ Runes & Repertoire") }] : []),
      { id: "skills", label: tx("🎯 Compétences", "🎯 Skills") },
      { id: "feats", label: tx("📜 Dons & Capacités", "📜 Feats & Features") },
      { id: "gear", label: tx("🎒 Équipement & Notes", "🎒 Gear & Notes") },
      { id: "tactics", label: tacticsOpen ? tx("🧭 Boucle de tour", "🧭 Turn Loop") : tx("🔒 Boucle de tour", "🔒 Turn Loop") }
    ];
    if (!tabs.some(t => t.id === activeTab)) activeTab = "combat";

    document.body.classList.toggle("show-all", showAll);

    const themeLabel = getTheme() === "dark"
      ? (en ? "☀ Parchment" : "☀ Parchemin")
      : (en ? "🌙 Slate" : "🌙 Ardoise");

    const clsText = en ? (D.cls_en || D.cls) : D.cls;
    const ancText = en ? (D.anc_en || D.anc) : D.anc;
    const roleText = en ? (D.role_en || D.role) : D.role;
    const sizeText = en ? (D.size_en || D.size) : D.size;
    const resText = en ? (D.res_en || D.res) : D.res;
    const taglineText = en ? (D.tagline_en || D.tagline) : D.tagline;
    const customName = String(val("customName", "") || "");
    document.title = en
      ? `${customName.trim() || D.name} — ${clsText} Lv. ${L} (PF2e Remaster)`
      : `${customName.trim() || D.name} — ${clsText} Niv. ${L} (PF2e Remaster)`;

    document.getElementById("root").innerHTML = `
      <header class="topbar no-print">
        <div class="topbar-in">
          <nav class="team-nav" aria-label="${tx("Équipe des 6 Gobelins", "6 Goblins Party")}">
            <a class="team-pill" href="../index.html" title="${tx("Retour à l'accueil", "Back to Home")}" style="background:var(--gold-soft);border-color:var(--gold-border);color:var(--gold-bright);font-weight:700"><span style="display:inline-flex;align-items:center;justify-content:center;padding:1px 5px;border-radius:4px;background:#8c2323;border:1px solid #d89a58;color:#fdfbf6;font-family:Cinzel,Georgia,serif;font-weight:800;font-size:10.5px;line-height:1.1;margin-right:4px">P2</span>${tx("Accueil", "Home")}</a>
            <a class="team-pill" href="./index.html" style="background:var(--gold-soft);border-color:var(--gold-border);color:var(--gold-bright);font-weight:700">${tx("← Tous les Groupes", "← All Parties")}</a>
            <span class="stat-lbl" style="margin:0 4px">${tx("Gobelins :", "Goblins:")}</span>
            ${TEAM.map(([tn, tc, tf, _acc, tcEn]) => `
              <a class="team-pill ${tn === D.name ? "current" : ""}" href="./${tf}" title="${esc(en ? (tcEn || tc) : tc)}">${esc(tn)}</a>`).join("")}
          </nav>
          <div class="top-actions">
            <button type="button" class="btn" id="labelModeBtn" title="${tx("Basculer entre mots complets et abréviations", "Switch between full words and abbreviations")}">${getLabelMode() === "abbr" ? tx("🔤 Mots complets", "🔤 Full Words") : tx("🔤 Abréviations", "🔤 Abbreviations")}</button>
            <button type="button" class="btn" id="themeBtn">${themeLabel}</button>
            <button type="button" class="btn" id="langBtn" title="${en ? "Passer en français" : "Switch to English"}">${en ? "🌐 EN" : "🌐 FR"}</button>
            <button type="button" class="btn ${showAll ? "btn-gold" : ""}" id="toggleAllBtn">${showAll ? tx("📑 Mode Onglets", "📑 Tab View") : tx("📄 Tout afficher", "📄 Show All")}</button>
            <button type="button" class="btn btn-gold" id="printBtn">${tx("🖨 Imprimer", "🖨 Print")}</button>
          </div>
        </div>
      </header>

      <main>
        <section class="hero">
          <div class="hero-top">
            <div>
              <div class="badge-row">
                <span class="pill pill-accent">${esc(clsText)} • ${tx("Niveau", "Level")} ${L}</span>
                <span class="pill pill-gold">${esc(ancText)} (${esc(D.her)})</span>
                <span class="pill">${esc(roleText)}</span>
                <span class="pill">${tx("Taille", "Size")} ${esc(sizeText)}</span>
              </div>
              <div class="name-row">
                <input type="text" id="charNameInput" class="name-input" data-k="customName" value="${esc(customName)}" placeholder="${tx("Nom du gobelin… (ou clique sur 🎲)", "Goblin name… (or click 🎲)")}" aria-label="${tx("Nom du personnage", "Character name")}">
                <button type="button" class="btn btn-xs btn-gold no-print" id="genNameBtn" title="${tx("Générer un nom gobelin aléatoire", "Generate a random goblin name")}">🎲 ${tx("Générer un nom", "Generate Name")}</button>
                ${customName ? `<button type="button" class="btn btn-xs no-print" id="clearNameBtn" title="${tx("Effacer le nom", "Clear name")}">✕</button>` : ""}
              </div>
              <p class="hero-sub">${tx("Historique :", "Background:")} <strong>${esc(D.bg)}</strong>${resText ? ` • ${tx("Résistance :", "Resistance:")} <strong style="color:var(--gold-bright)">${esc(resText)}</strong>` : ""} <span class="no-print" style="color:var(--mute)">• ${tx("Modèle :", "Preset:")} ${esc(D.name)}</span></p>
              <p class="hero-tagline">${esc(taglineText)}</p>
            </div>
            <div style="text-align:right" class="stat-sub">
              <div><strong style="color:var(--ink-strong)">Pathfinder 2e Remaster</strong></div>
              <div>${tx("Fiche autonome 100 % hors ligne", "100% offline standalone sheet")}</div>
            </div>
          </div>
        </section>

        <!-- Combat Dashboard -->
        <section class="dash">
          <div class="stat-card span-4">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="stat-lbl">${tx(T("Points de vie", "PV"), T("Hit Points", "HP"))}</span>
              <span class="stat-sub">${T("Maximum", "Max")} ${hpMax}${thp > 0 ? ` <strong style="color:var(--info)">(+${thp} ${tx(T("temporaires", "temp"), T("temporary", "temp"))})</strong>` : ""}</span>
            </div>
            <div class="hp-controls">
              <input class="hp-input" type="number" data-k="hp" value="${curHp}" min="0" max="${hpMax}" aria-label="${tx("Points de vie actuels", "Current Hit Points")}">
              <span class="stat-sub">/ ${hpMax}</span>
              <button type="button" class="btn btn-xs btn-danger" data-hpdelta="-5">-5</button>
              <button type="button" class="btn btn-xs btn-danger" data-hpdelta="-1">-1</button>
              <button type="button" class="btn btn-xs" data-hpdelta="1">+1</button>
              <button type="button" class="btn btn-xs" data-hpdelta="5">+5</button>
              <button type="button" class="btn btn-xs btn-gold" data-hpset="${hpMax}">${tx("Plein", "Full")}</button>
            </div>
            <div class="hp-bar-wrap"><div class="hp-bar" style="width:${hpPct}%;background:${hpColor}"></div></div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:11.5px;color:var(--mute)">
              <span>${tx(T("Points de vie temporaires", "PV temp"), T("Temporary Hit Points", "Temp HP"))} : <input type="number" data-k="thp" value="${thp}" min="0" style="width:3.6em;padding:2px 4px"></span>
              <span><span class="ref-link" data-ref="wounded" title="${tx("Règle de Blessé", "Wounded rule")}">${tx("Blessé", "Wounded")} ⓘ</span> :
                ${[0,1,2,3].map(n => `<button type="button" class="pip ${wounded === n ? "on" : ""}" style="width:20px;height:20px;font-size:10px" data-set="wounded" data-val="${n}">${n}</button>`).join("")}
              </span>
            </div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${tx(T("Classe d'armure", "CA"), T("Armor Class", "AC"))}</span>
            <div class="stat-val" style="color:${mods.acMod > 0 ? "var(--ok)" : (mods.acMod < 0 ? "var(--danger)" : "var(--ink-strong)")}">${effAc}</div>
            <div class="stat-sub">Base ${baseAc}${D.ac.shield ? ` • ${tx("Bouclier", "Shield")} ${baseAc + D.ac.shield}` : ""}</div>
          </div>

          <div class="stat-card span-2 ref-clickable" data-ref="perception" title="${tx("Cliquer pour la règle de Perception", "Click for Perception rule")}">
            <span class="stat-lbl">${tx(T("Perception &amp; Initiative", "Perc. / Init."), T("Perception &amp; Initiative", "Perc. / Init."))} ⓘ</span>
            <div class="stat-val">${sg(basePerc)}</div>
            <div class="stat-sub">${D.initBonus ? `<strong style="color:var(--ok)">${T("Initiative", "Init.")} ${sg(initTotal)} (+${D.initBonus})</strong>` : RK[D.r.perc]}</div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${tx(T("Vitesse &amp; Difficulté", "Vitesse &amp; DD"), T("Speed &amp; Class DC", "Speed &amp; DC"))}</span>
            <div class="stat-val">${effSpeed} <span style="font-size:13px;font-weight:600;color:var(--mute)">${tx(T("pieds", "ft"), T("feet", "ft"))}</span></div>
            <div class="stat-sub">${feetToMeters(effSpeed)} m • ${tx(T("Classe", "DD"), T("Class DC", "DC"))} ${classDc}</div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${tx("Héroïsme", "Hero Points")}</span>
            <div class="pips" style="margin:4px 0">
              ${[1,2,3].map(n => `<button type="button" class="pip ${hero >= n ? "on" : ""}" data-hero="${n}" title="${n} ${tx("point(s) d'héroïsme", "hero point(s)")}">★</button>`).join("")}
            </div>
            <div class="stat-sub">${en ? `${hero} / 3 available` : `${hero} / 3 disponible${hero > 1 ? "s" : ""}`}</div>
          </div>
        </section>

        ${renderModeBar(mods)}

        <section class="cond-strip no-print" aria-label="${tx("Conditions rapides", "Quick Conditions")}">
          <span class="stat-lbl" style="margin-right:4px">${tx("Conditions :", "Conditions:")}</span>
          ${QUICK_CONDS.map(([cKey, cEn]) => `<span class="cond-group"><button type="button" class="cond-chip ${activeConds.includes(cKey) ? "on" : ""}" data-cond="${esc(cKey)}">${esc(en ? cEn : cKey)}</button><button type="button" class="btn btn-xs" style="padding:2px 5px;border-radius:999px" data-ref="${esc(cKey)}" title="${tx("Règle de la condition", "Condition rule")}">?</button></span>`).join("")}
        </section>

        <nav class="tabs no-print" role="tablist">
          ${tabs.map(t => `<button type="button" class="tab-btn ${activeTab === t.id && !showAll ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`).join("")}
        </nav>

        <section class="tab-panel ${activeTab === "combat" ? "active" : ""}" data-panel="combat">${renderCombatTab(mods)}</section>
        ${(hasSpells || isRunesmith) ? `<section class="tab-panel ${activeTab === "magic" ? "active" : ""}" data-panel="magic">${renderMagicOrRunesTab()}</section>` : ""}
        <section class="tab-panel ${activeTab === "skills" ? "active" : ""}" data-panel="skills">${renderSkillsTab()}</section>
        <section class="tab-panel ${activeTab === "feats" ? "active" : ""}" data-panel="feats">${renderFeatsTab()}</section>
        <section class="tab-panel ${activeTab === "gear" ? "active" : ""}" data-panel="gear">${renderGearTab()}</section>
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
        S._tab = activeTab;
        save();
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
      showAll = false;
      activeTab = "combat";
      S._tab = "combat";
      save();
      render();
    });

    const printBtn = document.getElementById("printBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    document.querySelectorAll("[data-hpdelta]").forEach(b => {
      b.addEventListener("click", () => {
        const cur = Number(val("hp", hpMax));
        const delta = Number(b.getAttribute("data-hpdelta"));
        S.hp = Math.max(0, Math.min(hpMax, cur + delta));
        save();
        render();
      });
    });

    document.querySelectorAll("[data-hpset]").forEach(b => {
      b.addEventListener("click", () => {
        S.hp = Number(b.getAttribute("data-hpset"));
        save();
        render();
      });
    });

    document.querySelectorAll("[data-hero]").forEach(b => {
      b.addEventListener("click", () => {
        const n = Number(b.getAttribute("data-hero"));
        const cur = Number(val("hero", 1));
        S.hero = (cur === n) ? n - 1 : n;
        save();
        render();
      });
    });

    document.querySelectorAll("[data-set]").forEach(b => {
      b.addEventListener("click", () => {
        S[b.getAttribute("data-set")] = Number(b.getAttribute("data-val"));
        save();
        render();
      });
    });

    document.querySelectorAll("[data-toggle]").forEach(b => {
      b.addEventListener("click", () => {
        const k = b.getAttribute("data-toggle");
        const def = (k === "m_giant");
        S[k] = !val(k, def);
        save();
        render();
      });
    });

    const rageThpBtn = document.getElementById("applyRageThp");
    if (rageThpBtn) {
      rageThpBtn.addEventListener("click", () => {
        S.thp = Math.max(Number(val("thp", 0)), L + m("con"));
        save();
        render();
      });
    }

    document.querySelectorAll("[data-cond]").forEach(b => {
      b.addEventListener("click", () => {
        const c = b.getAttribute("data-cond");
        const list = Array.isArray(val("quick_conds", [])) ? [...val("quick_conds", [])] : [];
        const idx = list.indexOf(c);
        if (idx >= 0) list.splice(idx, 1); else list.push(c);
        S.quick_conds = list;
        save();
        render();
      });
    });

    document.querySelectorAll("[data-skmode]").forEach(b => {
      b.addEventListener("click", () => {
        skillMode = b.getAttribute("data-skmode");
        render();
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

    function pickGoblinName(isEn, prev) {
      const first = ["Krik","Zog","Snark","Brik","Vex","Rik","Taz","Grib","Mek","Skrit","Pika","Flix","Nok","Razz","Gix","Zib","Chomp","Krax","Trik","Boz"];
      const lastFr = ["Croque-Fer","Pique-Braise","Brise-Dent","Saute-Cendre","Crache-Éclair","Mord-Botte","Chante-Flamme","Griffe-Noire","Tape-Casque","Fume-Poudre"];
      const lastEn = ["Ironbite","Emberpoke","Toothsnap","Ashhopper","Sparkspit","Bootchewer","Flamesinger","Blackclaw","Helmbanger","Sootblast"];
      const lasts = isEn ? lastEn : lastFr;
      for (let i = 0; i < 8; i++) {
        const candidate = first[Math.floor(Math.random() * first.length)] + " " + lasts[Math.floor(Math.random() * lasts.length)];
        if (candidate !== prev) return candidate;
      }
      return first[0] + " " + lasts[0];
    }

    const genNameBtn = document.getElementById("genNameBtn");
    if (genNameBtn) genNameBtn.addEventListener("click", () => {
      S.customName = pickGoblinName(getLang() === "en", val("customName", ""));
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
            ? `${nm || D.name} — ${clsText} Lv. ${L} (PF2e Remaster)`
            : `${nm || D.name} — ${clsText} Niv. ${L} (PF2e Remaster)`;
        }
        if (k === "hp" || k === "thp") {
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
        const msg = tx(
          "Réinitialiser les PV, sorts utilisés, conditions, bourse et notes de " + D.name + " ?",
          "Reset HP, used spells, conditions, coin purse, and notes for " + D.name + "?"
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


def build_all():
    os.makedirs(OUT_DIR, exist_ok=True)
    for char in CHARACTERS:
        glossary = collect_glossary_for(char)
        char_payload = {k: v for k, v in char.items() if k not in ("file", "accent", "accentSoft", "accentBorder")}
        html = (
            HTML_TEMPLATE
            .replace("__TITLE__", f"{char['name']} — {char['cls']} Niv. {char['L']} (PF2e Remaster)")
            .replace("__ACCENT__", char["accent"])
            .replace("__ACCENT_SOFT__", char["accentSoft"])
            .replace("__ACCENT_BORDER__", char["accentBorder"])
            .replace("__CHAR_JSON__", json.dumps(char_payload, ensure_ascii=False))
            .replace("__GLOSSARY_JSON__", json.dumps(glossary, ensure_ascii=False))
            .replace("__TEAM_JSON__", json.dumps(TEAM_LINKS, ensure_ascii=False))
            .replace("__REF_JSON__", json.dumps(REF_DATA, ensure_ascii=False))
            .replace("__REF_MODAL_CSS__", REF_MODAL_CSS)
            .replace("__REF_MODAL_JS__", build_ref_modal_js("../"))
        )
        out_path = os.path.join(OUT_DIR, char["file"])
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(html)
        print(f"Built {out_path} ({os.path.getsize(out_path)/1024:.1f} KB, {len(glossary)} offline FR entries)")


if __name__ == "__main__":
    build_all()
