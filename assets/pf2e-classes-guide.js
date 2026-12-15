/**
 * Illustrated Guide to the 25 Classes & 147 Subclasses — UI Controller
 * Depends on: PF2ECore, data/compendium.js, data/classes_guide_lore.js.
 */
(function () {
  "use strict";

  const DATA = window.PF2E_DATA || {};
  const CLASSES_DATA = DATA.CLASSES_DATA || [];
  const CONDITIONS_DATA = DATA.CONDITIONS_DATA || [];
  const SKILLS_DATA = DATA.SKILLS_DATA || [];
  const TRAITS_DATA = DATA.TRAITS_DATA || [];
  const EXTRA = DATA.CLASSES_GUIDE_EXTRA || {};

  const {
    bindButtonGroup,
    storage,
    highlightElement,
    printSingleArticle,
    escapeHtml,
    createGlossaryHelper,
    bindModal
  } = window.PF2ECore;

  // =========================================================================
  // 1. STATE & I18N (FR / EN)
  // =========================================================================
  const GM_KEY = "pf2e_cg_gm_v1";
  const LANG_KEY = "pf2e_cg_lang_v1";
  const ANALYZER_KEY = "pf2e_cg_analyzer_v1";

  let showGm = storage.getJSON(GM_KEY, true);
  let lang = window.PF2ECore.getLang("fr", LANG_KEY);
  let activeRole = "all";
  let allSubsOpen = false;
  let analyzerSlots = storage.getJSON(ANALYZER_KEY, ["fighter", "cleric", "rogue", "wizard"]);
  if (!Array.isArray(analyzerSlots) || analyzerSlots.length !== 4) {
    analyzerSlots = ["fighter", "cleric", "rogue", "wizard"];
  }

  const I18N = {
    fr: {
      headerTitle: "Atlas des 25 Classes &amp; Sous-classes",
      headerSub: "Pathfinder 2e Remaster • Lore, Mécaniques, Blasons &amp; Guide MJ Débutant",
      navIntro: "1. Rôles &amp; Schémas",
      navGm: "2. Guide MJ Débutant",
      navAtlas: "3. 25 Classes (147 Sous-classes)",
      navCompare: "4. Comparateur",
      navEnc: "Encyclopédie ↗",
      navBestiary: "Bestiaire ↗",
      navRk: "Guide RK &amp; Cantrips ↗",
      gmOn: "Mode MJ : ON",
      gmOff: "Mode MJ : MASQUÉ",
      langLabel: "Langue : FR",
      heroBadge: "Pathfinder 2e Remaster • Atlas Illustré &amp; Compagnon du MJ Débutant",
      heroTitle: 'Comprendre les <span class="text-[#d4af37]">25 Classes</span> &amp; <span class="text-[#d4af37]">147 Sous-classes</span>',
      heroLead: "Lore de chaque classe, boucle tactique en 3 actions, spécificités techniques Remaster, blasons illustrés, décryptage complet des 147 sous-classes et encarts pratiques pour aider un Maître de Jeu débutant à arbitrer et faire briller toute sa table.",
      heroPill1: '<strong class="text-[#eab308]">25 Blasons SVG :</strong> Identité visuelle &amp; lore de chaque classe',
      heroPill2: '<strong class="text-sky-300">147 Sous-classes :</strong> Instincts, Muses, Causes, Lignages, Patrons...',
      heroPill3: '<strong class="text-emerald-400">Analyseur de Table MJ :</strong> Diagnostique la compo de vos 4 joueurs',
      sec1Title: "1. Cartographie Visuelle : Rôles, Traditions &amp; Complexité",
      sec1Sub: "Trois schémas pour situer instantanément comment chaque classe fonctionne dans Pathfinder 2e.",
      diag1Title: "1.1 Les 4 Traditions Magiques (et Martiaux)",
      diag1Desc: "En PF2e, <strong>Sorcerer</strong>, <strong>Witch</strong> et <strong>Summoner</strong> changent de tradition selon leur sous-classe. Les martiaux n'ont pas de sorts mais portent la précision et les PV du groupe.",
      diag2Title: "1.2 Le Cercle d'Or d'une Équipe PF2e",
      diag2Desc: "Dans PF2e, un héros isolé rate souvent. Mais <strong>Tenaille (-2 CA) + Chant (+1) + Peur (-1) = +4 d'écart</strong>, quadruplant les chances de coup critique !",
      diag3Title: "1.3 Courbe de Complexité (Prise en Main)",
      diag3Desc: "Toutes les classes sont <strong>équilibrées</strong> en puissance : la complexité mesure uniquement le nombre de règles et de choix à gérer à la table.",
      gmBadge: "Spécial Maître de Jeu Débutant",
      sec2Title: "2. Préparer sa Table &amp; Éviter les Pièges de Classes",
      sec2Sub: "Tout ce qu'un MJ débutant gagne à savoir dès la Session 0 sur les classes de ses joueurs.",
      analyzerTitle: "2.1 Analyseur de Groupe MJ (Choisissez jusqu'à 4 Classes)",
      analyzerDesc: "Sélectionnez les classes de vos joueurs pour obtenir un diagnostic d'équilibre, des alertes de règles et des idées de trésors.",
      resetBtn: "Réinitialiser",
      gmCard1Title: "1. Le Soin Hors-Combat (Vital !)",
      gmCard1Desc: "L'équilibrage PF2e suppose que le groupe remonte ses PV entre les combats. Assurez-vous qu'<strong>au moins 1 PJ</strong> ait <strong>Médecine (Treat Wounds)</strong>, <em>Lay on Hands</em>, un <em>Familier Leshy</em> ou <em>Ocean's Balm</em> — sinon, donnez des potions de soin !",
      gmCard2Title: "2. Les Runes Fondamentales",
      gmCard2Desc: "Les monstres sont calibrés en supposant que vos martiaux (et le Moine via ses <em>Handwraps</em> !) obtiennent : <strong>+1 Arme</strong> (Niv. 2), <strong>Striking 2dX</strong> (Niv. 4), <strong>+1 Armure</strong> (Niv. 5), <strong>Resilient</strong> (Niv. 8).",
      gmCard3Title: "3. Parchemins, Bâtons &amp; Formules",
      gmCard3Desc: "Les lanceurs préparés (<em>Wizard, Cleric, Druid, Witch</em>) et l'<em>Alchemist</em> adorent trouver des <strong>parchemins</strong>, <strong>grimoires ennemis</strong>, <strong>formules</strong> et un <strong>Bâton magique (Staff)</strong> dans le butin dès le Niveau 3.",
      gmCard4Title: "4. Rareté : Commun vs Rare",
      gmCard4Desc: "Les classes <strong>Peu Communes</strong> (<em>Gunslinger, Inventor</em>) ou <strong>Rares</strong> (<em>Exemplar</em>) sont équilibrées mécaniquement, mais vérifiez en Session 0 si les armes à feu ou étincelles divines collent à l'ambiance de votre monde.",
      gmTrapsTitle: "2.2 Les 8 Règles de Classes qui Surprennent les MJ Débutants",
      sec3Title: "3. Atlas Illustré des 25 Classes &amp; 147 Sous-classes",
      sec3Sub: "Lore immersif, blason vectoriel unique, spécificités techniques, forces/vigilance, conseils MJ et toutes les sous-classes détaillées.",
      expandSubsBtn: "Tout déplier (Sous-classes)",
      collapseSubsBtn: "Tout replier (Sous-classes)",
      searchPlaceholder: "Rechercher classe, sous-classe, lore, mécanique ou conseil MJ...",
      emptyMsg: "Aucune classe ne correspond à vos filtres.",
      sec4Title: "4. Tableau Comparatif Rapide des 25 Classes",
      sec4Sub: "Vue synthétique pour comparer PV, attribut clé, tradition, complexité et sourcebook en un coup d'œil.",
      loreLbl: "Lore &amp; Identité",
      techLbl: "Spécificités Techniques &amp; Châssis",
      loopLbl: "Boucle Tactique (3 Actions)",
      strengthsLbl: "Points Forts",
      weaknessesLbl: "Points de Vigilance",
      gmBoxLbl: "Spécial MJ Débutant",
      profLbl: "Maîtrises de Départ",
      printLbl: "🖨 Imprimer",
      aonLbl: "Page Officielle AoN ↗",
      encJumpLbl: "Voir Fiches PJ ↗",
      compLabels: ["", "★ Accessible (Niv. 1)", "★★ Tactique (Niv. 2)", "★★★ Avancée (Niv. 3)"],
      svgArcTitle: "ARCANE (Matière / Esprit)",
      svgArcSub: "AoE, Murs, Téléportation, Illusions",
      svgArcNote: "✗ Aucun sort de soin (Heal)",
      svgDivTitle: "DIVINE (Esprit / Vie)",
      svgDivSub: "Soins (Heal), Buffs, Anti-Mal",
      svgDivNote: "✓ Meilleure survie & dissipation",
      svgOccTitle: "OCCULTE (Esprit / Temps)",
      svgOccSub: "Contrôle Volonté, Soothe, Temps",
      svgOccNote: "! Faible vs Sans-Esprit (vases)",
      svgPriTitle: "PRIMORDIALE (Nature / Vie)",
      svgPriSub: "Éléments, Météo, Métamorphose",
      svgPriNote: "✓ AoE élémentaires + Heal !",
      svgCenterTrad: "4 ESSENCES + MARTIAUX",
      svgTriTop: "SUPPORT & CONTRÔLE",
      svgTriTopSub: "+1/+2 Statut • Soins • Slow / Fear",
      svgTriDef: "DÉFENSEUR",
      svgTriDefSub: "Tenaille • Bouclier • Réactions",
      svgTriStrSub: "Exploite Off-Guard → Crits !",
      svgTriMidSub: "Treat Wounds • Pièges • RK",
      svgTier1Title: "★ NIVEAU 1 — ACCESSIBLE (Idéal 1re Partie)",
      svgTier1Sub: "Boucle d'action claire, peu de micro-ressources à suivre.",
      svgTier2Title: "★★ NIVEAU 2 — TACTIQUE (Sous-systèmes clairs)",
      svgTier2Sub: "Gestion de Panache, Familier, Préparation ou Rechargement.",
      svgTier3Title: "★★★ NIVEAU 3 — AVANCÉ (Joueurs / MJ habitués)",
      svgTier3Sub: "Économie d'actions exigeante, double entité ou malédictions.",
      gmTrap1: '<strong class="text-red-300">Fighter — Frappe Réactive dès le Niv. 1 :</strong> <span class="text-[#e6e9f0]/90">Seule classe à l\'avoir au Niv. 1 (avec des monstres rares). Tout mouvement imprudent ou sort au contact déclenche une attaque gratuite !</span>',
      gmTrap2: '<strong class="text-amber-300">Champion — Frapper ses alliés :</strong> <span class="text-[#e6e9f0]/90">Si vos monstres n\'attaquent que le Champion, sa Réaction ne sert jamais. Visez parfois ses alliés dans son aura de 4,5 m pour qu\'il brille !</span>',
      gmTrap3: '<strong class="text-red-400">Barbarian Remaster — Rage gratuite :</strong> <span class="text-[#e6e9f0]/90">Plus de malus de -1 CA en Remaster, et la Rage se lance gratuitement sur l\'Initiative. Mais attention : pas d\'actions Concentration (sorts, Recall Knowledge).</span>',
      gmTrap4: '<strong class="text-sky-300">Investigator — Pursue a Lead :</strong> <span class="text-[#e6e9f0]/90">Donnez-lui un indice avant l\'action (empreinte, sceau, note) pour qu\'il déclenche son Stratagème en Action Gratuite.</span>',
      gmTrap5: '<strong class="text-teal-300">Kineticist — Pas des sorts :</strong> <span class="text-[#e6e9f0]/90">Ses Impulsions ne consomment aucun emplacement et ne sont pas des sorts (seules celles avec le trait Manipulation provoquent Frappe Réactive).</span>',
      gmTrap6: '<strong class="text-purple-300">Summoner — Dégâts de zone (AoE) :</strong> <span class="text-[#e6e9f0]/90">Une Boule de Feu qui touche Summoner + Eidolon fait faire deux sauvegardes mais n\'applique que le pire dégât UNE SEULE fois sur leurs PV communs !</span>',
      gmTrap7: '<strong class="text-emerald-300">Witch — Ne tuez pas le Familier :</strong> <span class="text-[#e6e9f0]/90">Ne focus-firez pas le familier gratuitement (et même s\'il meurt, le Patron le ressuscite le lendemain matin).</span>',
      gmTrap8: '<strong class="text-sky-400">Rogue — Surprise Attack au Tour 1 :</strong> <span class="text-[#e6e9f0]/90">Si le Roublard roule l\'Initiative avec Discrétion ou Duperie, tous les ennemis n\'ayant pas encore agi sont Pris au dépourvu contre lui !</span>',
      optAllTrad: "Toutes Traditions",
      optNonMag: "Non-Magique (Martial)",
      optOccult: "Occulte",
      optPrimal: "Primordiale",
      optVariable: "Variable (au choix)",
      optAllComp: "Toute complexité",
      optComp1: "★ Accessible (Niv. 1)",
      optComp2: "★★ Tactique (Niv. 2)",
      optComp3: "★★★ Avancée (Niv. 3)",
      optAllSources: "Tous les Livres",
      optAllRoles: "Tous Rôles (25)",
      thClass: "Classe",
      thRole: "Rôle",
      thTrad: "Tradition",
      thKey: "Clé",
      thHp: "PV/niv",
      thComp: "Complexité",
      thSubs: "Sous-classes",
      thSource: "Source",
      diag4Title: "1.4 Courbe de Progression d'un Personnage (Niv. 1 → 20)",
      diag4Badge: "Paliers clés communs à toutes les classes PF2e",
      svgProgHead: "PALIERS DE PUISSANCE AUTOMATIQUES & ÉQUIPEMENT",
      svgProg1T: "NIV. 1 — FONDATIONS",
      svgProg1A: "4 Boosts (+4 carac. clé)",
      svgProg1B: "Qualifié attaque / défense",
      svgProg1C: "Sous-classe + Sorts rang 1",
      svgProg2T: "NIV. 2–4 — PREMIÈRES RUNES",
      svgProg2A: "Niv. 2 : Arme +1 (Précision)",
      svgProg2B: "Niv. 4 : Rune Striking (2 dés)",
      svgProg2C: "Dons d'archétype & Bâtons",
      svgProg3T: "NIV. 5–6 — PALIER MARTIAL",
      svgProg3A: "Niv. 5 : +4 Boosts (CA/PV/Atk)",
      svgProg3B: "Martiaux : Armes Expert",
      svgProg3C: "Armure +1 (Niv. 5)",
      svgProg4T: "NIV. 7–9 — SORTS & RÉSILIENCE",
      svgProg4A: "Niv. 7 : Lanceurs Expert (DD)",
      svgProg4B: "Niv. 8 : Armure Résiliente (+1 JS)",
      svgProg4C: "Spécialisation d'arme/comp.",
      svgProg5T: "NIV. 10–12 — HÉROS CONFIRMÉS",
      svgProg5A: "Niv. 10 : +4 Boosts (+5 clé)",
      svgProg5B: "Arme +2 (Niv. 10), Striking Sup. (12)",
      svgProg5C: "Vol, Téléportation & Anneaux",
      svgProg6T: "NIV. 13–16 — MAÎTRISE ÉLITE",
      svgProg6A: "Niv. 13 : Armes Maître / Armures",
      svgProg6B: "Niv. 15 : Sorts Maître + Comp. Lég.",
      svgProg6C: "Boosts de carac. Niv. 15",
      svgProg7T: "NIV. 17–20 — SOMMET MYTHIQUE",
      svgProg7A: "Niv. 17 : Objets Apex (+1/+4)",
      svgProg7B: "Sorts Rang 10 & Arme Maj. (19)",
      svgProg7C: "Niv. 20 : +4 Boosts & Don ultime",
      svgProg8T: "RÈGLE D'OR DES MATHS",
      svgProg8A: "Chaque +1 compte (~15% impact)",
      svgProg8B: "Maîtrise = Niveau + 2/4/6/8",
      svgProg8C: "Pas de build raté si carac. clé max",
      styleTitle: "1.5 Quelle Classe Choisir selon Votre Style de Jeu ?",
      styleHint: "Cliquez sur une classe pour ouvrir directement sa fiche détaillée ci-dessous",
      style1T: "Bouclier &amp; Ligne de Front",
      style1D: "Tenir la position, absorber les coups, protéger les alliés avec des réactions d'opportunité ou de rétribution.",
      style2T: "Brute, Critique &amp; Tir d'Élite",
      style2D: "Maximiser les gros chiffres sur un coup critique, foncer au contact ou éliminer une cible prioritaire à distance.",
      style3T: "Grimoires, Arcanes &amp; Contrôle",
      style3D: "Façonner le champ de bataille avec des murs, des zones élémentaires, des illusions et des affaiblissements ciblés.",
      style4T: "Soins, Auras &amp; Soutien d'Équipe",
      style4D: "Multiplier l'efficacité de tout le groupe avec des +1 vitaux, des soins massifs d'urgence et des dissipations.",
      style5T: "Ruse, Enquête &amp; Précision",
      style5D: "Dominer les compétences hors combat, désamorcer les pièges, lire les faiblesses et attaquer au point faible.",
      style6T: "Éléments, Alchimie &amp; Duo",
      style6D: "Briller par la polyvalence : magie sans emplacements, gadgets, compagnons ou créatures liées au combat.",
      gmCadenceTitle: "2.3 Pauses de 10 Minutes, Ressources &amp; Runes Fondamentales (Niv. 1–10)",
      gmCadenceBadge: "Équilibre vital pour le MJ débutant",
      gmRest10T: "Ce qui se recharge en 10 minutes (Hors Combat)",
      gmRest10D: "• <strong>Points de Vie</strong> via <em>Soigner les blessures</em> (Médecine DD 15) ou sorts de Focus.<br>• <strong>Points de Focalisation (Focus)</strong> : 1 point récupéré par tranche de 10 min de pause.<br>• <strong>Bouclier &amp; Gadgets</strong> : réparation via Artisanat ou recharge de fioles polyvalentes.",
      gmRestDailyT: "Ce qui ne revient qu'au Repos Long (8h)",
      gmRestDailyD: "• <strong>Emplacements de sorts</strong> (Wizard, Cleric, Sorcerer...) et <strong>Fontaine Divine</strong>.<br>• <strong>Réactifs quotidiens</strong> de l'Alchemist et préparations du matin.<br>• <strong>État Blessé / Condamné</strong> et parchemins/potions dépensés. Laissez souvent 10–30 min entre deux combats !",
      thRuneLv: "Niveau",
      thRuneMartial: "Martiaux (Armes &amp; Armures)",
      thRuneCaster: "Lanceurs &amp; Spécialistes",
      thRuneWhy: "Pourquoi c'est obligatoire",
      rune2Lv: "Niv. 2",
      rune2M: "Rune d'arme <strong>+1</strong> (Potency, ~35 po)",
      rune2C: "Parchemins rang 1, potions, outils +1",
      rune2W: "Compense la montée d'Armure des monstres Niv. 2–3.",
      rune4Lv: "Niv. 4",
      rune4M: "Rune <strong>Striking</strong> (2 dés de dégâts, ~65 po)",
      rune4C: "Bâton magique (Staff) &amp; Baguette (Wand)",
      rune4W: "Saut de PV ennemis : sans Striking, les combats traînent x2.",
      rune5Lv: "Niv. 5",
      rune5M: "Rune d'armure <strong>+1</strong> (~160 po)",
      rune5C: "Objets de compétence +1 (~60–100 po)",
      rune5W: "Maintient l'écart critique face aux boss Niv. 6–7.",
      rune8Lv: "Niv. 8–10",
      rune8M: "Armure <strong>Resilient</strong> (Niv.8) + Arme <strong>+2</strong> (Niv.10)",
      rune8C: "Bâtons supérieurs, Grimoires, Objets +2",
      rune8W: "Protège les jets de sauvegarde contre sorts &amp; poisons mortels.",
      gmScaleTitle: "2.4 Adapter sa Table : Taille de Groupe, Rôles Manquants &amp; Boss",
      scale1T: "1. Groupe de 3 ou 5+ Joueurs",
      scale1D: "La règle PF2e est calibrée pour <strong>4 PJ</strong>. À 3 PJ : retirez 1 sbire ou appliquez le gabarit <em>Weak (-2 à tout, -10 à -20 PV)</em> au boss. À 5 PJ : ajoutez 1 sbire plutôt que de monter le boss d'un niveau.",
      scale2T: "2. Aucun Soigneur Magique dans l'Équipe ?",
      scale2D: "Ne forcez personne à jouer Cleric ! Demandez à <strong>deux PJ</strong> d'être Qualifiés en <em>Médecine</em> avec des Dons comme <em>Continual Recovery</em>, et glissez des Élixirs de Vie dans le butin.",
      scale3T: "3. Attention au Boss Solo Niv.+3 aux Niveaux 1–3",
      scale3D: "À bas niveau, un ennemi Niv.+3 peut one-shot un mage sur un critique. Préférez un chef <strong>Niv.+1 ou +2 avec 2 sbires Niv.-1</strong> : combat plus fluide et tactique !",
      scale4T: "4. Se Souvenir des Connaissances (Recall Knowledge)",
      scale4D: "Encouragez Investigator, Wizard, Bard, Ranger et Thaumaturge à identifier les monstres : révélez toujours leur <strong>pire sauvegarde</strong>, leurs <strong>immunités</strong> ou leur <strong>pouvoir signature</strong>.",
      attrPriorityLbl: "Priorité d'Attributs",
      progressionLbl: "Paliers de Maîtrise (Niv. 1 → 20)",
      turnExampleLbl: "Exemple Concret de Tour(s) en Combat",
      keyFeatsGearLbl: "Dons Clés &amp; Équipement Recommandé",
      gmShineLbl: "Comment le faire briller",
      gmChallengeLbl: "Comment le mettre au défi",
      gmLootLbl: "Butin idéal à lui donner",
      gmTrapLbl: "Piège de règles à surveiller"
    },
    en: {
      headerTitle: "Atlas of 25 Classes &amp; Subclasses",
      headerSub: "Pathfinder 2e Remaster • Lore, Mechanics, Emblems &amp; Beginner GM Guide",
      navIntro: "1. Roles &amp; Diagrams",
      navGm: "2. Beginner GM Guide",
      navAtlas: "3. 25 Classes (147 Subclasses)",
      navCompare: "4. Comparison Table",
      navEnc: "Encyclopedia ↗",
      navBestiary: "Bestiary ↗",
      navRk: "RK &amp; Cantrips Guide ↗",
      gmOn: "GM Mode: ON",
      gmOff: "GM Mode: HIDDEN",
      langLabel: "Lang: EN",
      heroBadge: "Pathfinder 2e Remaster • Illustrated Atlas &amp; Beginner GM Companion",
      heroTitle: 'Master All <span class="text-[#d4af37]">25 Classes</span> &amp; <span class="text-[#d4af37]">147 Subclasses</span>',
      heroLead: "Immersive class lore, 3-action combat loops, Remaster technical specifics, custom SVG crests, all 147 subclasses explained, and practical beginner GM advice to help your table shine.",
      heroPill1: '<strong class="text-[#eab308]">25 SVG Crests:</strong> Visual identity &amp; lore for every class',
      heroPill2: '<strong class="text-sky-300">147 Subclasses:</strong> Instincts, Muses, Causes, Bloodlines, Patrons...',
      heroPill3: '<strong class="text-emerald-400">GM Party Analyzer:</strong> Diagnose your 4-player composition',
      sec1Title: "1. Visual Mapping: Roles, Traditions &amp; Complexity",
      sec1Sub: "Three visual diagrams to instantly understand how every class fits into Pathfinder 2e.",
      diag1Title: "1.1 The 4 Magic Traditions (and Martials)",
      diag1Desc: "In PF2e, <strong>Sorcerer</strong>, <strong>Witch</strong>, and <strong>Summoner</strong> change tradition by subclass. Martials carry party HP and single-target precision.",
      diag2Title: "1.2 The PF2e Golden Synergy Circle",
      diag2Desc: "A solo hero misses often. <strong>Flanking (-2 AC) + Anthem (+1) + Frightened (-1) = +4 swing</strong>, quadrupling critical hit odds!",
      diag3Title: "1.3 Complexity Ladder (Ease of Play)",
      diag3Desc: "All classes are <strong>power-balanced</strong>: complexity only measures how many subsystems and action loops a player tracks at the table.",
      gmBadge: "Beginner Game Master Special",
      sec2Title: "2. Table Prep &amp; Classic Class Pitfalls",
      sec2Sub: "Everything a beginner GM benefits from knowing at Session 0 about their players' classes.",
      analyzerTitle: "2.1 GM Party Analyzer (Pick up to 4 Classes)",
      analyzerDesc: "Select your players' classes for an instant balance diagnosis, rules alerts, and tailored treasure ideas.",
      resetBtn: "Reset",
      gmCard1Title: "1. Out-of-Combat Healing (Vital!)",
      gmCard1Desc: "PF2e math assumes the party tops off HP between fights. Ensure <strong>at least 1 PC</strong> has <strong>Medicine (Treat Wounds)</strong>, <em>Lay on Hands</em>, a <em>Leshy Familiar</em>, or <em>Ocean's Balm</em>—or seed healing potions!",
      gmCard2Title: "2. Fundamental Runes",
      gmCard2Desc: "Monsters expect martials (and Monks via <em>Handwraps</em>!) to get: <strong>+1 Weapon</strong> (Lv 2), <strong>Striking 2dX</strong> (Lv 4), <strong>+1 Armor</strong> (Lv 5), and <strong>Resilient</strong> (Lv 8).",
      gmCard3Title: "3. Scrolls, Staves &amp; Formulas",
      gmCard3Desc: "Prepared casters (<em>Wizard, Cleric, Druid, Witch</em>) and <em>Alchemists</em> thrive when finding <strong>scrolls</strong>, <strong>spellbooks</strong>, <strong>formulas</strong>, and a <strong>Staff</strong> by Level 3.",
      gmCard4Title: "4. Rarity: Common vs. Rare",
      gmCard4Desc: "<strong>Uncommon</strong> (<em>Gunslinger, Inventor</em>) and <strong>Rare</strong> (<em>Exemplar</em>) classes are mechanically balanced, but confirm in Session 0 that firearms or mythic sparks fit your setting.",
      gmTrapsTitle: "2.2 8 Class Rules That Surprise Beginner GMs",
      sec3Title: "3. Illustrated Atlas of 25 Classes &amp; 147 Subclasses",
      sec3Sub: "Immersive lore, unique vector crest, technical specifics, strengths/watch-outs, GM tips, and every subclass detailed.",
      expandSubsBtn: "Expand All (Subclasses)",
      collapseSubsBtn: "Collapse All (Subclasses)",
      searchPlaceholder: "Search class, subclass, lore, mechanic, or GM tip...",
      emptyMsg: "No classes match your current filters.",
      sec4Title: "4. Quick Comparison Table of All 25 Classes",
      sec4Sub: "At-a-glance summary of HP, key attribute, tradition, complexity, and sourcebook.",
      loreLbl: "Lore &amp; Identity",
      techLbl: "Technical Specifics &amp; Chassis",
      loopLbl: "3-Action Tactical Loop",
      strengthsLbl: "Key Strengths",
      weaknessesLbl: "Watch-Outs",
      gmBoxLbl: "Beginner GM Tip",
      profLbl: "Initial Proficiencies",
      printLbl: "🖨 Print",
      aonLbl: "Official AoN Page ↗",
      encJumpLbl: "View PC Sheets ↗",
      compLabels: ["", "★ Accessible (Lv 1)", "★★ Tactical (Lv 2)", "★★★ Advanced (Lv 3)"],
      svgArcTitle: "ARCANE (Matter / Mind)",
      svgArcSub: "AoE, Walls, Teleport, Illusions",
      svgArcNote: "✗ No healing spells (no Heal)",
      svgDivTitle: "DIVINE (Spirit / Life)",
      svgDivSub: "Healing (Heal), Buffs, Anti-Evil",
      svgDivNote: "✓ Best recovery & dispel",
      svgOccTitle: "OCCULT (Spirit / Mind)",
      svgOccSub: "Will Control, Soothe, Time",
      svgOccNote: "! Weak vs Mindless (oozes)",
      svgPriTitle: "PRIMAL (Matter / Life)",
      svgPriSub: "Elements, Weather, Polymorph",
      svgPriNote: "✓ Elemental AoE + Heal!",
      svgCenterTrad: "4 ESSENCES + MARTIALS",
      svgTriTop: "SUPPORT & CONTROL",
      svgTriTopSub: "+1/+2 Status • Heals • Slow / Fear",
      svgTriDef: "DEFENDER",
      svgTriDefSub: "Flank • Shield • Reactions",
      svgTriStrSub: "Exploits Off-Guard → Crits!",
      svgTriMidSub: "Treat Wounds • Traps • RK",
      svgTier1Title: "★ TIER 1 — ACCESSIBLE (Great 1st Game)",
      svgTier1Sub: "Clear action loop, very few micro-resources to track.",
      svgTier2Title: "★★ TIER 2 — TACTICAL (Clear Subsystems)",
      svgTier2Sub: "Tracks Panache, Familiar, Spell Prep, or Reloading.",
      svgTier3Title: "★★★ TIER 3 — ADVANCED (Experienced Players/GM)",
      svgTier3Sub: "Tight action economy, dual bodies, or formulas/curses.",
      gmTrap1: '<strong class="text-red-300">Fighter — Reactive Strike at Lv 1:</strong> <span class="text-[#e6e9f0]/90">Only class starting with it at Lv 1. Any careless Stride away or melee spell triggers a free strike!</span>',
      gmTrap2: '<strong class="text-amber-300">Champion — Hit Their Allies:</strong> <span class="text-[#e6e9f0]/90">If monsters only swing at the Champion\'s high AC, their Reaction sits unused. Attack nearby allies inside their 15-ft aura!</span>',
      gmTrap3: '<strong class="text-red-400">Barbarian Remaster — Free Rage:</strong> <span class="text-[#e6e9f0]/90">No -1 AC penalty in Remaster, and Rage triggers as a Free Action on Initiative. Just watch out: no Concentrate actions (spells, RK).</span>',
      gmTrap4: '<strong class="text-sky-300">Investigator — Pursue a Lead:</strong> <span class="text-[#e6e9f0]/90">Leave a clear clue before key scenes (footprint, letter, crest) so they get their Free-Action Stratagem!</span>',
      gmTrap5: '<strong class="text-teal-300">Kineticist — Not Spells:</strong> <span class="text-[#e6e9f0]/90">Impulses cost zero slots and are not spells (only Manipulate impulses provoke Reactive Strike).</span>',
      gmTrap6: '<strong class="text-purple-300">Summoner — AoE Damage Rule:</strong> <span class="text-[#e6e9f0]/90">A Fireball hitting both Summoner &amp; Eidolon triggers 2 saves, but their shared HP pool takes ONLY the single worst damage once!</span>',
      gmTrap7: '<strong class="text-emerald-300">Witch — Don\'t Snipe the Familiar:</strong> <span class="text-[#e6e9f0]/90">Don\'t focus-fire the familiar for no reason (even if killed, the Patron revives it next morning).</span>',
      gmTrap8: '<strong class="text-sky-400">Rogue — Surprise Attack on Turn 1:</strong> <span class="text-[#e6e9f0]/90">If the Rogue rolls Stealth or Deception for Initiative, all foes who haven\'t acted yet are Off-Guard to them!</span>',
      optAllTrad: "All Traditions",
      optNonMag: "Non-Magical (Martial)",
      optOccult: "Occult",
      optPrimal: "Primal",
      optVariable: "Variable (Choice)",
      optAllComp: "All Complexity",
      optComp1: "★ Accessible (Lv 1)",
      optComp2: "★★ Tactical (Lv 2)",
      optComp3: "★★★ Advanced (Lv 3)",
      optAllSources: "All Books",
      optAllRoles: "All Roles (25)",
      thClass: "Class",
      thRole: "Role",
      thTrad: "Tradition",
      thKey: "Key",
      thHp: "HP/lv",
      thComp: "Complexity",
      thSubs: "Subclasses",
      thSource: "Source",
      diag4Title: "1.4 Character Progression Curve (Lv 1 → 20)",
      diag4Badge: "Core power milestones shared across PF2e classes",
      svgProgHead: "AUTOMATIC POWER MILESTONES & GEAR",
      svgProg1T: "LV 1 — FOUNDATIONS",
      svgProg1A: "4 Boosts (+4 Key Attr.)",
      svgProg1B: "Trained attacks / defenses",
      svgProg1C: "Subclass + Rank 1 spells",
      svgProg2T: "LV 2–4 — FIRST RUNES",
      svgProg2A: "Lv 2: +1 Weapon (Potency)",
      svgProg2B: "Lv 4: Striking Rune (2 dice)",
      svgProg2C: "Archetype feats & Staves",
      svgProg3T: "LV 5–6 — MARTIAL SPIKE",
      svgProg3A: "Lv 5: +4 Boosts (AC/HP/Atk)",
      svgProg3B: "Martials: Expert Weapons",
      svgProg3C: "+1 Armor Rune (Lv 5)",
      svgProg4T: "LV 7–9 — SPELLS & RESILIENCE",
      svgProg4A: "Lv 7: Casters Expert (DC)",
      svgProg4B: "Lv 8: Resilient Armor (+1 Saves)",
      svgProg4C: "Weapon & Skill Specialization",
      svgProg5T: "LV 10–12 — SEASONED HEROES",
      svgProg5A: "Lv 10: +4 Boosts (+5 Key)",
      svgProg5B: "+2 Weapon (Lv 10), Gr. Striking (12)",
      svgProg5C: "Flight, Teleport & Rings",
      svgProg6T: "LV 13–16 — ELITE MASTERY",
      svgProg6A: "Lv 13: Master Weapons / Armor",
      svgProg6B: "Lv 15: Master Spells + Leg. Skill",
      svgProg6C: "Lv 15 Attribute Boosts",
      svgProg7T: "LV 17–20 — MYTHIC PEAK",
      svgProg7A: "Lv 17: Apex Items (+1/+4)",
      svgProg7B: "Rank 10 Spells & Major Strike (19)",
      svgProg7C: "Lv 20: +4 Boosts & Capstone Feat",
      svgProg8T: "THE GOLDEN MATH RULE",
      svgProg8A: "Every +1 matters (~15% swing)",
      svgProg8B: "Proficiency = Level + 2/4/6/8",
      svgProg8C: "Hard to brick if Key Attr. is maxed",
      styleTitle: "1.5 Which Class Fits Your Playstyle?",
      styleHint: "Click any class to jump directly to its full illustrated profile below",
      style1T: "Shield &amp; Frontline Anchor",
      style1D: "Hold the line, soak heavy blows, and punish enemies via Opportunity or Champion Reactions.",
      style2T: "Heavy Hitter, Crits &amp; Sharpshooter",
      style2D: "Chase huge critical spikes, charge into melee, or snipe priority targets from afar.",
      style3T: "Spellbooks, Arcane &amp; Battlefield Control",
      style3D: "Shape combat with walls, elemental blasts, illusions, and targeted debuffs.",
      style4T: "Healing, Auras &amp; Team Support",
      style4D: "Multiply party effectiveness with vital +1s, burst healing, and clean dispels.",
      style5T: "Cunning, Investigation &amp; Precision",
      style5D: "Dominate exploration skills, disarm hazards, expose weaknesses, and strike smart.",
      style6T: "Elements, Alchemy &amp; Dual Entities",
      style6D: "Shine through versatility: slotless magic, gadgets, companions, or bonded Eidolons.",
      gmCadenceTitle: "2.3 10-Minute Breathers, Resources &amp; Fundamental Runes (Lv 1–10)",
      gmCadenceBadge: "Essential pacing guide for beginner GMs",
      gmRest10T: "What Resets in 10 Minutes (Exploration)",
      gmRest10D: "• <strong>Hit Points</strong> via <em>Treat Wounds</em> (Medicine DC 15) or Focus healing.<br>• <strong>Focus Points</strong>: 1 Focus Point refocused per 10-minute breather.<br>• <strong>Shields &amp; Kits</strong>: quick Repair via Crafting or recharging Versatile Vials.",
      gmRestDailyT: "What Only Resets on a Daily Rest (8h)",
      gmRestDailyD: "• <strong>Spell Slots</strong> (Wizard, Cleric, Sorcerer...) and <strong>Divine Font</strong>.<br>• <strong>Daily Alchemist reagents</strong> and morning preparations.<br>• <strong>Wounded / Doomed</strong> recovery and spent consumables. Allow 10–30 min between tough fights!",
      thRuneLv: "Level",
      thRuneMartial: "Martials (Weapons &amp; Armor)",
      thRuneCaster: "Casters &amp; Specialists",
      thRuneWhy: "Why It Is Mandatory",
      rune2Lv: "Lv 2",
      rune2M: "<strong>+1 Weapon</strong> Potency Rune (~35 gp)",
      rune2C: "Rank 1 Scrolls, potions, +1 skill gear",
      rune2W: "Matches Lv 2–3 monster AC increases.",
      rune4Lv: "Lv 4",
      rune4M: "<strong>Striking</strong> Rune (2 damage dice, ~65 gp)",
      rune4C: "Magic <strong>Staff</strong> &amp; <strong>Wand</strong>",
      rune4W: "Enemy HP jumps sharply; fights drag 2x without Striking.",
      rune5Lv: "Lv 5",
      rune5M: "<strong>+1 Armor</strong> Potency Rune (~160 gp)",
      rune5C: "+1 Skill Items (~60–100 gp)",
      rune5W: "Keeps critical hit risk balanced vs Lv 6–7 bosses.",
      rune8Lv: "Lv 8–10",
      rune8M: "<strong>Resilient</strong> Armor (Lv 8) + <strong>+2 Weapon</strong> (Lv 10)",
      rune8C: "Greater Staves, Grimoires, +2 Skill Items",
      rune8W: "Protects saves against lethal mid-level spells &amp; poisons.",
      gmScaleTitle: "2.4 Table Adjustments: Party Size, Missing Roles &amp; Bosses",
      scale1T: "1. 3-Player or 5+ Player Parties",
      scale1D: "PF2e math assumes <strong>4 PCs</strong>. For 3 PCs: remove 1 minion or apply the <em>Weak (-2 everything, -10 to -20 HP)</em> template to bosses. For 5 PCs: add 1 extra minion rather than raising a boss's level.",
      scale2T: "2. Zero Magical Healers in the Party?",
      scale2D: "Never force someone to play Cleric! Just ask <strong>two PCs</strong> to take Trained <em>Medicine</em> with skill feats like <em>Continual Recovery</em>, and drop extra Elixirs of Life.",
      scale3T: "3. Beware Solo Lv+3 Bosses at Levels 1–3",
      scale3D: "At low levels, a Lv+3 solo boss can one-shot a caster on a crit. Prefer a <strong>Lv+1/+2 leader with two Lv-1 minions</strong> for smoother, more tactical fights.",
      scale4T: "4. Reward Recall Knowledge (1 Action)",
      scale4D: "Encourage Investigator, Wizard, Bard, Ranger, and Thaumaturge to identify foes: on a success, gladly share their <strong>lowest save</strong>, <strong>immunities</strong>, or <strong>signature ability</strong>.",
      attrPriorityLbl: "Attribute Priority",
      progressionLbl: "Proficiency Milestones (Lv 1 → 20)",
      turnExampleLbl: "Concrete Combat Turn Example",
      keyFeatsGearLbl: "Key Feats &amp; Recommended Gear",
      gmShineLbl: "How to Make Them Shine",
      gmChallengeLbl: "How to Challenge Them",
      gmLootLbl: "Tailored Loot Ideas",
      gmTrapLbl: "Rules Trap to Watch Out For"
    }
  };

  function t(k) {
    return (I18N[lang] && I18N[lang][k]) || I18N.fr[k] || k;
  }

  // =========================================================================
  // 2. GLOSSARY AUTO-LINKER & QUICK MODAL
  // =========================================================================
  const {
    condMap: COND_MAP,
    skillMap: SKILL_MAP,
    autoLinkHtml
  } = createGlossaryHelper(CONDITIONS_DATA, SKILLS_DATA, TRAITS_DATA);

  const modalCtrl = bindModal("cgQuickModal", ["cgCloseModalBtn", "cgCloseModalOkBtn"]);
  function openModal({ cat, title, bodyHtml, url }) {
    modalCtrl.open(() => {
      document.getElementById("cgModalCategory").textContent = cat;
      document.getElementById("cgModalTitle").textContent = title;
      document.getElementById("cgModalBody").innerHTML = bodyHtml;
      document.getElementById("cgModalAonLink").href = url;
    });
  }

  // =========================================================================
  // 3. 25 CUSTOM SVG HERALDIC CLASS ILLUSTRATIONS
  // =========================================================================
  function getClassIllustrationSvg(id, accent) {
    const c = accent || "#d4af37";
    const icons = {
      alchemist: `
        <path d="M40 24h16v6l-3 3v12l11 20a6 6 0 0 1-5 9H37a6 6 0 0 1-5-9l11-20V33l-3-3z" fill="#0d1017" stroke="${c}" stroke-width="2.4"/>
        <path d="M36 58h24l5 9a3 3 0 0 1-2.6 4.5H33.6A3 3 0 0 1 31 67z" fill="${c}" fill-opacity="0.35"/>
        <circle cx="44" cy="52" r="2.2" fill="#fde047"/><circle cx="52" cy="48" r="1.8" fill="#6ee7b7"/>
        <circle cx="67" cy="36" r="7" fill="#161b26" stroke="#f97316" stroke-width="2"/><path d="M67 29v-5l4-2" stroke="#fde047" stroke-width="2" fill="none"/>`,
      animist: `
        <path d="M48 22c-12 0-20 9-20 22 0 12 8 24 20 28 12-4 20-16 20-28 0-13-8-22-20-22z" fill="#0d1017" stroke="${c}" stroke-width="2.4"/>
        <circle cx="40" cy="42" r="3" fill="${c}"/><circle cx="56" cy="42" r="3" fill="${c}"/>
        <path d="M42 54q6 5 12 0" stroke="#fde047" stroke-width="2" fill="none"/>
        <path d="M23 30c-5-6 1-14 7-10M73 30c5-6-1-14-7-10" stroke="#7dd3fc" stroke-width="2" fill="none"/>`,
      barbarian: `
        <path d="M48 18v58" stroke="#e6e9f0" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M48 24c-15-4-24 2-25 14 10 3 18 1 25-4zM48 24c15-4 24 2 25 14-10 3-18 1-25-4z" fill="${c}" fill-opacity="0.35" stroke="${c}" stroke-width="2.2"/>
        <path d="M35 58c4 6 9 9 13 9s9-3 13-9" stroke="#fde047" stroke-width="2" fill="none"/>`,
      bard: `
        <ellipse cx="42" cy="56" rx="13" ry="15" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="2.4"/>
        <circle cx="42" cy="56" r="4" fill="#0d1017" stroke="#fde047" stroke-width="1.6"/>
        <path d="M49 44L64 24l4 3-15 20" stroke="#fde047" stroke-width="2.4" fill="none"/>
        <path d="M62 46c6-4 10 2 6 8M68 54c7-5 12 3 7 10" stroke="#e9d5ff" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
      champion: `
        <path d="M28 24h40v22c0 16-20 28-20 28S28 62 28 46z" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="2.5"/>
        <path d="M48 30l4 10 10 1-8 6 3 10-9-5-9 5 3-10-8-6 10-1z" fill="#fef08a" stroke="#d4af37" stroke-width="1.2"/>`,
      cleric: `
        <circle cx="48" cy="40" r="14" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="2.4"/>
        <path d="M48 20v54M34 40h28" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
        <path d="M32 24l5 5M64 24l-5 5M32 56l5-5M64 56l-5-5" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
      druid: `
        <path d="M48 20c14 8 20 22 14 36-4 9-14 14-14 14s-10-5-14-14c-6-14 0-28 14-36z" fill="${c}" fill-opacity="0.28" stroke="${c}" stroke-width="2.4"/>
        <path d="M48 24v48M48 38l9-6M48 48l-9-6M48 56l8-5" stroke="#bbf7d0" stroke-width="2" stroke-linecap="round"/>`,
      exemplar: `
        <path d="M48 16v58" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
        <path d="M48 16l-7 16h14z" fill="${c}" stroke="#fef08a" stroke-width="1.6"/>
        <path d="M26 42l22-6 22 6-22 6z" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="1.8"/>
        <circle cx="48" cy="42" r="5" fill="#fef08a"/>`,
      fighter: `
        <path d="M26 68L68 24M62 24h6v6M32 56l8 8" stroke="#e6e9f0" stroke-width="3" stroke-linecap="round"/>
        <path d="M70 68L28 24M34 24h-6v6M64 56l-8 8" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="48" cy="46" r="7" fill="#0d1017" stroke="#d4af37" stroke-width="2"/>`,
      gunslinger: `
        <path d="M26 44h36l6-6h6v10H54l-6 10-8-2 3-7H26z" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="2.2"/>
        <circle cx="64" cy="30" r="9" fill="none" stroke="#fde047" stroke-width="1.6" stroke-dasharray="3 2"/>
        <path d="M64 18v24M52 30h24" stroke="#fde047" stroke-width="1.5"/>`,
      inventor: `
        <circle cx="43" cy="48" r="14" fill="none" stroke="${c}" stroke-width="3.2" stroke-dasharray="6 4"/>
        <circle cx="43" cy="48" r="6" fill="#0d1017" stroke="#fde047" stroke-width="2"/>
        <circle cx="63" cy="33" r="9" fill="none" stroke="#7dd3fc" stroke-width="2.6" stroke-dasharray="4 3"/>
        <path d="M60 56l8-6-3 10 8-3" stroke="#fde047" stroke-width="2" fill="none"/>`,
      investigator: `
        <circle cx="44" cy="42" r="14" fill="#0d1017" stroke="${c}" stroke-width="2.6"/>
        <path d="M54 52l15 15" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
        <path d="M35 42q9-7 18 0q-9 7-18 0z" fill="${c}" fill-opacity="0.35" stroke="#bae6fd" stroke-width="1.5"/>
        <circle cx="44" cy="42" r="3" fill="#fde047"/>`,
      kineticist: `
        <circle cx="48" cy="46" r="19" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="10 4"/>
        <circle cx="48" cy="27" r="4.5" fill="#7dd3fc"/><circle cx="65" cy="39" r="4.5" fill="#f97316"/>
        <circle cx="59" cy="61" r="4.5" fill="#22c55e"/><circle cx="37" cy="61" r="4.5" fill="#3b82f6"/>
        <circle cx="31" cy="39" r="4.5" fill="#a855f7"/><circle cx="48" cy="46" r="6" fill="#fef08a"/>`,
      magus: `
        <path d="M26 68L68 24" stroke="#e6e9f0" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M32 54l10 10" stroke="#d4af37" stroke-width="3" stroke-linecap="round"/>
        <path d="M40 26l-8 14h10l-6 14 18-16H44l8-12z" fill="${c}" fill-opacity="0.45" stroke="#7dd3fc" stroke-width="1.8"/>`,
      monk: `
        <circle cx="48" cy="46" r="18" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="2.4"/>
        <path d="M48 28a9 9 0 0 1 0 18 9 9 0 0 0 0 18 18 18 0 0 0 0-36z" fill="${c}" fill-opacity="0.5"/>
        <circle cx="48" cy="37" r="2.8" fill="#0d1017"/><circle cx="48" cy="55" r="2.8" fill="#fef08a"/>`,
      oracle: `
        <circle cx="48" cy="46" r="17" fill="none" stroke="${c}" stroke-width="2.2" stroke-dasharray="8 3 2 3"/>
        <path d="M26 46q22-14 44 0q-22 14-44 0z" fill="#0d1017" stroke="#fde047" stroke-width="2"/>
        <circle cx="48" cy="46" r="6" fill="${c}"/><circle cx="48" cy="46" r="2.2" fill="#0d1017"/>`,
      psychic: `
        <circle cx="48" cy="46" r="7" fill="#e9d5ff" stroke="${c}" stroke-width="2"/>
        <circle cx="48" cy="46" r="14" fill="none" stroke="${c}" stroke-width="1.8" stroke-dasharray="5 3"/>
        <circle cx="48" cy="46" r="21" fill="none" stroke="#7dd3fc" stroke-width="1.4" stroke-dasharray="3 4"/>`,
      ranger: `
        <path d="M34 22c18 12 18 36 0 48" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <line x1="34" y1="22" x2="34" y2="70" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M24 46h46M64 41l7 5-7 5" stroke="#fde047" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      rogue: `
        <path d="M32 66L58 24l4 2-26 42zM64 66L38 24l-4 2 26 42z" fill="${c}" fill-opacity="0.4" stroke="${c}" stroke-width="2"/>
        <path d="M34 52h28" stroke="#fde047" stroke-width="2" stroke-dasharray="3 2"/>`,
      sorcerer: `
        <path d="M48 20c8 12 18 18 14 34-2 9-8 14-14 16-6-2-12-7-14-16-4-16 6-22 14-34z" fill="${c}" fill-opacity="0.35" stroke="${c}" stroke-width="2.4"/>
        <path d="M48 34c4 7 8 11 6 19-1 4-4 7-6 8-2-1-5-4-6-8-2-8 2-12 6-19z" fill="#fde047" fill-opacity="0.8"/>`,
      summoner: `
        <circle cx="37" cy="46" r="13" fill="none" stroke="${c}" stroke-width="2.4"/>
        <circle cx="59" cy="46" r="13" fill="none" stroke="#fde047" stroke-width="2.4"/>
        <path d="M44 46h8" stroke="#7dd3fc" stroke-width="2.5"/><circle cx="37" cy="46" r="3.5" fill="${c}"/><circle cx="59" cy="46" r="3.5" fill="#fde047"/>`,
      swashbuckler: `
        <path d="M26 66L68 24" stroke="#e6e9f0" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M30 52c4-4 12-4 14 4s-4 10-8 6" fill="none" stroke="#fde047" stroke-width="2.4"/>
        <path d="M48 24c10-6 20-2 22 6-8 2-14 0-22-6z" fill="${c}" fill-opacity="0.5" stroke="${c}" stroke-width="1.8"/>`,
      thaumaturge: `
        <path d="M32 30h16l4 14H28z" fill="${c}" fill-opacity="0.35" stroke="${c}" stroke-width="2"/>
        <circle cx="40" cy="48" r="3" fill="#fde047"/>
        <rect x="53" y="34" width="14" height="22" rx="7" fill="#0d1017" stroke="#7dd3fc" stroke-width="2"/>
        <path d="M57 42l6-4M57 48l6-4" stroke="#bae6fd" stroke-width="1.5"/>`,
      witch: `
        <path d="M54 22a20 20 0 1 0 16 32 15 15 0 1 1-16-32z" fill="${c}" fill-opacity="0.35" stroke="${c}" stroke-width="2.2"/>
        <circle cx="58" cy="40" r="2.2" fill="#fde047"/><circle cx="38" cy="54" r="6" fill="#0d1017" stroke="#fde047" stroke-width="1.8"/>`,
      wizard: `
        <path d="M24 28l24 6 24-6v36l-24 6-24-6z" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="2.2"/>
        <path d="M48 34v36" stroke="#fde047" stroke-width="2"/>
        <path d="M36 42l4-4 4 4-4 4zM56 48l5-2-2 5-5 2z" fill="#fde047"/>`
    };
    const inner = icons[id] || `<circle cx="48" cy="46" r="14" stroke="${c}" stroke-width="2.5" fill="none"/>`;
    return `
      <svg viewBox="0 0 96 96" class="w-16 h-16 sm:w-20 sm:h-20 shrink-0" role="img" aria-label="${escapeHtml(id)} crest">
        <defs>
          <radialGradient id="crest-${id}" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="${c}" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#0d1017" stop-opacity="0.95"/>
          </radialGradient>
        </defs>
        <path d="M48 4L86 18v28c0 24-38 44-38 44S10 70 10 46V18z" fill="url(#crest-${id})" stroke="#d4af37" stroke-opacity="0.65" stroke-width="2"/>
        <path d="M48 9L81 21v25c0 20-33 38-33 38S15 66 15 46V21z" fill="none" stroke="${c}" stroke-opacity="0.4" stroke-width="1"/>
        ${inner}
      </svg>
    `;
  }

  // =========================================================================
  // 4. INTERACTIVE 4-PC TABLE ANALYZER (BEGINNER GM)
  // =========================================================================
  const analyzerSelectors = document.getElementById("cgAnalyzerSelectors");
  const analyzerOutput = document.getElementById("cgAnalyzerOutput");

  const HEALER_CLASSES = new Set(["cleric", "druid", "animist", "oracle", "bard", "alchemist", "champion", "kineticist", "investigator"]);
  const FRONTLINE_CLASSES = new Set(["fighter", "champion", "barbarian", "monk", "exemplar", "magus", "summoner", "ranger", "kineticist", "swashbuckler"]);
  const SKILL_CLASSES = new Set(["rogue", "investigator", "bard", "ranger", "thaumaturge", "inventor", "alchemist"]);

  function renderAnalyzerSelectors() {
    const opts = CLASSES_DATA.map(c => `<option value="${c.id}">${escapeHtml(c.name)} (${escapeHtml(c.role)})</option>`).join("");
    analyzerSelectors.innerHTML = [0, 1, 2, 3].map(idx => `
      <div class="bg-[#0d1017] border border-[#283044] rounded-xl p-2.5 space-y-1">
        <label for="cgSlot-${idx}" class="text-[11px] font-bold text-[#eab308] block">${lang === "fr" ? `Joueur ${idx + 1}` : `Player ${idx + 1}`}</label>
        <select id="cgSlot-${idx}" data-slot="${idx}" class="cg-analyzer-select w-full bg-[#161b26] border border-[#283044] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#d4af37]">
          <option value="none">${lang === "fr" ? "— Emplacement vide —" : "— Empty Slot —"}</option>
          ${opts}
        </select>
      </div>
    `).join("");

    analyzerSelectors.querySelectorAll(".cg-analyzer-select").forEach(sel => {
      const i = parseInt(sel.dataset.slot, 10);
      sel.value = analyzerSlots[i] || "none";
      sel.addEventListener("change", () => {
        analyzerSlots[i] = sel.value;
        storage.setJSON(ANALYZER_KEY, analyzerSlots);
        renderAnalyzerOutput();
      });
    });
  }

  function renderAnalyzerOutput() {
    const picked = analyzerSlots
      .map(id => CLASSES_DATA.find(c => c.id === id))
      .filter(Boolean);

    if (!picked.length) {
      analyzerOutput.innerHTML = `<div class="text-[#94a3b8] italic">${lang === "fr" ? "Sélectionnez au moins 1 classe ci-dessus pour analyser votre table." : "Select at least 1 class above to analyze your party."}</div>`;
      return;
    }

    const roles = [...new Set(picked.map(c => c.role))];
    const hasHealer = picked.some(c => HEALER_CLASSES.has(c.id));
    const hasFrontline = picked.some(c => FRONTLINE_CLASSES.has(c.id));
    const hasSkills = picked.some(c => SKILL_CLASSES.has(c.id));
    const advancedCount = picked.filter(c => (EXTRA[c.id]?.complexity || 2) === 3).length;

    const alerts = [];
    if (!hasHealer) {
      alerts.push(lang === "fr"
        ? "⚠️ <strong>Soin limité :</strong> Aucun soigneur naturel détecté. Vérifiez qu'au moins un joueur prend la compétence <em>Médecine</em> (+ d'outils de guérisseur) et glissez des potions de soin dans le butin !"
        : "⚠️ <strong>Low Healing:</strong> No dedicated healer detected. Ensure at least one PC takes <em>Medicine</em> (Treat Wounds) and seed Healing Potions in loot!");
    }
    if (!hasFrontline) {
      alerts.push(lang === "fr"
        ? "⚠️ <strong>Ligne de front fragile :</strong> Peu de classes résistantes au contact. Préférez des cartes avec du terrain/couverts et évitez les boss solos trop punitifs."
        : "⚠️ <strong>Fragile Frontline:</strong> Few sturdy melee PCs. Use maps with cover/chokepoints and avoid overly punishing solo bosses.");
    }
    if (!hasSkills) {
      alerts.push(lang === "fr"
        ? "💡 <strong>Exploration & Pièges :</strong> Pensez à vérifier qui s'occupe de Discrétion, Larcin (pièges) et Recall Knowledge."
        : "💡 <strong>Exploration & Traps:</strong> Check who covers Stealth, Thievery (traps), and Recall Knowledge.");
    }
    if (advancedCount >= 2) {
      alerts.push(lang === "fr"
        ? `ℹ️ <strong>${advancedCount} classes avancées (★★★) :</strong> Prévoyez quelques minutes pour revoir leurs boucles spéciales ensemble avant la partie.`
        : `ℹ️ <strong>${advancedCount} Advanced classes (★★★):</strong> Take a few minutes before play to review their unique subsystems together.`);
    }
    if (!alerts.length) {
      alerts.push(lang === "fr"
        ? "✅ <strong>Composition très équilibrée !</strong> Le groupe couvre soins, ligne de front, dégâts et compétences."
        : "✅ <strong>Very balanced party!</strong> The group covers healing, frontline, damage, and skills.");
    }

    const gmTips = picked.map(c => {
      const ex = EXTRA[c.id];
      const tip = lang === "fr" ? ex?.gmBeginnerFr : ex?.gmBeginnerEn;
      return `<li><strong class="text-[#eab308]">${escapeHtml(c.name)} :</strong> <span class="text-[#e6e9f0]/90">${escapeHtml(tip || c.gmTip)}</span></li>`;
    }).join("");

    analyzerOutput.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#283044]">
        <div class="flex flex-wrap gap-1.5">
          <span class="px-2 py-0.5 rounded bg-[#161b26] border border-[#d4af37]/40 text-[#eab308] font-bold">${picked.length} PC(s)</span>
          ${roles.map(r => `<span class="px-2 py-0.5 rounded bg-[#161b26] border border-[#283044] text-sky-300 font-semibold">${escapeHtml(r)}</span>`).join("")}
        </div>
        <div class="flex flex-wrap gap-2 text-[11px]">
          <span class="${hasHealer ? "text-emerald-400" : "text-red-400"} font-semibold">${hasHealer ? "✓" : "✗"} ${lang === "fr" ? "Soin" : "Healing"}</span>
          <span class="${hasFrontline ? "text-emerald-400" : "text-amber-400"} font-semibold">${hasFrontline ? "✓" : "✗"} ${lang === "fr" ? "Ligne de front" : "Frontline"}</span>
          <span class="${hasSkills ? "text-emerald-400" : "text-amber-400"} font-semibold">${hasSkills ? "✓" : "✗"} ${lang === "fr" ? "Compétences" : "Skills"}</span>
        </div>
      </div>
      <div class="space-y-1 text-xs">${alerts.map(a => `<p class="text-[#e6e9f0]">${a}</p>`).join("")}</div>
      <div class="pt-2 border-t border-[#283044]">
        <div class="text-[11px] font-bold uppercase tracking-wider text-[#d4af37] mb-1">${lang === "fr" ? "Rappels MJ sur mesure pour ces classes :" : "Tailored GM Reminders for this Party:"}</div>
        <ul class="space-y-1 text-xs">${gmTips}</ul>
      </div>
    `;
  }

  document.getElementById("cgAnalyzerResetBtn").addEventListener("click", () => {
    analyzerSlots = ["fighter", "cleric", "rogue", "wizard"];
    storage.setJSON(ANALYZER_KEY, analyzerSlots);
    renderAnalyzerSelectors();
    renderAnalyzerOutput();
  });

  // =========================================================================
  // 5. ATLAS RENDERER (25 CLASSES + 147 SUBCLASSES + TABLE)
  // =========================================================================
  const container = document.getElementById("cgClassesContainer");
  const quickIndex = document.getElementById("cgQuickIndex");
  const countBadge = document.getElementById("cgCountBadge");
  const emptyMsg = document.getElementById("cgEmptyMsg");
  const tableBody = document.getElementById("cgCompareTableBody");

  function renderQuickIndex() {
    quickIndex.innerHTML = CLASSES_DATA.map(c => `
      <a href="#cg-class-${c.id}" class="px-2 py-1 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#e6e9f0] hover:text-[#eab308] transition font-medium">
        ${escapeHtml(c.name)}
      </a>
    `).join("");
  }

  function renderComparisonTable() {
    tableBody.innerHTML = CLASSES_DATA.map(c => {
      const ex = EXTRA[c.id] || {};
      const compText = t("compLabels")[ex.complexity || 2] || "★★";
      return `
        <tr class="hover:bg-[#0d1017]/60">
          <td class="py-2.5 px-3.5 font-bold text-white"><a href="#cg-class-${c.id}" class="hover:text-[#eab308] underline decoration-[#283044]">${escapeHtml(c.name)}</a></td>
          <td class="py-2.5 px-3.5 text-sky-300 font-semibold">${escapeHtml(c.role)}</td>
          <td class="py-2.5 px-3.5">${escapeHtml(c.tradition)}</td>
          <td class="py-2.5 px-3.5 font-mono text-[#eab308]">${escapeHtml(c.keyAttr)}</td>
          <td class="py-2.5 px-3.5 font-mono text-emerald-300">${escapeHtml(c.hp)}</td>
          <td class="py-2.5 px-3.5">${escapeHtml(compText)}</td>
          <td class="py-2.5 px-3.5 font-mono">${(c.subclassDetails || []).length}</td>
          <td class="py-2.5 px-3.5 text-[#94a3b8]">${escapeHtml(c.source)}</td>
        </tr>
      `;
    }).join("");
  }

  function renderClassesAtlas() {
    const q = document.getElementById("cgSearchInput").value.trim().toLowerCase();
    const trad = document.getElementById("cgTradSelect").value;
    const comp = document.getElementById("cgCompSelect").value;
    const src = document.getElementById("cgSourceSelect").value;

    const filtered = CLASSES_DATA.filter(c => {
      const ex = EXTRA[c.id] || {};
      const mRole = activeRole === "all" || c.role === activeRole;
      const mTrad = trad === "all" || c.tradition === trad;
      const mComp = comp === "all" || String(ex.complexity || 2) === comp;
      const mSrc = src === "all" || c.source === src;

      const subFrBlob = Object.entries(ex.subclassesFr || {}).map(([k, v]) => `${k} ${v.focusFr} ${v.descFr}`).join(" ");
      const subEnBlob = (c.subclassDetails || []).map(sc => `${sc.name} ${sc.focus} ${sc.desc}`).join(" ");
      const gmDeepBlob = `${ex.gmDeepFr ? Object.values(ex.gmDeepFr).join(" ") : ""} ${ex.gmDeepEn ? Object.values(ex.gmDeepEn).join(" ") : ""}`;
      const blob = (
        `${c.name} ${c.role} ${c.tradition} ${c.keyAttr} ${c.source} ${c.description} ${c.loop} ${c.synergy} ${c.gmTip || ""} ` +
        `${ex.attrPriority || ""} ${ex.progressionFr || ""} ${ex.progressionEn || ""} ` +
        `${ex.loreFr || ""} ${ex.loreDeepFr || ""} ${ex.loreDeepEn || ""} ${ex.techFr || ""} ${ex.techDeepFr || ""} ${ex.techDeepEn || ""} ` +
        `${ex.turnExampleFr || ""} ${ex.turnExampleEn || ""} ${ex.keyFeatsGearFr || ""} ${ex.keyFeatsGearEn || ""} ` +
        `${ex.gmBeginnerFr || ""} ${ex.gmBeginnerEn || ""} ${gmDeepBlob} ${subFrBlob} ${subEnBlob}`
      ).toLowerCase();

      return mRole && mTrad && mComp && mSrc && (!q || blob.includes(q));
    });

    const totalSubs = filtered.reduce((acc, c) => acc + (c.subclassDetails || []).length, 0);
    countBadge.textContent = lang === "fr"
      ? `${filtered.length} classe(s) • ${totalSubs} sous-classe(s)`
      : `${filtered.length} class(es) • ${totalSubs} subclass(es)`;
    emptyMsg.classList.toggle("hidden", filtered.length > 0);

    container.innerHTML = filtered.map(c => {
      const ex = EXTRA[c.id] || {};
      const compLevel = ex.complexity || 2;
      const compBadgeClass = compLevel === 1
        ? "bg-emerald-950/70 border-emerald-700 text-emerald-300"
        : compLevel === 2
          ? "bg-sky-950/70 border-sky-700 text-sky-300"
          : "bg-red-950/70 border-red-700 text-red-300";

      const lore = lang === "fr" ? (ex.loreFr || c.description) : (ex.loreEn || c.description);
      const loreDeep = lang === "fr" ? (ex.loreDeepFr || "") : (ex.loreDeepEn || "");
      const tech = lang === "fr" ? (ex.techFr || c.loop) : (ex.techEn || c.loop);
      const techDeep = lang === "fr" ? (ex.techDeepFr || "") : (ex.techDeepEn || "");
      const loop = lang === "fr" ? (ex.loopFr || c.loop) : (ex.loopEn || c.loop);
      const turnExample = lang === "fr" ? (ex.turnExampleFr || "") : (ex.turnExampleEn || "");
      const keyFeatsGear = lang === "fr" ? (ex.keyFeatsGearFr || "") : (ex.keyFeatsGearEn || "");
      const progression = lang === "fr" ? (ex.progressionFr || "") : (ex.progressionEn || "");
      const strengths = lang === "fr" ? (ex.strengthsFr || []) : (ex.strengthsEn || []);
      const weaknesses = lang === "fr" ? (ex.weaknessesFr || []) : (ex.weaknessesEn || []);
      const gmAdvice = lang === "fr" ? (ex.gmBeginnerFr || c.gmTip) : (ex.gmBeginnerEn || c.gmTip);
      const gmDeep = lang === "fr" ? ex.gmDeepFr : ex.gmDeepEn;
      const subTitle = lang === "fr" ? (ex.subclassTitleFr || "Sous-classes") : (ex.subclassTitleEn || "Subclasses");
      const subs = c.subclassDetails || [];

      const subsHtml = subs.map(sc => {
        const scFr = ex.subclassesFr && ex.subclassesFr[sc.name];
        const focus = (lang === "fr" && scFr) ? scFr.focusFr : sc.focus;
        const desc = (lang === "fr" && scFr) ? scFr.descFr : sc.desc;
        return `
          <div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              <strong class="text-white text-xs sm:text-sm">${escapeHtml(sc.name)}</strong>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#161b26] border border-[#d4af37]/35 text-[#eab308] font-semibold">${escapeHtml(focus)}</span>
            </div>
            <p class="text-xs text-[#e6e9f0]/85 leading-relaxed">${autoLinkHtml(desc)}</p>
          </div>
        `;
      }).join("");

      return `
        <article id="cg-class-${c.id}" class="scroll-mt-24 rounded-2xl bg-[#161b26] border border-[#283044] hover:border-[#d4af37]/60 p-5 sm:p-6 shadow-xl space-y-5 transition">
          <!-- Header with Unique SVG Emblem -->
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#283044] pb-4">
            <div class="flex items-start gap-4 min-w-0">
              ${getClassIllustrationSvg(c.id, ex.accent)}
              <div class="space-y-1.5 min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="font-serif text-2xl font-bold text-white">${escapeHtml(c.name)}</h3>
                  <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#0d1017] border border-[#d4af37]/50 text-[#eab308]">${escapeHtml(c.role)}</span>
                  <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${compBadgeClass}">${escapeHtml(t("compLabels")[compLevel])}</span>
                </div>
                <div class="flex flex-wrap gap-1.5 text-[11px]">
                  <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-[#eab308] font-semibold">${escapeHtml(c.keyAttr)}</span>
                  <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-emerald-300 font-semibold">${escapeHtml(c.hp)} / lv</span>
                  <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-sky-300 font-semibold">${escapeHtml(c.tradition)}</span>
                  <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-[#94a3b8]">${escapeHtml(c.source)}</span>
                </div>
                ${ex.attrPriority ? `<div class="text-[11px] text-[#e6e9f0]/90"><strong class="text-[#d4af37]">${t("attrPriorityLbl")}:</strong> <span class="font-mono text-[#eab308]">${escapeHtml(ex.attrPriority)}</span></div>` : ""}
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0 no-print">
              <button data-print-article class="text-xs px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#e6e9f0] hover:text-[#eab308] transition">${t("printLbl")}</button>
              <a href="../outils/ultimate_pathfinder_2e_encyclopedia_en.html#class-${c.id}" class="text-xs px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-sky-800/60 hover:border-sky-400 text-sky-300 font-semibold transition">${t("encJumpLbl")}</a>
              <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="text-xs px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-[#d4af37]/40 hover:border-[#eab308] text-[#eab308] font-semibold transition">${t("aonLbl")}</a>
            </div>
          </div>

          ${progression ? `
            <div class="px-3.5 py-2.5 rounded-xl bg-[#0d1017] border border-[#283044] text-[11px] text-[#94a3b8] leading-relaxed">
              <strong class="text-[#eab308] uppercase tracking-wider mr-1.5">${t("progressionLbl")}:</strong>
              <span class="text-[#e6e9f0]/90">${escapeHtml(progression)}</span>
            </div>
          ` : ""}

          <!-- Lore + Technical Specs (Expanded) -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div class="p-4 rounded-xl bg-[#0d1017]/80 border-l-4 border-[#d4af37]/70 space-y-2">
              <div class="text-[11px] font-bold uppercase tracking-wider text-[#d4af37]">${t("loreLbl")}</div>
              <p class="text-[#e6e9f0]/90 leading-relaxed italic">${autoLinkHtml(lore)}</p>
              ${loreDeep ? `<p class="text-[#e6e9f0]/85 leading-relaxed text-xs pt-2 border-t border-[#283044]">${autoLinkHtml(loreDeep)}</p>` : ""}
            </div>
            <div class="p-4 rounded-xl bg-[#0d1017]/80 border border-[#283044] space-y-2">
              <div class="text-[11px] font-bold uppercase tracking-wider text-sky-300">${t("techLbl")}</div>
              <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkHtml(tech)}</p>
              ${techDeep ? `<p class="text-[#e6e9f0]/85 leading-relaxed text-xs pt-2 border-t border-[#283044]">${autoLinkHtml(techDeep)}</p>` : ""}
              <div class="pt-1.5 border-t border-[#283044] text-[11px] text-[#94a3b8]">
                <strong class="text-white">${t("profLbl")}:</strong> ${escapeHtml(c.prof)}
              </div>
            </div>
          </div>

          <!-- Loop + Strengths & Weaknesses -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
            <div class="p-3.5 rounded-xl bg-[#0d1017] border border-[#283044] space-y-1">
              <div class="font-bold uppercase tracking-wider text-[#eab308] text-[11px]">${t("loopLbl")}</div>
              <p class="text-[#e6e9f0]/95 leading-relaxed">${autoLinkHtml(loop)}</p>
            </div>
            <div class="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-800/50 space-y-1">
              <div class="font-bold uppercase tracking-wider text-emerald-400 text-[11px]">${t("strengthsLbl")}</div>
              <ul class="list-disc list-inside space-y-0.5 text-[#e6e9f0]/90">${strengths.map(s => `<li>${autoLinkHtml(s)}</li>`).join("")}</ul>
            </div>
            <div class="p-3.5 rounded-xl bg-amber-950/20 border border-amber-800/50 space-y-1">
              <div class="font-bold uppercase tracking-wider text-amber-400 text-[11px]">${t("weaknessesLbl")}</div>
              <ul class="list-disc list-inside space-y-0.5 text-[#e6e9f0]/90">${weaknesses.map(w => `<li>${autoLinkHtml(w)}</li>`).join("")}</ul>
            </div>
          </div>

          ${(turnExample || keyFeatsGear) ? `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
              ${turnExample ? `
                <div class="p-3.5 rounded-xl bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold uppercase tracking-wider text-sky-300 text-[11px]">${t("turnExampleLbl")}</div>
                  <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkHtml(turnExample)}</p>
                </div>
              ` : ""}
              ${keyFeatsGear ? `
                <div class="p-3.5 rounded-xl bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold uppercase tracking-wider text-purple-300 text-[11px]">${t("keyFeatsGearLbl")}</div>
                  <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkHtml(keyFeatsGear)}</p>
                </div>
              ` : ""}
            </div>
          ` : ""}

          <!-- Beginner GM Advice & Deep Dossier -->
          <div class="gm-only p-4 rounded-xl bg-red-950/25 border border-[#d4af37]/40 text-xs leading-relaxed space-y-3">
            <div>
              <strong class="text-[#eab308] uppercase tracking-wider mr-1.5">${t("gmBoxLbl")}:</strong>
              <span class="text-[#e6e9f0]/95">${autoLinkHtml(gmAdvice)}</span>
            </div>
            ${gmDeep ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#d4af37]/30">
                <div class="p-3 rounded-lg bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold text-emerald-300 text-[11px]">${t("gmShineLbl")}</div>
                  <p class="text-[#e6e9f0]/90">${autoLinkHtml(gmDeep.shine)}</p>
                </div>
                <div class="p-3 rounded-lg bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold text-amber-300 text-[11px]">${t("gmChallengeLbl")}</div>
                  <p class="text-[#e6e9f0]/90">${autoLinkHtml(gmDeep.challenge)}</p>
                </div>
                <div class="p-3 rounded-lg bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold text-sky-300 text-[11px]">${t("gmLootLbl")}</div>
                  <p class="text-[#e6e9f0]/90">${autoLinkHtml(gmDeep.loot)}</p>
                </div>
                <div class="p-3 rounded-lg bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold text-red-300 text-[11px]">${t("gmTrapLbl")}</div>
                  <p class="text-[#e6e9f0]/90">${autoLinkHtml(gmDeep.trap)}</p>
                </div>
              </div>
            ` : ""}
          </div>

          <!-- Subclasses Details -->
          <details class="cg-sub-details group" ${allSubsOpen ? "open" : ""}>
            <summary class="cursor-pointer px-4 py-2.5 rounded-xl bg-[#0d1017] border border-[#d4af37]/40 hover:border-[#eab308] text-xs sm:text-sm font-bold text-[#eab308] select-none flex items-center justify-between">
              <span>${escapeHtml(subTitle)} (${subs.length})</span>
              <span class="group-open:rotate-180 transition-transform text-xs">▼</span>
            </summary>
            <div class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
              ${subsHtml}
            </div>
          </details>
        </article>
      `;
    }).join("");
  }

  // =========================================================================
  // 6. EVENT BINDINGS & INIT
  // =========================================================================
  bindButtonGroup("cgRoleFilterGroup", "cg-role-btn", (btn) => {
    activeRole = btn.dataset.role;
    renderClassesAtlas();
  });

  ["cgSearchInput", "cgTradSelect", "cgCompSelect", "cgSourceSelect"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("input", renderClassesAtlas);
    el.addEventListener("change", renderClassesAtlas);
  });

  document.getElementById("cgResetFiltersBtn").addEventListener("click", () => {
    document.getElementById("cgSearchInput").value = "";
    document.getElementById("cgTradSelect").value = "all";
    document.getElementById("cgCompSelect").value = "all";
    document.getElementById("cgSourceSelect").value = "all";
    activeRole = "all";
    document.querySelectorAll(".cg-role-btn").forEach(b => {
      const act = b.dataset.role === "all";
      b.classList.toggle("bg-[#d4af37]", act);
      b.classList.toggle("text-[#0d1017]", act);
      b.classList.toggle("font-bold", act);
      b.classList.toggle("border-[#eab308]", act);
      b.classList.toggle("bg-[#0d1017]", !act);
      b.classList.toggle("text-[#e6e9f0]", !act);
      b.classList.toggle("border-[#283044]", !act);
    });
    renderClassesAtlas();
  });

  document.getElementById("cgToggleAllSubsBtn").addEventListener("click", (e) => {
    allSubsOpen = !allSubsOpen;
    e.target.innerHTML = allSubsOpen ? t("collapseSubsBtn") : t("expandSubsBtn");
    document.querySelectorAll(".cg-sub-details").forEach(d => { d.open = allSubsOpen; });
  });

  document.addEventListener("click", (e) => {
    const printBtn = e.target.closest("[data-print-article]");
    if (printBtn) {
      printSingleArticle(printBtn.closest("article"));
      return;
    }
    const condEl = e.target.closest("[data-quick-cond]");
    if (condEl) {
      const c = COND_MAP[condEl.dataset.quickCond];
      if (c) openModal({ cat: `Condition • ${c.cat}`, title: `${c.name}${c.val ? " X" : ""}`, bodyHtml: `<p>${c.desc}</p><p class="text-xs text-[#94a3b8] pt-2"><strong class="text-white">${lang === "fr" ? "Fin / Récupération :" : "Ends / Recovery:"}</strong> ${c.end}</p>`, url: c.url });
      return;
    }
    const skillEl = e.target.closest("[data-quick-skill]");
    if (skillEl) {
      const s = SKILL_MAP[skillEl.dataset.quickSkill];
      if (s) openModal({
        cat: `${lang === "fr" ? "Compétence" : "Skill"} • ${s.attr}`,
        title: s.name,
        bodyHtml: `<p class="text-xs text-emerald-400 font-semibold">${lang === "fr" ? "Actions sans formation :" : "Untrained Actions:"}</p><ul class="list-disc list-inside text-xs space-y-1">${s.untrained.map(u => `<li><strong>${u.act}:</strong> ${u.text}</li>`).join("")}</ul><p class="text-xs text-sky-400 font-semibold pt-2">${lang === "fr" ? "Actions avec formation :" : "Trained Actions:"}</p><ul class="list-disc list-inside text-xs space-y-1">${s.trained.map(x => `<li><strong>${x.act}:</strong> ${x.text}</li>`).join("")}</ul>`,
        url: s.url
      });
    }
  });

  const gmBtn = document.getElementById("toggleCgGmBtn");
  const langBtn = document.getElementById("toggleCgLangBtn");

  function applyUi() {
    document.body.classList.toggle("hide-gm-notes", !showGm);
    gmBtn.textContent = showGm ? t("gmOn") : t("gmOff");
    gmBtn.classList.toggle("bg-[#d4af37]", showGm);
    gmBtn.classList.toggle("text-[#0d1017]", showGm);
    gmBtn.classList.toggle("bg-[#161b26]", !showGm);
    gmBtn.classList.toggle("text-[#eab308]", !showGm);
    gmBtn.classList.toggle("border", !showGm);
    gmBtn.classList.toggle("border-[#d4af37]", !showGm);

    langBtn.textContent = t("langLabel");
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    window.PF2ECore.updateThemeButtons(window.PF2ECore.getTheme());
    document.getElementById("cgSearchInput").placeholder = t("searchPlaceholder");
    document.getElementById("cgToggleAllSubsBtn").innerHTML = allSubsOpen ? t("collapseSubsBtn") : t("expandSubsBtn");

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (I18N[lang] && I18N[lang][k]) {
        if (el instanceof SVGElement || el.tagName === "OPTION") {
          el.textContent = I18N[lang][k].replace(/&amp;/g, "&");
        } else {
          el.innerHTML = I18N[lang][k];
        }
      }
    });
  }

  gmBtn.addEventListener("click", () => {
    showGm = !showGm;
    storage.setJSON(GM_KEY, showGm);
    applyUi();
  });

  langBtn.addEventListener("click", () => {
    lang = window.PF2ECore.setLang(lang === "fr" ? "en" : "fr", LANG_KEY);
    applyUi();
    renderAnalyzerSelectors();
    renderAnalyzerOutput();
    renderClassesAtlas();
    renderComparisonTable();
  });

  window.PF2ECore.onLangChange((newLang) => {
    if (newLang !== lang) {
      lang = newLang;
      applyUi();
      renderAnalyzerSelectors();
      renderAnalyzerOutput();
      renderClassesAtlas();
      renderComparisonTable();
    }
  });

  applyUi();
  renderQuickIndex();
  renderAnalyzerSelectors();
  renderAnalyzerOutput();
  renderClassesAtlas();
  renderComparisonTable();

  if (window.location.hash && window.location.hash.length > 1) {
    const el = document.getElementById(window.location.hash.slice(1));
    if (el) setTimeout(() => highlightElement(el, false), 100);
  }
})();
