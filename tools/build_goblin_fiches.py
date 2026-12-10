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
# OFFLINE FRENCH ENCYCLOPEDIA (Dons, Capacités, Sorts, Armes, Équipement)
# ---------------------------------------------------------------------------
GLOSSARY = {
    # === ARMES ===
    "Dogslicer": {
        "fr": "Tranche-chien",
        "tag": "Arme Gobelin • 1 main",
        "traits": ["Agile", "Backstabber", "Finesse", "Goblin"],
        "desc": "Lame courte et recourbée typique des gobelins. Agile (MAP -4/-8), Finesse (peut utiliser Dex) et Backstabber (+1 dégât de précision contre cible Prise par surprise / Off-Guard)."
    },
    "Hatchet": {
        "fr": "Hachette",
        "tag": "Arme simple/martiale • 1 main",
        "traits": ["Agile", "Sweep", "Thrown 10 ft"],
        "desc": "Hache légère polyvalente : Agile (MAP -4/-8), Balayage (+1 circonstance à l'attaque si tu as déjà attaqué une autre cible ce tour) et Lancer 10 pieds (3 m)."
    },
    "Jaws": {
        "fr": "Mâchoires",
        "tag": "Attaque à mains nues",
        "traits": ["Finesse", "Unarmed"],
        "desc": "Morsure vicieuse de Gobelin Dents-rasoirs améliorée par Affûteur de crocs (d8). Laisse tes mains libres et inflige des dégâts contondants, perforants ou tranchants au choix."
    },
    "Greatsword": {
        "fr": "Épée à deux mains",
        "tag": "Arme martiale • 2 mains",
        "traits": ["Versatile P"],
        "desc": "Grosse lame dévastatrice (1d12 tranchant) capable aussi de frapper en estoc (perforant grâce à Versatile P). Idéale avec Frappe vicieuse (Vicious Swing)."
    },
    "Bow Staff": {
        "fr": "Bâton-arc",
        "tag": "Arme combinée • 2 mains",
        "traits": ["Combination", "Deadly d8", "Finesse", "Parry", "Range 60 ft"],
        "desc": "Arme hybride : utilisable à distance comme un arc (1d6 perforant, portée 18 m, Mortel d8 sur critique) ou en mêlée comme un bâton (1d6 contondant, Finesse, Parade). Changement de mode pour 1 action [1]."
    },
    "Warhammer": {
        "fr": "Marteau de guerre",
        "tag": "Arme martiale • 1 main",
        "traits": ["Shove"],
        "desc": "Marteau solide à une main (1d8 contondant) permettant de Pousser (Shove) même avec une main occupée par le bouclier."
    },
    "Staff": {
        "fr": "Bâton",
        "tag": "Arme simple • 1 ou 2 mains",
        "traits": ["Two-Hand d8"],
        "desc": "Bâton simple (1d4 contondant à une main, 1d8 à deux mains). Sert avant tout d'outil de secours ou de support magique pour un lanceur de sorts."
    },
    "Bastard Sword": {
        "fr": "Épée bâtarde",
        "tag": "Arme martiale • 1 ou 2 mains",
        "traits": ["Two-Hand d12"],
        "desc": "Épée ultra-polyvalente : 1d8 tranchant à une main (avec ton bouclier en bois levé) ou 1d12 tranchant si tu la tiens à deux mains !"
    },

    # === DONS & CAPACITÉS — COMMUNS ===
    "Darkvision": {
        "fr": "Vision dans le noir",
        "act": "Passif",
        "desc": "Tu vois parfaitement dans l'obscurité totale (en noir et blanc) ainsi qu'en lumière faible."
    },
    "Shield Block": {
        "fr": "Blocage au bouclier",
        "act": "[R]",
        "desc": "Déclencheur : tu subis des dégâts physiques d'une attaque alors que ton bouclier est levé. Tu réduis les dégâts subis de la Solidité du bouclier ; toi et le bouclier subissez le surplus restant."
    },

    # === BERSERKER (BARBARE) ===
    "Rage": {
        "fr": "Rage",
        "act": "[1]",
        "desc": "Entre dans une fureur destructrice pendant 1 minute : tu gagnes +5 PV temporaires (Niv + Con), +6 dégâts en mêlée avec ton arme Grande (Instinct Géant ; +2 sinon), +5 pieds de Vitesse (+10 ft avec Foulées furieuses). Tu ne peux pas utiliser d'actions avec le trait Concentration (sauf Chercher / Démoraliser). Remaster : plus de pénalité de -1 CA de base !"
    },
    "Quick-Tempered": {
        "fr": "Sang chaud",
        "act": "[F]",
        "desc": "Capacité Remaster du Barbare : quand tu lances l'Initiative (tant que tu n'es pas encombré ni en armure lourde incompatible), tu peux immédiatement entrer en Rage par une action gratuite !"
    },
    "Giant Instinct": {
        "fr": "Instinct de géant",
        "act": "Passif",
        "desc": "Tu manies une arme conçue pour une créature d'une taille supérieure (ici taille Grande pour un Gobelin de taille Petite). En Rage, tes dégâts bonus passent à +6 (au lieu de +2), mais tu es Maladroit 1 (Clumsy 1 : -1 CA, -1 Réflexes, -1 attaques/compétences Dex) tant que tu tiens cette arme."
    },
    "Furious Footfalls": {
        "fr": "Foulées furieuses",
        "act": "Passif",
        "desc": "Bonus de statut de +5 pieds (+1,5 m) à ta Vitesse en permanence, qui passe à +10 pieds (+3 m) lorsque tu es en Rage !"
    },
    "Hungerseed": {
        "fr": "Graine-de-faim (Héritage Oni)",
        "act": "Passif",
        "desc": "Héritage polyvalent d'ascendance Oni (Tian Xia) : tu portes le trait Hungerseed, gagnes la Vision nocturne (ou conserves Darkvision) et un accès aux dons d'Oni comme Forme d'Oni."
    },
    "Oni Form": {
        "fr": "Forme d'Oni",
        "act": "[2]",
        "desc": "1 fois par jour (ou selon conditions), tu libères ta nature d'Oni pendant 1 minute : tu grandis d'une catégorie de taille (allonge augmentée) et gagnes des effets physiques intimidants liés à ton héritage."
    },
    "Seasoned": {
        "fr": "Assaisonné",
        "act": "Passif",
        "desc": "Don d'historique Cuisinier : bonus de circonstance de +1 aux tests d'Artisanat pour préparer de la nourriture, des boissons ou des potions (+2 en Maître)."
    },
    "Sudden Charge": {
        "fr": "Charge soudaine",
        "act": "[2]",
        "desc": "Tu te déplaces deux fois (Double Marcher rapide / Stride) puis tu portes une Frappe au corps à corps. Gain net d'une action complète pour engager le combat !"
    },
    "Titan Wrestler": {
        "fr": "Lutteur de titans",
        "act": "Passif",
        "desc": "Tu peux Désarmer, Empoigner, Repousser, Pousser ou Faire un croc-en-jambe à des créatures jusqu'à 2 tailles plus grandes que toi (donc jusqu'à Grande pour un Gobelin, et Très Grande en Maître !)."
    },
    "No Escape": {
        "fr": "Aucune échappatoire",
        "act": "[R]",
        "desc": "En Rage, lorsqu'un ennemi adjacent se déplace pour s'éloigner de toi, tu peux utiliser ta réaction pour le suivre jusqu'à ta Vitesse (sans déclencher de réactions s'il reste à portée de suivi)."
    },
    "Armor Proficiency": {
        "fr": "Maîtrise des armures",
        "act": "Passif",
        "desc": "Tu es désormais Qualifié en armures lourdes (ce qui te permet de porter ta Demi-plate / Half Plate !)."
    },

    # === CROQUEACIER (GUERRIER) ===
    "Reactive Strike": {
        "fr": "Frappe réactive",
        "act": "[R]",
        "desc": "Signature du Guerrier : quand un ennemi à portée utilise une action de Manipulation, une attaque à distance ou quitte une case de ton allonge, tu lui portes une Frappe gratuite sans malus de MAP ! Interrompt l'action sur un succès critique."
    },
    "Bravery": {
        "fr": "Bravoure",
        "act": "Passif",
        "desc": "Volonté passe Expert. Chaque fois que tu réussis un jet de sauvegarde contre un effet de Peur, tu obtiens un Succès critique. De plus, quand tu deviens Effrayé, réduis la valeur de 1."
    },
    "Razortooth Goblin": {
        "fr": "Gobelin dents-rasoirs",
        "act": "Passif",
        "desc": "Tu possèdes une attaque à mains nues de Mâchoires (1d6 perforant de base, Finesse, mains libres) que tu améliores grâce à Affûteur de crocs."
    },
    "Fang Sharpener": {
        "fr": "Affûteur de crocs",
        "act": "Passif",
        "desc": "Tes Mâchoires passent à 1d8 dégâts et gagnent l'effet de spécialisation critique des couteaux (dégâts de saignement persistants sur critique) ; tu peux varier le type de dégâts."
    },
    "Vicious Swing": {
        "fr": "Frappe vicieuse",
        "act": "[2]",
        "desc": "Ex-Attaque en puissance : tu portes une Frappe au corps à corps qui ajoute +1 dé de dégâts d'arme (soit 2d12+4 à l'Épée à deux mains !). Compte pour 2 attaques dans le calcul du MAP."
    },
    "Lunge": {
        "fr": "Fente",
        "act": "[1]",
        "desc": "Tu étends ton corps pour porter une Frappe au corps à corps en augmentant ton allonge de +5 pieds (+1,5 m) pour cette attaque."
    },
    "Impressive Performance": {
        "fr": "Représentation impressionnante",
        "act": "Passif",
        "desc": "Don d'historique Gladiateur : tu peux utiliser Représentation (Performance) à la place de Diplomatie pour Faire bonne impression devant un public."
    },
    "Slippery Prey": {
        "fr": "Proie glissante",
        "act": "Passif",
        "desc": "Tu es expert pour te libérer : quand tu tentes de t'Échapper (Escape), la pénalité d'attaques multiples (MAP) ne s'applique pas sur ta deuxième tentative."
    },
    "Fast Recovery": {
        "fr": "Récupération rapide",
        "act": "Passif",
        "desc": "Tu récupères le double de PV lors d'une nuit de repos, réduis plus vite l'état Drainé, et améliores tes sauvegardes contre les poisons et maladies."
    },

    # === DANCEGUERRE (BARDE) ===
    "Trickster": {
        "fr": "Muse : Farceur / Escroc (Trickster)",
        "act": "Passif",
        "desc": "Ta muse inspire la ruse, la déstabilisation et les tours de passe-passe occultes qui désorientent tes ennemis."
    },
    "Composition Spells": {
        "fr": "Sorts de composition",
        "act": "Spécial",
        "desc": "Sorts magiques joués/chantés en combat. Une seule composition active à la fois (lancer une nouvelle composition met fin à la précédente)."
    },
    "Composition Cantrips": {
        "fr": "Tours de magie de composition",
        "act": "[1]",
        "desc": "Tours de magie gratuits (ne coûtent PAS de Point de Focalisation) comme Hymne de courage (Courageous Anthem), que tu peux lancer à chaque tour !"
    },
    "Bard Spellcasting": {
        "fr": "Incantation de barde",
        "act": "Spécial",
        "desc": "Lanceur de sorts spontanés de tradition Occulte (Charisme). Tu lances librement n'importe quel sort connu du rang correspondant tant qu'il te reste des emplacements."
    },
    "Reflex Expertise": {
        "fr": "Expertise en Réflexes",
        "act": "Passif",
        "desc": "Au niveau 3, ta maîtrise des jets de sauvegarde de Réflexes passe au rang Expert."
    },
    "Signature Spells": {
        "fr": "Sorts signature",
        "act": "Passif",
        "desc": "Pour chaque rang de sort que tu peux lancer, tu choisis un sort connu qui peut être lancé librement à des rangs supérieurs (intensifié) sans avoir besoin de le réapprendre."
    },
    "Unbreakable Goblin": {
        "fr": "Gobelin incassable",
        "act": "Passif",
        "desc": "Tu commences avec 10 PV d'ascendance (au lieu de 6, soit +4 PV !), réduis les dégâts de chute comme si la hauteur était divisée par deux, et n'atterris jamais À terre si la chute ne t'inflige aucun dégât."
    },
    "Goblin Song": {
        "fr": "Chant gobelin",
        "act": "[1]",
        "desc": "Test de Représentation contre le DD de Volonté d'un ennemi à 30 pieds (9 m) : en cas de succès, la cible subit un malus de statut de -1 en Perception et en Volonté pendant 1 round (-2 sur critique !)."
    },
    "Fascinating Performance": {
        "fr": "Représentation fascinante",
        "act": "Passif",
        "desc": "Lorsque tu fais une Représentation, tu peux comparer ton résultat au DD de Volonté d'un observateur pour le rendre Fasciné pendant 1 round (en combat, uniquement sur un Succès critique)."
    },
    "Bamboozling Performance": {
        "fr": "Représentation déroutante",
        "act": "Spécial",
        "desc": "Permet d'utiliser ton sens du spectacle et de la mise en scène pour embrouiller, distraire ou détourner l'attention de tes cibles lors d'une Représentation."
    },
    "Glean Contents": {
        "fr": "Deviner le contenu",
        "act": "Exploration",
        "desc": "Don d'historique Coursier : en manipulant brièvement un paquet, un coffre ou une enveloppe scellée (Société/Perception), tu devines sa nature, son poids et son contenu sans l'ouvrir."
    },
    "Emotional Push": {
        "fr": "Poussée émotionnelle",
        "act": "Spécial",
        "desc": "Don de Barde (niveau 2) : manipule l'état émotionnel d'une cible via ta magie ou ta performance pour la pousser à réagir impulsivement ou amplifier les effets mentaux/émotionnels."
    },
    "Canny Acumen (Fortitude)": {
        "fr": "Perspicacité avisée (Vigueur)",
        "act": "Passif",
        "desc": "Fait passer ta maîtrise en jets de sauvegarde de Vigueur au rang Expert (au lieu de Qualifié)."
    },

    # === FORGELAME (RUNESMITH) ===
    "Runes": {
        "fr": "Runes",
        "act": "Passif",
        "desc": "Cœur de la classe Runesmith (Playtest) : tu connais des runes dotées de deux effets — un effet passif tant que la rune est gravée sur un objet ou une créature, et un effet actif déclenché quand tu l'Invoques."
    },
    "Trace Runes": {
        "fr": "Tracer des runes",
        "act": "[1] ou [2]",
        "desc": "Tu traces une rune de ton répertoire sur un objet, une arme, un bouclier ou un ennemi au toucher (1 action en mêlée, ou 2 actions pour toucher une cible jusqu'à 30 pieds / graver plusieurs runes)."
    },
    "Invoke Rune": {
        "fr": "Invoquer une rune",
        "act": "[1]",
        "desc": "Tu prononces le mot de pouvoir d'une ou plusieurs de tes runes actives (à portée) : elles s'effacent dans une décharge magique déclenchant leur effet d'Invocation (dégâts, malus, protection…)."
    },
    "Runic Magic": {
        "fr": "Magie runique",
        "act": "Passif",
        "desc": "Tes runes utilisent ton DD de classe (Intelligence : DD 19) pour les jets de sauvegarde ennemis et comptent comme des effets magiques."
    },
    "Runic Repertoire": {
        "fr": "Répertoire runique",
        "act": "Préparation",
        "desc": "Ensemble des runes que tu maîtrises et peux graver chaque jour. Utilise l'onglet « Runes & Répertoire » de cette fiche pour noter et cocher tes runes actives !"
    },
    "Runic Crafter": {
        "fr": "Artisan runique",
        "act": "Passif",
        "desc": "Au niveau 3, ton expertise en Artisanat et en gravure runique te donne Artisanat Expert et des facilités pour graver et entretenir tes objets."
    },
    "Irongut Goblin": {
        "fr": "Gobelin ventre-de-fer",
        "act": "Passif",
        "desc": "Tu peux digérer la nourriture avariée sans risque. Bonus de circonstance de +2 aux sauvegardes contre les maladies et contre l'état Nauséeux (Sickened), et réduction des dégâts de poison ingéré."
    },
    "Smithing Weapons": {
        "fr": "Armes de forge",
        "act": "Passif",
        "desc": "Don de Runesmith : expertise accrue avec les armes de forgeron (marteaux, pics…) permettant d'y tracer ou d'y canaliser tes runes plus efficacement au combat."
    },
    "Fortifying Knock": {
        "fr": "Frappe fortifiante",
        "act": "[1]",
        "desc": "Don de Runesmith : un coup sec sur un bouclier ou une armure renforce temporairement sa protection ou permet de lever le bouclier tout en appliquant une rune défensive."
    },
    "Junk Tinker": {
        "fr": "Bricoleur de ferraille",
        "act": "Passif",
        "desc": "Tu fabriques des objets communs de niveau 0 (outils, pièges basiques, armes de fortune) à partir de déchets/ferraille sans frais de matières premières, et tu ne subis pas de pénalité pour les objets de mauvaise qualité que tu fabriques."
    },
    "Group Coercion": {
        "fr": "Coercition de groupe",
        "act": "Passif",
        "desc": "Don d'historique Bandit : tu peux intimider/Contraindre jusqu'à 2 créatures à la fois avec un seul test d'Intimidation (4 en Expert, 10 en Maître)."
    },
    "Magical Crafting": {
        "fr": "Artisanat magique",
        "act": "Intermède",
        "desc": "Te permet de fabriquer des objets magiques (potions, parchemins, runes d'arme/armure, talismans) via Artisanat."
    },
    "Quick Repair": {
        "fr": "Réparation rapide",
        "act": "1 min",
        "desc": "Réduire le temps de l'action Réparer (Repair) de 10 minutes à 1 minute seulement — idéal pour réparer ton Bouclier en acier entre deux combats !"
    },
    "Improvised Repair": {
        "fr": "Réparation improvisée",
        "act": "[3]",
        "desc": "Don général : pour 3 actions en plein combat (sans kit d'artisan requis), tu bricoles un objet Brisé (comme ton bouclier !) pour le rendre utilisable à nouveau à 1 PV au-dessus de son seuil de rupture."
    },

    # === PYROCHAMAN (ORACLE) ===
    "Flames Mystery": {
        "fr": "Mystère des Flammes",
        "act": "Passif",
        "desc": "Tu incarnes le feu purificateur et dévorant. Tu accèdes aux sorts de feu (Ignition, Breathe Fire, Blazing Bolt…) et au sort de révélation Aura incendiaire."
    },
    "Curse of Engulfing Flames": {
        "fr": "Malédiction des flammes dévorantes",
        "act": "Passif",
        "desc": "Malédiction d'Oracle Remaster (stades Maudi / Cursebound 1 à 4) : plus tu utilises tes capacités liées à la malédiction (comme Annoncer le mal), plus les flammes t'entourent — te rendant vulnérable au feu ou réduisant ta visibilité au-delà de 30 pieds, jusqu'à te Refocaliser 10 minutes."
    },
    "Oracular Curse": {
        "fr": "Malédiction oraculaire",
        "act": "Spécial",
        "desc": "Utiliser un don/sort avec le trait Cursebound augmente ta valeur de Cursebound de +1 (max 2 au niv. 3). Se reposer / Refocaliser (10 min) réduit Cursebound de 1."
    },
    "Revelation Spells": {
        "fr": "Sorts de révélation",
        "act": "Focus",
        "desc": "Sorts focalisés uniques à ton Mystère (ici Aura incendiaire). Ils coûtent 1 Point de Focalisation (récupérable en 10 min de Refocalisation)."
    },
    "Oracle Spellcasting": {
        "fr": "Incantation d'oracle",
        "act": "Spécial",
        "desc": "Lanceur de sorts spontanés de tradition Divine (Charisme), avec 4 emplacements/jour au rang 1 et 3 au rang 2 (Remaster PC2)."
    },
    "Charhide Goblin": {
        "fr": "Gobelin peau-brûlée",
        "act": "Passif",
        "desc": "Tu gagnes une Résistance au feu égale à la moitié de ton niveau (minimum 1 → Feu 1). De plus, ton test plat pour éteindre des dégâts de feu persistants est DD 10 au lieu de 15 (et DD 5 si aidé !)."
    },
    "Burn It!": {
        "fr": "Brûle tout !",
        "act": "Passif",
        "desc": "Don emblématique de Pyrochaman ! Tes sorts et objets alchimiques qui infligent des dégâts de feu gagnent un bonus de statut égal à la moitié du rang du sort (min. +1) aux dégâts de feu, ET +1 aux dégâts de feu persistants !"
    },
    "Foretell Harm": {
        "fr": "Annoncer le mal",
        "act": "[F] Cursebound",
        "desc": "Don d'Oracle Remaster : juste après avoir lancé un sort (non tour de magie) qui inflige des dégâts à un ennemi, tu augmentes Cursebound de +1 pour maudire la cible : elle subit des dégâts bonus égaux à 2 × rang du sort (2 au rang 1, 4 au rang 2) au début de son prochain tour !"
    },
    "Widen Spell": {
        "fr": "Sort étendu",
        "act": "[1] Façonnage",
        "desc": "Si ta prochaine action est de lancer un sort de zone (comme Souffle de feu / Breathe Fire), tu agrandis sa zone : +5 pieds au rayon d'une explosion, ou +5 pieds à un cône de 15 ft (passe à 20 ft !)."
    },
    "Lie to Me": {
        "fr": "Mens-moi",
        "act": "Passif",
        "desc": "Don d'historique Joueur : tu peux utiliser ton modificateur de Duperie (au lieu de Perception) pour détecter si quelqu'un te ment."
    },
    "Pilgrim's Token": {
        "fr": "Jeton de pèlerin",
        "act": "Passif",
        "desc": "Tant que tu portes ton talisman sacré, tu gagnes automatiquement toutes les égalités aux jets d'Initiative !"
    },
    "Ancestral Paragon": {
        "fr": "Parangon ancestral",
        "act": "Passif",
        "desc": "Don général niveau 3 : t'octroie un don d'ascendance supplémentaire de niveau 1 (ici Course gobeline / Goblin Scuttle)."
    },
    "Goblin Scuttle": {
        "fr": "Course gobeline",
        "act": "[R]",
        "desc": "Déclencheur : un allié termine une action de déplacement sur une case adjacente à toi. Tu peux immédiatement faire un Pas (Step) de 5 pieds en réaction (sans provoquer de Frappe réactive) !"
    },

    # === TRAQUEUR (RÔDEUR) ===
    "Hunt Prey": {
        "fr": "Chasser une proie",
        "act": "[1]",
        "desc": "Tu désignes une créature visible (ou dont tu suis la piste) comme ta Proie : +2 circonstance en Perception pour la Chercher et en Survie pour la Pister, tu ignores le malus du 2e facteur de portée, et tu actives ton Avantage de chasseur (Outwit) contre elle !"
    },
    "Hunter's Edge: Outwit": {
        "fr": "Avantage : Surpasser (Outwit)",
        "act": "Passif",
        "desc": "Contre ta Proie chassée, tu gagnes un bonus de circonstance de +2 en Duperie, Intimidation, Discrétion et pour Se souvenir (Recall Knowledge), AINSI QU'UN +1 circonstance à la CA !"
    },
    "Will Expertise": {
        "fr": "Expertise en Volonté",
        "act": "Passif",
        "desc": "Au niveau 3, ta maîtrise des jets de sauvegarde de Volonté passe au rang Expert."
    },
    "Treedweller Goblin": {
        "fr": "Gobelin arboricole",
        "act": "Passif",
        "desc": "Tu es parfaitement à l'aise dans la canopée : bonus de circonstance de +2 en Discrétion pour Te cacher et Te faufiler en forêt ou jungle, et +2 aux tests pour ne pas être repéré dans les arbres."
    },
    "Initiate Warden": {
        "fr": "Gardien initié",
        "act": "Passif",
        "desc": "Don de Rôdeur niveau 1 : t'accorde une réserve de 1 Point de Focalisation et un sort de gardien primal (ici Leurre distrayant / Distracting Decoy)."
    },
    "Very Sneaky": {
        "fr": "Très furtif",
        "act": "Passif",
        "desc": "Lorsque tu te Faufiles (Sneak), tu te déplaces de +5 pieds supplémentaires, et tu n'as plus besoin de finir ton mouvement à couvert ou dissimulé tant que tu termines dans un endroit où tu peux te cacher."
    },
    "Quick Coercion": {
        "fr": "Coercition rapide",
        "act": "Passif",
        "desc": "Don d'historique Garde de nuit : tu peux Contraindre une cible en seulement 1 round de conversation au lieu d'une minute entière."
    },
    "Experienced Tracker": {
        "fr": "Pisteur expérimenté",
        "act": "Passif",
        "desc": "Tu peux Pister à ta pleine Vitesse (avec -5 au test ; sans pénalité au rang Maître) au lieu de la demi-vitesse."
    },
    "Relentless Stalker": {
        "fr": "Traqueur implacable",
        "act": "[R]",
        "desc": "Déclencheur : ta Proie chassée adjacente s'éloigne de toi. Tu peux utiliser ta réaction pour Marcher (Stride) jusqu'à ta Vitesse en la suivant, tant que tu termines adjacent à elle."
    },
    "Incredible Initiative": {
        "fr": "Initiative incroyable",
        "act": "Passif",
        "desc": "Bonus de circonstance permanent de +2 à TOUS tes jets d'Initiative ! (Ton jet d'Initiative en Perception passe donc à +10 !)"
    },

    # === SORTS — DANCEGUERRE (BARDE) ===
    "Courageous Anthem": {
        "fr": "Hymne de courage",
        "act": "[1] Tour de magie (Composition)",
        "tag": "Émanation 60 ft • 1 round",
        "desc": "Ton sort phare gratuit à chaque tour ! Toi et tous tes alliés dans un rayon de 60 pieds (18 m) gagnez un bonus de statut de +1 aux jets d'attaque, aux jets de dégâts et aux sauvegardes contre la Peur !"
    },
    "Counter Performance": {
        "fr": "Contre-représentation",
        "act": "[R] 1 Pt Focus (Composition)",
        "tag": "Portée 60 ft",
        "desc": "Déclencheur : toi ou un allié à 60 pieds devez faire une sauvegarde contre un effet auditif ou visuel. Tu fais un test de Représentation (+11 !) et chaque allié concerné peut utiliser ton résultat à la place de son jet de sauvegarde !"
    },
    "Wash Your Luck": {
        "fr": "Laver sa malchance",
        "act": "[1] Tour de magie",
        "tag": "Portée personnel • 1 min",
        "desc": "Chasse la mauvaise fortune : la prochaine fois que tu devrais subir un effet de Malchance (Misfortune), tu l'annules en lançant normalement le dé (puis le sort se termine)."
    },
    "Guidance": {
        "fr": "Assistance",
        "act": "[1] Tour de magie",
        "tag": "Portée 30 ft • 1 round",
        "desc": "Accorde à un allié un bonus de statut de +1 sur son prochain jet d'attaque, de Perception, de sauvegarde ou de compétence avant la fin du tour. (La cible devient immunisée 1 heure.)"
    },
    "Daze": {
        "fr": "Hébétement",
        "act": "[2] Tour de magie (Rang 2)",
        "tag": "Portée 60 ft • Volonté basique",
        "desc": "Inflige 1d6 dégâts mentaux (non létaux) sur un jet de Volonté basique. En cas d'échec critique de la cible, elle est en plus Étourdie 1 (Stunned 1) !"
    },
    "Eat Fire": {
        "fr": "Manger le feu",
        "act": "[R] Tour de magie (Rang 2)",
        "tag": "Déclencheur : tu subis du Feu",
        "desc": "Tu avales une partie des flammes : tu gagnes une Résistance au feu de 5 contre l'effet déclencheur, puis tu peux cracher un nuage de fumée (action [1] au tour suivant, masque la vue dans un cube de 5 ft)."
    },
    "Message": {
        "fr": "Message",
        "act": "[1] Tour de magie",
        "tag": "Portée 120 ft",
        "desc": "Tu chuchotes un message discret entendu uniquement par la cible à 120 pieds (36 m), qui peut te répondre brièvement."
    },
    "Alarm": {
        "fr": "Alarme",
        "act": "10 min (Rang 1)",
        "tag": "Explosion 20 ft • 8 heures",
        "desc": "Protège un campement ou un couloir : t'alerte mentalement (ou par une cloche audible) dès qu'une créature de taille Petite ou plus pénètre dans la zone sans le mot de passe."
    },
    "Fear": {
        "fr": "Terreur",
        "act": "[2] Rang 1",
        "tag": "Portée 30 ft • Volonté",
        "desc": "L'un des meilleurs sorts de debuff du jeu ! Volonté — Succès : Effrayé 1 ; Échec : Effrayé 2 ; Échec critique : Effrayé 3 et En fuite 1 round. (-1/-2 à TOUS les jets et la CA de la cible !)"
    },
    "Kinetic Ram": {
        "fr": "Bélier cinétique",
        "act": "[1] à [3] Rang 1",
        "tag": "Portée 60 ft • Vigueur",
        "desc": "Force télékinétique qui repousse une créature (Vigueur) : 1 action = pousse de 10 ft ; 2 actions = 20 ft (ou 30 ft / chute sur échec critique) ; 3 actions = repousse en zone. Super pour casser un encerclement !"
    },
    "Biting Words": {
        "fr": "Mots mordants",
        "act": "[2] Rang 1",
        "tag": "Portée 30 ft • Attaque de sort",
        "desc": "Tu lances une insulte sonique tranchante (2d6 dégâts de son sur attaque de sort). Pendant la durée du sort (1 min), tu peux réutiliser 1 action [1] (jusqu'à 2 fois supplémentaires) pour relancer une nouvelle attaque d'insulte !"
    },
    "Feral Shades": {
        "fr": "Ombres féroces",
        "act": "[2] Rang 2",
        "tag": "Cône 30 ft • Réflexes basique",
        "desc": "Invoque une meute d'ombres griffues dans un cône de 30 pieds : inflige 3d6 dégâts tranchants (Réflexes basique) ; les cibles ayant échoué peuvent subir un malus/effroi selon l'ombre."
    },
    "Illusory Shroud": {
        "fr": "Linceul illusoire",
        "act": "[2] Rang 2",
        "tag": "Portée contact / zone • 10 min",
        "desc": "Enveloppe une créature ou une petite zone d'un voile illusoire qui masque sa présence, altère son apparence ou la rend difficile à repérer (test de Perception pour douter)."
    },

    # === SORTS — PYROCHAMAN (ORACLE) ===
    "Incendiary Aura": {
        "fr": "Aura incendiaire",
        "act": "[2] 1 Pt Focus (Révélation)",
        "tag": "Émanation 10 ft • 1 min",
        "desc": "Combo signature de Pyrochaman ! Tant que l'aura est active (10 ft autour de toi), TOUTE créature qui subit des dégâts de feu dans la zone s'enflamme et subit en plus 2d4 dégâts de feu persistants (+1 avec Burn It! = 2d4+1 !)."
    },
    "Illuminate": {
        "fr": "Illuminer / Lumière",
        "act": "[2] Tour de magie",
        "tag": "Portée 120 ft • Jusqu'aux prépas",
        "desc": "Crée un orbe lumineux (ou illumine un objet) diffusant une lumière vive sur 20 pieds et faible sur 20 pieds supplémentaires. Tu peux déplacer l'orbe."
    },
    "Detect Magic": {
        "fr": "Détection de la magie",
        "act": "[2] Tour de magie (Rang 2)",
        "tag": "Émanation 30 ft",
        "desc": "Détecte la présence d'auras magiques dans un rayon de 30 pieds (9 m) et indique le rang le plus élevé présent."
    },
    "Shield": {
        "fr": "Bouclier",
        "act": "[1] Tour de magie (Rang 2)",
        "tag": "Personnel • 1 round",
        "desc": "Te donne +1 circonstance à la CA pendant 1 round. Tu peux aussi utiliser la réaction Blocage de bouclier pour réduire des dégâts de 5 (Solidité 5), mais le sort ne peut plus être relancé pendant 10 minutes ensuite."
    },
    "Read Aura": {
        "fr": "Lire l'aura",
        "act": "1 min • Tour de magie",
        "tag": "Portée 30 ft",
        "desc": "Analyse un objet précis pendant 1 minute pour confirmer s'il est magique et identifier son type d'aura."
    },
    "Draw Moisture": {
        "fr": "Aspirer l'humidité",
        "act": "[2] Tour de magie",
        "tag": "Portée 30 ft",
        "desc": "Assèche instantanément un objet, un vêtement ou une petite surface (ou extrait une tasse d'eau potable de l'air/des objets humides)."
    },
    "Ignition": {
        "fr": "Ignition",
        "act": "[2] Tour de magie (Rang 2)",
        "tag": "Portée 30 ft • Attaque de sort",
        "desc": "Sort offensif principal à volonté ! Au niveau 3 (Rang 2) : 3d4+1 feu à distance (avec Burn It!), ou 3d6+1 feu en mêlée ! Sur un succès critique, double les dégâts + 2d4+1 dégâts de feu persistants !"
    },
    "Funeral Flames": {
        "fr": "Flammes funéraires",
        "act": "[2] Rang 1",
        "tag": "Portée 30 ft • Feu / Esprit",
        "desc": "Enflamme une cible de flammes rituelles sacrées (dégâts de feu + bonus contre les morts-vivants ; bénéficie de Burn It! pour +1 dégât)."
    },
    "Bless": {
        "fr": "Bénédiction",
        "act": "[2] Rang 1",
        "tag": "Émanation 15 ft • 1 min",
        "desc": "Toi et tes alliés dans l'émanation gagnez +1 statut aux jets d'attaque ! Action [1] Sustainer pour étendre le rayon de +10 pieds."
    },
    "Heal": {
        "fr": "Guérison",
        "act": "[1], [2] ou [3] Rang 1",
        "tag": "Soins • Vitalité",
        "desc": "Le meilleur sort de soin de PF2e ! [1] toucher : 1d8 PV ; [2] 30 ft : 1d8+8 PV (le plus rentable !) ; [3] émanation 30 ft : 1d8 PV à tous les vivants (et dégâts aux morts-vivants). En sort signature Rang 2 : 2d8+16 PV !"
    },
    "Sky Sight": {
        "fr": "Vision céleste",
        "act": "[2] Rang 1",
        "tag": "Personnel / Divination",
        "desc": "Tu élèves brièvement ta perception vers le ciel pour observer les environs d'en haut, repérer des ennemis cachés ou anticiper une embuscade."
    },
    "Breathe Fire": {
        "fr": "Souffle de feu",
        "act": "[2] Rang 1",
        "tag": "Cône 15 ft • Réflexes basique",
        "desc": "Ex-Mains brûlantes : cône de flammes de 15 pieds (20 pieds avec Sort étendu !) infligeant 2d6+1 dégâts de feu (avec Burn It!). Parfait en combo avec Aura incendiaire !"
    },
    "Blazing Armory": {
        "fr": "Armurerie ardente",
        "act": "[2] Rang 2",
        "tag": "Portée 30 ft • 1 min",
        "desc": "Fait apparaître une arme de feu pur dans les mains d'un allié (ou les tiennes) : l'arme est +1 frappe et inflige des dégâts de feu !"
    },
    "Fear the Sun": {
        "fr": "Craindre le soleil",
        "act": "[2] Rang 2",
        "tag": "Portée 30 ft • Vigueur",
        "desc": "Maudit une cible d'une sensibilité brûlante à la lumière vive : en lumière vive elle est Éblouie (Dazzled) et peut subir des brûlures solaires."
    },
    "Status": {
        "fr": "État",
        "act": "[2] Rang 2",
        "tag": "Contact • 1 jour",
        "desc": "Tu connais en permanence la direction, la distance, les PV approximatifs et les conditions qui affectent un allié pendant toute la journée."
    },
    "Blazing Bolt": {
        "fr": "Éclair ardent",
        "act": "[1], [2] ou [3] Rang 2",
        "tag": "Portée 60 ft • Attaque de sort",
        "desc": "Sort de burst de feu ultra-flexible ! 1 action = 1 rayon (2d6+1 feu) ; 2 actions = 1 ou 2 rayons sur des cibles différentes (4d6+1 feu chacun !) ; 3 actions = jusqu'à 3 rayons (4d6+1 feu chacun, le MAP ne s'applique qu'après tous les rayons !)."
    },

    # === SORTS — TRAQUEUR (RÔDEUR) ===
    "Distracting Decoy": {
        "fr": "Leurre distrayant",
        "act": "[1] 1 Pt Focus (Gardien)",
        "tag": "Portée 30 ft • Illusion",
        "desc": "Tu crées un double illusoire sonore/visuel pour détourner l'attention de ta Proie, faciliter ta Discrétion ou ouvrir une brèche tactique à tes alliés."
    },

    # === ÉQUIPEMENT ===
    "Half Plate": {
        "fr": "Demi-plate",
        "desc": "Armure lourde : +5 objet à la CA, Cap Dex +1, Encombrement 3, Rempart (Bulwark : +3 aux Réflexes contre les dégâts)."
    },
    "Breastplate": {
        "fr": "Cuirasse",
        "desc": "Armure intermédiaire : +4 objet à la CA, Cap Dex +1, Encombrement 2."
    },
    "Leather Armor": {
        "fr": "Armure de cuir",
        "desc": "Armure légère : +1 objet à la CA, Cap Dex +4, Encombrement 1."
    },
    "Studded Leather Armor": {
        "fr": "Armure de cuir clouté",
        "desc": "Armure légère : +2 objet à la CA, Cap Dex +3, Encombrement 1."
    },
    "Hide": {
        "fr": "Armure de peaux",
        "desc": "Armure intermédiaire : +3 objet à la CA, Cap Dex +2, Encombrement 2."
    },
    "Steel Shield": {
        "fr": "Bouclier en acier",
        "desc": "Action Lever un bouclier [1] → +2 circonstance à la CA. Solidité 5, 20 PV, Seuil de rupture (SR) 10."
    },
    "Wooden Shield": {
        "fr": "Bouclier en bois",
        "desc": "Action Lever un bouclier [1] → +2 circonstance à la CA. Solidité 3, 12 PV, Seuil de rupture (SR) 6."
    },
    "Artisan's Toolkit": {
        "fr": "Outils d'artisan",
        "desc": "Indispensable pour utiliser Artisanat (Réparer un bouclier, fabriquer des objets ou travailler tes runes)."
    },
    "Backpack": {"fr": "Sac à dos", "desc": "Contient jusqu'à 4 d'Encombrement (les 2 premiers ne comptent pas dans ta limite)."},
    "Bedroll": {"fr": "Sac de couchage", "desc": "Équipement de bivouac standard pour le repos de nuit."},
    "Chalk": {"fr": "Craie", "desc": "Utile pour marquer un chemin dans un donjon ou dessiner un symbole rapide."},
    "Flint and Steel": {"fr": "Silex et amadou", "desc": "Permet d'allumer un feu de camp ou une torche."},
    "Rope": {"fr": "Corde (15 m)", "desc": "Corde de 50 pieds (15 m) pour escalader, attacher ou sécuriser un passage."},
    "Rations": {"fr": "Rations (semaines)", "desc": "Provisions séchées de voyage."},
    "Torch": {"fr": "Torche", "desc": "Brûle 1 heure (lumière vive 20 ft, faible 20 ft). Utile pour tes alliés sans Darkvision."},
    "Waterskin": {"fr": "Gourde", "desc": "Contient l'eau nécessaire pour une journée d'aventure."},
    "Soap": {"fr": "Savon", "desc": "Utile pour se nettoyer… ou rendre un sol légèrement glissant."}
}

# ---------------------------------------------------------------------------
# LES 6 GOBELINS NIVEAU 3
# ---------------------------------------------------------------------------
CHARACTERS = [
    {
        "file": "fiche-berserker.html",
        "accent": "#ef4444",
        "accentSoft": "rgba(239,68,68,0.16)",
        "accentBorder": "rgba(239,68,68,0.55)",
        "role": "Striker Mêlée • Tank Fureur",
        "tagline": "Un petit gobelin en demi-plate maniant une lame de géant : énorme réserve de PV et dégâts colossaux en Rage.",
        "name": "Berserker", "cls": "Barbare", "L": 3, "anc": "Gobelin", "her": "Hungerseed", "bg": "Cook", "align": "N", "size": "Petite",
        "ancHP": 6, "clsHP": 12, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "",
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
            {"n": "Dogslicer (taille Grande)", "rank": 2, "pot": 0, "die": "d6", "t": "tranchants", "ab": "str", "dm": 4, "agile": True, "giant": True, "traits": "Agile, Backstabber (+1), Finesse, Goblin • Arme Grande (Clumsy 1)"},
            {"n": "Hatchet", "rank": 2, "pot": 0, "die": "d6", "t": "tranchants", "ab": "str", "dm": 4, "agile": True, "giant": False, "traits": "Agile, Sweep, Lancer 10 ft"}
        ],
        "specialMode": "rage",
        "note": "Utilise le bouton « Mode Rage » ci-dessous pour appliquer instantanément tes bonus de Rage (+6 dégâts avec le Dogslicer de taille Grande, +5 PV temp, +10 ft de Vitesse avec Foulées furieuses). Rappel : tenir ton Dogslicer de taille Grande applique Maladroit 1 (-1 CA / -1 Réf).",
        "tactics": [
            "Début du combat : utilise Sang chaud [F] pour entrer en Rage gratuitement dès l'Initiative !",
            "Tour d'engagement : Charge soudaine [2] (double déplacement + Frappe) puis une 2e attaque [1] (MAP -4 seulement grâce à Agile) ou Empoigner/Croc-en-jambe avec Lutteur de titans !",
            "Hors de ton tour : garde ta réaction pour Aucune échappatoire [R] si un ennemi tente de fuir."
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
        "tagline": "Précision de Guerrier (+11 dès le niveau 3 !), épée à deux mains colossale et mâchoires d'acier pour croquer quiconque approche.",
        "name": "Croqueacier", "cls": "Guerrier", "L": 3, "anc": "Gobelin", "her": "Razortooth Goblin", "bg": "Gladiator", "align": "N", "size": "Petite",
        "ancHP": 6, "clsHP": 10, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "",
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
            {"n": "Greatsword", "rank": 4, "pot": 0, "die": "d12", "t": "tranchants (ou perforants)", "ab": "str", "dm": 4, "agile": False, "traits": "Versatile P • 2 mains • Vicious Swing = 2d12+4"},
            {"n": "Jaws", "rank": 4, "pot": 0, "die": "d8", "t": "contondants, perforants ou tranchants (au choix)", "ab": "str", "dm": 4, "agile": False, "traits": "Finesse, Mains nues, Affûteur de crocs (d8)"}
        ],
        "specialMode": "fighter",
        "note": "Rappel équipement : Blocage au bouclier (Shield Block) est un don de classe gratuit du Guerrier, mais tu combats actuellement à l'Épée à deux mains (sans bouclier dans l'équipement).",
        "tactics": [
            "Ton +11 à l'attaque (Expert !) te donne +10 % de critiques par rapport aux autres classes : place-toi en tenaille (Off-Guard) pour maximiser les coups critiques !",
            "Contre un ennemi résistant (ou s'il te reste 2 actions) : Frappe vicieuse [2] à l'Épée à deux mains (2d12+4 !) ou Fente [1] pour frapper à 10 pieds sans provoquer de réaction.",
            "Garde TOUJOURS ta réaction pour Frappe réactive [R] : une attaque supplémentaire à +11 sans aucun malus de MAP !"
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
        "tagline": "Le chef d'orchestre de la bande : +1 attaque/dégâts à toute l'équipe chaque tour, Terreur sur les boss et tours de farceur gobelin.",
        "name": "Danceguerre", "cls": "Barde", "L": 3, "anc": "Gobelin", "her": "Unbreakable Goblin", "bg": "Courier", "align": "N", "size": "Petite",
        "ancHP": 6, "clsHP": 8, "hpPerLvl": 0, "hpFlat": 4, "speed": 25, "res": "",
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
            {"n": "Bow Staff (à distance)", "rank": 2, "pot": 0, "die": "d6", "t": "perforants", "ab": "dex", "dm": 0, "agile": False, "traits": "Portée 60 ft, Deadly d8, Combination (Bâton 1d6 cont. en mêlée)"}
        ],
        "casters": [{
            "n": "Barde", "trad": "occult", "ab": "cha", "rank": 2, "type": "Spontanés", "perDay": [5, 3, 2],
            "known": [
                ["Wash Your Luck", "Guidance", "Daze", "Eat Fire", "Message"],
                ["Alarm", "Fear", "Kinetic Ram", "Biting Words"],
                ["Feral Shades", "Illusory Shroud"]
            ]
        }],
        "focus": {"spells": ["Courageous Anthem", "Counter Performance"], "ab": "cha", "rank": 2, "note": "Hymne de courage (Courageous Anthem) est un tour de magie de composition : il ne coûte AUCUN Point de Focalisation !"},
        "specialMode": "bard",
        "note": "Grâce à Gobelin incassable, tu possèdes +4 PV bonus (37 PV max) et tous tes jets de sauvegarde sont Expert (+4) dès le niveau 3 grâce à Perspicacité avisée (Vigueur) !",
        "tactics": [
            "Action [1] presque obligatoire chaque tour : Hymne de courage (Courageous Anthem) → +1 attaque & +1 dégâts à TOUS les 6 gobelins !",
            "Actions [2] restantes : lance Terreur (Fear) pour affaiblir un boss, Mots mordants (Biting Words) pour attaquer à distance, ou Ombres féroces en cône !",
            "Garde ta réaction [R] pour Contre-représentation (avec Représentation +11 !) ou Manger le feu si une attaque de feu te vise."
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
        "tagline": "Maître de la forge et des runes gravées (Artisanat +11 !), il renforce l'équipement de la bande et déclenche ses runes au moment critique.",
        "name": "Forgelame", "cls": "Runesmith", "L": 3, "anc": "Gobelin", "her": "Irongut Goblin", "bg": "Bandit", "align": "N", "size": "Petite",
        "ancHP": 6, "clsHP": 8, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "",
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
            {"n": "Warhammer", "rank": 2, "pot": 0, "die": "d8", "t": "contondants", "ab": "str", "dm": 1, "agile": False, "traits": "Shove • Arme de forge (1 main)"}
        ],
        "specialMode": "runesmith",
        "shieldStats": {"name": "Bouclier en acier", "hardness": 5, "hpMax": 20, "bt": 10},
        "note": "Le JSON d'origine ne listait pas les runes choisies pour ton Répertoire runique : un onglet dédié « Runes & Répertoire » te permet de les saisir et suivre tes runes gravées (sauvegardées dans ton navigateur).",
        "tactics": [
            "Avant le combat : grave tes runes passives sur les armes de Croqueacier / Berserker ou sur ton propre Bouclier en acier.",
            "En combat : utilise Tracer des runes [1]/[2] pour marquer un ennemi ou un objet, puis Invoquer une rune [1] (DD 19 !) pour déclencher l'effet explosif.",
            "Défense : utilise Frappe fortifiante / Lever un bouclier (+2 CA → CA 22) + Blocage au bouclier [R] (Solidité 5), puis Réparation rapide (1 min) après le combat !"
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
        "tagline": "Pyromancien gobelin béni (et maudit) par les flammes : dégâts de feu amplifiés par Brûle tout !, Aura incendiaire et Guérison d'urgence.",
        "name": "Pyrochaman", "cls": "Oracle", "L": 3, "anc": "Gobelin", "her": "Charhide Goblin", "bg": "Gambler", "align": "N", "size": "Petite",
        "ancHP": 6, "clsHP": 8, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "Feu 1 (Peau-brûlée)",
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
            {"n": "Staff", "rank": 2, "pot": 0, "die": "d4", "t": "contondants", "ab": "str", "dm": 0, "agile": False, "traits": "Two-Hand d8 • Secours mêlée (préférer Ignition)"}
        ],
        "casters": [{
            "n": "Oracle", "trad": "divine", "ab": "cha", "rank": 2, "type": "Spontanés", "perDay": [5, 4, 3],
            "known": [
                ["Illuminate", "Detect Magic", "Shield", "Read Aura", "Draw Moisture", "Ignition"],
                ["Funeral Flames", "Bless", "Heal", "Sky Sight", "Breathe Fire"],
                ["Blazing Armory", "Fear the Sun", "Status", "Blazing Bolt"]
            ]
        }],
        "focus": {"spells": ["Incendiary Aura"], "ab": "cha", "rank": 2, "note": "Synergie : Aura incendiaire + Souffle de feu / Éclair ardent + Brûle tout ! = +1 aux dégâts de feu et 2d4+1 feu persistant !"},
        "specialMode": "oracle",
        "note": "Rappel Brûle tout ! (Burn It!) : ajoute +1 aux dégâts de feu de tes sorts (rang 1-2) et +1 aux dégâts de feu persistants ! Tu gagnes aussi les égalités d'Initiative (Jeton de pèlerin).",
        "tactics": [
            "Combo explosif : lance Éclair ardent (Blazing Bolt [2] ou [3]) ou Souffle de feu (+ Sort étendu [1] → cône de 20 ft), puis déclenche Annoncer le mal [F] pour des dégâts bonus !",
            "Garde toujours au moins 1 emplacement de sort pour Guérison [2] (1d8+8 PV à 30 ft, ou 2d8+16 au rang 2 si sort signature !).",
            "Pense à ton tour de magie Bouclier [1] (+1 CA → 18) et à Course gobeline [R] pour te repositionner gratuitement quand un allié te rejoint !"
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
        "tagline": "Toujours premier à agir (+10 Initiative !), il marque sa Proie pour gagner +1 CA et +2 aux ruses, puis tranche à l'Épée bâtarde.",
        "name": "Traqueur", "cls": "Rôdeur", "L": 3, "anc": "Gobelin", "her": "Treedweller Goblin", "bg": "Night Watch", "align": "N", "size": "Petite",
        "ancHP": 6, "clsHP": 10, "hpPerLvl": 0, "hpFlat": 0, "speed": 25, "res": "",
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
            {"n": "Bastard Sword (1 main + bouclier)", "rank": 2, "pot": 0, "die": "d8", "t": "tranchants", "ab": "str", "dm": 4, "agile": False, "traits": "Two-Hand d12 • Utilisable avec Bouclier en bois"},
            {"n": "Bastard Sword (2 mains)", "rank": 2, "pot": 0, "die": "d12", "t": "tranchants", "ab": "str", "dm": 4, "agile": False, "traits": "Two-Hand d12 • Dégâts maximum sans bouclier"}
        ],
        "casters": [],
        "focus": {"spells": ["Distracting Decoy"], "ab": "wis", "rank": 2, "note": "Sort de gardien (Gardien initié) : crée un leurre illusoire pour distraire et prendre l'avantage sur ta Proie."},
        "specialMode": "ranger",
        "shieldStats": {"name": "Bouclier en bois", "hardness": 3, "hpMax": 12, "bt": 6},
        "initBonus": 2,
        "note": "Initiative incroyable : ajoute +2 circonstance à tous tes jets d'Initiative (soit +10 en Perception !). Utilise le bouton « Proie chassée (Outwit) » pour afficher tes bonus (+1 CA, +2 Discrétion/Intimidation/Duperie/Se souvenir).",
        "tactics": [
            "Tour 1 : tu agis souvent en premier (+10 Initiative !). Chasser une proie [1] sur la cible prioritaire → tu gagnes immédiatement +1 CA et +2 Intimidation/Discrétion/Recall Knowledge contre elle !",
            "Enchaîne avec Démoraliser [1] (+8 contre ta Proie !) ou Leurre distrayant [1], puis Frappe à l'Épée bâtarde (1d8+4 + Lever bouclier [1] → CA 23 contre ta Proie !).",
            "Garde ta réaction pour Traqueur implacable [R] : si ta Proie tente de reculer, tu la suis gratuitement !"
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

TEAM_LINKS = [(c["name"], c["cls"], c["file"], c["accent"]) for c in CHARACTERS]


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
  const AB = {str:"Force",dex:"Dextérité",con:"Constitution",int:"Intelligence",wis:"Sagesse",cha:"Charisme"};
  const RK = {0:"Non formé",2:"Qualifié",4:"Expert",6:"Maître",8:"Légendaire"};
  const TR = {arcane:"Arcanique",primal:"Primordiale",divine:"Divine",occult:"Occulte"};
  const SK = [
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
  const QUICK_CONDS = [
    "Pris par surprise", "Effrayé 1", "Effrayé 2",
    "À terre", "Maladroit 1", "Affaibli 1",
    "Empoigné", "Ralenti 1", "Dégâts persistants", "Invisible / Caché"
  ];

  const MOD = s => Math.floor((s - 10) / 2);
  const sg = n => (n < 0 ? "−" : "+") + Math.abs(n);
  const L = D.L;
  const m = k => MOD(D.ab[k]);
  const P = r => (r ? L + r : 0);
  const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const baseKey = en => en.replace(/ \(.*\)$/,"");
  const aonUrl = en => "https://2e.aonprd.com/Search.aspx?q=" + encodeURIComponent(baseKey(en));
  const feetToMeters = ft => String((ft * 3) / 10).replace(".", ",");

  const STORAGE_KEY = "pf2e-fiche-" + D.name;
  const THEME_KEY = "pf2e-theme";
  let S = {};
  try { S = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch(e) { S = {}; }
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); } catch(e) {} };
  const val = (k, def) => (k in S ? S[k] : def);
  const getTheme = () => {
    try { const t = localStorage.getItem(THEME_KEY); if (t === "dark" || t === "light") return t; } catch(e) {}
    return "light";
  };
  const applyTheme = mode => {
    const clean = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", clean);
    try { localStorage.setItem(THEME_KEY, clean); } catch(e) {}
    return clean;
  };
  applyTheme(getTheme());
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
        notes.push("Arme Grande : Maladroit 1 (-1 CA, -1 Réf)");
      }
      if (val("m_rage", false)) {
        speedMod += 10;
        dmgBonusGiant += 6;
        dmgBonusOther += 2;
        notes.push("Rage active : +6 dégâts arme Grande (+2 autre), +10 ft Vitesse (Foulées furieuses), +5 PV temp");
      } else {
        speedMod += 5;
        notes.push("Foulées furieuses : +5 ft Vitesse (+10 ft en Rage)");
      }
    }
    if (D.ac.shield && val("m_shield", false)) {
      acMod += D.ac.shield;
      notes.push("Bouclier levé : +" + D.ac.shield + " CA (Blocage prêt)");
    }
    if (D.specialMode === "ranger" && val("m_prey", false)) {
      acMod += 1;
      notes.push("Vs Proie chassée (Outwit) : +1 CA, +2 Discrétion/Intimidation/Duperie/Se souvenir");
    }
    if (D.specialMode === "oracle") {
      const cb = Number(val("m_curse", 0));
      if (cb > 0) notes.push("Cursebound " + cb + " : Flammes dévorantes actives (Refocalise 10 min pour réduire de 1)");
      if (val("m_shield_spell", false)) {
        acMod += 1;
        notes.push("Sort Bouclier actif : +1 CA (Solidité 5)");
      }
    }
    if (D.specialMode === "bard" && val("m_anthem", false)) {
      notes.push("Hymne de courage actif : +1 statut attaque, dégâts & saves vs Peur (toute l'équipe !)");
    }
    return { acMod, speedMod, dmgBonusGiant, dmgBonusOther, notes };
  }

  function renderEntryCard(enName, metaText) {
    const k = baseKey(enName);
    const sfx = enName.slice(k.length);
    const info = G[enName] || G[k] || {};
    const titleFr = info.fr ? info.fr : k;
    const showEn = info.fr && info.fr.toLowerCase() !== k.toLowerCase();
    const actHtml = info.act ? `<span class="act-tag">${esc(info.act)}</span>` : "";
    const tagHtml = info.tag ? `<span class="pill">${esc(info.tag)}</span>` : "";
    const metaHtml = metaText ? `<span class="pill">${esc(metaText)}</span>` : "";
    return `
      <article class="entry-card">
        <div class="entry-head">
          <div>
            <span class="entry-title">${esc(titleFr)}${esc(sfx)}</span>
            ${showEn ? `<span class="entry-en"> (${esc(k)})</span>` : ""}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center">
            ${actHtml}${tagHtml}${metaHtml}
            <a class="aon-link" href="${aonUrl(enName)}" target="_blank" rel="noopener">${T("Archives of Nethys", "AoN")} ↗</a>
          </div>
        </div>
        ${info.desc ? `<p class="entry-desc">${esc(info.desc)}</p>` : ""}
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
              🔥 Mode Rage : ${rOn ? "ACTIF (+6 dég. / +10 ft)" : "Inactif"}
            </button>
            <button type="button" class="btn ${gOn ? "btn-gold" : ""}" data-toggle="m_giant">
              🗡 Arme Grande tenue (Clumsy 1) : ${gOn ? "OUI (-1 CA)" : "NON"}
            </button>
            ${rOn ? `<button type="button" class="btn btn-xs" id="applyRageThp">+5 PV temp</button>` : ""}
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
              🎯 Proie chassée (Outwit) : ${pOn ? "ACTIVE (+1 CA / +2 ruses)" : "Inactive"}
            </button>
            <button type="button" class="btn ${shOn ? "btn-gold" : ""}" data-toggle="m_shield">
              🛡 Bouclier en bois levé : ${shOn ? "OUI (+2 CA)" : "NON"}
            </button>
          </div>
          <div class="stat-sub">${mods.notes.length ? mods.notes.map(esc).join(" • ") : "Clique pour appliquer Outwit ou Lever le bouclier en direct."}</div>
        </div>`;
    }
    if (D.specialMode === "runesmith") {
      const shOn = Boolean(val("m_shield", false));
      const shHp = val("shield_hp", D.shieldStats.hpMax);
      return `
        <div class="mode-bar ${shOn ? "mode-active" : ""}">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">
            <button type="button" class="btn ${shOn ? "btn-accent" : ""}" data-toggle="m_shield">
              🛡 Bouclier en acier levé : ${shOn ? "OUI (+2 CA)" : "NON"}
            </button>
            <span class="stat-sub">PV Bouclier : <input type="number" data-k="shield_hp" value="${esc(shHp)}" min="0" max="${D.shieldStats.hpMax}" style="width:3.8em"> / ${D.shieldStats.hpMax} (Solidité ${D.shieldStats.hardness}, SR ${D.shieldStats.bt})</span>
          </div>
          <div class="stat-sub">DD Runes (Int) : <strong style="color:var(--ink-strong)">${classDc}</strong> • Artisanat : <strong style="color:var(--ink-strong)">${sg(P(D.r.crafting)+m("int"))}</strong></div>
        </div>`;
    }
    if (D.specialMode === "oracle") {
      const cb = Number(val("m_curse", 0));
      const shOn = Boolean(val("m_shield_spell", false));
      return `
        <div class="mode-bar ${(cb > 0 || shOn) ? "mode-active" : ""}">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">
            <span class="stat-lbl" style="color:var(--gold-bright)">🔥 Malédiction (Cursebound) :</span>
            <div class="pips">
              ${[0,1,2,3].map(n => `<button type="button" class="pip danger ${cb === n ? "on" : ""}" data-set="m_curse" data-val="${n}" title="Stade Cursebound ${n}">${n}</button>`).join("")}
            </div>
            <button type="button" class="btn ${shOn ? "btn-gold" : ""}" data-toggle="m_shield_spell">
              ✨ Sort Bouclier [1] : ${shOn ? "ACTIF (+1 CA)" : "Inactif"}
            </button>
          </div>
          <div class="stat-sub">${mods.notes.length ? mods.notes.map(esc).join(" • ") : "Brûle tout ! actif (+1 feu / +1 feu persistant)."}</div>
        </div>`;
    }
    if (D.specialMode === "bard") {
      const aOn = Boolean(val("m_anthem", false));
      return `
        <div class="mode-bar ${aOn ? "mode-active" : ""}">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
            <button type="button" class="btn ${aOn ? "btn-accent" : ""}" data-toggle="m_anthem">
              🎵 Hymne de courage [1] : ${aOn ? "ACTIF (+1 att. / +1 dég. équipe)" : "Inactif"}
            </button>
          </div>
          <div class="stat-sub">${mods.notes.length ? mods.notes.map(esc).join(" • ") : "Tour de magie de composition gratuit (60 ft) — aucun Point de Focalisation requis !"}</div>
        </div>`;
    }
    return "";
  }

  function renderCombatTab(mods) {
    const anthemAtk = (D.specialMode === "bard" && val("m_anthem", false)) ? 1 : 0;
    const anthemDmg = anthemAtk;
    const clumsyAtk = (D.specialMode === "rage" && val("m_giant", true)) ? -1 : 0;

    const weaponsRows = D.weapons.map(w => {
      const baseAtk = P(w.rank) + m(w.ab) + (w.pot || 0) + anthemAtk + (w.ab === "dex" ? clumsyAtk : 0);
      const step = w.agile ? 4 : 5;
      const rageDmg = (D.specialMode === "rage" && val("m_rage", false)) ? (w.giant ? mods.dmgBonusGiant : mods.dmgBonusOther) : 0;
      const totDm = (w.dm || 0) + rageDmg + anthemDmg;
      const info = G[baseKey(w.n)] || {};
      const titleFr = info.fr ? `${info.fr}${w.n.slice(baseKey(w.n).length)}` : w.n;
      const traitBadges = (info.traits || []).map(tr => `<span class="trait-tag ref-clickable" data-ref="${esc(tr)}" title="Cliquer pour la règle du trait">${esc(tr)}</span>`).join(" ");
      return `
        <tr>
          <td>
            <div style="font-weight:700;color:var(--ink-strong)">${w.pot ? "+" + w.pot + " " : ""}${esc(titleFr)} <span class="entry-en">(${esc(baseKey(w.n))})</span></div>
            ${traitBadges ? `<div style="margin:3px 0 2px;display:flex;flex-wrap:wrap;gap:4px">${traitBadges}</div>` : ""}
            <div class="stat-sub">${esc(w.traits || info.desc || "")}</div>
          </td>
          <td class="num">
            <div class="map-pills">
              <span class="map-pill map-1" title="1re attaque">${sg(baseAtk)}</span>
              <span class="map-pill map-2" title="2e attaque (${w.agile ? "Agile -4" : "-5"})">${sg(baseAtk - step)}</span>
              <span class="map-pill map-3" title="3e attaque (${w.agile ? "Agile -8" : "-10"})">${sg(baseAtk - step * 2)}</span>
            </div>
          </td>
          <td class="num" style="color:var(--gold-bright)">
            ${esc(w.die)}${totDm ? sg(totDm) : ""} <span style="font-weight:500;color:var(--ink-soft)">${esc(w.t)}</span>
            ${rageDmg ? `<div class="stat-sub" style="color:var(--danger)">incl. +${rageDmg} Rage</div>` : ""}
          </td>
        </tr>`;
    }).join("");

    const saves = [
      ["fort", "con", "Vigueur", 0],
      ["ref", "dex", "Réflexes", (D.specialMode === "rage" && val("m_giant", true)) ? -1 : 0],
      ["will", "wis", "Volonté", 0]
    ];

    return `
      <div class="card">
        <h2 class="sec-title"><span>⚔ ${T("Attaques &amp; Malus d'attaques multiples pré-calculé", "Attaques &amp; MAP")}</span><span class="stat-sub">1re / 2e / 3e attaque</span></h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Arme &amp; Traits</th><th class="num">${T("Bonus d'attaque (1re / 2e / 3e)", "Attaque (MAP)")}</th><th class="num">Dégâts</th></tr></thead>
            <tbody>${weaponsRows}</tbody>
          </table>
        </div>
        ${D.note ? `<div class="note-banner">💡 ${esc(D.note)}</div>` : ""}
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="sec-title"><span>📊 Caractéristiques</span></h2>
          <div class="grid-6 ${getLabelMode() === "abbr" ? "is-abbr" : ""}">
            ${Object.keys(AB).map(k => `
              <div class="mini-box ref-clickable" data-ref="${k}" title="Cliquer pour la règle de ${AB[k]}">
                <div class="k">${T(AB[k], AB[k].slice(0,3))} ⓘ</div>
                <div class="v">${sg(m(k))}</div>
                <div class="s">${T("Score " + D.ab[k], String(D.ab[k]))}</div>
              </div>`).join("")}
          </div>
        </div>
        <div class="card">
          <h2 class="sec-title"><span>🛡 Jets de sauvegarde</span></h2>
          <div class="grid-3">
            ${saves.map(([k, a, label, mod]) => {
              const tot = P(D.r[k]) + m(a) + mod;
              const shortLbl = k === "fort" ? "Vig" : (k === "ref" ? "Réf" : "Vol");
              return `
                <div class="mini-box ref-clickable" data-ref="${k}" title="Cliquer pour la règle de ${label}">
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
    if (!tacticsOpen) {
      return `
        <div class="card tactics-gate" style="text-align:center;padding:28px 20px;border-color:var(--gold-border)">
          <div style="font-size:2rem;line-height:1;margin-bottom:10px">🔒</div>
          <h2 class="sec-title" style="justify-content:center;border:none;margin-bottom:6px"><span>Confirmation d'ouverture — Boucle de tour conseillée</span></h2>
          <p class="stat-sub" style="max-width:520px;margin:0 auto 18px;font-size:13px;color:var(--ink-soft)">
            Cet onglet contient des conseils tactiques et une boucle de tour recommandée (3 actions) pour jouer <strong>${esc(D.name)}</strong>.
            Veux-tu confirmer l'ouverture de cette aide ?
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
            <button type="button" class="btn btn-gold" id="unlockTacticsBtn">✓ Oui, afficher la boucle de tour</button>
            <button type="button" class="btn" id="cancelTacticsBtn">← Non, retour au Combat</button>
          </div>
        </div>`;
    }
    return `
      <div class="card">
        <h2 class="sec-title">
          <span>🧭 Boucle de tour conseillée (3 actions)</span>
          <button type="button" class="btn btn-xs no-print" id="lockTacticsBtn">🔒 Masquer à nouveau</button>
        </h2>
        <ul class="tactic-list">${D.tactics.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`;
  }

  function renderMagicOrRunesTab() {
    if (isRunesmith) {
      const runeKnown = val("runes_known", "Exemples à compléter selon ton choix de playtest :\n• Rune offensive (dégâts feu / foudre / entrave)\n• Rune défensive (bouclier / résistance)\n• Rune utilitaire (lumière / alarme)");
      const runeActive = val("runes_active", "Arme de Croqueacier : ...\nMon bouclier en acier : ...\nEnnemi marqué : ...");
      return `
        <div class="card">
          <h2 class="sec-title"><span>ᚱ Magie Runique (Runesmith)</span><span class="pill pill-gold">DD Runes : ${classDc} (Int)</span></h2>
          <div class="grid-2" style="margin-bottom:14px">
            ${renderEntryCard("Trace Runes", "Action clé")}
            ${renderEntryCard("Invoke Rune", "Déclenchement")}
          </div>
          <div class="grid-2">
            <div>
              <label class="stat-lbl" style="display:block;margin-bottom:6px">Mon Répertoire Runique (runes connues)</label>
              <textarea data-k="runes_known" style="min-height:130px">${esc(runeKnown)}</textarea>
            </div>
            <div>
              <label class="stat-lbl" style="display:block;margin-bottom:6px">Runes actuellement gravées (sur alliés / objets / ennemis)</label>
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
      out += `
        <div class="card">
          <h2 class="sec-title">
            <span>🔮 Sorts focalisés &amp; Compositions</span>
            <span class="pill pill-gold">Attaque ${sg(fa)} • DD ${10 + fa}</span>
          </h2>
          <div class="slot-row">
            <label class="slot-chk">
              <input type="checkbox" data-k="focus_used" ${focusUsed ? "checked" : ""}>
              <span>Point de Focalisation dépensé (1 / 1 — Refocalise 10 min pour recharger)</span>
            </label>
          </div>
          ${D.focus.note ? `<div class="note-banner" style="margin:0 0 12px">✨ ${esc(D.focus.note)}</div>` : ""}
          <div class="grid-2">${D.focus.spells.map(sp => renderEntryCard(sp)).join("")}</div>
        </div>`;
    }

    (D.casters || []).forEach((c, ci) => {
      const atk = P(c.rank) + m(c.ab);
      out += `
        <div class="card">
          <h2 class="sec-title">
            <span>✨ Sorts de ${esc(c.n)} (${TR[c.trad]}, ${c.type})</span>
            <span class="pill pill-gold">Attaque ${sg(atk)} • DD ${10 + atk}</span>
          </h2>`;
      c.known.forEach((list, rankIdx) => {
        const label = rankIdx === 0 ? "Tours de magie (à volonté • montés Rang 2 au niv. 3)" : `Sorts de Rang ${rankIdx}`;
        let slotsHtml = "";
        if (rankIdx > 0) {
          slotsHtml = `<div class="slot-row"><span class="stat-sub">Emplacements utilisés (${c.perDay[rankIdx]}/jour) :</span>` +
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
            <strong class="ref-link" data-ref="${key}" style="color:${rank ? "var(--ink-strong)" : "var(--mute)"}" title="Cliquer pour la règle de ${label}">${label} ⓘ</strong>
            <span class="entry-en ref-link" data-ref="${ab}" title="Caractéristique liée"> (${T(AB[ab], AB[ab].slice(0,3))})</span>
            <div class="stat-sub">${hint}</div>
          </td>
          <td><span class="rk rk-${rank}">${RK[rank]}</span></td>
          <td class="num" style="color:${rank >= 4 ? "var(--rk4-fg)" : (rank ? "var(--rk2-fg)" : "var(--mute)")}">
            ${sg(bonus)}${modNote ? `<div class="stat-sub" style="color:var(--ok)">${modNote}</div>` : ""}
          </td>
        </tr>`);
    });

    D.lores.forEach(([ln, lr]) => {
      if (skillQuery && !("connaissances " + ln).toLowerCase().includes(skillQuery.toLowerCase())) return;
      const bonus = P(lr) + m("int");
      rows.push(`
        <tr>
          <td><strong style="color:var(--ink-strong)">Connaissances : ${esc(ln)}</strong> <span class="entry-en ref-link" data-ref="int">(${T("Intelligence", "Int")})</span><div class="stat-sub">Se souvenir (${T("Degré de difficulté", "DD")} réduit) / Gagner sa vie</div></td>
          <td><span class="rk rk-${lr}">${RK[lr]}</span></td>
          <td class="num" style="color:var(--rk2-fg)">${sg(bonus)}</td>
        </tr>`);
    });

    return `
      <div class="card">
        <h2 class="sec-title"><span>🎯 Compétences &amp; Connaissances</span></h2>
        <div class="filter-bar">
          <button type="button" class="btn ${skillMode === "all" ? "btn-gold" : ""}" data-skmode="all">Toutes (${SK.length + D.lores.length})</button>
          <button type="button" class="btn ${skillMode === "trained" ? "btn-gold" : ""}" data-skmode="trained">Qualifiées et +</button>
          <input type="search" id="skillSearch" placeholder="Filtrer une compétence ou une action (ex: Empoigner, Démoraliser)..." value="${esc(skillQuery)}">
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Compétence &amp; Usages clés</th><th>Maîtrise</th><th class="num">Bonus</th></tr></thead>
            <tbody>${rows.join("") || `<tr><td colspan="3" class="stat-sub">Aucune compétence ne correspond à ce filtre.</td></tr>`}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderFeatsTab() {
    const seen = new Set();
    const uniqueSpecials = D.specials.filter(s => {
      if (seen.has(s)) return false;
      seen.add(s);
      return true;
    });
    return `
      <div class="card">
        <h2 class="sec-title"><span>📜 Dons (${D.feats.length})</span><span class="stat-sub">Descriptions complètes hors ligne + lien Archives of Nethys</span></h2>
        <div class="grid-2">
          ${D.feats.map(f => renderEntryCard(f[0], `${f[1]} • ${T("Niveau", "Niv.")} ${f[2]}`)).join("")}
        </div>
      </div>
      <div class="card">
        <h2 class="sec-title"><span>⚡ Capacités de classe &amp; d'ascendance (${uniqueSpecials.length})</span></h2>
        <div class="grid-2">
          ${uniqueSpecials.map(s => renderEntryCard(s)).join("")}
        </div>
      </div>`;
  }

  function renderGearTab() {
    const condTxt = val("cond", "");
    const notesTxt = val("notes", "");
    return `
      <div class="card">
        <h2 class="sec-title"><span>💰 Bourse</span><span class="stat-sub">Sauvegardée automatiquement</span></h2>
        <div class="money-grid">
          ${[["pp","Pièces de platine (PP)","PP"],["po","Pièces d'or (PO)","PO"],["pa","Pièces d'argent (PA)","PA"],["pc","Pièces de cuivre (PC)","PC"]].map(([k, fullLbl, shortLbl]) => `
            <label class="money-item">
              <input type="number" data-k="m${k}" value="${esc(val("m" + k, D.money[k]))}" min="0">
              <span>${T(fullLbl, shortLbl)}</span>
            </label>`).join("")}
        </div>
      </div>

      <div class="card">
        <h2 class="sec-title"><span>🎒 Équipement</span></h2>
        <div class="grid-2">
          ${D.gear.map(g => renderEntryCard(g[0], (g[1] > 1 ? "×" + g[1] + (g[2] ? " • " : "") : "") + (g[2] || ""))).join("")}
        </div>
      </div>

      <div class="card">
        <h2 class="sec-title"><span>📝 Conditions libres &amp; Notes de partie</span></h2>
        <div class="grid-2">
          <div>
            <label class="stat-lbl" style="display:block;margin-bottom:5px">Conditions / effets en cours</label>
            <textarea data-k="cond" placeholder="Ex: Empoisonné stade 1, Bénédiction (+1 att.)...">${esc(condTxt)}</textarea>
          </div>
          <div>
            <label class="stat-lbl" style="display:block;margin-bottom:5px">Notes de session, loot &amp; quêtes</label>
            <textarea data-k="notes" placeholder="Notes de jeu, PNJ rencontrés, idées tactiques...">${esc(notesTxt)}</textarea>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px" class="no-print">
          <span class="stat-sub">Toutes les modifications (PV, sorts, conditions, bourse, notes) sont enregistrées localement dans ce navigateur.</span>
          <button type="button" class="btn btn-danger" id="resetBtn">↺ Réinitialiser la fiche</button>
        </div>
      </div>`;
  }

  function render() {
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
      { id: "combat", label: "⚔ Combat & Statistiques" },
      ...(hasSpells ? [{ id: "magic", label: "✨ Sorts & Focalisation" }] : []),
      ...(isRunesmith ? [{ id: "magic", label: "ᚱ Runes & Répertoire" }] : []),
      { id: "skills", label: "🎯 Compétences" },
      { id: "feats", label: "📜 Dons & Capacités" },
      { id: "gear", label: "🎒 Équipement & Notes" },
      { id: "tactics", label: tacticsOpen ? "🧭 Boucle de tour" : "🔒 Boucle de tour" }
    ];
    if (!tabs.some(t => t.id === activeTab)) activeTab = "combat";

    document.body.classList.toggle("show-all", showAll);

    document.getElementById("root").innerHTML = `
      <header class="topbar no-print">
        <div class="topbar-in">
          <nav class="team-nav" aria-label="Équipe des 6 Gobelins">
            <a class="team-pill" href="./index.html" style="background:var(--gold-soft);border-color:var(--gold-border);color:var(--gold-bright);font-weight:700">← Tous les Groupes</a>
            <span class="stat-lbl" style="margin:0 4px">Gobelins :</span>
            ${TEAM.map(([tn, tc, tf]) => `
              <a class="team-pill ${tn === D.name ? "current" : ""}" href="./${tf}" title="${esc(tc)}">${esc(tn)}</a>`).join("")}
          </nav>
          <div class="top-actions">
            <button type="button" class="btn" id="labelModeBtn" title="Basculer entre mots complets et abréviations">${getLabelMode() === "abbr" ? "🔤 Mots complets" : "🔤 Abréviations"}</button>
            <button type="button" class="btn" id="themeBtn">${getTheme() === "dark" ? "☀ Parchemin" : "🌙 Ardoise"}</button>
            <button type="button" class="btn ${showAll ? "btn-gold" : ""}" id="toggleAllBtn">${showAll ? "📑 Mode Onglets" : "📄 Tout afficher"}</button>
            <button type="button" class="btn btn-gold" id="printBtn">🖨 Imprimer</button>
          </div>
        </div>
      </header>

      <main>
        <section class="hero">
          <div class="hero-top">
            <div>
              <div class="badge-row">
                <span class="pill pill-accent">${esc(D.cls)} • Niveau ${L}</span>
                <span class="pill pill-gold">${esc(D.anc)} (${esc(D.her)})</span>
                <span class="pill">${esc(D.role)}</span>
                <span class="pill">Taille ${esc(D.size)}</span>
              </div>
              <h1>${esc(D.name)}</h1>
              <p class="hero-sub">Historique : <strong>${esc(D.bg)}</strong>${D.res ? ` • Résistance : <strong style="color:var(--gold-bright)">${esc(D.res)}</strong>` : ""}</p>
              <p class="hero-tagline">${esc(D.tagline)}</p>
            </div>
            <div style="text-align:right" class="stat-sub">
              <div><strong style="color:var(--ink-strong)">Pathfinder 2e Remaster</strong></div>
              <div>Fiche autonome 100 % hors ligne</div>
            </div>
          </div>
        </section>

        <!-- Combat Dashboard -->
        <section class="dash">
          <div class="stat-card span-4">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="stat-lbl">${T("Points de vie", "PV")}</span>
              <span class="stat-sub">${T("Maximum", "Max")} ${hpMax}${thp > 0 ? ` <strong style="color:var(--info)">(+${thp} ${T("temporaires", "temp")})</strong>` : ""}</span>
            </div>
            <div class="hp-controls">
              <input class="hp-input" type="number" data-k="hp" value="${curHp}" min="0" max="${hpMax}" aria-label="Points de vie actuels">
              <span class="stat-sub">/ ${hpMax}</span>
              <button type="button" class="btn btn-xs btn-danger" data-hpdelta="-5">-5</button>
              <button type="button" class="btn btn-xs btn-danger" data-hpdelta="-1">-1</button>
              <button type="button" class="btn btn-xs" data-hpdelta="1">+1</button>
              <button type="button" class="btn btn-xs" data-hpdelta="5">+5</button>
              <button type="button" class="btn btn-xs btn-gold" data-hpset="${hpMax}">Plein</button>
            </div>
            <div class="hp-bar-wrap"><div class="hp-bar" style="width:${hpPct}%;background:${hpColor}"></div></div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:11.5px;color:var(--mute)">
              <span>${T("Points de vie temporaires", "PV temp")} : <input type="number" data-k="thp" value="${thp}" min="0" style="width:3.6em;padding:2px 4px"></span>
              <span><span class="ref-link" data-ref="wounded" title="Règle de Blessé">Blessé ⓘ</span> :
                ${[0,1,2,3].map(n => `<button type="button" class="pip ${wounded === n ? "on" : ""}" style="width:20px;height:20px;font-size:10px" data-set="wounded" data-val="${n}">${n}</button>`).join("")}
              </span>
            </div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${T("Classe d'armure", "CA")}</span>
            <div class="stat-val" style="color:${mods.acMod > 0 ? "var(--ok)" : (mods.acMod < 0 ? "var(--danger)" : "var(--ink-strong)")}">${effAc}</div>
            <div class="stat-sub">Base ${baseAc}${D.ac.shield ? ` • Bouclier ${baseAc + D.ac.shield}` : ""}</div>
          </div>

          <div class="stat-card span-2 ref-clickable" data-ref="perception" title="Cliquer pour la règle de Perception">
            <span class="stat-lbl">${T("Perception &amp; Initiative", "Perc. / Init.")} ⓘ</span>
            <div class="stat-val">${sg(basePerc)}</div>
            <div class="stat-sub">${D.initBonus ? `<strong style="color:var(--ok)">${T("Initiative", "Init.")} ${sg(initTotal)} (+${D.initBonus})</strong>` : RK[D.r.perc]}</div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${T("Vitesse &amp; Difficulté", "Vitesse &amp; DD")}</span>
            <div class="stat-val">${effSpeed} <span style="font-size:13px;font-weight:600;color:var(--mute)">${T("pieds", "ft")}</span></div>
            <div class="stat-sub">${feetToMeters(effSpeed)} m • ${T("Classe", "DD")} ${classDc}</div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">Héroïsme</span>
            <div class="pips" style="margin:4px 0">
              ${[1,2,3].map(n => `<button type="button" class="pip ${hero >= n ? "on" : ""}" data-hero="${n}" title="${n} point(s) d'héroïsme">★</button>`).join("")}
            </div>
            <div class="stat-sub">${hero} / 3 disponible${hero > 1 ? "s" : ""}</div>
          </div>
        </section>

        ${renderModeBar(mods)}

        <section class="cond-strip no-print" aria-label="Conditions rapides">
          <span class="stat-lbl" style="margin-right:4px">Conditions :</span>
          ${QUICK_CONDS.map(c => `<span class="cond-group"><button type="button" class="cond-chip ${activeConds.includes(c) ? "on" : ""}" data-cond="${esc(c)}">${esc(c)}</button><button type="button" class="btn btn-xs" style="padding:2px 5px;border-radius:999px" data-ref="${esc(c)}" title="Règle de la condition">?</button></span>`).join("")}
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

    document.querySelectorAll("[data-k]").forEach(el => {
      const evt = (el.type === "checkbox") ? "change" : "input";
      el.addEventListener(evt, e => {
        const k = e.target.getAttribute("data-k");
        S[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        save();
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
        if (confirm("Réinitialiser les PV, sorts utilisés, conditions, bourse et notes de " + D.name + " ?")) {
          S = {};
          try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
          render();
        }
      });
    }
  }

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
