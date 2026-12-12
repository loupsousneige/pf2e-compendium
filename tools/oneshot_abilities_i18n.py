#!/usr/bin/env python3
"""
Complete offline FR + EN descriptions for all 54 feats/abilities and 19 skills
used across the 23 Human One-Shot player character sheets.
"""

FEATS_I18N = {
    "Act Together (4 actions/turn!)": {
        "fr": "Agir ensemble (4 actions/tour !)",
        "act": "[1]–[3]",
        "descFr": "Capacité signature de l'Invocateur : tu dépenses 1 à 3 actions pendant que ton Eidolon effectue simultanément une action [1] gratuite (ou l'inverse) — ce qui te donne effectivement 4 actions par tour à répartir entre vous deux.",
        "descEn": "Summoner signature feature: you spend 1 to 3 actions while your Eidolon simultaneously takes a free [1] action (or vice versa)—effectively giving your duo 4 actions every turn."
    },
    "Animal Companion (Wolf)": {
        "fr": "Compagnon animal (Loup)",
        "act": "[1]",
        "descFr": "Tu combats avec un loup fidèle. Utilise Diriger un animal [1] (Command an Animal) pour lui donner 2 actions ce tour : il se déplace vite (40 pi), prend en Tenaille avec toi et sa morsure peut rendre une cible À terre (ou réduire sa Vitesse) via son Avantage de soutien.",
        "descEn": "You fight alongside a loyal wolf. Use Command an Animal [1] to grant it 2 actions on your turn: fast 40-ft Speed, easy Flanking, and its Support Benefit slows or trips foes you strike."
    },
    "Apparition's Enhancement": {
        "fr": "Renforcement d'Apparition",
        "act": "[F]",
        "descFr": "Action gratuite [F] juste après avoir lancé un sort (1 action ou plus) : ta prochaine Frappe avant la fin de ton tour inflige +1d6 dégâts d'Esprit (ou Vitalité/Vide selon ton apparition) et compte comme magique.",
        "descEn": "Free action [F] right after casting a spell (1+ actions): your next Strike before the end of your turn deals +1d6 Spirit damage (or Vitality/Void per apparition) and counts as magical."
    },
    "Armor Proficiency — Heavy (Lv 3)": {
        "fr": "Maîtrise des armures — Lourdes (Niv. 3)",
        "act": "Passif",
        "descFr": "Tu es Qualifié avec les armures lourdes (ex. Armure de plates / Harnois), offrant une excellente CA de base sans avoir besoin d'une haute Dextérité et souvent le trait Rempart (+3 Réflexes contre les dégâts).",
        "descEn": "You become Trained in heavy armor (such as Full Plate), granting top-tier base AC without needing high Dexterity and often the Bulwark trait (+3 Reflex vs. damaging effects)."
    },
    "Assured Knowledge": {
        "fr": "Connaissance assurée",
        "act": "Passif",
        "descFr": "Tu peux choisir de prendre un résultat automatique de 10 + ton bonus de Maîtrise (sans ton modificateur de caractéristique ni autres bonus) sur un test de Se souvenir (Recall Knowledge) — garanti sans Échec critique !",
        "descEn": "You can choose an automatic result of 10 + your proficiency bonus (without attribute or other modifiers) on Recall Knowledge checks—eliminating Critical Failures!"
    },
    "Bardic Lore": {
        "fr": "Savoir bardique",
        "act": "Passif",
        "descFr": "Tu possèdes la compétence spéciale Savoir bardique (utilisable pour Se souvenir sur N'IMPORTE QUEL sujet : créatures, histoire, magie, lieux, religions) — idéale pour identifier les faiblesses de tous les monstres !",
        "descEn": "Grants the special Bardic Lore skill, usable to Recall Knowledge on ANY topic (creatures, history, magic, places, faiths)—a universal tool to uncover monster weaknesses!"
    },
    "Battle Medicine": {
        "fr": "Médecine de combat",
        "act": "[1]",
        "descFr": "En plein combat pour [1] action, tente un test de Médecine (DD 15 → 2d8 PV, Succès critique → 4d8 PV ; ou DD 20 si Expert → 2d8+10 PV) sur toi ou un allié adjacent. Utilisable 1 fois par jour et par cible.",
        "descEn": "In combat for [1] action, roll Medicine (DC 15 → 2d8 HP, Crit → 4d8 HP; or DC 20 if Expert → 2d8+10 HP) on yourself or an adjacent ally. Usable once per day per target."
    },
    "Bon Mot": {
        "fr": "Bon mot",
        "act": "[1]",
        "descFr": "Lance une pique spirituelle (Diplomatie vs DD de Volonté d'un ennemi à 30 pi, sans MAP) : Succès = −2 statut en Perception et Volonté (Critique = −3 !) pendant 1 minute — un cadeau énorme pour les sorts mentaux et Démoraliser !",
        "descEn": "Deliver a witty quip (Diplomacy vs. enemy Will DC within 30 ft, no MAP): Success = −2 status penalty to Perception and Will (Crit = −3!) for 1 minute—massive setup for Will spells and Demoralize!"
    },
    "Boost Eidolon [1]": {
        "fr": "Stimuler l'Eidolon [1]",
        "act": "[1]",
        "descFr": "Tour de magie focalisé [1] : ton Eidolon gagne un bonus de statut de +2 dégâts par dé d'arme sur toutes ses Frappes jusqu'au début de ton prochain tour.",
        "descEn": "Focus cantrip [1]: your Eidolon gains a +2 status bonus to damage per weapon damage die on all its Strikes until the start of your next turn."
    },
    "Bravery (Expert Will Lv 3!)": {
        "fr": "Bravoure (Volonté Expert Niv. 3 !)",
        "act": "Passif",
        "descFr": "Ta maîtrise en Volonté passe Expert (+2 bonus). Un Succès en Volonté contre un effet de Peur devient un Succès critique, et chaque fois que tu subis l'état Effrayé, réduis sa valeur de 1 (min. 0) !",
        "descEn": "Your Will proficiency becomes Expert. Any Success on a Will save against Fear becomes a Critical Success, and whenever you gain Frightened, reduce its value by 1 (min 0)!"
    },
    "Brutal Beating": {
        "fr": "Correction brutale",
        "act": "Passif",
        "descFr": "Lorsque tu obtiens un Coup critique au corps à corps (y compris avec ton Attaque sournoise), ta cible devient automatiquement Effrayée 1 (soit −1 à sa CA, ses attaques et ses sauvegardes !).",
        "descEn": "Whenever you land a melee Critical Hit (including with Sneak Attack), your target automatically becomes Frightened 1 (−1 to AC, attacks, and all saves!)."
    },
    "Circle of Spirits": {
        "fr": "Cercle des Esprits",
        "act": "[1]",
        "descFr": "Pour [1] action (Concentration), tu peux changer ton apparition principale en plein combat parmi celles harmonisées ce matin — changeant instantanément ton sort focalisé de vaisseau et tes effets d'apparition.",
        "descEn": "For [1] action (Concentrate), shift your primary apparition mid-combat among those attuned today—instantly swapping your active vessel focus spell and apparition effects."
    },
    "Communal Healing": {
        "fr": "Soin communautaire",
        "act": "Passif",
        "descFr": "Chaque fois que tu lances le sort Soins (Heal) sur un allié, tu regagnes aussi automatiquement un nombre de PV égal au rang du sort (ex. +2 PV sur Soins rang 2) — gratuit à chaque soin !",
        "descEn": "Whenever you cast Heal on an ally, you also automatically recover HP equal to the spell's rank (e.g., +2 HP on a Rank 2 Heal)—free self-healing every time!"
    },
    "Cornucopia (Rank 2: 2d6+8 HP!)": {
        "fr": "Corne d'abondance (Rang 2 : 2d6+8 PV !)",
        "act": "[1]",
        "descFr": "Sort focalisé de Druide [1] (1 Point de focalisation) : crée une baie/fruit magique dans ta main ou celle d'un allié adjacent. La manger en [1] action rend 2d6+8 PV (au niveau 3) — rechargeable en 10 min entre les combats !",
        "descEn": "Druid focus spell [1] (1 Focus Point): conjures a magical berry/fruit into your or an adjacent ally's hand. Eating it [1] restores 2d6+8 HP (at Lv 3)—rechargeable in 10 minutes between fights!"
    },
    "Cover Fire": {
        "fr": "Tir de couverture",
        "act": "[1]",
        "descFr": "Effectue une Frappe à distance en forçant la cible à baisser la tête : elle doit choisir soit de te donner +1 circonstance à ton jet d'attaque, soit de se mettre à couvert (−2 à ses propres attaques à distance pendant 1 round).",
        "descEn": "Make a ranged Strike forcing the target to duck: they must either grant you +1 circumstance to your attack roll, or hunker down (−2 to their own ranged attacks for 1 round)."
    },
    "Covered Reload": {
        "fr": "Rechargement à couvert",
        "act": "[1]",
        "descFr": "Action signature du Pistolero Franc-tireur [1] : tu te mets à couvert (Take Cover, +2/+4 CA) OU tu te Caches (Hide) ET tu recharges ton arme dans la même action unique !",
        "descEn": "Sniper Gunslinger signature [1]: you Take Cover (+2/+4 AC) OR Hide AND Reload your weapon all within the same single action!"
    },
    "Deny Advantage (Lv 3)": {
        "fr": "Refus de l'avantage (Niv. 3)",
        "act": "Passif",
        "descFr": "Tu ne peux pas être Pris par surprise (Off-Guard) par des créatures cachées, non détectées ou qui te prennent en Tenaille, tant que leur niveau est inférieur ou égal au tien (≤ Niv. 3) !",
        "descEn": "You aren't Off-Guard to hidden, undetected, or flanking creatures whose level is equal to or lower than yours (≤ Lv 3)!"
    },
    "Drink from the Chalice": {
        "fr": "Boire au Calice",
        "act": "[1]",
        "descFr": "Action de l'Instrument Calice du Thaumaturge [1] : bois (ou fais boire un allié adjacent) pour gagner des PV temporaires (2 + niveau) chaque round, OU vide le calice (1/10 min) pour soigner 3 × niveau PV + bonus contre poisons/saignements.",
        "descEn": "Thaumaturge Chalice Implement [1]: sip (or feed an adjacent ally) for temporary HP (2 + level), OR drain the chalice (1/10 min) to restore 3 × level HP plus a bonus against poison/bleed."
    },
    "Extend Boost": {
        "fr": "Prolonger la stimulation",
        "act": "[F]",
        "descFr": "Sort focalisé gratuit [F] (1 Point de focalisation) avant Stimuler l'Eidolon : fais un test de compétence magique contre un DD de ton niveau ; sur Succès, Stimuler l'Eidolon dure 3 rounds (4 sur Critique) sans rien dépenser de plus !",
        "descEn": "Free focus spell [F] (1 Focus Point) before Boost Eidolon: roll a spell skill check vs. level DC; on Success, Boost Eidolon lasts 3 rounds (4 on Crit) with no extra actions!"
    },
    "Fake Out [R]": {
        "fr": "Feinte de tir [R]",
        "act": "[R]",
        "descFr": "Réaction [R] quand un allié attaque une cible à portée de ton arme chargée : tu fais semblant de tirer pour l'Aider (Aid) avec ton énorme bonus d'attaque d'arme à feu (+12) — accordant presque toujours +1/+2 circonstance à son jet !",
        "descEn": "Reaction [R] when an ally attacks a target within your loaded firearm's range: feint a shot to Aid them using your massive firearm attack bonus (+12)—reliably granting +1/+2 circumstance!"
    },
    "Fleet (Lv 3)": {
        "fr": "Vif / Rapide (Niv. 3)",
        "act": "Passif",
        "descFr": "Ta Vitesse augmente définitivement de +5 pieds (+1,5 m) — parfait pour prendre en Tenaille, distancer un ennemi ou économiser une action de déplacement.",
        "descEn": "Your Speed permanently increases by +5 feet—great for flanking, kiting enemies, or saving a movement action every fight."
    },
    "Goading Feint": {
        "fr": "Feinte provocatrice",
        "act": "Passif",
        "descFr": "Quand tu réussis à Feinter [1] (Duperie vs DD Perception), tu peux infliger à la cible un malus de circonstance de −2 à sa prochaine attaque contre toi avant la fin de son prochain tour (et gagner du Panache !).",
        "descEn": "When you succeed at Feint [1] (Deception vs. Perception DC), you can impose a −2 circumstance penalty on the target's next attack against you before the end of its next turn (while gaining Panache!)."
    },
    "Gravity Weapon ([1] Focus Spell)": {
        "fr": "Arme gravitationnelle (Sort focalisé [1])",
        "act": "[1]",
        "descFr": "Sort focalisé de Rôdeur [1] (1 min) : ta première Frappe réussie de chaque round inflige un bonus de statut de +2 dégâts par dé d'arme (soit +2 dégâts gratuits par tour au niv. 3, +4 dès les runes de Frappe !).",
        "descEn": "Ranger focus spell [1] (1 min): your first hit each round gains a +2 status bonus to damage per weapon damage die (+2/round at Lv 3, +4 once you get a Striking rune!)."
    },
    "Healing Hands (d10 Heal!)": {
        "fr": "Mains guérisseuses (Soins en d10 !)",
        "act": "Passif",
        "descFr": "Améliore tous tes sorts de Soins (Heal) en remplaçant les d8 par des d10 (ex. Soins [2] rang 2 rend 2d10+16 PV !). De plus, tes échecs de Premiers secours/Soigner les blessures sont adoucis.",
        "descEn": "Upgrades all your Heal spells from d8s to d10s (e.g., 2-action Rank 2 Heal restores 2d10+16 HP!). Also softens failures on Treat Wounds."
    },
    "Hunt Prey": {
        "fr": "Chasser une proie",
        "act": "[1]",
        "descFr": "Capacité clé du Rôdeur [1] : désigne 1 ennemi visible comme ta Proie. Tu gagnes +2 en Perception/Survie contre lui, ignores le 1er malus de portée à distance, et actives ton Avantage de chasseur (Rafale/Précision/Ruse) ainsi que Coup chassé / Double frappe.",
        "descEn": "Core Ranger ability [1]: designate 1 visible foe as your Prey. Gain +2 Perception/Survival against them, ignore the first range penalty, and unlock your Hunter's Edge plus Hunted Shot / Twin Takedown."
    },
    "Hunted Shot": {
        "fr": "Tir chassé",
        "act": "[1]",
        "descFr": "Pour [1] seule action, tu effectues DEUX Frappes d'arc contre ta Proie (avec MAP normal, ou réduit si Rafale). Tu additionnes leurs dégâts avant d'appliquer les résistances de la cible !",
        "descEn": "For [1] single action, make TWO bow Strikes against your Hunted Prey (applying normal/Flurry MAP). Combine both hits' damage before applying the target's resistances!"
    },
    "Incredible Initiative (Lv 3)": {
        "fr": "Initiative incroyable (Niv. 3)",
        "act": "Passif",
        "descFr": "Tu gagnes un bonus de circonstance permanent de +2 à tous tes jets d'Initiative — idéal pour agir en premier, placer tes buffs/sorts de zone ou surprendre les ennemis avant leur tour.",
        "descEn": "Gain a permanent +2 circumstance bonus to all Initiative rolls—ideal for acting first to drop buffs, area spells, or ambush foes before they move."
    },
    "Intimidating Glare": {
        "fr": "Regard intimidant",
        "act": "Passif",
        "descFr": "Tu peux Démoraliser [1] par un simple regard menaçant (trait Visuel au lieu d'Audible) : tu n'subis aucun malus si la créature ne parle pas ta langue !",
        "descEn": "You can Demoralize [1] with a piercing glare (Visual instead of Auditory): you take no penalty even if the target doesn't share your language!"
    },
    "Lingering Composition": {
        "fr": "Composition persistante",
        "act": "[F]",
        "descFr": "Sort focalisé gratuit [F] (1 Point de focalisation) avant Hymne de courage : fais un test de Représentation (DD standard) ; sur Succès, ton Hymne dure 3 rounds (4 sur Critique) sans dépenser d'action aux tours suivants ! (Si échec, le Point de focalisation n'est pas perdu !)",
        "descEn": "Free focus spell [F] (1 Focus Point) before Courageous Anthem: roll Performance vs. standard DC; on Success, your Anthem lasts 3 rounds (4 on Crit) with no actions spent on later turns! (Failure refunds your Focus Point!)"
    },
    "Loremaster's Etude": {
        "fr": "Étude d'érudit",
        "act": "[F]",
        "descFr": "Sort focalisé gratuit [F] (1 Point de focalisation) quand toi ou un allié à 30 pi tentez Se souvenir : la cible lance DEUX d20 et garde le meilleur résultat (Fortune) !",
        "descEn": "Free focus spell [F] (1 Focus Point) when you or an ally within 30 ft attempts Recall Knowledge: roll TWICE and take the higher result (Fortune)!"
    },
    "Lunge (15-ft Reach!)": {
        "fr": "Fente (Allonge 15 pieds !)",
        "act": "[1]",
        "descFr": "Effectue une Frappe de mêlée [1] en étendant ton allonge de +5 pieds (passant à 15 pieds avec une hallebarde !) — pour toucher les ennemis sans t'approcher au corps à corps.",
        "descEn": "Make a melee Strike [1] extending your weapon's reach by +5 feet (reaching 15 feet with a halberd!)—striking foes safely without stepping adjacent."
    },
    "Martial Performance": {
        "fr": "Représentation martiale",
        "act": "Passif",
        "descFr": "Si ton Hymne de courage est actif et que tu infliges des dégâts à un ennemi avec une Frappe ce tour, la durée de l'Hymne se prolonge automatiquement d'1 round supplémentaire !",
        "descEn": "While Courageous Anthem is active, dealing damage to an enemy with a Strike automatically extends the Anthem's duration by 1 extra round!"
    },
    "Mobility (No reactions at half Speed!)": {
        "fr": "Mobilité (Zéro réaction à demi-Vitesse !)",
        "act": "Passif",
        "descFr": "Quand tu fais un déplacement (Stride) d'au maximum la moitié de ta Vitesse (ex. 10 ou 15 pi), tu ne déclenches AUCUNE réaction ennemie (comme la Frappe réactive) !",
        "descEn": "When you Stride half your Speed or less (e.g., 10–15 ft), your movement triggers NO enemy reactions (such as Reactive Strike)!"
    },
    "Monster Hunter": {
        "fr": "Chasseur de monstres",
        "act": "Passif",
        "descFr": "Chaque fois que tu utilises Chasser une proie [1], tu obtiens un test GRATUIT de Se souvenir sur la cible ! Sur Succès critique, toi et tes alliés gagnez +1 circonstance à votre prochaine attaque contre elle.",
        "descEn": "Whenever you Hunt Prey [1], you get a FREE Recall Knowledge check on the target! On a Critical Success, you and your allies gain +1 circumstance to your next attack against it."
    },
    "Multifarious Muse": {
        "fr": "Muse polyvalente",
        "act": "Passif",
        "descFr": "Tu débloques une seconde Muse de Barde (ex. Énigme ou Guerrier) ainsi que son don de niveau 1, cumulant deux styles bardiques sur un seul personnage.",
        "descEn": "Unlocks a second Bard Muse (such as Enigma or Warrior) along with its 1st-level feat, combining two bardic playstyles on one character."
    },
    "Natural Ambition (Human)": {
        "fr": "Ambition naturelle (Humain)",
        "act": "Passif",
        "descFr": "Don d'ascendance humain (niv. 1) : tu gagnes un don de classe de niveau 1 supplémentaire de ta classe (en plus de ton héritage Humain polyvalent qui t'offre un don général de niveau 1).",
        "descEn": "Human Ancestry Feat (Lv 1): you gain an additional 1st-level class feat from your class (on top of your Versatile Human heritage granting a 1st-level general feat)."
    },
    "Natural Ambition / General Training (Human)": {
        "fr": "Ambition naturelle (Humain)",
        "act": "Passif",
        "descFr": "Don d'ascendance humain (niv. 1) : tu gagnes un don de classe de niveau 1 supplémentaire de ta classe.",
        "descEn": "Human Ancestry Feat (Lv 1): you gain an additional 1st-level class feat from your class."
    },
    "Opportune Riposte [R] (Lv 3!)": {
        "fr": "Riposte opportune [R] (Niv. 3 !)",
        "act": "[R]",
        "descFr": "Réaction signature du Bretteur [R] : lorsqu'un ennemi adjacent obtient un Échec critique sur une attaque contre toi, tu répliques immédiatement par une Frappe de mêlée ou un Désarmer gratuit !",
        "descEn": "Swashbuckler signature Reaction [R]: when an adjacent foe critically fails an attack roll against you, immediately retaliate with a free melee Strike or Disarm!"
    },
    "Psi Burst [1]": {
        "fr": "Décharge psychique [1]",
        "act": "[1]",
        "descFr": "Action [1] utilisable uniquement pendant Libération psychique (Unleash Psyche, 1/round) : inflige 1d4 dégâts mentaux/force par tranche de 2 niveaux (2d4 au niv. 3, Réflexes basique) à 30 pi sans dépenser d'emplacement !",
        "descEn": "Action [1] usable only while Psyche is Unleashed (1/round): deal 1d4 mental/force damage per 2 levels (2d4 at Lv 3, basic Reflex) within 30 ft with no spell slot spent!"
    },
    "Raging Intimidation": {
        "fr": "Intimidation enragée",
        "act": "Passif",
        "descFr": "Tu peux utiliser Démoraliser [1] même en pleine Rage (normalement interdit par Concentration !) et tu gagnes gratuitement Regard intimidant (pas de malus de langue).",
        "descEn": "Allows you to Demoralize [1] even while Raging (normally blocked by Concentrate!) and grants Intimidating Glare for free (no language penalty)."
    },
    "Raging Thrower": {
        "fr": "Lanceur enragé",
        "act": "Passif",
        "descFr": "Tu ajoutes ton bonus complet de dégâts de Rage aussi sur tes armes de lancer (javelines, hachettes) — indispensable pour frapper fort même les ennemis volants ou éloignés !",
        "descEn": "Applies your full Rage bonus damage to thrown weapons (javelins, hatchets) as well—essential for hitting flying or distant enemies hard!"
    },
    "Reach Spell": {
        "fr": "Sort à portée étendue",
        "act": "[1]",
        "descFr": "Façonnage de sort [1] juste avant de lancer un sort : augmente sa portée de +30 pieds (et transforme un sort au Contact en portée 30 pieds — très pratique pour soigner ou toucher à distance en sécurité !).",
        "descEn": "Spellshape [1] right before casting a spell: increases its range by +30 feet (and turns a Touch spell into 30-foot range—great for safe ranged healing or touch spells!)."
    },
    "Reactive Strike": {
        "fr": "Frappe réactive",
        "act": "[R]",
        "descFr": "Réaction [R] (ex-Attaque d'opportunité) : quand un ennemi à portée utilise une action Manipulation (lancer un sort, boire une potion, recharger), une attaque à distance, ou quitte une case adjacente (sauf Pas), tu lui portes une Frappe gratuite à plein bonus (+0 MAP) ! Sur Critique, tu interromps l'action Manipulation !",
        "descEn": "Reaction [R] (formerly Attack of Opportunity): when a foe within reach uses a Manipulate action (cast a spell, drink a potion, reload), makes a ranged attack, or leaves a square (except Step), make a free full-bonus Strike (+0 MAP)! A Critical Hit disrupts Manipulate actions!"
    },
    "Scroll Thaumaturgy": {
        "fr": "Thaumaturgie des parchemins",
        "act": "Passif",
        "descFr": "Tu peux activer N'IMPORTE QUEL parchemin de sort de toutes les 4 traditions (Arcanique, Divine, Occulte, Primale) en utilisant ton propre DD de classe de Thaumaturge, même avec les mains occupées par un instrument !",
        "descEn": "You can activate ANY spell scroll from all 4 magical traditions (Arcane, Divine, Occult, Primal) using your Thaumaturge class DC, even while holding an implement!"
    },
    "Shield Block": {
        "fr": "Blocage au bouclier",
        "act": "[R]",
        "descFr": "Réaction [R] (si ton bouclier est Levé) quand tu subis des dégâts physiques : réduis les dégâts subis de la Solidité du bouclier (ex. 5 pour un bouclier d'acier) ; toi et le bouclier encaissez le reste.",
        "descEn": "Reaction [R] (while your Shield is Raised) when you take physical damage: reduce the damage by your shield's Hardness (e.g., 5 for Steel Shield); both you and the shield take any remainder."
    },
    "Shield Block (Lv 3)": {
        "fr": "Blocage au bouclier (Niv. 3)",
        "act": "[R]",
        "descFr": "Réaction [R] (si ton bouclier est Levé) quand tu subis des dégâts physiques : réduis les dégâts subis de la Solidité du bouclier (ex. 5 pour un bouclier d'acier) ; toi et le bouclier encaissez le reste.",
        "descEn": "Reaction [R] (while your Shield is Raised) when you take physical damage: reduce the damage by your shield's Hardness (e.g., 5 for Steel Shield); both you and the shield take any remainder."
    },
    "Sudden Charge": {
        "fr": "Charge soudaine",
        "act": "[2]",
        "descFr": "Pour [2] actions, tu te déplaces DEUX fois (jusqu'à 50 pi) et tu portes une Frappe de mêlée à l'arrivée — économisant 1 action complète pour engager immédiatement au 1er round !",
        "descEn": "For [2] actions, Stride TWICE (up to 50 ft) and make a melee Strike at the end—saving a full action to slam right into melee on Round 1!"
    },
    "Swipe": {
        "fr": "Faucher",
        "act": "[2]",
        "descFr": "Pour [2] actions, porte une grande frappe circulaire contre DEUX ennemis adjacents à toi et adjacents entre eux : 1 seul jet d'attaque comparé aux deux CA (sans malus MAP entre les deux cibles !).",
        "descEn": "For [2] actions, make a wide sweeping Strike against TWO adjacent foes within reach: 1 single attack roll compared against both ACs (no MAP between targets!)."
    },
    "Titan Wrestler": {
        "fr": "Lutteur de titans",
        "act": "Passif",
        "descFr": "Tu peux Empoigner, Pousser, Désarmer et faire un Croc-en-jambe à des créatures jusqu'à DEUX tailles plus grandes que toi (jusqu'à Très Grande / Huge — indispensable contre les boss !).",
        "descEn": "Allows you to Grapple, Shove, Disarm, and Trip creatures up to TWO sizes larger than you (up to Huge—essential against Large/Huge bosses!)."
    },
    "Toughness (Lv 3)": {
        "fr": "Robustesse (Niv. 3)",
        "act": "Passif",
        "descFr": "Tu gagnes +1 PV maximum par niveau (+3 PV au niv. 3, déjà inclus) et ton test plat pour récupérer de l'état Mourant (Dying) baisse à DD 9 + valeur de Mourant au lieu de 10 !",
        "descEn": "Gain +1 max HP per level (+3 HP at Lv 3, already included) and lower your Recovery flat check while Dying to DC 9 + Dying value instead of 10!"
    },
    "Twin Feint": {
        "fr": "Double feinte",
        "act": "[2]",
        "descFr": "En maniant deux armes, effectue [2] une première Frappe puis une seconde avec l'autre arme : la cible est AUTOMATIQUEMENT Prise par surprise (Off-Guard) contre la seconde attaque (déclenchant ton Attaque sournoise sans test !).",
        "descEn": "While wielding two weapons, spend [2] to Strike with one weapon and then the other: the target is AUTOMATICALLY Off-Guard to the second Strike (triggering Sneak Attack with no check!)."
    },
    "Twin Takedown": {
        "fr": "Double mise à terre",
        "act": "[1]",
        "descFr": "En maniant deux armes de mêlée contre ta Proie, porte DEUX Frappes (une par arme) pour [1] seule action ! Additionne les dégâts avant les résistances de la cible.",
        "descEn": "While wielding two melee weapons against your Hunted Prey, make TWO Strikes (one per weapon) for [1] single action! Combine damage before applying resistances."
    },
    "Unleash Psyche [F] (+4 dmg!)": {
        "fr": "Libération psychique [F] (+4 dégâts !)",
        "act": "[F]",
        "descFr": "Action gratuite [F] au début de ton tour (dès le Round 2 si tu as lancé un sort au tour précédent) : pendant 2 rounds, tes sorts infligent +2 dégâts par rang (+4 au rang 2 !) et tu débloques Décharge psychique [1]. Attention : tu es Stupéfié 1 pendant 2 rounds ensuite.",
        "descEn": "Free action [F] at the start of your turn (from Round 2 after casting a spell last turn): for 2 rounds, spells deal +2 damage per rank (+4 at Rank 2!) and you unlock Psi Burst [1]. Caution: Stupefied 1 for 2 rounds afterward."
    },
    "Vivacious Speed (+10 ft Lv 3!)": {
        "fr": "Vitesse vive (+10 pi Niv. 3 !)",
        "act": "Passif",
        "descFr": "Tu gagnes +5 pieds de Vitesse permanent (+10 pieds au total lorsque tu as du Panache = 35 pieds au niv. 3 !), faisant de toi l'un des combattants les plus mobiles du terrain.",
        "descEn": "Gain +5 ft permanent Speed (+10 ft total while you have Panache = 35 ft at Lv 3!), making you one of the fastest combatants on the battlefield."
    },
    "You're Next [R]": {
        "fr": "À ton tour ! [R]",
        "act": "[R]",
        "descFr": "Réaction [R] juste après avoir réduit un ennemi à 0 PV : tente immédiatement de Démoraliser un autre ennemi à 60 pi avec un bonus de circonstance de +2 !",
        "descEn": "Reaction [R] right after reducing an enemy to 0 HP: immediately attempt to Demoralize another foe within 60 ft with a +2 circumstance bonus!"
    }
}

SKILL_FR_RICH = {
    "Acrobatics": ("Acrobaties", "Traverser en roulade [1] (passe à travers un ennemi vs DD Réflexes), Garder l'équilibre [1], Échapper [1] à une empoignade, Se faufiler."),
    "Arcana": ("Arcanes", "Se souvenir [1] (Dragons, Créatures artificielles, Bêtes, magie arcanique), Identifier la magie, Apprendre un sort."),
    "Athletics": ("Athlétisme", "Manœuvres de combat (MAP) : Empoigner [1] (vs DD Vig), Croc-en-jambe [1] (vs DD Réf → À terre), Pousser [1], Désarmer [1] ; Escalader, Nager, Sauter."),
    "Athletics (Eidolon +11)": ("Athlétisme (Eidolon +11)", "Ton Eidolon utilise son propre +11 pour Empoigner [1], Croc-en-jambe [1], Pousser [1] et Escalader à ta place sur la ligne de front !"),
    "Bardic Lore": ("Savoir bardique", "Connaissance universelle du Barde : permet de tenter Se souvenir [1] sur N'IMPORTE QUEL sujet (monstres, cultes, magie, histoire, légendes) !"),
    "Crafting": ("Artisanat", "Réparer un bouclier ou objet brisé (10 min, DD 15), Identifier l'alchimie, Se souvenir [1] sur les mécanismes et créatures artificielles."),
    "Deception": ("Duperie", "Feinter [1] (vs DD Perception → ennemi Pris par surprise −2 CA !), Créer une diversion [1] (pour te cacher), Mentir, Se déguiser."),
    "Diplomacy": ("Diplomatie", "Faire bonne impression (1 min), Solliciter [1] une faveur ou calmer un PNJ, Recueillir des informations en ville, Bon mot [1]."),
    "Esoteric Lore": ("Savoir ésotérique", "Compétence clé du Thaumaturge (Charisme) : utilisée pour Exploiter une faiblesse [1] et Se souvenir [1] sur toutes les créatures surnaturelles, hantises et malédictions !"),
    "Intimidation": ("Intimidation", "Démoraliser [1] (vs DD Volonté à 30 pi, sans MAP → Effrayé 1 = −1 à TOUT, Effrayé 2 sur Critique !), Contraindre hors combat."),
    "Medicine": ("Médecine", "Soigner les blessures (10 min, DD 15 → 2d8 PV et retire Blessé), Premiers secours [2] (stabiliser un allié mourant), Médecine de combat [1]."),
    "Nature": ("Nature", "Se souvenir [1] (Animaux, Bêtes, Fées, Plantes), Diriger un animal [1], Identifier la magie primale."),
    "Occultism": ("Occultisme", "Se souvenir [1] (Aberrations, Esprits, Vases, rituels ésotériques), Identifier la magie occulte, Déchiffrer des textes étranges."),
    "Performance": ("Représentation", "Représenter [1], alimenter les Compositions et Composition persistante [F] du Barde, Impressionner une foule ou contrer un chant rituel."),
    "Religion": ("Religion", "Se souvenir [1] (Célestes/Anges, Fiélons, Morts-vivants, cultes et divinités), Identifier la magie divine, dissoudre un sceau profane."),
    "Society": ("Société", "Se souvenir [1] (Humanoïdes, noblesse, lois, histoire du royaume), Déchiffrer des lettres codées, Créer un faux."),
    "Stealth": ("Discrétion", "Se cacher [1] (Hide), Se faufiler [1] (Sneak), Dissimuler un objet — et lancer l'Initiative en embuscade !"),
    "Survival": ("Survie", "Pister des traces en forêt (Track), S'orienter, Couvrir ses traces, Subsister dans la nature."),
    "Thievery": ("Vol", "Crocheter une serrure ou un verrou [2], Désamorcer un piège ou une entrave [2], Escamoter un objet, Vol à la tire."),
    "Warfare Lore": ("Connaissance : Art de la guerre", "Se souvenir [1] sur les tactiques militaires, formations, armes de siège, grades et batailles historiques.")
}

SKILL_EN_RICH = {
    "Acrobatics": ("Acrobatics", "Tumble Through [1] (move through a foe's space vs. Reflex DC), Balance [1], Escape [1] a grapple, Squeeze."),
    "Arcana": ("Arcana", "Recall Knowledge [1] (Dragons, Constructs, Beasts, arcane magic), Identify Magic, Learn a Spell."),
    "Athletics": ("Athletics", "Combat maneuvers (MAP): Grapple [1] (vs. Fort DC), Trip [1] (vs. Ref DC → Prone), Shove [1], Disarm [1]; Climb, Swim, Leap."),
    "Athletics (Eidolon +11)": ("Athletics (Eidolon +11)", "Your Eidolon uses its own +11 to Grapple [1], Trip [1], Shove [1], and Climb for you on the front line!"),
    "Bardic Lore": ("Bardic Lore", "Universal Bard knowledge: lets you Recall Knowledge [1] on ANY subject (monsters, cults, magic, history, legends)!"),
    "Crafting": ("Crafting", "Repair a damaged shield or item (10 min, DC 15), Identify Alchemy, Recall Knowledge [1] on mechanisms and constructs."),
    "Deception": ("Deception", "Feint [1] (vs. Perception DC → foe is Off-Guard −2 AC!), Create a Diversion [1] (to Hide), Lie, Impersonate."),
    "Diplomacy": ("Diplomacy", "Make an Impression (1 min), Request [1] favors or calm NPCs, Gather Information in town, Bon Mot [1]."),
    "Esoteric Lore": ("Esoteric Lore", "Core Thaumaturge skill (Charisma): used for Exploit Vulnerability [1] and Recall Knowledge [1] on all supernatural creatures, haunts, and curses!"),
    "Intimidation": ("Intimidation", "Demoralize [1] (vs. Will DC within 30 ft, no MAP → Frightened 1 = −1 to EVERYTHING, Frightened 2 on Crit!), Coerce."),
    "Medicine": ("Medicine", "Treat Wounds (10 min, DC 15 → 2d8 HP & removes Wounded), Administer First Aid [2] (stabilize Dying ally), Battle Medicine [1]."),
    "Nature": ("Nature", "Recall Knowledge [1] (Animals, Beasts, Fey, Plants), Command an Animal [1], Identify Primal Magic."),
    "Occultism": ("Occultism", "Recall Knowledge [1] (Aberrations, Spirits, Oozes, esoteric rituals), Identify Occult Magic, Decipher Writing."),
    "Performance": ("Performance", "Perform [1], fuel Bard Compositions and Lingering Composition [F], impress crowds or counter ritual music."),
    "Religion": ("Religion", "Recall Knowledge [1] (Celestials/Angels, Fiends, Undead, cults & deities), Identify Divine Magic, dispel profane seals."),
    "Society": ("Society", "Recall Knowledge [1] (Humanoids, nobility, laws, realm history), Decipher coded letters, Create Forgery."),
    "Stealth": ("Stealth", "Hide [1], Sneak [1], Conceal an Object—and roll Stealth for Initiative when ambushing!"),
    "Survival": ("Survival", "Track trails through wilderness, Sense Direction, Cover Tracks, Subsist outdoors."),
    "Thievery": ("Thievery", "Pick a Lock [2], Disable a Device or restraint [2], Palm an Object, Steal."),
    "Warfare Lore": ("Warfare Lore", "Recall Knowledge [1] on military tactics, formations, siege craft, ranks, and historic battles.")
}
