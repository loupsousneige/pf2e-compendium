#!/usr/bin/env python3
"""
Shared offline French reference encyclopedia for Traits, Skills, Attributes,
Saves & Conditions — embedded into standalone boss & character sheets so every
term is clickable with instant French rules + links to local guides & AoN.
"""

REF_DATA = {
    # === CARACTÉRISTIQUES ===
    "str": {
        "cat": "Caractéristique", "title": "Force (Strength)", "en": "Strength",
        "desc": "Mesure ta puissance physique. Détermine tes jets d'attaque et de dégâts au corps à corps (sauf armes Finesse pour l'attaque), les manœuvres d'Athlétisme (Empoigner, Croc-en-jambe, Pousser, Escalader) et ta capacité de charge (Encombrement).",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "dex": {
        "cat": "Caractéristique", "title": "Dextérité (Dexterity)", "en": "Dexterity",
        "desc": "Mesure ton agilité, ton équilibre et tes réflexes. Détermine ta Classe d'Armure (jusqu'au Cap Dex de ton armure), tes jets de Réflexes, les attaques à distance et Finesse, ainsi qu'Acrobaties, Discrétion et Vol.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "con": {
        "cat": "Caractéristique", "title": "Constitution (Constitution)", "en": "Constitution",
        "desc": "Mesure ton endurance et ta vitalité. Ajoute directement ton modificateur à tes Points de Vie à CHAQUE niveau et régit tes jets de sauvegarde de Vigueur (contre poisons, maladies, effets physiques et mort).",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "int": {
        "cat": "Caractéristique", "title": "Intelligence (Intelligence)", "en": "Intelligence",
        "desc": "Mesure ton raisonnement, ta mémoire et ton érudition. Donne des compétences qualifiées et langues bonus, régit Arcanes, Artisanat, Occultisme, Société et toutes les Connaissances (Lores), ainsi que la magie des Magiciens/Sorcières/Runesmiths/Alchimistes.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "wis": {
        "cat": "Caractéristique", "title": "Sagesse (Wisdom)", "en": "Wisdom",
        "desc": "Mesure ton intuition, ta vigilance et ta force mentale. Régit la Perception (et donc la plupart des jets d'Initiative !), les jets de Volonté, ainsi que Médecine, Nature, Religion et Survie.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },
    "cha": {
        "cat": "Caractéristique", "title": "Charisme (Charisma)", "en": "Charisma",
        "desc": "Mesure ta présence, ta force de personnalité et ton éloquence. Régit Diplomatie, Duperie, Intimidation (Démoraliser !) et Représentation, ainsi que la magie des Bardes, Ensorceleurs, Oracles, Invocateurs et Thaumaturges.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2027"
    },

    # === SAUVEGARDES & PERCEPTION ===
    "fort": {
        "cat": "Jet de sauvegarde", "title": "Vigueur (Fortitude — Constitution)", "en": "Fortitude",
        "desc": "Résistance physique du corps : utilisé contre les poisons, maladies, dégâts de froid/nécrotique, paralysies physiques, drain de vie et effets qui altèrent le corps.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2296"
    },
    "ref": {
        "cat": "Jet de sauvegarde", "title": "Réflexes (Reflex — Dextérité)", "en": "Reflex",
        "desc": "Vitesse d'esquive : utilisé contre les explosions (Boule de feu, Sursaut solaire), souffles, pièges mécaniques et effets de zone. Souvent une sauvegarde basique (0 / demi / pleins / doubles dégâts).",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2296"
    },
    "will": {
        "cat": "Jet de sauvegarde", "title": "Volonté (Will — Sagesse)", "en": "Will",
        "desc": "Solidité de l'esprit : utilisé contre la Peur (Terreur, Démoraliser), les charmes, illusions, effets mentaux et contrôles d'esprit.",
        "local": "guide_nouveau_mj_pf2e.html#conditions-saves", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2296"
    },
    "perception": {
        "cat": "Sens & Initiative", "title": "Perception (Sagesse)", "en": "Perception",
        "desc": "Sert par défaut pour lancer l'Initiative au début d'un combat, Chercher [1 action] des créatures cachées ou des pièges, et Détecter un mensonge (Sense Motive).",
        "local": "dictionnaire_mj_pf2e.html", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2405"
    },

    # === COMPÉTENCES ===
    "acrobatics": {
        "cat": "Compétence (Dextérité)", "title": "Acrobaties (Acrobatics)", "en": "Acrobatics",
        "desc": "Actions clés : Traverser en roulade [1 action] (Tumble Through : passe à travers la case d'un ennemi contre son Degré de difficulté de Réflexes), Garder l'équilibre [1 action], Se faufiler, Échapper [1 action] (Escape) à une empoignade.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=34"
    },
    "arcana": {
        "cat": "Compétence (Intelligence)", "title": "Arcanes (Arcana)", "en": "Arcana",
        "desc": "Actions clés : Se souvenir [1 action] (Recall Knowledge) sur les Bêtes, Créatures artificielles (Constructs), Dragons et phénomènes arcaniques ; Identifier la magie ; Apprendre un sort.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=35"
    },
    "athletics": {
        "cat": "Compétence (Force)", "title": "Athlétisme (Athletics)", "en": "Athletics",
        "desc": "Actions clés en combat (trait Attaque → compte dans le Malus d'attaques multiples) : Empoigner [1 action] (contre Degré de difficulté de Vigueur), Croc-en-jambe [1 action] (contre Réflexes → À terre), Pousser [1 action] (contre Vigueur), Désarmer [1 action], Escalader, Nager, Sauter.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=36"
    },
    "crafting": {
        "cat": "Compétence (Intelligence)", "title": "Artisanat (Crafting)", "en": "Crafting",
        "desc": "Actions clés : Réparer un bouclier ou objet brisé (10 minutes, ou 1 minute avec Réparation rapide), Fabriquer objets, alchimie ou runes, Se souvenir [1 action] sur les créatures artificielles et mécanismes.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=37"
    },
    "deception": {
        "cat": "Compétence (Charisme)", "title": "Duperie (Deception)", "en": "Deception",
        "desc": "Actions clés : Feinter [1 action] (contre le Degré de difficulté de Perception → ennemi Pris par surprise contre ta prochaine attaque en mêlée), Créer une diversion [1 action] (pour te cacher), Mentir, Se déguiser.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=38"
    },
    "diplomacy": {
        "cat": "Compétence (Charisme)", "title": "Diplomatie (Diplomacy)", "en": "Diplomacy",
        "desc": "Actions clés : Faire bonne impression (1 minute), Solliciter [1 action] une faveur ou négociation, Recueillir des informations en ville (2 heures).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=39"
    },
    "intimidation": {
        "cat": "Compétence (Charisme)", "title": "Intimidation (Intimidation)", "en": "Intimidation",
        "desc": "Action reine en combat : Démoraliser [1 action] (contre le Degré de difficulté de Volonté à 30 pieds / 9 m, sans malus d'attaques multiples) → inflige Effrayé 1 (Effrayé 2 sur succès critique), soit -1 ou -2 à tous les jets et à la Classe d'armure de la cible ! Aussi Contraindre hors combat.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=40"
    },
    "medicine": {
        "cat": "Compétence (Sagesse)", "title": "Médecine (Medicine)", "en": "Medicine",
        "desc": "Indispensable dans Pathfinder 2e ! Soigner les blessures (10 minutes, Degré de difficulté 15 → 2d8 Points de vie, retire l'état Blessé), Premiers secours [2 actions] (stabiliser un allié), et Médecine de combat [1 action] (avec le don) pour soigner en plein combat.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=42"
    },
    "nature": {
        "cat": "Compétence (Sagesse)", "title": "Nature (Nature)", "en": "Nature",
        "desc": "Actions clés : Se souvenir [1 action] sur les Animaux, Bêtes, Fées, Champignons, Leshys et Plantes ; Diriger un animal [1 action] ; Identifier la magie primale.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=43"
    },
    "occultism": {
        "cat": "Compétence (Intelligence)", "title": "Occultisme (Occultism)", "en": "Occultism",
        "desc": "Actions clés : Se souvenir [1 action] sur les Aberrations, Esprits, Vases (Oozes), Ombres et plans astraux ou éthérés ; Identifier la magie occulte ; Déchiffrer des textes ésotériques.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=44"
    },
    "performance": {
        "cat": "Compétence (Charisme)", "title": "Représentation (Performance)", "en": "Performance",
        "desc": "Actions clés : Représenter [1 action] (chants, danses, musique), alimenter les compositions et la Contre-représentation du Barde, Chant gobelin [1 action], et Gagner sa vie.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=45"
    },
    "religion": {
        "cat": "Compétence (Sagesse)", "title": "Religion (Religion)", "en": "Religion",
        "desc": "Actions clés : Se souvenir [1 action] sur les Célestes (Anges, Solars), Fiélons (Démons, Daemons, Diables), Morts-vivants et Veilleurs ; Identifier la magie divine.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=46"
    },
    "society": {
        "cat": "Compétence (Intelligence)", "title": "Société (Society)", "en": "Society",
        "desc": "Actions clés : Se souvenir [1 action] sur les Humanoïdes, l'histoire, la noblesse et les lois ; Déchiffrer un écrit ; Créer un faux document ; Subsistance urbaine.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=47"
    },
    "stealth": {
        "cat": "Compétence (Dextérité)", "title": "Discrétion (Stealth)", "en": "Stealth",
        "desc": "Actions clés : Se cacher [1 action] (contre Perception), Se faufiler [1 action] (à demi-vitesse tout en restant non détecté), Dissimuler un objet, Éviter d'être repéré (permet de lancer l'Initiative en Discrétion).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=48"
    },
    "survival": {
        "cat": "Compétence (Sagesse)", "title": "Survie (Survival)", "en": "Survival",
        "desc": "Actions clés : Pister une créature (Track), S'orienter, Subsister en milieu sauvage, Couvrir des traces.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=49"
    },
    "thievery": {
        "cat": "Compétence (Dextérité)", "title": "Vol (Thievery)", "en": "Thievery",
        "desc": "Actions clés : Crocheter une serrure [2 actions], Désamorcer un dispositif ou un piège [2 actions], Escamoter (Palm an Object), Voler à la tire.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#skills", "aon": "https://2e.aonprd.com/Skills.aspx?ID=50"
    },

    # === CONDITIONS ===
    "off-guard": {
        "cat": "Condition", "title": "Pris par surprise (Off-Guard)", "en": "Off-Guard",
        "desc": "Anciennement Pris au dépourvu (Flat-Footed) : malus de circonstance de -2 à la Classe d'armure. Déclenché par la tenaille (flanking), l'état À terre, Empoigné, Feinter ou attaquer en étant Caché.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=58"
    },
    "frightened": {
        "cat": "Condition", "title": "Effrayé X (Frightened)", "en": "Frightened",
        "desc": "Malus de statut de -X à tous tes jets et Degrés de difficulté (attaques, Classe d'armure, jets de sauvegarde, compétences, sorts). Diminue automatiquement de 1 à la fin de chacun de tes tours.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=76"
    },
    "prone": {
        "cat": "Condition", "title": "À terre (Prone)", "en": "Prone",
        "desc": "Tu es Pris par surprise (-2 à la Classe d'armure) et subis un malus de circonstance de -2 aux jets d'attaque. Se relever coûte 1 action avec le trait Mouvement (déclenche Frappe réactive).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=88"
    },
    "clumsy": {
        "cat": "Condition", "title": "Maladroit X (Clumsy)", "en": "Clumsy",
        "desc": "Malus de statut de -X à tous les jets et Degrés de difficulté basés sur la Dextérité : Classe d'armure, Réflexes, attaques à distance ou Finesse, Acrobaties, Discrétion et Vol.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=61"
    },
    "enfeebled": {
        "cat": "Condition", "title": "Affaibli X (Enfeebled)", "en": "Enfeebled",
        "desc": "Malus de statut de -X aux jets et Degrés de difficulté basés sur la Force : attaques au corps à corps (Force), dégâts au corps à corps (Force) et Athlétisme.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=71"
    },
    "slowed": {
        "cat": "Condition", "title": "Ralenti X (Slowed)", "en": "Slowed",
        "desc": "Au début de ton tour, tu gagnes X actions de moins que la normale (Ralenti 1 = 2 actions au lieu de 3). Extrêmement fort contre un boss solo !",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=92"
    },
    "stunned": {
        "cat": "Condition", "title": "Étourdi X (Stunned)", "en": "Stunned",
        "desc": "Tu ne peux pas agir (ni utiliser de réactions) et perds X actions au début de ton tour (Étourdi 1 consomme 1 action puis disparaît).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=93"
    },
    "dazzled": {
        "cat": "Condition", "title": "Ébloui (Dazzled)", "en": "Dazzled",
        "desc": "Toutes les créatures et objets sont Masqués (Concealed) pour toi : tu dois réussir un test plat Degré de difficulté 5 avant de cibler quelqu'un, sinon ton attaque ou sort échoue.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=65"
    },
    "blinded": {
        "cat": "Condition", "title": "Aveuglé (Blinded)", "en": "Blinded",
        "desc": "Tu ne vois plus rien : toutes les cibles sont Cachées (test plat Degré de difficulté 11 pour toucher), le terrain est difficile pour toi, et tu rates automatiquement les tests de Perception visuels.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=59"
    },
    "grabbed": {
        "cat": "Condition", "title": "Empoigné (Grabbed)", "en": "Grabbed",
        "desc": "Tu es Immobilisé (ne peux plus te déplacer) et Pris par surprise (-2 à la Classe d'armure). Toute action avec le trait Manipulation exige un test plat Degré de difficulté 5 pour ne pas être perdue.",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=77"
    },
    "persistent": {
        "cat": "Condition", "title": "Dégâts persistants (Persistent Damage)", "en": "Persistent Damage",
        "desc": "À la fin de chacun de tes tours, tu subis ces dégâts (par exemple 2d4 feu), puis tu fais un test plat Degré de difficulté 15 pour les stopper (Degré de difficulté 10 si un allié t'aide ou avec une méthode adaptée).",
        "local": "ultimate_pathfinder_2e_encyclopedia_en.html#conditions", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=86"
    },
    "wounded": {
        "cat": "Condition", "title": "Blessé X (Wounded)", "en": "Wounded",
        "desc": "Augmente de +1 chaque fois que tu reviens de 0 Point de vie. La prochaine fois que tu tombes à 0 Point de vie, ton état critique démarre plus gravement (+X). Se retire entièrement avec Soigner les blessures (Médecine) ou en remontant aux Points de vie maximum avec 10 minutes de repos.",
        "local": "guide_nouveau_mj_pf2e.html#soins-mort", "aon": "https://2e.aonprd.com/Conditions.aspx?ID=99"
    },

    # === TRAITS COURANTS ===
    "unique": {"cat": "Trait (Rareté)", "title": "Unique", "en": "Unique", "desc": "Entité singulière dans le monde : DD de Recall Knowledge majoré de +10 selon la règle stricte (le MJ peut l'assouplir pour un boss narratif).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=723"},
    "large": {"cat": "Trait (Taille)", "title": "Grande (Large)", "en": "Large", "desc": "Occupe un espace de 2×2 cases (10 ft × 10 ft) sur la grille tactique et dispose souvent d'une allonge de 10 pieds.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Rules.aspx?ID=2367"},
    "angel": {"cat": "Trait (Créature)", "title": "Ange (Angel)", "en": "Angel", "desc": "Messager céleste des plans supérieurs (Nirvana). Identifié via Religion ; porte presque toujours Céleste + Holy et Faiblesse Unholy.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=532"},
    "celestial": {"cat": "Trait (Créature)", "title": "Céleste (Celestial)", "en": "Celestial", "desc": "Créature extraplanaire des plans bienveillants (Anges, Archons, Azatas). Identifiée avec Religion ; typiquement sanctifiée Holy.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=552"},
    "holy": {"cat": "Trait (Sanctification)", "title": "Sacré (Holy)", "en": "Holy", "desc": "Sanctification Remaster : déclenche les faiblesses Holy des Fiélons (Démons, Daemons, Diables) et de nombreux Morts-vivants !", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=517"},
    "unholy": {"cat": "Trait (Sanctification)", "title": "Impie (Unholy)", "en": "Unholy", "desc": "Sanctification Remaster : déclenche les faiblesses Unholy des Célestes (comme le Solar !) et des Champions/Prêtres sacrés.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=521"},
    "fire": {"cat": "Trait (Élément)", "title": "Feu (Fire)", "en": "Fire", "desc": "Effet infligeant des dégâts de feu ou manipulant les flammes. Déclenche les faiblesses/résistances au Feu (et la synergie Brûle tout ! / Aura incendiaire).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=604"},
    "light": {"cat": "Trait (Magie)", "title": "Lumière (Light)", "en": "Light", "desc": "Effet lumineux qui peut dissiper ou contrer les effets de Ténèbres (Darkness) de rang inférieur ou égal.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=640"},
    "concentrate": {"cat": "Trait (Action)", "title": "Concentrer (Concentrate)", "en": "Concentrate", "desc": "Exige une attention mentale : impossible à utiliser en Rage (sauf exceptions comme Démoraliser/Chercher) et perturbé par Fasciné.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=561"},
    "manipulate": {"cat": "Trait (Action)", "title": "Manipulation (Manipulate)", "en": "Manipulate", "desc": "Exige un geste physique : déclenche Frappe réactive (Reactive Strike) des ennemis à portée, et exige un test plat DD 5 si tu es Empoigné !", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=645"},
    "versatile": {"cat": "Trait (Arme)", "title": "Polyvalente (Versatile)", "en": "Versatile", "desc": "Permet de choisir un second type de dégâts (ex. Versatile P = perforant au lieu de tranchant) à chaque attaque pour contourner les résistances.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=724"},
    "agile": {"cat": "Trait (Arme)", "title": "Agile", "en": "Agile", "desc": "Réduit le malus d'attaques multiples (MAP) à -4 sur la 2e attaque et -8 sur la 3e+ (au lieu de -5 / -10) !", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=526"},
    "finesse": {"cat": "Trait (Arme)", "title": "Finesse", "en": "Finesse", "desc": "Permet d'utiliser ta Dextérité à la place de ta Force sur le jet d'attaque (les dégâts restent basés sur la Force, sauf Roublard Voleur).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=602"},
    "backstabber": {"cat": "Trait (Arme)", "title": "Sournoise (Backstabber)", "en": "Backstabber", "desc": "Ajoute +1 dégât de précision (+2 avec une rune de puissance +3) lorsque la cible est Prise par surprise (Off-Guard).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=541"},
    "reach": {"cat": "Trait (Arme)", "title": "Allonge (Reach)", "en": "Reach", "desc": "Augmente ta portée de mêlée de +5 pieds (généralement 10 pieds / 3 m) : permet de frapper et déclencher Frappe réactive à distance sûre !", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=684"},
    "deadly": {"cat": "Trait (Arme)", "title": "Mortelle (Deadly)", "en": "Deadly", "desc": "Sur un coup critique, ajoute un dé de dégâts supplémentaire (ex. Deadly d8 → +1d8 après doublement des dégâts normaux !).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=570"},
    "fatal": {"cat": "Trait (Arme)", "title": "Fatale (Fatal)", "en": "Fatal", "desc": "Sur un coup critique, TOUS les dés d'arme passent au dé indiqué (ex. d6 → d10), puis on ajoute encore 1 dé bonus après doublement !", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=597"},
    "two-hand": {"cat": "Trait (Arme)", "title": "Deux mains (Two-Hand)", "en": "Two-Hand", "desc": "Arme utilisable à 1 main (avec bouclier) ou à 2 mains pour passer à un dé de dégâts supérieur (ex. Épée bâtarde d8 → d12).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=718"},
    "sweep": {"cat": "Trait (Arme)", "title": "Balayage (Sweep)", "en": "Sweep", "desc": "Bonus de circonstance de +1 au jet d'attaque si tu as déjà attaqué une autre créature différente pendant ce tour.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=708"},
    "shove": {"cat": "Trait (Arme)", "title": "Bousculade (Shove)", "en": "Shove", "desc": "Permet d'utiliser l'action Pousser (Athlétisme) avec cette arme même sans main libre, en ajoutant son bonus d'objet.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=693"},
    "trip": {"cat": "Trait (Arme)", "title": "Croc-en-jambe (Trip)", "en": "Trip", "desc": "Permet de faire un Croc-en-jambe (Athlétisme) avec cette arme sans main libre (et à 10 ft si l'arme a Allonge !).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=716"},
    "parry": {"cat": "Trait (Arme)", "title": "Parade (Parry)", "en": "Parry", "desc": "Action [1] : positionne l'arme défensivement pour gagner +1 circonstance à la CA jusqu'au début de ton prochain tour.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=667"},
    "forceful": {"cat": "Trait (Arme)", "title": "Puissante (Forceful)", "en": "Forceful", "desc": "Ajoute +1 dégât de circonstance par dé d'arme sur la 2e attaque du tour, et +2 par dé sur la 3e+ attaque.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=611"},
    "unarmed": {"cat": "Trait (Attaque)", "title": "Mains nues (Unarmed)", "en": "Unarmed", "desc": "Attaque naturelle (mâchoires, poings, griffes) qui ne nécessite pas d'arme tenue et ne peut pas être désarmée.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=719"},
    "splash": {"cat": "Trait (Alchimie)", "title": "Éclaboussure (Splash)", "en": "Splash", "desc": "Inflige des dégâts de zone à la cible ET toutes les créatures adjacentes (même sur un échec normal !). Le Bombardier peut restreindre à la cible seule.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=699"},
    "alchemical": {"cat": "Trait (Objet)", "title": "Alchimique (Alchemical)", "en": "Alchemical", "desc": "Objet non magique créé par chimie/alchimie (bombes, élixirs, mutagènes, poisons) : fonctionne même dans une zone d'antimagie.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=528"},
    "focus": {"cat": "Trait (Magie)", "title": "Sort focalisé (Focus)", "en": "Focus", "desc": "Sort spécial coûtant 1 Point de Focalisation (rechargé en 10 min de Refocalisation entre deux combats) et automatiquement intensifié à moitié du niveau arrondi au supérieur.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=608"},
    "divine": {"cat": "Trait (Tradition)", "title": "Divine", "en": "Divine", "desc": "Magie issue des dieux et des plans extérieurs : reine des soins, protections, bénédictions et dégâts sanctifiés (Holy/Unholy).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=579"},
    "arcane": {"cat": "Trait (Tradition)", "title": "Arcanique (Arcane)", "en": "Arcane", "desc": "Magie savante et polyvalente : excelle en dégâts de zone, contrôle du terrain, buffs et utilitaires (mais quasiment aucun soin).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=534"},
    "occult": {"cat": "Trait (Tradition)", "title": "Occulte (Occult)", "en": "Occult", "desc": "Magie de l'esprit, du son et du mystère : reine des buffs/debuffs mentaux, illusions, peurs et sorts de soutien.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=662"},
    "primal": {"cat": "Trait (Tradition)", "title": "Primale (Primal)", "en": "Primal", "desc": "Magie de la nature et des éléments : combine gros dégâts élémentaires, contrôle de terrain et accès à Guérison (Heal).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=676"},
    "spirit": {"cat": "Trait (Dégâts)", "title": "Esprit (Spirit)", "en": "Spirit", "desc": "Dégâts Remaster touchant directement l'âme/l'essence spirituelle (remplace les anciens dégâts d'alignement) : touche les créatures incorporelles !", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=737"},
    "impulse": {"cat": "Trait (Kinétiste)", "title": "Impulsion (Impulse)", "en": "Impulse", "desc": "Capacité élémentaire à volonté du Kinétiste (ne coûte aucun emplacement de sort) ; porte le trait Concentration.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=502"},
    "overflow": {"cat": "Trait (Kinétiste)", "title": "Débordement (Overflow)", "en": "Overflow", "desc": "Impulsion très puissante qui éteint ton Aura cinétique après usage : il faudra utiliser Canaliser les éléments [1] pour la rallumer.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=505"},
    "goblin": {"cat": "Trait (Ascendance)", "title": "Gobelin (Goblin)", "en": "Goblin", "desc": "Élément lié à la culture ou biologie gobeline (armes, dons ou capacités accessibles aux Gobelins).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=617"},
    "combination": {"cat": "Trait (Arme)", "title": "Combinée (Combination)", "en": "Combination", "desc": "Arme disposant d'un mode mêlée et d'un mode distance (1 action [1] pour basculer entre les deux formes).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=417"},
    "thrown": {"cat": "Trait (Arme)", "title": "Lancer (Thrown)", "en": "Thrown", "desc": "Arme de mêlée qui peut être lancée à distance (attaque Dextérité, mais garde ton modificateur de Force aux dégâts !).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=711"},
    "propulsive": {"cat": "Trait (Arme)", "title": "Propulsive", "en": "Propulsive", "desc": "Ajoute la moitié de ton modificateur de Force (arrondi à l'inférieur) aux dégâts de cette arme à distance (ex. arcs longs/courts).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=677"},
    "concussive": {"cat": "Trait (Arme)", "title": "Commotion (Concussive)", "en": "Concussive", "desc": "Applique automatiquement la résistance ou faiblesse la plus avantageuse pour l'attaquant entre Perforant et Contondant.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=401"},
    "nonlethal": {"cat": "Trait (Arme)", "title": "Non létal (Nonlethal)", "en": "Nonlethal", "desc": "Met la cible inconsciente à 0 PV au lieu de la tuer (tu peux choisir d'infliger des dégâts létaux avec un malus de -2 à l'attaque).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=661"},
    "free-hand": {"cat": "Trait (Arme)", "title": "Main libre (Free-Hand)", "en": "Free-Hand", "desc": "L'arme laisse ta main libre pour tenir un objet, lancer un sort, utiliser Médecine ou Empoigner (tant que tu n'attaques pas avec en même temps).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=613"},
    "unstable": {"cat": "Trait (Inventeur)", "title": "Instable (Unstable)", "en": "Unstable", "desc": "Action puissante d'Inventeur : après usage, lance un test plat DD 15 ; en cas d'échec, tes fonctions instables surchauffent jusqu'à 10 min de réparation.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=416"},
    "modular": {"cat": "Trait (Arme)", "title": "Modulaire (Modular)", "en": "Modular", "desc": "Action [1] pour changer la configuration de l'arme et basculer entre plusieurs types de dégâts (contondant, perforant, tranchant).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=653"},
    "volley": {"cat": "Trait (Arme)", "title": "Volée (Volley)", "en": "Volley", "desc": "Arme longue portée (ex. Arc long) subissant un malus de -2 aux attaques contre des cibles trop proches (dans la distance indiquée, ex. ≤ 30 ft).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=730"},
    "mental": {"cat": "Trait (Effet)", "title": "Mental", "en": "Mental", "desc": "Affecte l'esprit de la cible : sans effet contre les créatures Dénuées d'esprit (Mindless) comme de nombreux squelettes, zombies ou automates.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=647"},
    "healing": {"cat": "Trait (Magie)", "title": "Guérison (Healing)", "en": "Healing", "desc": "Restaure des Points de Vie ou soigne une affliction.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=623"},
    "cold": {"cat": "Trait (Élément)", "title": "Froid (Cold)", "en": "Cold", "desc": "Inflige des dégâts de froid / glace ; déclenche les faiblesses et résistances au Froid.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=555"},
    "acid": {"cat": "Trait (Élément)", "title": "Acide (Acid)", "en": "Acid", "desc": "Inflige des dégâts d'acide corrosif ; déclenche les faiblesses et résistances à l'Acide.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=524"},
    "electricity": {"cat": "Trait (Élément)", "title": "Électricité (Electricity)", "en": "Electricity", "desc": "Inflige des dégâts électriques / foudre ; déclenche les faiblesses et résistances à l'Électricité.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=586"},
    "sonic": {"cat": "Trait (Élément)", "title": "Son (Sonic)", "en": "Sonic", "desc": "Inflige des dégâts soniques (très rarement résistés dans le Bestiaire !).", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=697"},
    "void": {"cat": "Trait (Énergie)", "title": "Vide (Void)", "en": "Void", "desc": "Ex-Énergie négative (Remaster) : blesse les vivants (et déclenche la faiblesse Vide de certains célestes/créatures), soigne souvent les morts-vivants.", "local": "guide_traits_pf2e.html", "aon": "https://2e.aonprd.com/Traits.aspx?ID=510"},
}

# Shared CSS & JS snippet for clickable references + instant French popup modal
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
    "for":"str","force":"str","strength":"str",
    "dex":"dex","dextérité":"dex","dexterity":"dex",
    "con":"con","constitution":"con",
    "int":"int","intelligence":"int",
    "sag":"wis","sagesse":"wis","wis":"wis","wisdom":"wis",
    "cha":"cha","charisme":"cha","charisma":"cha",
    "vigueur":"fort","fortitude":"fort","vig":"fort",
    "réflexes":"ref","reflex":"ref","réf":"ref",
    "volonté":"will","will":"will","vol":"will",
    "perception":"perception",
    "acrobaties":"acrobatics","arcanes":"arcana","artisanat":"crafting","athlétisme":"athletics",
    "diplomatie":"diplomacy","discrétion":"stealth","duperie":"deception","intimidation":"intimidation",
    "médecine":"medicine","nature":"nature","occultisme":"occultism","religion":"religion",
    "représentation":"performance","société":"society","survie":"survival","vol (comp)":"thievery","thievery":"thievery",
    "grande":"large","ange":"angel","céleste":"celestial","feu":"fire","lumière":"light",
    "concentrer":"concentrate","concentration":"concentrate","manipulation":"manipulate",
    "ébloui":"dazzled","aveuglé":"blinded","maladroit":"clumsy","affaibli":"enfeebled",
    "ralenti":"slowed","étourdi":"stunned","effrayé":"frightened","à terre":"prone",
    "pris par surprise":"off-guard","empoigné":"grabbed","blessé":"wounded","dégâts persistants":"persistent",
    "sacré":"holy","impie":"unholy","vide":"void","esprit":"spirit","froid":"cold","acide":"acid",
    "électricité":"electricity","son":"sonic","polyvalente":"versatile","allonge":"reach","mortelle":"deadly",
    "fatale":"fatal","deux mains":"two-hand","balayage":"sweep","bousculade":"shove","croc-en-jambe":"trip",
    "parade":"parry","mains nues":"unarmed","éclaboussure":"splash","alchimique":"alchemical","guérison":"healing",
    "arcanique":"arcane","occulte":"occult","primale":"primal","lancer":"thrown","gobelin":"goblin"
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
      title: raw,
      en: raw,
      desc: "Consulte la définition officielle dans le Guide des 561 Traits ou sur Archives of Nethys pour les règles détaillées.",
      local: "guide_traits_pf2e.html",
      aon: "https://2e.aonprd.com/Search.aspx?q=" + encodeURIComponent(raw)
    }};

    const bg = ensureRefModal();
    bg.querySelector("#refModalCat").textContent = entry.cat || "Référence PF2e";
    bg.querySelector("#refModalTitle").textContent = entry.title || raw;
    bg.querySelector("#refModalDesc").textContent = entry.desc || "";
    const links = [];
    if (entry.local) {{
      const localLabel = entry.local.includes("traits") ? "📖 Guide des 561 Traits ↗"
        : entry.local.includes("skills") ? "📖 Compétences (Encyclopédie) ↗"
        : entry.local.includes("conditions") ? "📖 Conditions (Encyclopédie) ↗"
        : entry.local.includes("dictionnaire") ? "📖 Dictionnaire du Maître du Jeu ↗"
        : "📖 Guide du Maître du Jeu ↗";
      links.push('<a class="btn btn-gold" href="' + ROOT_PREFIX + entry.local + '" target="_blank" rel="noopener">' + localLabel + '</a>');
    }}
    links.push('<a class="btn" href="' + ROOT_PREFIX + 'dictionnaire_mj_pf2e.html" target="_blank" rel="noopener">Dictionnaire du Maître du Jeu ↗</a>');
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
