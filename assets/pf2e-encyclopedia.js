/**
 * Ultimate Pathfinder 2e Remaster Encyclopedia — Modular UI Controller
 * Depends on: PF2ECore (assets/pf2e-core.js) and window.PF2E_DATA (data/*.js).
 */
(function () {
  "use strict";

  const DATA = window.PF2E_DATA || {};
  const COMBAT_ACTIONS = DATA.COMBAT_ACTIONS || [];
  const CLASSES_DATA = DATA.CLASSES_DATA || [];
  const CONDITIONS_DATA = DATA.CONDITIONS_DATA || [];
  const SKILLS_DATA = DATA.SKILLS_DATA || [];
  const TRAITS_DATA = DATA.TRAITS_DATA || [];
  const CHARACTERS = DATA.CHARACTERS || [];
  const CREATURES = DATA.CREATURES || [];
  const BESTIARY_EXTRA = DATA.BESTIARY_GUIDE_EXTRA || {};
  const LV3_CLASSES = DATA.LV3_CLASSES || [];
  const MULTI_CLASSES = DATA.MULTI_CLASSES || [];

  const {
    LEVEL_DC,
    evaluateDegree,
    adjustCreatureForTemplate,
    suggestRecallSkills,
    setButtonActive,
    bindButtonGroup,
    storage,
    highlightElement,
    printSingleArticle,
    escapeHtml,
    createGlossaryHelper,
    bindModal
  } = window.PF2ECore;

  // =========================================================================
  // LOOKUP MAPS & GLOSSARY AUTO-LINKER
  // =========================================================================
  const {
    traitMap: TRAIT_MAP,
    condMap: COND_MAP,
    skillMap: SKILL_MAP,
    autoLinkHtml: baseAutoLinkHtml,
    renderTraitBadges: baseRenderTraitBadges
  } = createGlossaryHelper(CONDITIONS_DATA, SKILLS_DATA, TRAITS_DATA);

  const LV3_BUILDS_MAP = {};
  LV3_CLASSES.forEach(c => c.builds.forEach(b => { LV3_BUILDS_MAP[b.id] = b; }));

  document.getElementById("condCountNav").textContent = CONDITIONS_DATA.length;
  document.getElementById("traitCountNav").textContent = TRAITS_DATA.length;

  function autoLinkGlossaryHtml(html) {
    return baseAutoLinkHtml(html, true);
  }

  function renderTraitBadges(traits) {
    return baseRenderTraitBadges(traits, true);
  }

  function rankBadge(r) {
    const cls = r === "L" ? "prof-l" : r === "M" ? "prof-m" : r === "E" ? "prof-e" : "prof-t";
    return `<span class="badge-prof ${cls}">${escapeHtml(r)}</span>`;
  }

  // =========================================================================
  // UI LANGUAGE SWITCHER (EN / FR)
  // =========================================================================
  const LANG_KEY = "pf2e_enc_lang_v1";
  let currentLang = window.PF2ECore.getLang("en", LANG_KEY);

  const I18N = {
    en: {
      formulasOn: "Formulas &amp; Breakdowns: ON",
      formulasOff: "Formulas &amp; Breakdowns: HIDDEN",
      gmOn: "GM Notes: ON",
      gmOff: "GM Notes: HIDDEN",
      langLabel: "UI: EN",
      searchPlaceholder: "Global search (162 PCs, 40 monsters, rules...)",
      cmdSearchPlaceholder: "Jump anywhere: class, PC, monster, condition, skill, trait, rule...",
      printBtn: "🖨 Print",
      portraitTitle: "Character Portrait &amp; Roleplay Background",
      attrsTitle: "Attributes",
      strikesTitle: "Strikes, Spells &amp; Gear",
      skillsTitle: "Key Skills &amp; Sourced Feats",
      tacticsTitle: "Combat Strategy &amp; Positioning",
      strengthsTitle: "Key Strengths",
      weaknessesTitle: "Watch-Outs &amp; Counterplay",
      explorationTitle: "Exploration, Social &amp; Downtime Role",
      progressionTitle: "Next Upgrades &amp; Progression Roadmap",
      loadMore: "Load +5 Classes",
      showAll: "Show All 25 Classes (75 sheets)",
      addEncounter: "+ Encounter",
      addedEncounter: "✓ Added!",
      partyLabel: "My Lv 3 Party",
      headerSub: "Rules, GM, 162 PCs &amp; 40 Creatures",
      sidebarSub: "162 PCs • 40 Monsters • GM",
      youAreHere: "Location:",
      quickSearchBtn: "Quick Search",
      viewFocus: "View: Focus Tabs",
      viewAll: "View: All Chapters",
      hideIntro: "Intro ▾",
      showIntro: "Intro ▸",
      tabRules: "1–2. Rules &amp; Combat",
      tabGm: "3. GM Tools",
      tabPcs: "4–6. PC Sheets (162)",
      tabBestiary: "7. Bestiary (40)",
      tabCompendium: "8–12. Compendium",
      heroLead: "Organized into 5 focused spaces so you never get lost: learn the +/- 10 core math, prep encounters as GM, browse 162 ready-to-play PCs, run 40 annotated monsters, or look up any rule instantly with Ctrl+K.",
      qsPlayerTitle: "New to PF2e? Start Here →",
      qsPlayerDesc: "Interactive +/- 10 simulator, 3-Action Economy, MAP, and 20 core combat maneuvers.",
      qsPcTitle: "Pick or Build a Character (162) →",
      qsPcDesc: "12 explained sheets to learn the math, 75 Level 3 builds (+ Party Builder), and 75 Multi-Level PCs.",
      qsGmTitle: "Game Master Table Tools →",
      qsGmDesc: "Encounter XP Builder, on-the-fly DCs, Secret Checks, and direct access to the 40-Creature Bestiary.",
      navGrpCore: "Core Rules &amp; GM",
      navCh1: "1. Foundations &amp; +/- 10",
      navSim: "+/- 10 Roll Simulator",
      navActions: "3-Action Economy &amp; MAP",
      navCh2: "2. Tactics &amp; Damage",
      navStack: "Bonus Stacking &amp; Teamwork",
      navPos: "Flanking, Cover &amp; Detection",
      navDmg: "Damage, Magic &amp; Dying",
      navAreas: "Areas (Burst, Cone, Emanation, Line)",
      navCh3: "3. Game Master's Guide",
      navEnc: "Encounter XP Builder",
      navDcs: "On-the-Fly DCs &amp; Secret Checks",
      navPacing: "Pacing, Hero Points &amp; Runes",
      navScreen: "10s GM Screen &amp; Treat Wounds",
      navExpl: "Exploration → Initiative",
      navCombat: "Live Combat &amp; Conditions Tracker",
      navTreasure: "Treasure &amp; Fundamental Runes",
      navHazards: "Hazards &amp; Traps (Lv 0–5)",
      navOneshot: "Starter One-Shot (Lv 1)",
      navGrpPcs: "Character Sheets (162)",
      navCh4: "4. 12 Explained PCs (Lv 1–12)",
      navQuickPcs: "Quick Jump to 12 PCs ▾",
      navCh5: "5. 75 Level 3 Sheets",
      navFilterLv3: "Filter Lv.3 by 25 Classes ▾",
      navCh6: "6. 75 Multi-Level Sheets",
      navFilterMulti: "Filter Multi-Lv by 25 Classes ▾",
      navGrpBestiary: "Bestiary (40)",
      navCh7: "7. Bestiary (40 Creatures)",
      navBestiaryThemes: "Themes &amp; 40 Creatures ▾",
      navGrpCompendium: "Compendium (8–12)",
      navCh8: "8. All 25 Classes",
      navCh9: "9. All 43 Conditions",
      navCh10: "10. All 17 Skills",
      navCh11: "11. 223 Core Official Traits",
      navCh12: "12. Sources &amp; Tools",
      rkGuideLink: "Guide Recall Knowledge &amp; Cantrips",
      traitsGuideLink: "All 561 AoN Traits Directory",
      bestiaryGuideLink: "Illustrated Guide: 40 Creatures",
      allTraitsBtn: "All 561 AoN Traits ↗",
      classGuideLink: "Illustrated Guide: 25 Classes &amp; GM Tips",
      pcHubTitle: "Character Sheets Workspace (162 Total)",
      pcHubDesc: "Pick the collection that fits what you need right now:",
      pcSubAll: "All 3 Collections (162)",
      pcSubExp: "4. 12 Explained (Learn)",
      pcSubLv3: "5. 75 Level 3 (+ Party)",
      pcSubMulti: "6. 75 Multi-Level (Lv 1–12)",
      pcHintExp: "Best to understand sheet math &amp; level scaling (Lv 1–12).",
      pcHintLv3: "25 classes × 3 builds calibrated at Lv 3 + 4-PC Party Builder.",
      pcHintMulti: "Early (Lv 1–3), Mid (Lv 5–6) &amp; High (Lv 10–12) ready-to-play archetypes.",
      compHubTitle: "Reference Compendium (Chapters 8–12)",
      compHubDesc: "Jump straight to Classes, Conditions, Skills, Traits, or Official Sources.",
      compJumpClasses: "8. Classes (25)",
      compJumpConds: "9. Conditions (43)",
      compJumpSkills: "10. Skills (17)",
      compJumpTraits: "11. Traits (223)",
      compJumpSources: "12. Sources",
      gmHiddenTitle: "GM Notes are currently hidden (Player-Safe Mode)",
      gmHiddenDesc: "Re-enable GM Notes to view the Encounter XP Builder, On-the-Fly DCs, Secret Checks, and GM pacing tips.",
      gmHiddenBtn: "Show GM Guide &amp; Notes",
      backToTop: "↑ Back to Top",
      partyBarLabel: "My Lv 3 Party",
      saveExport: "Save / Export",
      clearBtn: "Clear",
      cmdAll: "All",
      cmdPcs: "PCs (162)",
      cmdCreatures: "Monsters (40)",
      cmdClasses: "Classes &amp; Subclasses",
      cmdConditions: "Conditions",
      cmdSkills: "Skills",
      cmdTraits: "Traits",
      cmdRules: "Rules / Actions / GM",
      cmdHint: "Type at least 2 characters or pick a category.",
      prevHubPrefix: "← Previous:",
      nextHubPrefix: "Next:",
      allChaptersLabel: "All 12 Chapters",
      modalJump: "Jump to Entry ↓",
      presetSub: "Campaign Presets",
      presetTitle: "Save, Load &amp; Export JSON",
      presetNamePh: "Preset name (e.g. Session 4 Boss / Main Party)...",
      saveCurrentBtn: "Save Current",
      savedPresetsLbl: "Saved Presets",
      jsonIoLbl: "JSON Export / Import",
      copyJsonBtn: "Copy JSON",
      dlJsonBtn: "Download .json",
      importJsonBtn: "Import JSON",
      ch1Title: "1. The Foundations: Math, +/- 10 &amp; 3 Actions",
      ch1Sub: "Everything you need to understand before rolling your first d20",
      simTitle: "Interactive +/- 10 Simulator",
      rollD20Btn: "Roll 1d20",
      simDieLbl: "Die (1–20)",
      simModLbl: "Your Bonus",
      simDcLbl: "Target DC / AC",
      ch2Title: "2. Intermediate Concepts, Positioning &amp; Damage",
      ch2Sub: "Teamwork math, spatial control, stealth, magic, and survivability.",
      ch3Badge: "Game Master Special Section",
      ch3Title: "3. The Good GM's Handbook for Pathfinder 2e",
      encBuilderTitle: "GM Encounter XP Builder",
      resetBtn: "Reset",
      partySizeLbl: "Party Size (PCs)",
      partyLevelLbl: "Party Level (PL)",
      addCreaturesLbl: "Add creatures (by level offset):",
      ch4Badge: "Chapter 4 • Complete Player Showcase",
      ch4Title: "4. 12 Explained Character Sheets (Levels 1 to 12)",
      ch4Sub: "Mathematical anatomy of a PF2e sheet plus 12 ready-to-play heroes illustrating every progression milestone.",
      sheetSearchPh: "Search by character, class, spell, weapon, or mechanic...",
      allLevels12Opt: "All Levels (1–12)",
      all12Btn: "All (12)",
      emptySheetsMsg: "No character sheets match your search.",
      ch5Badge: "Chapter 5 • 75 Character Sheets — Level 3 Edition",
      ch5Title: '5. 75 Level 3 Character Sheets — <span class="text-[#d4af37]">25 Classes × 3 Builds</span>',
      lv3SearchPh: "Search Level 3 sheets (name, class, subclass, ancestry, feat, spell, weapon)...",
      allClassesOpt: "All 25 Classes",
      allAttrOpt: "All Key Attributes",
      allTradOpt: "All Traditions",
      all75RolesBtn: "All Roles (75)",
      ch6Badge: "Chapter 6 • 75 Character Sheets — Multi-Level Progression (Lv 1–12)",
      ch6Title: '6. 75 Multi-Level Character Sheets — <span class="text-[#d4af37]">Early, Mid &amp; High Tiers</span>',
      multiSearchPh: "Search Multi-Level sheets (name, class, subclass, ancestry, feat, spell, weapon)...",
      allLevelsOpt: "All Levels",
      ch7Badge: "Chapter 7 • Annotated GM Bestiary",
      ch7Title: "7. The Bestiary: 40 Explained Creatures (Levels -1 to 23)",
      ch7Sub: "10 Demons &amp; Fiends, 10 Villains &amp; Corruptors, 10 Dark &amp; Undead Creatures, and 10 Angels &amp; Celestials — each with detailed lore descriptions, full stat blocks, GM tactics, and verified Archives of Nethys links.",
      creatureSearchPh: "Search creatures, weaknesses (cold iron, silver, holy, vitality), spells, or levels...",
      allBestiaryLvlOpt: "All Levels (-1 to 23)",
      all40Btn: "All (40)",
      emptyCreaturesMsg: "No creatures match your search.",
      ch8Title: "8. All 25 Official Classes (Remaster &amp; Expansions)",
      ch8Sub: "Detailed class descriptions, 147 in-depth subclass guides, combat loops, proficiencies, synergies, and GM tips for all 25 classes.",
      atlasBtn: "Illustrated Atlas &amp; GM Guide ↗",
      expandAllBtn: "Expand All",
      collapseAllBtn: "Collapse All",
      classSearchPh: "Filter classes by name, subclass, key attribute, or mechanic...",
      all25Btn: "All (25)",
      classesEmpty: "No classes match your filters.",
      ch9Title: "9. All 43 Official Conditions",
      ch9Sub: "Full mechanical effects and end/recovery triggers",
      condSearchPh: "Search conditions (e.g., Off-Guard, Frightened, Dying, Cursebound, Stunned)...",
      all43Btn: "All (43)",
      conditionsEmpty: "No conditions match your search.",
      ch10Title: "10. All 17 Official Skills",
      ch10Sub: "Untrained actions, trained actions, armor check penalties, and tactical uses",
      skillSearchPh: "Search skills or actions (e.g., Trip, Treat Wounds, Feint, Demoralize)...",
      allBtn: "All",
      skillsEmpty: "No skills match your filter.",
      ch11Title: "11. 223 Core Official Traits Encyclopedia",
      ch11Sub: "All mechanical keywords for actions, weapons, armor, elements, spells, sanctification, and creature families",
      traitSearchPh: "Search traits (e.g., Fatal, Bravado, Bulwark, Demon, Fire, Swarm, Incapacitation)...",
      traitsEmpty: "No traits match your search.",
      ch12Title: "12. Official Sources &amp; Digital Tools",
      ch12Sub: "Direct links to Paizo's free official System Reference Document (SRD) and premier community builders."
    },
    fr: {
      formulasOn: "Formules &amp; Détails : ON",
      formulasOff: "Formules &amp; Détails : MASQUÉ",
      gmOn: "Notes MJ : ON",
      gmOff: "Notes MJ : MASQUÉ",
      langLabel: "UI : FR",
      searchPlaceholder: "Recherche globale (162 PJ, 40 monstres, règles...)",
      cmdSearchPlaceholder: "Aller à : classe, PJ, monstre, condition, compétence, trait, règle...",
      printBtn: "🖨 Imprimer",
      portraitTitle: "Portrait &amp; Historique",
      attrsTitle: "Attributs",
      strikesTitle: "Attaques, Sorts &amp; Équipement",
      skillsTitle: "Compétences Clés &amp; Dons",
      tacticsTitle: "Stratégie &amp; Positionnement",
      strengthsTitle: "Points Forts",
      weaknessesTitle: "Faiblesses &amp; Contres",
      explorationTitle: "Exploration, Social &amp; Temps Libre",
      progressionTitle: "Évolutions &amp; Progression",
      loadMore: "Charger +5 Classes",
      showAll: "Tout afficher (25 Classes / 75 fiches)",
      addEncounter: "+ Rencontre",
      addedEncounter: "✓ Ajouté !",
      partyLabel: "Mon Groupe Niv. 3",
      headerSub: "Règles, MJ, 162 PJ &amp; 40 Créatures",
      sidebarSub: "162 PJ • 40 Monstres • MJ",
      youAreHere: "Position :",
      quickSearchBtn: "Recherche rapide",
      viewFocus: "Vue : Par onglets",
      viewAll: "Vue : Page complète",
      hideIntro: "Intro ▾",
      showIntro: "Intro ▸",
      tabRules: "1–2. Règles &amp; Combat",
      tabGm: "3. Outils MJ",
      tabPcs: "4–6. Fiches PJ (162)",
      tabBestiary: "7. Bestiaire (40)",
      tabCompendium: "8–12. Glossaire",
      heroLead: "Organisé en 5 espaces clairs pour ne jamais se perdre : maîtrisez le +/- 10, préparez vos rencontres de MJ, parcourez 162 PJ prêts à jouer, gérez 40 monstres annotés ou trouvez n'importe quelle règle avec Ctrl+K.",
      qsPlayerTitle: "Débuter à PF2e ? Par ici →",
      qsPlayerDesc: "Simulateur +/- 10 interactif, économie des 3 Actions, MAP et 20 manœuvres de combat.",
      qsPcTitle: "Choisir ou monter un PJ (162) →",
      qsPcDesc: "12 fiches commentées pour comprendre les maths, 75 builds Niv. 3 (+ Groupe) et 75 Multi-Niveaux.",
      qsGmTitle: "Boîte à outils du MJ →",
      qsGmDesc: "Calculateur d'XP de rencontre, DD à la volée, jets secrets et accès au Bestiaire (40 créatures).",
      navGrpCore: "Règles &amp; MJ",
      navCh1: "1. Fondations &amp; +/- 10",
      navSim: "Simulateur +/- 10",
      navActions: "3 Actions &amp; MAP",
      navCh2: "2. Tactiques &amp; Dégâts",
      navStack: "Cumul de bonus &amp; Équipe",
      navPos: "Prise en tenaille, Abri &amp; Furtivité",
      navDmg: "Dégâts, Magie &amp; Agonie",
      navAreas: "Zones (Burst, Cone, Emanation, Line)",
      navCh3: "3. Guide du Maître de Jeu",
      navEnc: "Calculateur XP Rencontre",
      navDcs: "DD à la volée &amp; Jets secrets",
      navPacing: "Rythme, Points d'Héroïsme &amp; Runes",
      navScreen: "Écran MJ 10s &amp; Soins",
      navExpl: "Exploration → Initiative",
      navCombat: "Tracker de Combat &amp; Conditions",
      navTreasure: "Trésor &amp; Runes Fondamentales",
      navHazards: "Pièges &amp; Périls (Niv 0–5)",
      navOneshot: "Scénario Départ (Niv. 1)",
      navGrpPcs: "Fiches de Personnages (162)",
      navCh4: "4. 12 PJ Commentés (Niv 1–12)",
      navQuickPcs: "Accès rapide 12 PJ ▾",
      navCh5: "5. 75 Fiches Niveau 3",
      navFilterLv3: "Filtrer Niv.3 par 25 Classes ▾",
      navCh6: "6. 75 Fiches Multi-Niveaux",
      navFilterMulti: "Filtrer Multi-Niv par 25 Classes ▾",
      navGrpBestiary: "Bestiaire (40)",
      navCh7: "7. Bestiaire (40 Créatures)",
      navBestiaryThemes: "Thèmes &amp; 40 Créatures ▾",
      navGrpCompendium: "Glossaire (8–12)",
      navCh8: "8. Les 25 Classes",
      navCh9: "9. Les 43 États / Conditions",
      navCh10: "10. Les 17 Compétences",
      navCh11: "11. 223 Traits Officiels Clés",
      navCh12: "12. Sources &amp; Outils",
      rkGuideLink: "Guide Recall Knowledge &amp; Cantrips",
      traitsGuideLink: "Tous les 561 Traits (AoN)",
      bestiaryGuideLink: "Bestiaire Illustré : 40 Créatures",
      allTraitsBtn: "Tous les 561 Traits (AoN) ↗",
      classGuideLink: "Atlas Illustré : 25 Classes &amp; MJ",
      pcHubTitle: "Espace Fiches PJ (162 au total)",
      pcHubDesc: "Choisis la collection adaptée à ton besoin immédiat :",
      pcSubAll: "Les 3 collections (162)",
      pcSubExp: "4. 12 Commentés (Apprendre)",
      pcSubLv3: "5. 75 Niveau 3 (+ Groupe)",
      pcSubMulti: "6. 75 Multi-Niveaux (Niv 1–12)",
      pcHintExp: "Idéal pour comprendre les formules de la fiche et la progression (Niv 1–12).",
      pcHintLv3: "25 classes × 3 builds calibrés au Niv. 3 + Constructeur de groupe (4 PJ).",
      pcHintMulti: "Archétypes prêts à jouer : Bas (1–3), Intermédiaire (5–6) et Haut niveau (10–12).",
      compHubTitle: "Glossaire de Référence (Chapitres 8–12)",
      compHubDesc: "Accède directement aux Classes, Conditions, Compétences, Traits ou Sources.",
      compJumpClasses: "8. Classes (25)",
      compJumpConds: "9. Conditions (43)",
      compJumpSkills: "10. Compétences (17)",
      compJumpTraits: "11. Traits (223)",
      compJumpSources: "12. Sources",
      gmHiddenTitle: "Les notes MJ sont actuellement masquées (Mode Joueurs)",
      gmHiddenDesc: "Réactive les Notes MJ pour afficher le calculateur XP, les DD à la volée, les jets secrets et les conseils de rythme.",
      gmHiddenBtn: "Afficher le Guide &amp; Notes MJ",
      backToTop: "↑ Haut de page",
      partyBarLabel: "Mon Groupe Niv. 3",
      saveExport: "Sauver / Exporter",
      clearBtn: "Vider",
      cmdAll: "Tout",
      cmdPcs: "PJ (162)",
      cmdCreatures: "Monstres (40)",
      cmdClasses: "Classes &amp; Sous-classes",
      cmdConditions: "Conditions",
      cmdSkills: "Compétences",
      cmdTraits: "Traits",
      cmdRules: "Règles / Actions / MJ",
      cmdHint: "Tape au moins 2 caractères ou choisis une catégorie.",
      prevHubPrefix: "← Précédent :",
      nextHubPrefix: "Suivant :",
      allChaptersLabel: "Tous les 12 chapitres",
      modalJump: "Aller à la fiche ↓",
      presetSub: "Préréglages de Campagne",
      presetTitle: "Sauvegarder, Charger &amp; Exporter en JSON",
      presetNamePh: "Nom du préréglage (ex: Boss Session 4 / Groupe)...",
      saveCurrentBtn: "Sauver l'actuel",
      savedPresetsLbl: "Préréglages enregistrés",
      jsonIoLbl: "Export / Import JSON",
      copyJsonBtn: "Copier JSON",
      dlJsonBtn: "Télécharger .json",
      importJsonBtn: "Importer JSON",
      ch1Title: "1. Les Fondations : Maths, +/- 10 &amp; 3 Actions",
      ch1Sub: "Tout ce qu'il faut comprendre avant de lancer son premier d20",
      simTitle: "Simulateur interactif +/- 10",
      rollD20Btn: "Lancer 1d20",
      simDieLbl: "Dé (1–20)",
      simModLbl: "Votre Bonus",
      simDcLbl: "DD / CA cible",
      ch2Title: "2. Concepts Avancés, Positionnement &amp; Dégâts",
      ch2Sub: "Synergie d'équipe, contrôle de l'espace, discrétion, magie et survie.",
      ch3Badge: "Section Spéciale Maître de Jeu",
      ch3Title: "3. Le Manuel du Bon MJ pour Pathfinder 2e",
      encBuilderTitle: "Constructeur XP de Rencontre MJ",
      resetBtn: "Réinitialiser",
      partySizeLbl: "Taille du groupe (PJ)",
      partyLevelLbl: "Niveau du groupe (PL)",
      addCreaturesLbl: "Ajouter des créatures (par écart de niveau) :",
      ch4Badge: "Chapitre 4 • Vitrine Complète des Joueurs",
      ch4Title: "4. 12 Fiches PJ Commentées (Niveaux 1 à 12)",
      ch4Sub: "Anatomie mathématique d'une fiche PF2e et 12 héros prêts à jouer illustrant chaque palier.",
      sheetSearchPh: "Rechercher par personnage, classe, sort, arme ou mécanique...",
      allLevels12Opt: "Tous Niveaux (1–12)",
      all12Btn: "Tous (12)",
      emptySheetsMsg: "Aucune fiche PJ ne correspond à votre recherche.",
      ch5Badge: "Chapitre 5 • 75 Fiches de Personnages — Édition Niveau 3",
      ch5Title: '5. 75 Fiches Niveau 3 — <span class="text-[#d4af37]">25 Classes × 3 Builds</span>',
      lv3SearchPh: "Rechercher fiches Niv. 3 (nom, classe, sous-classe, ascendance, don, sort, arme)...",
      allClassesOpt: "Toutes les 25 Classes",
      allAttrOpt: "Tous Attributs Clés",
      allTradOpt: "Toutes Traditions",
      all75RolesBtn: "Tous Rôles (75)",
      ch6Badge: "Chapitre 6 • 75 Fiches de Personnages — Progression Multi-Niveaux (Niv 1–12)",
      ch6Title: '6. 75 Fiches Multi-Niveaux — <span class="text-[#d4af37]">Bas, Intermédiaire &amp; Haut</span>',
      multiSearchPh: "Rechercher fiches Multi-Niv (nom, classe, sous-classe, don, sort, arme)...",
      allLevelsOpt: "Tous Niveaux",
      ch7Badge: "Chapitre 7 • Bestiaire Annoté du MJ",
      ch7Title: "7. Le Bestiaire : 40 Créatures Expliquées (Niveaux -1 à 23)",
      ch7Sub: "10 Démons &amp; Fiélons, 10 Antagonistes, 10 Morts-vivants &amp; Ténèbres et 10 Anges — avec lore, stats complètes, tactiques MJ et liens AoN.",
      creatureSearchPh: "Rechercher créature, faiblesse (fer froid, argent, sacré, vitalité), sort ou niveau...",
      allBestiaryLvlOpt: "Tous Niveaux (-1 à 23)",
      all40Btn: "Toutes (40)",
      emptyCreaturesMsg: "Aucune créature ne correspond à votre recherche.",
      ch8Title: "8. Les 25 Classes Officielles (Remaster &amp; Extensions)",
      ch8Sub: "Descriptions complètes, 147 sous-classes détaillées, boucles de combat, maîtrises, synergies et conseils MJ.",
      atlasBtn: "Atlas Illustré &amp; Guide MJ ↗",
      expandAllBtn: "Tout déplier",
      collapseAllBtn: "Tout replier",
      classSearchPh: "Filtrer les classes par nom, sous-classe, attribut clé ou mécanique...",
      all25Btn: "Toutes (25)",
      classesEmpty: "Aucune classe ne correspond à vos filtres.",
      ch9Title: "9. Les 43 Conditions / États Officiels",
      ch9Sub: "Effets mécaniques complets et conditions de fin/récupération",
      condSearchPh: "Rechercher une condition (ex: Off-Guard, Frightened, Dying, Stunned)...",
      all43Btn: "Toutes (43)",
      conditionsEmpty: "Aucune condition ne correspond à votre recherche.",
      ch10Title: "10. Les 17 Compétences Officielles",
      ch10Sub: "Actions sans formation, actions avec formation, malus d'armure et usages tactiques",
      skillSearchPh: "Rechercher une compétence ou action (ex: Trip, Treat Wounds, Feint, Demoralize)...",
      allBtn: "Toutes",
      skillsEmpty: "Aucune compétence ne correspond à votre filtre.",
      ch11Title: "11. Encyclopédie des 223 Traits Officiels Clés",
      ch11Sub: "Mots-clés mécaniques des actions, armes, armures, éléments, sorts, sanctification et familles de créatures",
      traitSearchPh: "Rechercher un trait (ex: Fatal, Bravado, Bulwark, Demon, Fire, Swarm)...",
      traitsEmpty: "Aucun trait ne correspond à votre recherche.",
      ch12Title: "12. Sources Officielles &amp; Outils Numériques",
      ch12Sub: "Liens directs vers le SRD gratuit officiel de Paizo et les meilleurs outils communautaires."
    }
  };

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  // =========================================================================
  // 1. +/- 10 ROLL SIMULATOR (Powered by PF2ECore.evaluateDegree)
  // =========================================================================
  const simDie = document.getElementById("simDie");
  const simMod = document.getElementById("simMod");
  const simDc = document.getElementById("simDc");
  const simOutput = document.getElementById("simOutput");

  const DEGREES = [
    { label: "Critical Failure", labelFr: "Échec Critique", color: "text-red-400", desc: "Total ≤ DC - 10 (or downgraded one step by a natural 1).", descFr: "Total ≤ DD - 10 (ou abaissé d'un cran par un 1 naturel)." },
    { label: "Failure", labelFr: "Échec", color: "text-amber-400", desc: "Total < DC.", descFr: "Total < DD." },
    { label: "Success", labelFr: "Succès", color: "text-sky-400", desc: "Total ≥ DC (normal effect).", descFr: "Total ≥ DD (effet normal)." },
    { label: "Critical Success", labelFr: "Succès Critique", color: "text-emerald-400", desc: "Total ≥ DC + 10 (double damage + critical effects!).", descFr: "Total ≥ DD + 10 (dégâts doublés + effets critiques !)." }
  ];

  function updateSimulator() {
    const evalRes = evaluateDegree(simDie.value, simMod.value, simDc.value);
    const res = DEGREES[evalRes.degreeIndex];
    const isFr = currentLang === "fr";
    let note = "";
    if (evalRes.natType === "nat20") {
      note = isFr
        ? '<div class="text-[#eab308]"><strong>20 Naturel :</strong> augmente le degré calculé d\'un cran !</div>'
        : '<div class="text-[#eab308]"><strong>Natural 20:</strong> upgrades the calculated degree by one step!</div>';
    } else if (evalRes.natType === "nat1") {
      note = isFr
        ? '<div class="text-red-300"><strong>1 Naturel :</strong> abaisse le degré calculé d\'un cran !</div>'
        : '<div class="text-red-300"><strong>Natural 1:</strong> downgrades the calculated degree by one step!</div>';
    }

    simOutput.innerHTML = `
      <div class="flex justify-between items-center">
        <span class="text-[#94a3b8]">${isFr ? "Total obtenu :" : "Total Rolled:"} <strong class="text-white font-mono">${evalRes.die} + (${evalRes.mod}) = ${evalRes.total}</strong></span>
        <span class="text-[#94a3b8]">${isFr ? "DD :" : "DC:"} <strong class="text-white font-mono">${evalRes.dc}</strong></span>
      </div>
      <div class="text-base font-bold ${res.color}">${isFr ? res.labelFr : res.label}</div>
      <div class="text-[#e6e9f0]/90">${isFr ? res.descFr : res.desc}</div>
      ${note}
    `;
  }

  [simDie, simMod, simDc].forEach(el => el.addEventListener("input", updateSimulator));
  document.getElementById("rollD20Btn").addEventListener("click", () => {
    simDie.value = Math.floor(Math.random() * 20) + 1;
    updateSimulator();
  });
  updateSimulator();

  // =========================================================================
  // 2. GM ENCOUNTER XP BUILDER (Persisted + Weak/Elite support)
  // =========================================================================
  const XP_BY_DIFF = { "-4": 10, "-3": 15, "-2": 20, "-1": 30, "0": 40, "1": 60, "2": 80, "3": 120, "4": 160 };
  const ENC_STORAGE_KEY = "pf2e_enc_list_v1";
  let encList = storage.getJSON(ENC_STORAGE_KEY, [-1, -1, 1]);
  if (!Array.isArray(encList)) encList = [-1, -1, 1];

  function saveEncList() {
    storage.setJSON(ENC_STORAGE_KEY, encList);
  }

  function renderEncounter() {
    const isFr = currentLang === "fr";
    const size = Math.max(1, Math.min(8, parseInt(document.getElementById("partySize").value, 10) || 4));
    const pLvl = Math.max(1, Math.min(20, parseInt(document.getElementById("partyLevel").value, 10) || 3));
    const roster = document.getElementById("encRoster");
    const summary = document.getElementById("encSummary");

    if (!encList.length) {
      roster.innerHTML = isFr
        ? '<span class="text-[#94a3b8] italic">Cliquez sur les boutons ci-dessus (ou « + Rencontre » dans le Bestiaire) pour ajouter des créatures...</span>'
        : '<span class="text-[#94a3b8] italic">Click the buttons above (or "+ Encounter" in the Bestiary) to add creatures...</span>';
    } else {
      roster.innerHTML = encList.map((entry, i) => {
        const diff = typeof entry === "object" ? entry.diff : entry;
        const label = typeof entry === "object" && entry.name ? entry.name : (isFr ? "Créature" : "Creature");
        const cLvl = pLvl + diff;
        const xp = XP_BY_DIFF[String(diff)] ?? 40;
        return `<button data-remove-idx="${i}" title="${isFr ? "Cliquer pour retirer" : "Click to remove"}" class="px-2 py-1 rounded bg-[#161b26] border border-[#283044] hover:border-red-500 text-white flex items-center gap-1">
          <span>${escapeHtml(label)} ${isFr ? "Niv." : "Lv."} <strong>${cLvl}</strong> (${diff >= 0 ? "+" + diff : diff})</span>
          <span class="text-[#eab308] font-mono">${xp} XP</span>
          <span class="text-red-400 ml-0.5">×</span>
        </button>`;
      }).join("");
    }

    const rawXp = encList.reduce((acc, entry) => {
      const diff = typeof entry === "object" ? entry.diff : entry;
      return acc + (XP_BY_DIFF[String(diff)] ?? 40);
    }, 0);
    const equivXp = Math.round(rawXp / (size / 4));

    let threat = isFr ? "Triviale" : "Trivial";
    let tColor = "text-[#94a3b8]";
    let advice = isFr ? "Échauffement rapide sans danger réel pour le groupe." : "Quick warm-up with negligible danger to the party.";
    if (equivXp >= 150) {
      threat = isFr ? "Extrême (Boss Final)" : "Extreme (Final Boss)";
      tColor = "text-red-400";
      advice = isFr ? "Rencontre mortelle : assurez-vous que le groupe arrive reposé avec ses Points de Focus." : "Deadly encounter: make sure the party arrives rested with Focus Points ready.";
    } else if (equivXp >= 105) {
      threat = isFr ? "Sévère" : "Severe";
      tColor = "text-amber-400";
      advice = isFr ? "Combat culminant tendu exigeant un vrai travail d'équipe." : "Tense climax fight requiring solid party teamwork and tactics.";
    } else if (equivXp >= 70) {
      threat = isFr ? "Modérée (Idéale)" : "Moderate (Ideal)";
      tColor = "text-sky-400";
      advice = isFr ? "Équilibre parfait pour un combat tactique fun, dynamique et mémorable." : "Sweet spot for a fun, memorable, and dynamic tactical encounter.";
    } else if (equivXp >= 50) {
      threat = isFr ? "Faible" : "Low";
      tColor = "text-emerald-400";
      advice = isFr ? "Bonne rencontre d'exploration ou légère escarmouche." : "Solid exploration encounter or light attrition skirmish.";
    }

    summary.innerHTML = `
      <div class="flex justify-between items-center">
        <span>${isFr ? "Total brut :" : "Raw Total:"} <strong class="text-white font-mono">${rawXp} XP</strong> (${encList.length} ${isFr ? "créature" : "creature"}${encList.length === 1 ? "" : "s"})</span>
        <span>${isFr ? "Groupe de" : "Party of"} <strong class="text-white">${size} ${isFr ? "PJ" : "PCs"}</strong> ${isFr ? "Niv." : "Lv."} <strong class="text-white">${pLvl}</strong></span>
      </div>
      <div class="text-sm font-bold ${tColor}">${isFr ? "Menace :" : "Threat Level:"} ${threat} (${isFr ? "Équivalent 4 PJ :" : "4-PC Equivalent:"} ${equivXp} XP)</div>
      <div class="text-[#e6e9f0]/90">${advice}</div>
    `;
  }

  document.getElementById("encButtons").addEventListener("click", (e) => {
    const btn = e.target.closest(".enc-add");
    if (!btn) return;
    encList.push(parseInt(btn.dataset.diff, 10));
    saveEncList();
    renderEncounter();
  });
  document.getElementById("encRoster").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-idx]");
    if (!btn) return;
    encList.splice(parseInt(btn.dataset.removeIdx, 10), 1);
    saveEncList();
    renderEncounter();
  });
  document.getElementById("resetEncBtn").addEventListener("click", () => {
    encList = [];
    saveEncList();
    renderEncounter();
  });
  document.getElementById("partySize").addEventListener("input", renderEncounter);
  document.getElementById("partyLevel").addEventListener("input", renderEncounter);
  renderEncounter();

  // =========================================================================
  // 3. UNIFIED CHARACTER CARD RENDERER (Chapters 4, 5 & 6)
  // =========================================================================
  const PARTY_STORAGE_KEY = "pf2e_selected_party_v1";
  let selectedParty = storage.getJSON(PARTY_STORAGE_KEY, []).filter(id => Boolean(LV3_BUILDS_MAP[id]));

  function saveParty() {
    storage.setJSON(PARTY_STORAGE_KEY, selectedParty);
  }

  function enRoleStyle(role) {
    if (role === "Striker") return { border: "border-red-800/70", badge: "bg-red-950 border-red-700 text-red-200" };
    if (role === "Defender") return { border: "border-amber-700/70", badge: "bg-amber-950 border-amber-700 text-amber-200" };
    if (role === "Support") return { border: "border-emerald-700/70", badge: "bg-emerald-950 border-emerald-700 text-emerald-200" };
    if (role === "Controller") return { border: "border-indigo-700/70", badge: "bg-indigo-950 border-indigo-700 text-indigo-200" };
    return { border: "border-sky-700/70", badge: "bg-sky-950 border-sky-700 text-sky-200" };
  }

  function normalizeCharacterCard(raw, mode, prefix) {
    if (mode === "explained") {
      return {
        domId: raw.id,
        id: raw.id,
        level: raw.level,
        role: raw.role,
        name: raw.name,
        subtitle: raw.subtitle,
        metaLine: raw.identity,
        borderClass: raw.borderClass,
        badgesHtml: `<span class="px-2.5 py-0.5 rounded border ${raw.badgeClass} text-xs font-bold uppercase">Level ${raw.level} • ${raw.role}</span>`,
        links: raw.links || [],
        withPartyBtn: false,
        bio: raw.bio,
        breakdownTitle: `Level ${raw.level} Mechanical Breakdown:`,
        breakdownText: raw.whyThisLevel,
        attrs: raw.attrs,
        keyAttr: raw.keyAttr,
        attrNote: raw.attrNote,
        hp: raw.hp,
        hpFormula: raw.hpFormula,
        ac: raw.ac,
        acFormula: raw.acFormula,
        perc: raw.perc,
        percRank: raw.percRank,
        percFormula: raw.percFormula,
        dcLabel: "Speed / DC",
        dcVal: `${raw.speed} / ${raw.classDc}`,
        dcSub: "",
        dcFormula: "Class / Spell DC",
        saves: raw.saves,
        savesNote: "",
        attacks: raw.attacks || [],
        gearLabel: "",
        gearText: raw.magicOrGear,
        skills: raw.skills || [],
        feats: (raw.features || []).map(f => ({ text: f })),
        turnLabel: "Sample 3-Action Turn:",
        turnText: raw.sampleTurn,
        tactics: raw.tactics,
        strengths: raw.strengths,
        weaknesses: raw.weaknesses,
        exploration: raw.exploration,
        progression: raw.progression
      };
    }

    const st = enRoleStyle(raw.role);
    return {
      domId: `${prefix}-build-${raw.id}`,
      id: raw.id,
      level: raw.level,
      role: raw.role,
      name: raw.name,
      subtitle: raw.subclass,
      metaLine: `${raw.ancestry} • ${raw.bg}`,
      borderClass: st.border,
      badgesHtml: `
        <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#d4af37]/60 text-[#eab308] font-mono text-xs font-bold">Level ${raw.level}</span>
        <span class="px-2 py-0.5 rounded border ${st.badge} text-[11px] font-bold uppercase">${raw.role}</span>
        <span class="text-[11px] text-[#94a3b8]">Build ${raw.buildIdx}/3</span>
      `,
      links: raw.sources || [],
      withPartyBtn: mode === "lv3",
      bio: raw.bio,
      breakdownTitle: mode === "lv3" ? "Level 3 Build Breakdown &amp; Synergies:" : "Build Breakdown &amp; Key Mechanics:",
      breakdownText: raw.why,
      attrs: raw.attrs,
      keyAttr: raw.keyAttr,
      attrNote: raw.attrNote,
      hp: raw.hp,
      hpFormula: raw.hpFormula,
      ac: raw.ac,
      acFormula: raw.acFormula,
      perc: raw.perc,
      percRank: raw.percRank,
      percFormula: raw.percFormula,
      dcLabel: "DC / Speed",
      dcVal: raw.dc,
      dcSub: raw.speed,
      dcFormula: raw.dcFormula,
      saves: raw.saves,
      savesNote: raw.savesNote || "",
      attacks: raw.attacks || [],
      gearLabel: "Gear / Magic:",
      gearText: raw.gear,
      skills: raw.skills || [],
      feats: raw.feats || [],
      turnLabel: "Tactical Turn (3 Actions):",
      turnText: raw.turn,
      tactics: raw.tactics,
      strengths: raw.strengths,
      weaknesses: raw.weaknesses,
      exploration: raw.exploration,
      progression: raw.progression
    };
  }

  function renderCharacterCard(raw, mode, prefix) {
    const c = normalizeCharacterCard(raw, mode, prefix);
    const inParty = c.withPartyBtn && selectedParty.includes(c.id);
    const isListFeats = c.feats.length > 0 && typeof c.feats[0].text === "string";

    return `
      <article id="${c.domId}" class="scroll-mt-24 rounded-2xl bg-[#161b26] border ${c.borderClass} p-5 sm:p-6 shadow-xl flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-[#283044] pb-3.5">
            <div>
              <div class="flex flex-wrap items-center gap-1.5 mb-1">${c.badgesHtml}</div>
              <h4 class="font-serif text-xl font-bold text-white leading-snug">${c.name}</h4>
              <div class="text-xs text-[#d4af37] font-semibold mt-0.5">${c.subtitle}</div>
              <div class="text-[11px] text-[#94a3b8] mt-0.5">${c.metaLine}</div>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 text-[11px] shrink-0 no-print">
              ${c.withPartyBtn ? `<button data-toggle-party="${c.id}" class="px-2.5 py-1 rounded-lg border font-bold transition ${inParty ? "bg-emerald-900/70 border-emerald-500 text-emerald-200" : "bg-[#0d1017] border-[#d4af37]/60 text-[#eab308] hover:bg-[#d4af37] hover:text-[#0d1017]"}">${inParty ? "✓ In Party" : "+ Party"}</button>` : ""}
              <button data-print-article class="px-2 py-1 rounded bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#e6e9f0] hover:text-[#eab308] transition" title="Print only this sheet">${t("printBtn")}</button>
              ${c.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="px-2 py-1 rounded bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#eab308] transition">${l.label} ↗</a>`).join("")}
            </div>
          </div>

          <div class="border-l-2 border-[#d4af37]/70 bg-[#0d1017]/75 rounded-r-xl px-3.5 py-2.5 text-xs text-[#e6e9f0]/95 leading-relaxed space-y-1">
            <strong class="text-[#d4af37] uppercase tracking-wider text-[10px] block">${t("portraitTitle")}</strong>
            <p class="italic">${c.bio}</p>
          </div>

          <div class="pedagogy-box p-3.5 rounded-xl bg-[#0d1017]/95 border border-[#d4af37]/35 text-xs text-[#e6e9f0]/95 leading-relaxed space-y-1">
            <strong class="text-[#eab308] uppercase tracking-wider text-[10px] block">${c.breakdownTitle}</strong>
            <p>${autoLinkGlossaryHtml(c.breakdownText)}</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            <div class="lg:col-span-5 bg-[#0d1017] border border-[#283044] rounded-xl p-3.5 space-y-2">
              <div class="flex justify-between items-center text-[10px] font-bold uppercase text-[#d4af37]">
                <span>${t("attrsTitle")}</span>
                <a href="https://2e.aonprd.com/Rules.aspx?ID=2035" target="_blank" rel="noopener noreferrer" class="text-[#94a3b8] hover:text-[#eab308] font-normal">Source ↗</a>
              </div>
              <div class="grid grid-cols-6 lg:grid-cols-3 gap-1.5 text-center font-mono">
                ${Object.entries(c.attrs).map(([k, v]) => {
                  const isKey = k === c.keyAttr;
                  return `<div class="p-1.5 rounded-lg bg-[#161b26] border ${isKey ? "border-[#d4af37]/60" : "border-[#283044]"}">
                    <div class="text-[9px] text-[#94a3b8]">${k.toUpperCase()}</div>
                    <div class="text-sm font-bold ${isKey ? "text-[#eab308]" : v.startsWith("-") ? "text-red-400" : "text-white"}">${v}</div>
                  </div>`;
                }).join("")}
              </div>
              <p class="pedagogy-box text-[10px] text-[#94a3b8] leading-snug">${c.attrNote}</p>
            </div>

            <div class="lg:col-span-7 bg-[#0d1017] border border-[#283044] rounded-xl p-3.5 space-y-2.5">
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div class="p-2 rounded-lg bg-[#161b26] border border-emerald-800/50">
                  <div class="text-[10px] text-[#94a3b8]">HP</div>
                  <div class="font-mono font-bold text-emerald-400 text-sm">${c.hp}</div>
                  <div class="pedagogy-box text-[9px] text-[#94a3b8] leading-tight mt-0.5">${c.hpFormula}</div>
                </div>
                <div class="p-2 rounded-lg bg-[#161b26] border border-sky-800/50">
                  <div class="text-[10px] text-[#94a3b8]">AC</div>
                  <div class="font-mono font-bold text-sky-400 text-sm">${c.ac}</div>
                  <div class="pedagogy-box text-[9px] text-[#94a3b8] leading-tight mt-0.5">${c.acFormula}</div>
                </div>
                <div class="p-2 rounded-lg bg-[#161b26] border border-[#283044]">
                  <div class="text-[10px] text-[#94a3b8]">Perc. / Init.</div>
                  <div class="font-mono font-bold text-white text-sm">${c.perc} ${rankBadge(c.percRank)}</div>
                  <div class="pedagogy-box text-[9px] text-[#94a3b8] leading-tight mt-0.5">${c.percFormula}</div>
                </div>
                <div class="p-2 rounded-lg bg-[#161b26] border border-[#283044]">
                  <div class="text-[10px] text-[#94a3b8]">${c.dcLabel}</div>
                  <div class="font-mono font-bold text-[#eab308] text-sm">${c.dcVal}</div>
                  ${c.dcSub ? `<div class="text-[9px] text-[#94a3b8] leading-tight mt-0.5">${c.dcSub}</div>` : ""}
                  <div class="pedagogy-box text-[9px] text-[#94a3b8] leading-tight">${c.dcFormula}</div>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-1.5 text-[11px] font-mono">
                <div class="px-2 py-1.5 rounded bg-[#161b26] border border-[#283044] flex justify-between items-center"><span>Fort ${rankBadge(c.saves.Fort.rank)}</span><strong class="text-white">${c.saves.Fort.val}</strong></div>
                <div class="px-2 py-1.5 rounded bg-[#161b26] border border-[#283044] flex justify-between items-center"><span>Ref ${rankBadge(c.saves.Ref.rank)}</span><strong class="text-white">${c.saves.Ref.val}</strong></div>
                <div class="px-2 py-1.5 rounded bg-[#161b26] border border-[#283044] flex justify-between items-center"><span>Will ${rankBadge(c.saves.Will.rank)}</span><strong class="text-white">${c.saves.Will.val}</strong></div>
              </div>
              ${c.savesNote ? `<div class="pedagogy-box text-[10px] text-[#94a3b8]">${c.savesNote}</div>` : ""}
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5 text-xs">
            <div class="bg-[#0d1017] border border-[#283044] rounded-xl p-3.5 space-y-2.5">
              <div class="text-[10px] font-bold uppercase text-[#d4af37]">${t("strikesTitle")}</div>
              ${c.attacks.map(a => `
                <div class="p-2.5 rounded-lg bg-[#161b26] border border-[#283044] space-y-1">
                  <div class="flex flex-wrap justify-between items-center gap-1">
                    <strong class="text-white">${a.name}</strong>
                    <span class="font-mono font-bold text-[#eab308]">${a.bonus}</span>
                  </div>
                  <div class="flex flex-wrap gap-1">${renderTraitBadges(a.traits)}</div>
                  <p class="text-[#e6e9f0]/90 leading-snug pt-0.5">${autoLinkGlossaryHtml(a.dmg)}</p>
                </div>
              `).join("")}
              <p class="text-[11px] text-[#94a3b8] leading-snug">${c.gearLabel ? `<strong class="text-[#e6e9f0]">${c.gearLabel}</strong> ` : ""}${c.gearText}</p>
            </div>

            <div class="bg-[#0d1017] border border-[#283044] rounded-xl p-3.5 space-y-2.5 flex flex-col justify-between">
              <div class="space-y-2.5">
                <div class="text-[10px] font-bold uppercase text-[#d4af37]">${t("skillsTitle")}</div>
                <div class="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  ${c.skills.map(s => `<span class="px-2 py-0.5 rounded bg-[#161b26] border border-[#283044]">${autoLinkGlossaryHtml(s.name)} <strong>${s.mod}</strong> ${rankBadge(s.rank)}${s.item ? ` <span class="text-[#eab308] text-[9px]">(+${s.item} item)</span>` : ""}</span>`).join("")}
                </div>
                ${isListFeats
                  ? `<ul class="space-y-1.5 text-[#e6e9f0]/90 leading-relaxed">${c.feats.map(f => `<li>• ${autoLinkGlossaryHtml(f.text)}</li>`).join("")}</ul>`
                  : `<div class="space-y-1">
                      <div class="text-[10px] text-[#94a3b8] uppercase font-semibold">Signature Feats &amp; Features (AoN Sources):</div>
                      <div class="flex flex-wrap gap-1.5">
                        ${c.feats.map(f => `<a href="${f.url}" target="_blank" rel="noopener noreferrer" class="px-2 py-1 rounded bg-[#161b26] border border-[#283044] hover:border-[#d4af37] text-[11px] text-[#e6e9f0] hover:text-[#eab308] transition">${f.label} ↗</a>`).join("")}
                      </div>
                    </div>`
                }
              </div>

              <div class="p-2.5 rounded-lg bg-emerald-950/35 border border-emerald-700/50 text-[11px] leading-relaxed">
                <strong class="text-emerald-300">${c.turnLabel}</strong> ${autoLinkGlossaryHtml(c.turnText)}
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-0.5">
            <div class="p-3.5 rounded-xl bg-[#0d1017] border border-[#283044] space-y-1">
              <strong class="text-[#eab308] uppercase tracking-wider text-[10px] block">${t("tacticsTitle")}</strong>
              <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkGlossaryHtml(c.tactics)}</p>
            </div>
            <div class="p-3.5 rounded-xl bg-[#0d1017] border border-[#283044] space-y-2">
              <div>
                <strong class="text-emerald-400 uppercase tracking-wider text-[10px] block">${t("strengthsTitle")}</strong>
                <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkGlossaryHtml(c.strengths)}</p>
              </div>
              <div class="pt-1.5 border-t border-[#283044]">
                <strong class="text-rose-400 uppercase tracking-wider text-[10px] block">${t("weaknessesTitle")}</strong>
                <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkGlossaryHtml(c.weaknesses)}</p>
              </div>
            </div>
            <div class="p-3.5 rounded-xl bg-[#0d1017] border border-sky-900/60 space-y-1">
              <strong class="text-sky-400 uppercase tracking-wider text-[10px] block">${t("explorationTitle")}</strong>
              <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkGlossaryHtml(c.exploration)}</p>
            </div>
            <div class="p-3.5 rounded-xl bg-[#0d1017] border border-amber-900/60 space-y-1">
              <strong class="text-amber-300 uppercase tracking-wider text-[10px] block">${t("progressionTitle")}</strong>
              <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkGlossaryHtml(c.progression)}</p>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  // =========================================================================
  // 4. CHAPTER 4: 12 EXPLAINED PCs
  // =========================================================================
  const sidebarSheetLinks = document.getElementById("sidebarSheetLinks");
  const summaryTableBody = document.getElementById("summaryTableBody");
  const sheetsContainer = document.getElementById("sheetsContainer");
  const visibleCountBadge = document.getElementById("visibleCountBadge");
  const emptySheetsMsg = document.getElementById("emptySheetsMsg");
  let activeSheetRole = "all";

  function renderStaticCharacterNav() {
    sidebarSheetLinks.innerHTML = CHARACTERS.map(c => `
      <a href="#${c.id}" class="nav-link flex items-center justify-between px-2 py-1 rounded text-[11px] text-[#e6e9f0] hover:bg-[#161b26] hover:text-[#eab308] transition">
        <span class="truncate pr-1">${c.name.split(" ")[0]} (${c.identity.split("•").pop().trim().split(" ")[0]})</span>
        <span class="font-mono text-[10px] text-sky-300 shrink-0">Lv.${c.level}</span>
      </a>
    `).join("");

    summaryTableBody.innerHTML = CHARACTERS.map(c => `
      <tr class="hover:bg-[#0d1017]/60">
        <td class="py-2.5 px-3.5 font-mono font-bold text-[#eab308]">Lv. ${c.level}</td>
        <td class="py-2.5 px-3.5 font-semibold text-white"><a href="#${c.id}" class="hover:text-[#eab308] underline decoration-[#283044] hover:decoration-[#eab308]">${c.name}</a> <span class="text-[#94a3b8] font-normal">(${c.identity.split("•").pop().trim()})</span></td>
        <td class="py-2.5 px-3.5">${c.role}</td>
        <td class="py-2.5 px-3.5 font-mono">${c.hp.split(" ")[0]} HP / AC ${c.ac}</td>
        <td class="py-2.5 px-3.5 font-mono text-sky-300">${c.attacks[0].bonus.split(" ")[0]} / ${c.classDc}</td>
        <td class="py-2.5 px-3.5 text-[#94a3b8]">${c.keyPoint}</td>
      </tr>
    `).join("");
  }

  function renderSheets() {
    const q = document.getElementById("sheetSearch").value.trim().toLowerCase();
    const tier = document.getElementById("tierFilter").value;

    const filtered = CHARACTERS.filter(c => {
      const mRole = activeSheetRole === "all" || c.role === activeSheetRole;
      const mTier = tier === "all" || c.tier === tier;
      const blob = (
        c.name + " " + c.subtitle + " " + c.identity + " " + (c.bio || "") + " " + (c.tactics || "") + " " +
        (c.strengths || "") + " " + (c.weaknesses || "") + " " + (c.exploration || "") + " " +
        (c.progression || "") + " " + c.whyThisLevel + " " + c.magicOrGear + " " +
        c.attacks.map(a => a.name + a.dmg).join(" ") + " " + c.skills.map(s => s.name).join(" ") + " " + c.features.join(" ")
      ).toLowerCase();
      return mRole && mTier && (!q || blob.includes(q));
    });

    visibleCountBadge.textContent = currentLang === "fr"
      ? `${filtered.length} fiche(s) affichée(s)`
      : `${filtered.length} sheet(s) displayed`;
    emptySheetsMsg.classList.toggle("hidden", filtered.length > 0);
    sheetsContainer.innerHTML = filtered.map(c => renderCharacterCard(c, "explained", "exp")).join("");
  }

  // =========================================================================
  // 5. PARTY BAR & UNIFIED PAGINATED CLASS CATALOG (Chapters 5 & 6)
  // =========================================================================
  const partyBar = document.getElementById("partyBar");
  const partyCount = document.getElementById("partyCount");
  const partySlots = document.getElementById("partySlots");
  const partyRolesSummary = document.getElementById("partyRolesSummary");

  function renderPartyBar() {
    partyBar.classList.toggle("hidden", selectedParty.length === 0);
    partyCount.textContent = selectedParty.length;
    partySlots.innerHTML = selectedParty.map(id => {
      const b = LV3_BUILDS_MAP[id];
      return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#161b26] border border-[#d4af37]/50 text-white">
        <button data-jump-party="lv3-build-${b.id}" class="hover:text-[#eab308] font-semibold">${b.name.split(" ")[0]}</button>
        <span class="text-[#94a3b8]">(${b.className} • ${b.role})</span>
        <button data-remove-party="${b.id}" class="text-red-400 hover:text-red-300 font-bold ml-0.5">×</button>
      </span>`;
    }).join("");
    const roles = [...new Set(selectedParty.map(id => LV3_BUILDS_MAP[id].role))];
    partyRolesSummary.textContent = roles.length
      ? (currentLang === "fr" ? `Rôles couverts : ${roles.join(", ")}` : `Roles covered: ${roles.join(", ")}`)
      : "";
  }

  function createClassCatalogController(cfg) {
    const sidebarNav = document.getElementById(cfg.sidebarNavId);
    const classSelect = document.getElementById(cfg.classSelectId);
    const secondarySelect = document.getElementById(cfg.secondarySelectId);
    const tradSelect = document.getElementById(cfg.tradSelectId);
    const searchInput = document.getElementById(cfg.searchInputId);
    const container = document.getElementById(cfg.containerId);
    const countBadge = document.getElementById(cfg.countBadgeId);
    const emptyMsg = document.getElementById(cfg.emptyMsgId);
    const resetBtn = document.getElementById(cfg.resetBtnId);
    let activeRole = "all";
    let visibleClassLimit = 3; // Lazy initial pagination for mobile performance

    function initNav() {
      classSelect.innerHTML = `<option value="all" data-i18n="allClassesOpt">${t("allClassesOpt")}</option>` +
        cfg.classes.map(c => `<option value="${c.classId}">${c.className} (3)</option>`).join("");
      sidebarNav.innerHTML = cfg.classes.map(c => `
        <button data-nav-class="${c.classId}" class="${cfg.navBtnClass} w-full text-left flex items-center justify-between px-2 py-1 rounded text-[11px] text-[#e6e9f0] hover:bg-[#161b26] hover:text-[#eab308] transition">
          <span class="truncate pr-1">${c.className}</span>
          <span class="font-mono text-[10px] ${cfg.navCountClass} shrink-0">3</span>
        </button>
      `).join("");
    }

    function render(forceAll = false) {
      if (forceAll) visibleClassLimit = Infinity;
      const q = searchInput.value.trim().toLowerCase();
      const selClass = classSelect.value;
      const selSecondary = secondarySelect.value;
      const selTrad = tradSelect.value;
      const isFiltered = Boolean(q || selClass !== "all" || selSecondary !== "all" || selTrad !== "all" || activeRole !== "all");

      const matchedGroups = [];
      let totalVisible = 0;

      cfg.classes.forEach(cls => {
        if (selClass !== "all" && cls.classId !== selClass) return;
        if (selTrad !== "all" && cls.tradition !== selTrad) return;

        const matchingBuilds = cls.builds.filter(b => {
          const mRole = activeRole === "all" || b.role === activeRole;
          const mSecondary = selSecondary === "all" || b[cfg.secondaryField] === selSecondary;
          const blob = (
            b.name + " " + b.className + " " + b.subclass + " " + b.ancestry + " " + b.bg + " " +
            (b.bio || "") + " " + (b.tactics || "") + " " + (b.strengths || "") + " " + (b.weaknesses || "") + " " +
            (b.exploration || "") + " " + (b.progression || "") + " " + b.why + " " + b.gear + " " + b.turn +
            " lv " + b.level + " level " + b.level + " " +
            b.attacks.map(a => a.name + " " + a.dmg).join(" ") + " " +
            b.feats.map(f => f.label).join(" ") + " " + b.skills.map(s => s.name).join(" ")
          ).toLowerCase();
          return mRole && mSecondary && (!q || blob.includes(q));
        });

        if (!matchingBuilds.length) return;
        totalVisible += matchingBuilds.length;
        matchedGroups.push({ cls, matchingBuilds });
      });

      const limit = isFiltered ? Infinity : visibleClassLimit;
      const groupsToRender = matchedGroups.slice(0, limit);
      const renderedSheets = groupsToRender.reduce((s, g) => s + g.matchingBuilds.length, 0);

      const htmlParts = groupsToRender.map(({ cls, matchingBuilds }) => `
        <section id="${cfg.prefix}-section-${cls.classId}" class="scroll-mt-20 space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-gradient-to-r from-[#161b26] to-[#111520] border-l-4 ${cfg.sectionBorderClass} border-y border-r border-[#283044] rounded-r-2xl px-5 py-3.5">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h4 class="font-serif text-xl sm:text-2xl font-bold text-white">${cls.className}</h4>
                <span class="text-[11px] px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-sky-300 font-semibold">${cls.tradition}</span>
                <span class="text-[11px] px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-emerald-300 font-semibold">${cls.classHp} HP/lv</span>
                <span class="text-[11px] px-2 py-0.5 rounded ${cfg.levelBadgeClass} font-mono font-bold">${cfg.levelBadgeText}</span>
              </div>
              <div class="text-xs text-[#94a3b8] mt-0.5">Sourcebook: <em>${cls.source}</em> • ${matchingBuilds.length} sheet(s) displayed</div>
            </div>
            <a href="${cls.classUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#0d1017] border border-[#d4af37]/50 text-[#eab308] hover:bg-[#d4af37] hover:text-[#0d1017] transition shrink-0">Official Class Page (AoN) ↗</a>
          </div>
          <div class="space-y-5">${matchingBuilds.map(b => renderCharacterCard(b, cfg.mode, cfg.prefix)).join("")}</div>
        </section>
      `);

      if (groupsToRender.length < matchedGroups.length) {
        const remainingClasses = matchedGroups.length - groupsToRender.length;
        const remainingSheets = totalVisible - renderedSheets;
        htmlParts.push(`
          <div class="p-5 rounded-2xl bg-[#161b26] border border-[#d4af37]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs no-print">
            <div class="text-[#e6e9f0]/90">
              Showing <strong class="text-[#eab308]">${renderedSheets} / ${totalVisible}</strong> sheets (${groupsToRender.length}/${matchedGroups.length} classes) for fast page speed. <strong>${remainingClasses} classes (${remainingSheets} sheets)</strong> ready to load.
            </div>
            <div class="flex flex-wrap gap-2">
              <button data-catalog-more="${cfg.prefix}" class="px-3.5 py-2 rounded-lg bg-[#0d1017] border border-[#d4af37]/60 hover:border-[#eab308] text-[#eab308] font-bold transition">${t("loadMore")}</button>
              <button data-catalog-all="${cfg.prefix}" class="px-3.5 py-2 rounded-lg bg-[#d4af37] hover:bg-[#eab308] text-[#0d1017] font-bold transition">${t("showAll")}</button>
            </div>
          </div>
        `);
      }

      container.innerHTML = htmlParts.join("");
      const isFr = currentLang === "fr";
      countBadge.textContent = groupsToRender.length < matchedGroups.length
        ? `${renderedSheets}/${totalVisible} ${isFr ? "fiches" : "sheets"} (${groupsToRender.length}/${matchedGroups.length} classes)`
        : `${totalVisible} ${isFr ? "fiche(s) affichée(s)" : "sheet(s) displayed"} (${matchedGroups.length} ${matchedGroups.length > 1 ? "classes" : (isFr ? "classe" : "class")})`;
      emptyMsg.classList.toggle("hidden", totalVisible > 0);
      document.querySelectorAll(`.${cfg.navBtnClass}`).forEach(btn => {
        const active = btn.dataset.navClass === selClass;
        btn.classList.toggle("bg-[#161b26]", active);
        btn.classList.toggle("text-[#eab308]", active);
        btn.classList.toggle("font-bold", active);
      });
    }

    function reset(expandAll = false) {
      searchInput.value = "";
      classSelect.value = "all";
      secondarySelect.value = "all";
      tradSelect.value = "all";
      activeRole = "all";
      visibleClassLimit = expandAll ? Infinity : 3;
      document.querySelectorAll(`.${cfg.roleBtnClass}`).forEach(b => setButtonActive(b, b.dataset.role === "all"));
      render(expandAll);
    }

    bindButtonGroup(cfg.roleGroupId, cfg.roleBtnClass, (btn) => {
      activeRole = btn.dataset.role;
      render();
    });

    [searchInput, classSelect, secondarySelect, tradSelect].forEach(el => {
      el.addEventListener("input", () => render());
      el.addEventListener("change", () => render());
    });

    container.addEventListener("click", (e) => {
      if (e.target.closest(`[data-catalog-more="${cfg.prefix}"]`)) {
        visibleClassLimit += 5;
        render();
      } else if (e.target.closest(`[data-catalog-all="${cfg.prefix}"]`)) {
        render(true);
      }
    });

    sidebarNav.addEventListener("click", (e) => {
      const btn = e.target.closest(`.${cfg.navBtnClass}`);
      if (!btn) return;
      if (typeof setActiveHub === "function") setActiveHub("pcs", { scroll: false });
      if (typeof setPcSubTab === "function") setPcSubTab(cfg.mode === "lv3" ? "lv3" : "multi");
      classSelect.value = btn.dataset.navClass;
      render();
      document.getElementById(cfg.catalogSectionId).scrollIntoView({ behavior: "smooth" });
      toggleMobileMenu(false);
    });

    resetBtn.addEventListener("click", () => reset(false));

    return { initNav, render, reset };
  }

  const lv3Catalog = createClassCatalogController({
    mode: "lv3",
    prefix: "lv3",
    classes: LV3_CLASSES,
    sidebarNavId: "sidebarLv3ClassNav",
    navBtnClass: "lv3-nav-btn",
    navCountClass: "text-amber-300",
    classSelectId: "lv3ClassSelect",
    secondarySelectId: "lv3KeyAttrSelect",
    secondaryField: "keyAttr",
    tradSelectId: "lv3TradSelect",
    searchInputId: "lv3SearchInput",
    roleGroupId: "lv3RoleFilterGroup",
    roleBtnClass: "lv3-role-btn",
    containerId: "lv3CatalogContainer",
    countBadgeId: "lv3CountBadge",
    emptyMsgId: "lv3EmptyMsg",
    resetBtnId: "lv3ResetBtn",
    catalogSectionId: "lv3-catalog",
    sectionBorderClass: "border-[#d4af37]",
    levelBadgeClass: "bg-yellow-950/60 border border-[#d4af37]/50 text-[#eab308]",
    levelBadgeText: "Lv. 3"
  });

  const multiCatalog = createClassCatalogController({
    mode: "multi",
    prefix: "multi",
    classes: MULTI_CLASSES,
    sidebarNavId: "sidebarMultiClassNav",
    navBtnClass: "multi-nav-btn",
    navCountClass: "text-indigo-300",
    classSelectId: "multiClassSelect",
    secondarySelectId: "multiTierSelect",
    secondaryField: "tier",
    tradSelectId: "multiTradSelect",
    searchInputId: "multiSearchInput",
    roleGroupId: "multiRoleFilterGroup",
    roleBtnClass: "multi-role-btn",
    containerId: "multiCatalogContainer",
    countBadgeId: "multiCountBadge",
    emptyMsgId: "multiEmptyMsg",
    resetBtnId: "multiResetBtn",
    catalogSectionId: "multi-catalog",
    sectionBorderClass: "border-indigo-500",
    levelBadgeClass: "bg-indigo-950/60 border border-indigo-500/50 text-indigo-300",
    levelBadgeText: "Lv. 1–12"
  });

  // =========================================================================
  // 6. CHAPTER 7: BESTIARY (40 CREATURES + WEAK/ELITE + PRINT + RK + XP)
  // =========================================================================
  const sidebarCreatureList = document.getElementById("sidebarCreatureList");
  const creaturesGrid = document.getElementById("creaturesGrid");
  const creatureCountBadge = document.getElementById("creatureCountBadge");
  const emptyCreaturesMsg = document.getElementById("emptyCreaturesMsg");
  let activeCreatureTheme = "all";
  const creatureTemplateState = {}; // { [creatureId]: "weak" | "normal" | "elite" }

  function renderSidebarCreatureIndex() {
    sidebarCreatureList.innerHTML = CREATURES.map(c => `
      <a href="#creature-${c.id}" class="nav-link flex items-center justify-between px-2 py-1 rounded text-[11px] text-[#e6e9f0] hover:bg-[#161b26] hover:text-[#eab308] transition">
        <span class="truncate pr-1">${c.name}</span>
        <span class="font-mono text-[10px] text-red-300 shrink-0">Lv.${c.level}</span>
      </a>
    `).join("");
  }

  function themeStyle(theme) {
    if (theme === "Demonic") return { border: "border-red-800/75", badge: "bg-red-950 border-red-700 text-red-200" };
    if (theme === "Villain") return { border: "border-amber-700/75", badge: "bg-amber-950 border-amber-700 text-amber-200" };
    if (theme === "Dark") return { border: "border-purple-800/75", badge: "bg-purple-950 border-purple-700 text-purple-200" };
    return { border: "border-sky-700/75", badge: "bg-sky-950 border-sky-700 text-sky-200" };
  }

  function renderCreatureCardInner(c) {
    const st = themeStyle(c.theme);
    const fr = currentLang === "fr";
    const ex = BESTIARY_EXTRA[c.id] || {};
    const dispName = fr && ex.frName ? ex.frName : c.name;
    const dispLore = fr && ex.frLore ? ex.frLore : c.description;
    const dispGm = (fr && (ex.frTactics || ex.frCounterplay))
      ? `${ex.frTactics ? `<div class="mb-1"><strong class="text-[#d4af37]">Tactique MJ :</strong> ${autoLinkGlossaryHtml(ex.frTactics)}</div>` : ""}${ex.frCounterplay ? `<div><strong class="text-emerald-300">Contre-jeu :</strong> ${autoLinkGlossaryHtml(ex.frCounterplay)}</div>` : ""}`
      : autoLinkGlossaryHtml(c.gmNote);
    const tpl = creatureTemplateState[c.id] || "normal";
    const adj = adjustCreatureForTemplate(c, tpl);
    const isDirectId = c.url.includes("?ID=");
    const linkLabel = isDirectId ? `AoN Entry (${c.enName}) ↗` : `AoN: ${c.enName} ↗`;
    const rkSkills = suggestRecallSkills(c.traits).join(" / ");
    const rkHref = `./guide_recall_knowledge_cantrips_pf2e.html?level=${encodeURIComponent(adj.effLevel)}&name=${encodeURIComponent((tpl !== "normal" ? `${tpl.toUpperCase()} ` : "") + c.enName)}#simulateur-rk`;
    const statNote = adj.statDelta !== 0 ? ` <span class="text-[10px] font-mono text-[#eab308]">(${adj.statDelta > 0 ? "+2" : "-2"} atk/DC/dmg)</span>` : "";

    const tplBtn = (mode, label) => {
      const active = tpl === mode;
      return `<button data-creature-tpl="${c.id}:${mode}" class="px-2 py-0.5 rounded text-[10px] font-bold border transition ${active ? "bg-[#d4af37] text-[#0d1017] border-[#eab308]" : "bg-[#0d1017] text-[#94a3b8] border-[#283044] hover:text-white"}">${label}</button>`;
    };

    return `
      <div class="space-y-3">
        <div class="flex items-start justify-between gap-2 border-b border-[#283044] pb-3">
          <div>
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="px-2 py-0.5 rounded border ${st.badge} text-[11px] font-bold uppercase">${c.theme}</span>
              <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#d4af37]/50 text-[#eab308] font-mono text-xs font-bold">Creature ${adj.effLevel}${tpl !== "normal" ? ` (${tpl.toUpperCase()})` : ""}</span>
            </div>
            <h3 class="font-serif text-xl font-bold text-white leading-snug">${escapeHtml(dispName)}</h3>
            ${fr && ex.frName && ex.frName !== c.enName ? `<div class="text-[11px] text-[#94a3b8]">EN : ${escapeHtml(c.enName)}</div>` : ""}
            <div class="flex flex-wrap gap-1 mt-1.5">${renderTraitBadges(c.traits)}</div>
          </div>
          <div class="flex flex-col items-end gap-1.5 shrink-0 no-print">
            <div class="flex items-center gap-1.5">
              <button data-print-article class="text-[11px] px-2 py-1 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#e6e9f0] hover:text-[#eab308]" title="Print only this creature">${t("printBtn")}</button>
              <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-[#eab308] hover:underline bg-[#0d1017] px-2.5 py-1 rounded-lg border border-[#283044] hover:border-[#d4af37]">${linkLabel}</a>
            </div>
            <div class="flex items-center gap-1">${tplBtn("weak", "Weak")}${tplBtn("normal", "Normal")}${tplBtn("elite", "Elite")}</div>
            <div class="flex gap-1.5">
              <button data-add-creature-xp="${adj.effLevel}" data-creature-name="${escapeHtml((tpl !== "normal" ? `${tpl.toUpperCase()} ` : "") + c.name)}" class="text-[11px] font-semibold text-emerald-300 bg-[#0d1017] px-2 py-0.5 rounded border border-emerald-800/70 hover:border-emerald-400 transition">${t("addEncounter")}</button>
              <a href="${rkHref}" class="text-[11px] font-semibold text-sky-300 bg-[#0d1017] px-2 py-0.5 rounded border border-sky-800/70 hover:border-sky-400 transition">RK DC ${adj.effDc} ↗</a>
            </div>
          </div>
        </div>

        <div class="text-[11px] text-[#94a3b8] bg-[#0d1017]/60 border border-[#283044] rounded-lg px-3 py-1.5 flex flex-wrap justify-between gap-2">
          <span><strong class="text-sky-300">Recall Knowledge:</strong> ${rkSkills}</span>
          <span class="font-mono text-[#eab308]">Base DC ${adj.effDc}${statNote}</span>
        </div>

        <p class="border-l-2 border-[#d4af37]/60 bg-[#0d1017]/65 rounded-r-xl px-3.5 py-2.5 text-xs text-[#e6e9f0]/90 italic leading-relaxed">
          ${dispLore}
        </p>

        <div class="text-xs space-y-1 text-[#e6e9f0]/95">
          <div><strong class="text-white">Perception</strong> ${adj.effPerc}</div>
          <div><strong class="text-white">Languages</strong> ${c.langs}</div>
          <div><strong class="text-white">Skills</strong> ${adj.effSkills}</div>
          <div class="font-mono text-[11px] text-[#eab308] pt-0.5">${c.attrs}</div>
        </div>

        <div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] text-xs space-y-1.5">
          <div class="flex flex-wrap gap-x-4 gap-y-1">
            <span><strong class="text-sky-400">AC</strong> <strong class="font-mono text-white">${adj.effAc}</strong></span>
            <span><strong class="text-white">Saves</strong> <span class="font-mono">${adj.effSaves}</span></span>
          </div>
          <div><strong class="text-emerald-400">HP</strong> <strong class="font-mono text-white">${adj.effHp}</strong></div>
          ${c.immunities !== "—" ? `<div><strong class="text-white">Immunities</strong> <span class="text-[#94a3b8]">${c.immunities}</span></div>` : ""}
          <div class="flex flex-wrap gap-x-4 gap-y-1">
            ${c.weaknesses !== "—" ? `<span><strong class="text-red-400">Weaknesses</strong> <span class="text-red-200">${c.weaknesses}</span></span>` : ""}
            ${c.resistances !== "—" ? `<span><strong class="text-amber-400">Resistances</strong> <span class="text-amber-200">${c.resistances}</span></span>` : ""}
          </div>
        </div>

        <div class="text-xs space-y-2 text-[#e6e9f0]/95">
          <div><strong class="text-white">Speed</strong> ${c.speed}</div>
          <div class="space-y-1">${c.strikes.map(s => `<div class="pl-2.5 border-l-2 border-[#d4af37]/60">${autoLinkGlossaryHtml(s)}</div>`).join("")}</div>
          <div class="space-y-1.5 pt-1">${c.abilities.map(a => `<div class="leading-relaxed">${autoLinkGlossaryHtml(a)}</div>`).join("")}</div>
        </div>
      </div>

      <div class="gm-only pedagogy-box p-3.5 rounded-xl bg-[#0d1017]/95 border border-[#d4af37]/40 text-xs text-[#e6e9f0]/90 leading-relaxed">
        ${dispGm}
      </div>
    `;
  }

  function renderCreatures() {
    const q = document.getElementById("creatureSearch").value.trim().toLowerCase();
    const tier = document.getElementById("levelTierSelect").value;

    const filtered = CREATURES.filter(c => {
      const mTheme = activeCreatureTheme === "all" || c.theme === activeCreatureTheme;
      const mTier = tier === "all" || c.tier === tier;
      const ex = BESTIARY_EXTRA[c.id] || {};
      const blob = (
        c.name + " " + c.enName + " " + (ex.frName || "") + " " + (ex.frLore || "") + " " + (ex.frTactics || "") + " " +
        c.theme + " lv " + c.level + " level " + c.level + " " + c.traits.join(" ") + " " +
        c.weaknesses + " " + c.resistances + " " + c.immunities + " " +
        c.description + " " + c.strikes.join(" ") + " " + c.abilities.join(" ") + " " + c.gmNote
      ).toLowerCase();
      return mTheme && mTier && (!q || blob.includes(q));
    });

    creatureCountBadge.textContent = currentLang === "fr"
      ? `${filtered.length} créature(s) affichée(s)`
      : `${filtered.length} creature(s) displayed`;
    emptyCreaturesMsg.classList.toggle("hidden", filtered.length > 0);

    creaturesGrid.innerHTML = filtered.map(c => {
      const st = themeStyle(c.theme);
      return `<article id="creature-${c.id}" class="scroll-mt-24 rounded-2xl bg-[#161b26] border ${st.border} p-5 sm:p-6 shadow-xl flex flex-col justify-between gap-4">${renderCreatureCardInner(c)}</article>`;
    }).join("");
  }

  // =========================================================================
  // 7. CHAPTERS 8–11: ACTIONS, CLASSES, CONDITIONS, SKILLS & TRAITS
  // =========================================================================
  function renderCombatActions() {
    const isFr = currentLang === "fr";
    document.getElementById("combatActionsGrid").innerHTML = COMBAT_ACTIONS.map(a => `
      <div class="bg-[#0d1017] border border-[#283044] rounded-xl p-4 flex flex-col justify-between gap-2">
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <strong class="text-white text-sm">${a.name}</strong>
            <span class="pf-act text-xs shrink-0">${a.cost}</span>
          </div>
          ${a.traits.length ? `<div class="flex flex-wrap gap-1 mb-2">${a.traits.map(tid => `<span class="badge-trait" data-quick-trait="${tid}">${TRAIT_MAP[tid]?.name || tid}</span>`).join("")}</div>` : ""}
          <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkGlossaryHtml(isFr && a.descFr ? a.descFr : a.desc)}</p>
        </div>
        <div class="pt-1.5 border-t border-[#283044] flex justify-end">
          <a href="${a.url}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-medium text-[#eab308] hover:underline">AoN ↗</a>
        </div>
      </div>
    `).join("");
  }

  let activeClassRole = "all";
  let allClassesExpanded = false;

  function renderClasses() {
    const grid = document.getElementById("classesGrid");
    const empty = document.getElementById("classesEmpty");
    const q = document.getElementById("classSearch").value.trim().toLowerCase();
    const trad = document.getElementById("classTraditionFilter").value;

    const filtered = CLASSES_DATA.filter(c => {
      const mRole = activeClassRole === "all" || c.role === activeClassRole;
      const mTrad = trad === "all" || c.tradition === trad;
      const subBlob = (c.subclassDetails || []).map(sc => sc.name + " " + sc.focus + " " + sc.desc).join(" ").toLowerCase();
      const mText = !q ||
        c.name.toLowerCase().includes(q) || c.keyAttr.toLowerCase().includes(q) ||
        (c.description || "").toLowerCase().includes(q) || c.subclasses.toLowerCase().includes(q) ||
        subBlob.includes(q) || c.loop.toLowerCase().includes(q) || c.synergy.toLowerCase().includes(q) ||
        (c.gmTip || "").toLowerCase().includes(q);
      return mRole && mTrad && mText;
    });

    grid.innerHTML = filtered.map(c => {
      const roleBadge =
        c.role === "Striker" ? "bg-red-950/80 text-red-300 border-red-800/70" :
        c.role === "Defender" ? "bg-amber-950/80 text-amber-300 border-amber-700/70" :
        c.role === "Support" ? "bg-emerald-950/80 text-emerald-300 border-emerald-700/70" :
        c.role === "Controller" ? "bg-indigo-950/80 text-indigo-300 border-indigo-800/70" :
        "bg-sky-950/80 text-sky-300 border-sky-700/70";

      return `
        <article id="class-${c.id}" class="scroll-mt-24 bg-[#161b26] border border-[#283044] hover:border-[#d4af37]/60 rounded-2xl p-5 flex flex-col justify-between gap-3 transition shadow-md">
          <div>
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="font-serif text-lg font-bold text-white leading-snug">${c.name}</h3>
                <div class="text-[11px] text-[#94a3b8] mt-0.5">Source: <span class="text-[#e6e9f0]">${c.source}</span></div>
              </div>
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${roleBadge} shrink-0">${c.role}</span>
            </div>

            <div class="flex flex-wrap gap-1.5 text-[11px] my-3">
              <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-[#eab308] font-semibold">Key: ${c.keyAttr}</span>
              <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-emerald-300 font-semibold">${c.hp} / lv</span>
              <span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-sky-300 font-semibold">${c.tradition}</span>
            </div>

            <p class="border-l-2 border-[#d4af37]/60 bg-[#0d1017]/65 rounded-r-xl px-3.5 py-2.5 text-xs text-[#e6e9f0]/90 leading-relaxed mb-3">${autoLinkGlossaryHtml(c.description)}</p>
            <p class="text-xs text-[#e6e9f0] leading-relaxed"><strong class="text-[#d4af37]">${currentLang === "fr" ? "Boucle de Combat :" : "Combat Loop:"}</strong> ${autoLinkGlossaryHtml(c.loop)}</p>

            <details class="class-details mt-3 group" ${allClassesExpanded ? "open" : ""}>
              <summary class="cursor-pointer text-xs font-semibold text-[#eab308] hover:text-yellow-300 select-none flex items-center gap-1.5">
                <span>${currentLang === "fr" ? `Maîtrises, ${(c.subclassDetails || []).length} Sous-classes détaillées, Synergies &amp; Conseil MJ` : `Proficiencies, ${(c.subclassDetails || []).length} Detailed Subclasses, Synergies &amp; GM Tip`}</span>
                <span class="group-open:rotate-180 transition-transform text-[10px]">▼</span>
              </summary>
              <div class="mt-3 pt-3 border-t border-[#283044] space-y-3 text-xs text-[#e6e9f0]/90">
                <p><strong class="text-white">${currentLang === "fr" ? "Maîtrises de départ :" : "Initial Proficiencies:"}</strong> ${c.prof}</p>
                <div class="space-y-2">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-[#d4af37]">${currentLang === "fr" ? "Sous-classes &amp; Spécialisations" : "Subclasses &amp; Specializations"} (${(c.subclassDetails || []).length})</div>
                  <div class="grid grid-cols-1 gap-2">
                    ${(c.subclassDetails || []).map(sc => `
                      <div class="p-2.5 rounded-xl bg-[#0d1017] border border-[#283044] space-y-1">
                        <div class="flex flex-wrap items-center justify-between gap-1.5">
                          <strong class="text-white text-xs">${sc.name}</strong>
                          <span class="text-[10px] px-2 py-0.5 rounded bg-[#161b26] border border-[#d4af37]/35 text-[#eab308] font-medium">${sc.focus}</span>
                        </div>
                        <p class="text-[11.5px] text-[#e6e9f0]/85 leading-relaxed">${autoLinkGlossaryHtml(sc.desc)}</p>
                      </div>
                    `).join("")}
                  </div>
                </div>
                <p><strong class="text-white">${currentLang === "fr" ? "Synergies tactiques :" : "Tactical Synergies:"}</strong> ${autoLinkGlossaryHtml(c.synergy)}</p>
                ${c.gmTip ? `<p class="gm-only pedagogy-box p-2.5 rounded-xl bg-[#0d1017] border border-[#d4af37]/35 text-[#eab308]">${autoLinkGlossaryHtml(c.gmTip)}</p>` : ""}
              </div>
            </details>
          </div>

          <div class="pt-2.5 border-t border-[#283044] flex justify-end">
            <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-[#eab308] hover:underline">${currentLang === "fr" ? "Page Officielle AoN ↗" : "Official AoN Page ↗"}</a>
          </div>
        </article>
      `;
    }).join("");

    empty.classList.toggle("hidden", filtered.length > 0);
  }

  let activeCondCat = "all";
  function renderConditions() {
    const grid = document.getElementById("conditionsGrid");
    const empty = document.getElementById("conditionsEmpty");
    const q = document.getElementById("condSearch").value.trim().toLowerCase();

    const filtered = CONDITIONS_DATA.filter(c => {
      const mCat = activeCondCat === "all" || c.cat === activeCondCat;
      const mText = !q || c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q);
      return mCat && mText;
    });

    grid.innerHTML = filtered.map(c => `
      <article id="cond-${c.id}" class="scroll-mt-24 bg-[#161b26] border border-[#283044] rounded-xl p-4 flex flex-col justify-between gap-2.5 transition">
        <div>
          <div class="flex items-start justify-between gap-2 mb-1.5">
            <div>
              <h3 class="font-bold text-white text-sm">${c.name}${c.val ? ' <span class="text-[#eab308] font-mono">X</span>' : ''}</h3>
              <span class="text-[11px] text-[#94a3b8]">${c.cat}</span>
            </div>
            <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-medium text-[#eab308] hover:underline shrink-0">AoN ↗</a>
          </div>
          <p class="text-xs text-[#e6e9f0]/90 leading-relaxed">${c.desc}</p>
        </div>
        <div class="pt-2 border-t border-[#283044] text-[11px] text-[#94a3b8]">
          <strong class="text-[#e6e9f0]">${currentLang === "fr" ? "Fin / Récupération :" : "Ends / Recovery:"}</strong> ${c.end}
        </div>
      </article>
    `).join("");

    empty.classList.toggle("hidden", filtered.length > 0);
  }

  let activeSkillAttr = "all";
  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    const empty = document.getElementById("skillsEmpty");
    const q = document.getElementById("skillSearch").value.trim().toLowerCase();

    const filtered = SKILLS_DATA.filter(s => {
      const mAttr = activeSkillAttr === "all" || s.attr === activeSkillAttr;
      const haystack = (s.name + " " + s.attr + " " + s.combat + " " + s.untrained.map(x => x.act + x.text).join(" ") + " " + s.trained.map(x => x.act + x.text).join(" ")).toLowerCase();
      return mAttr && (!q || haystack.includes(q));
    });

    grid.innerHTML = filtered.map(s => `
      <article id="skill-${s.id}" class="scroll-mt-24 bg-[#161b26] border border-[#283044] rounded-2xl p-5 flex flex-col justify-between gap-3 transition">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 border-b border-[#283044] pb-2">
            <div class="flex items-center gap-2">
              <h3 class="font-serif text-base font-bold text-white">${s.name}</h3>
              ${s.acp ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-red-950/80 border border-red-800/70 text-red-300 font-semibold" title="Armor Check Penalty applies">Armor Penalty</span>' : ''}
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-[#eab308]">${s.attr}</span>
              <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="text-xs text-[#eab308] hover:underline">AoN ↗</a>
            </div>
          </div>

          <p class="text-xs text-[#94a3b8]"><strong class="text-[#d4af37]">${currentLang === "fr" ? "Rôle clé en combat :" : "Key Combat Role:"}</strong> ${s.combat}</p>

          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1.5">${currentLang === "fr" ? "Actions sans formation" : "Untrained Actions"}</div>
            <ul class="space-y-2 text-xs text-[#e6e9f0]/90">
              ${s.untrained.map(u => `
                <li class="bg-[#0d1017] border border-[#283044] rounded-lg p-2.5">
                  <div class="flex flex-wrap items-center gap-1.5 mb-1">
                    <strong class="text-white">${u.act}</strong>
                    ${u.traits.map(tid => `<span class="badge-trait" data-quick-trait="${tid}">${TRAIT_MAP[tid]?.name || tid}</span>`).join("")}
                  </div>
                  <p>${autoLinkGlossaryHtml(u.text)}</p>
                </li>
              `).join("")}
            </ul>
          </div>

          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-sky-400 mb-1.5">${currentLang === "fr" ? "Actions avec formation" : "Trained Actions"}</div>
            <ul class="space-y-2 text-xs text-[#e6e9f0]/90">
              ${s.trained.map(tItem => `
                <li class="bg-[#0d1017] border border-[#283044] rounded-lg p-2.5">
                  <div class="flex flex-wrap items-center gap-1.5 mb-1">
                    <strong class="text-white">${tItem.act}</strong>
                    ${tItem.traits.map(tid => `<span class="badge-trait" data-quick-trait="${tid}">${TRAIT_MAP[tid]?.name || tid}</span>`).join("")}
                  </div>
                  <p>${autoLinkGlossaryHtml(tItem.text)}</p>
                </li>
              `).join("")}
            </ul>
          </div>
        </div>
      </article>
    `).join("");

    empty.classList.toggle("hidden", filtered.length > 0);
  }

  function formatTraitBodyHtml(trait, fr) {
    const summary = fr && trait.descFr ? trait.descFr : trait.desc;
    const details = fr && trait.detailsFr ? trait.detailsFr : trait.details;
    const example = fr && trait.exampleFr ? trait.exampleFr : trait.example;
    return `
      <p class="text-sm text-[#e6e9f0] leading-relaxed">${autoLinkGlossaryHtml(summary)}</p>
      ${details ? `<div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] text-xs text-[#e6e9f0]/90 leading-relaxed"><strong class="text-[#d4af37]">${fr ? "Mécanique détaillée :" : "Detailed Mechanics:"}</strong> ${autoLinkGlossaryHtml(details)}</div>` : ""}
      ${example ? `<div class="p-3 rounded-xl bg-emerald-950/25 border border-emerald-700/50 text-xs text-emerald-100 leading-relaxed"><strong class="text-emerald-300">${fr ? "Exemple à la table :" : "Table Example:"}</strong> ${autoLinkGlossaryHtml(example)}</div>` : ""}
    `;
  }

  const TRAIT_CAT_META = [
    { cat: "Action & Combat", en: "Action & Combat", fr: "Actions & Combat" },
    { cat: "Weapon & Attack", en: "Weapon & Attack", fr: "Armes & Attaques" },
    { cat: "Armor & Gear", en: "Armor & Gear", fr: "Armures & Équipement" },
    { cat: "Magic & Spellcasting", en: "Magic & Spellcasting", fr: "Magie & Sorts" },
    { cat: "Elemental & Energy", en: "Elemental & Energy", fr: "Éléments & Énergies" },
    { cat: "Condition & Effect", en: "Condition & Effect", fr: "États & Effets" },
    { cat: "Sanctification & Alignment", en: "Sanctification & Traditions", fr: "Sanctification & Traditions" },
    { cat: "Creature Families", en: "Creature Families", fr: "Familles de Créatures" },
    { cat: "Creature & Misc", en: "Creature & Rarity", fr: "Créatures & Rareté" }
  ];
  const TRAIT_CAT_BY_KEY = Object.fromEntries(TRAIT_CAT_META.map(m => [m.cat, m]));

  let activeTraitCat = "all";
  let traitGrouped = true;

  function updateTraitFilterLabels() {
    const fr = currentLang === "fr";
    const counts = {};
    TRAITS_DATA.forEach(tr => { counts[tr.cat] = (counts[tr.cat] || 0) + 1; });
    document.querySelectorAll("#traitCatFilters .trait-btn").forEach(btn => {
      const cat = btn.dataset.cat;
      if (cat === "all") {
        btn.textContent = `${fr ? "Tous" : "All"} (${TRAITS_DATA.length})`;
      } else {
        const meta = TRAIT_CAT_BY_KEY[cat];
        const lbl = meta ? (fr ? meta.fr : meta.en) : cat;
        btn.textContent = `${lbl} (${counts[cat] || 0})`;
      }
    });
    const sortBtn = document.getElementById("traitSortBtn");
    if (sortBtn) {
      sortBtn.textContent = traitGrouped
        ? (fr ? "Classement : Par catégorie" : "View: By Category")
        : (fr ? "Classement : Alphabétique A–Z" : "View: Alphabetical A–Z");
    }
  }

  function renderTraitCard(tItem, fr) {
    const summary = fr && tItem.descFr ? tItem.descFr : tItem.desc;
    const details = fr && tItem.detailsFr ? tItem.detailsFr : tItem.details;
    const example = fr && tItem.exampleFr ? tItem.exampleFr : tItem.example;
    const meta = TRAIT_CAT_BY_KEY[tItem.cat];
    const catLbl = meta ? (fr ? meta.fr : meta.en) : tItem.cat;
    return `
      <article id="trait-${tItem.id}" class="scroll-mt-24 bg-[#161b26] border border-[#283044] rounded-xl p-4 flex flex-col justify-between gap-2.5 transition">
        <div class="space-y-2">
          <div class="flex items-start justify-between gap-2">
            <span class="inline-block px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider bg-red-950 text-yellow-200 border border-[#d4af37]/80 rounded">${tItem.name}</span>
            <a href="${tItem.url}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-medium text-[#eab308] hover:underline shrink-0">AoN ↗</a>
          </div>
          <div class="text-[10px] text-[#94a3b8]">${catLbl}</div>
          <p class="text-xs text-white leading-relaxed font-medium">${autoLinkGlossaryHtml(summary)}</p>
          ${details ? `<p class="text-[11px] text-[#e6e9f0]/85 leading-relaxed">${autoLinkGlossaryHtml(details)}</p>` : ""}
          ${example ? `<div class="p-2.5 rounded-lg bg-[#0d1017] border border-emerald-800/45 text-[11px] text-emerald-200/95 leading-relaxed"><strong class="text-emerald-400">${fr ? "Exemple :" : "Example:"}</strong> ${autoLinkGlossaryHtml(example)}</div>` : ""}
        </div>
      </article>
    `;
  }

  function renderTraits() {
    const grid = document.getElementById("traitsGrid");
    const empty = document.getElementById("traitsEmpty");
    const badge = document.getElementById("traitCountBadge");
    const q = document.getElementById("traitSearch").value.trim().toLowerCase();
    const fr = currentLang === "fr";
    updateTraitFilterLabels();

    const filtered = TRAITS_DATA.filter(tItem => {
      const mCat = activeTraitCat === "all" || tItem.cat === activeTraitCat;
      const blob = [tItem.name, tItem.cat, tItem.desc, tItem.descFr, tItem.details, tItem.detailsFr, tItem.example, tItem.exampleFr]
        .filter(Boolean).join(" ").toLowerCase();
      return mCat && (!q || blob.includes(q));
    });

    if (badge) {
      badge.textContent = fr ? `${filtered.length} trait(s)` : `${filtered.length} trait(s)`;
    }

    if (traitGrouped && activeTraitCat === "all") {
      const byCat = {};
      filtered.forEach(tr => { (byCat[tr.cat] = byCat[tr.cat] || []).push(tr); });
      grid.innerHTML = TRAIT_CAT_META
        .filter(m => (byCat[m.cat] || []).length > 0)
        .map(m => {
          const items = byCat[m.cat].slice().sort((a, b) => a.name.localeCompare(b.name));
          const title = fr ? m.fr : m.en;
          return `
            <div class="space-y-3">
              <div class="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#161b26] border-l-4 border-[#d4af37] border-y border-r border-[#283044]">
                <h3 class="font-serif text-base font-bold text-[#d4af37]">${title}</h3>
                <span class="text-xs font-mono font-bold text-[#eab308]">${items.length}</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                ${items.map(tItem => renderTraitCard(tItem, fr)).join("")}
              </div>
            </div>
          `;
        }).join("");
    } else {
      const sorted = filtered.slice().sort((a, b) => a.name.localeCompare(b.name));
      grid.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">${sorted.map(tItem => renderTraitCard(tItem, fr)).join("")}</div>`;
    }

    empty.classList.toggle("hidden", filtered.length > 0);
  }

  // =========================================================================
  // 8. QUICK PREVIEW MODAL & PRESETS EXPORT/IMPORT MODAL
  // =========================================================================
  const quickModalCtrl = bindModal("quickModal", ["closeModalBtn"]);
  let currentJumpTarget = null;

  function openQuickModal({ category, title, bodyHtml, aonUrl, jumpId }) {
    quickModalCtrl.open(() => {
      document.getElementById("modalCategory").textContent = category;
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalBody").innerHTML = bodyHtml;
      document.getElementById("modalAonLink").href = aonUrl;
      currentJumpTarget = jumpId;
    });
  }

  function closeQuickModal() {
    quickModalCtrl.close();
  }

  // Presets Modal (Party & Encounter)
  const presetModal = document.getElementById("presetModal");
  const presetSavedList = document.getElementById("presetSavedList");
  const presetJsonArea = document.getElementById("presetJsonArea");
  const presetFeedback = document.getElementById("presetFeedback");
  const presetNameInput = document.getElementById("presetNameInput");
  let activePresetMode = "party"; // "party" | "encounter"

  function getPresetStorageKey() {
    return activePresetMode === "party" ? "pf2e_party_presets_v1" : "pf2e_enc_presets_v1";
  }

  function getCurrentPresetPayload() {
    if (activePresetMode === "party") {
      return { type: "pf2e-party", builds: selectedParty };
    }
    return {
      type: "pf2e-encounter",
      partySize: parseInt(document.getElementById("partySize").value, 10) || 4,
      partyLevel: parseInt(document.getElementById("partyLevel").value, 10) || 3,
      creatures: encList
    };
  }

  function renderPresetModalBody() {
    const presets = storage.getJSON(getPresetStorageKey(), []);
    presetJsonArea.value = JSON.stringify(getCurrentPresetPayload(), null, 2);
    if (!presets.length) {
      presetSavedList.innerHTML = `<div class="text-[#94a3b8] italic py-2">No saved presets yet.</div>`;
    } else {
      presetSavedList.innerHTML = presets.map((p, idx) => `
        <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#0d1017] border border-[#283044]">
          <div class="min-w-0">
            <div class="font-semibold text-white truncate">${escapeHtml(p.name)}</div>
            <div class="text-[10px] text-[#94a3b8]">${escapeHtml(p.summary || "")}</div>
          </div>
          <div class="flex gap-1.5 shrink-0">
            <button data-load-preset="${idx}" class="px-2 py-1 rounded bg-[#161b26] border border-[#d4af37]/50 text-[#eab308] hover:bg-[#d4af37] hover:text-[#0d1017] font-bold">Load</button>
            <button data-del-preset="${idx}" class="px-2 py-1 rounded bg-[#161b26] border border-red-800/70 text-red-300 hover:border-red-400">×</button>
          </div>
        </div>
      `).join("");
    }
  }

  function openPresetModal(mode) {
    activePresetMode = mode;
    presetFeedback.textContent = "";
    document.getElementById("presetModalSubtitle").textContent = mode === "party" ? "Level 3 Party Presets" : "GM Encounter XP Presets";
    document.getElementById("presetModalTitle").textContent = mode === "party" ? "Save, Load & Export Party" : "Save, Load & Export Encounter";
    renderPresetModalBody();
    presetModal.classList.remove("hidden");
    presetModal.classList.add("flex");
  }

  function closePresetModal() {
    presetModal.classList.add("hidden");
    presetModal.classList.remove("flex");
  }

  document.getElementById("openPartyPresetsBtn").addEventListener("click", () => openPresetModal("party"));
  document.getElementById("openEncPresetsBtn").addEventListener("click", () => openPresetModal("encounter"));
  document.getElementById("closePresetModalBtn").addEventListener("click", closePresetModal);
  presetModal.addEventListener("click", (e) => { if (e.target === presetModal) closePresetModal(); });

  document.getElementById("savePresetBtn").addEventListener("click", () => {
    const name = presetNameInput.value.trim() || `${activePresetMode === "party" ? "Party" : "Encounter"} ${new Date().toLocaleTimeString()}`;
    const payload = getCurrentPresetPayload();
    const summary = activePresetMode === "party"
      ? `${payload.builds.length} PC(s)`
      : `${payload.creatures.length} creature(s) • PL ${payload.partyLevel}`;
    const presets = storage.getJSON(getPresetStorageKey(), []);
    presets.unshift({ name, summary, payload });
    storage.setJSON(getPresetStorageKey(), presets.slice(0, 20));
    presetNameInput.value = "";
    presetFeedback.textContent = "Preset saved locally!";
    renderPresetModalBody();
  });

  presetSavedList.addEventListener("click", (e) => {
    const loadBtn = e.target.closest("[data-load-preset]");
    const delBtn = e.target.closest("[data-del-preset]");
    const presets = storage.getJSON(getPresetStorageKey(), []);
    if (loadBtn) {
      const item = presets[parseInt(loadBtn.dataset.loadPreset, 10)];
      if (!item) return;
      if (activePresetMode === "party") {
        selectedParty = (item.payload.builds || []).filter(id => Boolean(LV3_BUILDS_MAP[id])).slice(0, 4);
        saveParty();
        renderPartyBar();
        lv3Catalog.render();
      } else {
        if (item.payload.partySize) document.getElementById("partySize").value = item.payload.partySize;
        if (item.payload.partyLevel) document.getElementById("partyLevel").value = item.payload.partyLevel;
        encList = Array.isArray(item.payload.creatures) ? item.payload.creatures : [];
        saveEncList();
        renderEncounter();
      }
      presetFeedback.textContent = `Loaded "${item.name}"!`;
      presetJsonArea.value = JSON.stringify(getCurrentPresetPayload(), null, 2);
    } else if (delBtn) {
      presets.splice(parseInt(delBtn.dataset.delPreset, 10), 1);
      storage.setJSON(getPresetStorageKey(), presets);
      renderPresetModalBody();
    }
  });

  document.getElementById("copyPresetJsonBtn").addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(presetJsonArea.value).then(() => {
        presetFeedback.textContent = "JSON copied to clipboard!";
      }).catch(() => { presetFeedback.textContent = "Select & copy text manually."; });
    }
  });

  document.getElementById("downloadPresetJsonBtn").addEventListener("click", () => {
    const blob = new Blob([presetJsonArea.value], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pf2e-${activePresetMode}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("importPresetJsonBtn").addEventListener("click", () => {
    try {
      const parsed = JSON.parse(presetJsonArea.value);
      if (activePresetMode === "party" && Array.isArray(parsed.builds)) {
        selectedParty = parsed.builds.filter(id => Boolean(LV3_BUILDS_MAP[id])).slice(0, 4);
        saveParty();
        renderPartyBar();
        lv3Catalog.render();
        presetFeedback.textContent = "Party JSON imported!";
      } else if (activePresetMode === "encounter" && Array.isArray(parsed.creatures)) {
        if (parsed.partySize) document.getElementById("partySize").value = parsed.partySize;
        if (parsed.partyLevel) document.getElementById("partyLevel").value = parsed.partyLevel;
        encList = parsed.creatures;
        saveEncList();
        renderEncounter();
        presetFeedback.textContent = "Encounter JSON imported!";
      } else {
        presetFeedback.textContent = "Invalid JSON shape for this mode.";
      }
    } catch (_) {
      presetFeedback.textContent = "JSON parse error.";
    }
  });

  // =========================================================================
  // 8B. HUB TABS, VIEW MODE, BREADCRUMB, SCROLLSPY & COMMAND PALETTE (Ctrl+K)
  // =========================================================================
  const VIEW_MODE_KEY = "pf2e_enc_view_mode_v1";
  const ACTIVE_HUB_KEY = "pf2e_enc_active_hub_v1";
  const PC_SUB_KEY = "pf2e_enc_pc_sub_v1";
  const HERO_OPEN_KEY = "pf2e_enc_hero_open_v1";
  const PARTY_COLLAPSED_KEY = "pf2e_enc_party_collapsed_v1";

  const HUB_ORDER = ["rules", "gm", "pcs", "bestiary", "compendium"];
  const HUB_I18N_MAP = {
    rules: "tabRules",
    gm: "tabGm",
    pcs: "tabPcs",
    bestiary: "tabBestiary",
    compendium: "tabCompendium"
  };

  let viewMode = storage.getJSON(VIEW_MODE_KEY, "focus") === "all" ? "all" : "focus";
  let activeHub = HUB_ORDER.includes(storage.getJSON(ACTIVE_HUB_KEY, "rules")) ? storage.getJSON(ACTIVE_HUB_KEY, "rules") : "rules";
  let activePcSub = ["all", "explained", "lv3", "multi"].includes(storage.getJSON(PC_SUB_KEY, "all")) ? storage.getJSON(PC_SUB_KEY, "all") : "all";
  let isHeroOpen = storage.getJSON(HERO_OPEN_KEY, true) !== false;
  let isPartyCollapsed = storage.getJSON(PARTY_COLLAPSED_KEY, false) === true;
  let activeSectionId = "foundations";

  const breadcrumbHub = document.getElementById("breadcrumbHub");
  const breadcrumbSection = document.getElementById("breadcrumbSection");
  const toggleViewModeBtn = document.getElementById("toggleViewModeBtn");
  const toggleHeroBtn = document.getElementById("toggleHeroBtn");
  const heroBanner = document.getElementById("heroBanner");
  const prevHubBtn = document.getElementById("prevHubBtn");
  const nextHubBtn = document.getElementById("nextHubBtn");
  const hubFooterNav = document.getElementById("hubFooterNav");
  const gmHiddenNotice = document.getElementById("gmHiddenNotice");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const togglePartyBarBtn = document.getElementById("togglePartyBarBtn");

  function getHubLabel(hubId) {
    return t(HUB_I18N_MAP[hubId] || "tabRules").replace(/&amp;/g, "&");
  }

  function updateSidebarActiveLink(targetId) {
    if (!targetId) return;
    activeSectionId = targetId;
    document.querySelectorAll("#sidebarNav .nav-link").forEach(a => {
      const match = a.dataset.navTarget === targetId;
      a.classList.toggle("is-active", match);
    });
    const activeLink = document.querySelector(`#sidebarNav .nav-link[data-nav-target="${targetId}"]`);
    if (activeLink && breadcrumbSection) {
      const labelEl = activeLink.querySelector("span[data-i18n]") || activeLink;
      breadcrumbSection.textContent = labelEl.textContent.trim();
    }
  }

  function renderHubLayout() {
    const isFocus = viewMode === "focus";
    document.querySelectorAll(".hub-panel").forEach(panel => {
      const hidden = isFocus && panel.dataset.hub !== activeHub;
      panel.classList.toggle("hub-hidden", hidden);
    });
    document.querySelectorAll(".hub-tab-btn").forEach(btn => {
      const isAct = isFocus && btn.dataset.hubTab === activeHub;
      btn.classList.toggle("is-active", isAct);
    });

    if (toggleViewModeBtn) {
      toggleViewModeBtn.innerHTML = isFocus ? t("viewFocus") : t("viewAll");
    }
    if (breadcrumbHub) {
      breadcrumbHub.innerHTML = isFocus ? t(HUB_I18N_MAP[activeHub]) : t("allChaptersLabel");
    }

    if (heroBanner) {
      heroBanner.classList.toggle("hidden", !isHeroOpen);
    }
    if (toggleHeroBtn) {
      toggleHeroBtn.innerHTML = isHeroOpen ? t("hideIntro") : t("showIntro");
    }

    if (gmHiddenNotice) {
      gmHiddenNotice.classList.toggle("hidden", typeof showGmNotes === "undefined" ? true : showGmNotes);
    }

    const idx = HUB_ORDER.indexOf(activeHub);
    if (hubFooterNav) hubFooterNav.classList.toggle("hidden", !isFocus);
    if (prevHubBtn && nextHubBtn) {
      const prevHub = idx > 0 ? HUB_ORDER[idx - 1] : null;
      const nextHub = idx < HUB_ORDER.length - 1 ? HUB_ORDER[idx + 1] : null;
      prevHubBtn.classList.toggle("invisible", !prevHub);
      nextHubBtn.classList.toggle("invisible", !nextHub);
      if (prevHub) {
        prevHubBtn.dataset.goHub = prevHub;
        prevHubBtn.textContent = `${t("prevHubPrefix")} ${getHubLabel(prevHub)}`;
      }
      if (nextHub) {
        nextHubBtn.dataset.goHub = nextHub;
        nextHubBtn.textContent = `${t("nextHubPrefix")} ${getHubLabel(nextHub)} →`;
      }
    }
  }

  function renderPcSubLayout() {
    document.querySelectorAll("[data-pc-sub]").forEach(el => {
      const show = activePcSub === "all" || el.dataset.pcSub === activePcSub;
      el.classList.toggle("hub-hidden", !show);
    });
    document.querySelectorAll("[data-pc-sub-btn]").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.pcSubBtn === activePcSub);
    });
  }

  function setActiveHub(hubId, opts = {}) {
    if (!HUB_ORDER.includes(hubId)) return;
    activeHub = hubId;
    storage.setJSON(ACTIVE_HUB_KEY, activeHub);
    if (opts.ensureFocus && viewMode !== "focus") {
      viewMode = "focus";
      storage.setJSON(VIEW_MODE_KEY, viewMode);
    }
    renderHubLayout();
    const defaultSectionByHub = {
      rules: "foundations",
      gm: "gm-guide",
      pcs: activePcSub === "lv3" ? "chapitre-lv3-en" : activePcSub === "multi" ? "chapitre-multi-en" : "chapter-pcs",
      bestiary: "chapter-bestiary",
      compendium: "classes"
    };
    updateSidebarActiveLink(opts.sectionId || defaultSectionByHub[hubId]);
    if (opts.scroll !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setPcSubTab(subId) {
    if (!["all", "explained", "lv3", "multi"].includes(subId)) return;
    activePcSub = subId;
    storage.setJSON(PC_SUB_KEY, activePcSub);
    renderPcSubLayout();
  }

  function resolveHubForId(elementId) {
    if (!elementId) return null;
    if (["foundations", "simulator", "actions-map", "tactics", "bonus-stacking", "positioning-detection", "damage-magic", "areas-of-effect", "combatActionsGrid"].includes(elementId)) {
      return { hub: "rules", section: elementId === "combatActionsGrid" ? "tactics" : elementId };
    }
    if (elementId.startsWith("gm-")) {
      return { hub: "gm", section: elementId };
    }
    if (elementId === "chapter-pcs" || elementId === "anatomy" || elementId === "comparison" || CHARACTERS.some(c => c.id === elementId)) {
      return { hub: "pcs", pcSub: "explained", section: "chapter-pcs" };
    }
    if (elementId === "chapitre-lv3-en" || elementId === "lv3-benchmarks" || elementId === "lv3-catalog" || elementId.startsWith("lv3-")) {
      return { hub: "pcs", pcSub: "lv3", section: "chapitre-lv3-en" };
    }
    if (elementId === "chapitre-multi-en" || elementId === "multi-catalog" || elementId.startsWith("multi-")) {
      return { hub: "pcs", pcSub: "multi", section: "chapitre-multi-en" };
    }
    if (elementId === "chapter-bestiary" || elementId === "read-statblock" || elementId === "bestiary" || elementId.startsWith("creature-")) {
      return { hub: "bestiary", section: "chapter-bestiary" };
    }
    if (["classes", "conditions", "skills", "traits", "sources"].includes(elementId) ||
        elementId.startsWith("class-") || elementId.startsWith("cond-") ||
        elementId.startsWith("skill-") || elementId.startsWith("trait-")) {
      const sec = elementId.startsWith("class-") ? "classes" : elementId.startsWith("cond-") ? "conditions" : elementId.startsWith("skill-") ? "skills" : elementId.startsWith("trait-") ? "traits" : elementId;
      return { hub: "compendium", section: sec };
    }
    return null;
  }

  function jumpToElement(elementId) {
    const dest = resolveHubForId(elementId);
    if (dest) {
      if (dest.pcSub && activePcSub !== "all" && activePcSub !== dest.pcSub) {
        setPcSubTab(dest.pcSub);
      }
      if (viewMode === "focus" && activeHub !== dest.hub) {
        setActiveHub(dest.hub, { scroll: false, sectionId: dest.section });
      } else if (dest.section) {
        updateSidebarActiveLink(dest.section);
      }
    }

    if (elementId.startsWith("class-")) {
      document.getElementById("classSearch").value = "";
      document.getElementById("classTraditionFilter").value = "all";
      activeClassRole = "all";
      renderClasses();
    } else if (elementId.startsWith("cond-")) {
      document.getElementById("condSearch").value = "";
      activeCondCat = "all";
      renderConditions();
    } else if (elementId.startsWith("skill-")) {
      document.getElementById("skillSearch").value = "";
      activeSkillAttr = "all";
      renderSkills();
    } else if (elementId.startsWith("trait-")) {
      document.getElementById("traitSearch").value = "";
      activeTraitCat = "all";
      renderTraits();
    } else if (elementId.startsWith("creature-")) {
      document.getElementById("creatureSearch").value = "";
      document.getElementById("levelTierSelect").value = "all";
      activeCreatureTheme = "all";
      renderCreatures();
    } else if (elementId.startsWith("lv3-")) {
      lv3Catalog.reset(true);
    } else if (elementId.startsWith("multi-")) {
      multiCatalog.reset(true);
    } else if (CHARACTERS.some(c => c.id === elementId)) {
      document.getElementById("sheetSearch").value = "";
      document.getElementById("tierFilter").value = "all";
      activeSheetRole = "all";
      renderSheets();
    }

    const el = document.getElementById(elementId);
    if (!el) return;
    if (elementId.startsWith("class-")) {
      const det = el.querySelector(".class-details");
      if (det) det.open = true;
    }
    highlightElement(el, true);
  }

  document.getElementById("hubTabsBar").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-hub-tab]");
    if (!btn) return;
    setActiveHub(btn.dataset.hubTab, { ensureFocus: true, scroll: true });
  });

  document.querySelectorAll("[data-quick-hub]").forEach(btn => {
    btn.addEventListener("click", () => {
      setActiveHub(btn.dataset.quickHub, { ensureFocus: true, scroll: true });
    });
  });

  document.getElementById("pcSubTabsBar").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pc-sub-btn]");
    if (!btn) return;
    setPcSubTab(btn.dataset.pcSubBtn);
  });

  toggleViewModeBtn.addEventListener("click", () => {
    viewMode = viewMode === "focus" ? "all" : "focus";
    storage.setJSON(VIEW_MODE_KEY, viewMode);
    renderHubLayout();
  });

  toggleHeroBtn.addEventListener("click", () => {
    isHeroOpen = !isHeroOpen;
    storage.setJSON(HERO_OPEN_KEY, isHeroOpen);
    renderHubLayout();
  });

  [prevHubBtn, nextHubBtn].forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.goHub) setActiveHub(btn.dataset.goHub, { ensureFocus: true, scroll: true });
    });
  });

  const scrollTopFn = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("footerTopBtn").addEventListener("click", scrollTopFn);
  backToTopBtn.addEventListener("click", scrollTopFn);
  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("hidden", window.scrollY < 450);
  }, { passive: true });

  function applyPartyBarCollapse() {
    partyBar.classList.toggle("is-collapsed", isPartyCollapsed);
    if (togglePartyBarBtn) togglePartyBarBtn.textContent = isPartyCollapsed ? "▴" : "▾";
  }
  if (togglePartyBarBtn) {
    togglePartyBarBtn.addEventListener("click", () => {
      isPartyCollapsed = !isPartyCollapsed;
      storage.setJSON(PARTY_COLLAPSED_KEY, isPartyCollapsed);
      applyPartyBarCollapse();
    });
    applyPartyBarCollapse();
  }

  // Intercept internal #anchor links across sidebar & main so they auto-switch hub & sub-tab
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const targetId = anchor.getAttribute("href").slice(1);
    if (!targetId) return;
    const dest = resolveHubForId(targetId);
    if (dest) {
      e.preventDefault();
      if (anchor.classList.contains("nav-link")) toggleMobileMenu(false);
      jumpToElement(targetId);
    }
  });

  // Scrollspy for active sidebar highlight & breadcrumb section
  const TRACKED_SPY_IDS = [
    "foundations", "simulator", "actions-map",
    "tactics", "bonus-stacking", "positioning-detection", "damage-magic", "areas-of-effect",
    "gm-guide", "gm-encounters", "gm-dcs", "gm-pacing",
    "gm-screen", "gm-exploration", "gm-combat-tracker", "gm-treasure", "gm-hazards", "gm-oneshot",
    "chapter-pcs", "chapitre-lv3-en", "chapitre-multi-en",
    "chapter-bestiary",
    "classes", "conditions", "skills", "traits", "sources"
  ];
  if ("IntersectionObserver" in window) {
    const spyObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(en => en.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        updateSidebarActiveLink(visible[0].target.id);
      }
    }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
    TRACKED_SPY_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) spyObserver.observe(el);
    });
  }

  document.getElementById("modalJumpBtn").addEventListener("click", () => {
    closeQuickModal();
    if (currentJumpTarget) jumpToElement(currentJumpTarget);
  });

  // =========================================================================
  // 9. GLOBAL REAL-TIME SEARCH & COMMAND PALETTE (Ctrl+K)
  // =========================================================================
  const globalSearch = document.getElementById("globalSearch");
  const globalResults = document.getElementById("globalSearchResults");
  const globalSummary = document.getElementById("globalMatchSummary");
  const clearGlobalBtn = document.getElementById("clearGlobalSearch");

  const GLOBAL_INDEX = [
    { type: "Rule", label: "+/- 10 Roll Simulator & Degrees of Success", sub: "Critical calculator, natural 20 & natural 1 rules", id: "simulator" },
    { type: "Rule", label: "3-Action Economy & Multiple Attack Penalty (MAP)", sub: "Quickened, Slowed, Stunned, Agile & Flurry MAP", id: "actions-map" },
    { type: "Rule", label: "Bonus Stacking & The Invisible +4 Example", sub: "Circumstance, Status, Item bonuses and party synergy", id: "bonus-stacking" },
    { type: "Rule", label: "Flanking, Cover, Stealth & Detection States", sub: "Observed, Concealed, Hidden, Undetected, Unnoticed", id: "positioning-detection" },
    { type: "Rule", label: "Damage Order, Dying, Wounded & Counteract", sub: "Immunities, Weaknesses, Resistances, Manipulate/Concentrate", id: "damage-magic" },
    { type: "Rule", label: "Areas of Effect: Burst, Cone, Emanation & Line", sub: "Spell geometric area rules (bypass Concealed/Hidden flat checks)", id: "areas-of-effect" },
    { type: "GM", label: "Encounter XP Builder & Solo Boss Trap", sub: "XP budgets by level offset, Weak & Elite templates", id: "gm-encounters" },
    { type: "GM", label: "On-the-Fly DCs & Secret Checks", sub: "Simple DCs (10/15/20/30/40) and Level-Based DCs", id: "gm-dcs" },
    { type: "GM", label: "10-Min Breathers, Hero Points & Fundamental Runes", sub: "Pacing, monster tactics, and rune progression", id: "gm-pacing" },
    { type: "GM", label: "10-Second Interactive GM Screen & Treat Wounds", sub: "On-the-fly DC calculator, cover, visibility, dying & healing", id: "gm-screen" },
    { type: "GM", label: "Exploration -> Round 1 Initiative Assistant", sub: "Search, Scout (+1 Init), Avoid Notice (Stealth), Defend", id: "gm-exploration" },
    { type: "GM", label: "Live Combat & Condition Tracker", sub: "Initiative order, HP, Effective AC, Frightened decay, Dying recovery", id: "gm-combat-tracker" },
    { type: "GM", label: "Treasure Budget & Fundamental Runes Planner", sub: "Levels 1-20 party treasure + Potency/Striking/Resilient checklist", id: "gm-treasure" },
    { type: "GM", label: "Hazards & Traps Mini-Catalog (Lv 0-5)", sub: "Simple & complex hazards ready for XP Builder & Combat Tracker", id: "gm-hazards" },
    { type: "GM", label: "Starter One-Shot (Lv 1): Crypt of the Fallen Watch", sub: "3-room beginner adventure with one-click Encounter & Tracker import", id: "gm-oneshot" },
    ...CHARACTERS.map(c => ({ type: "PC", label: `${c.name} (Lv. ${c.level})`, sub: `${c.identity} • ${c.keyPoint} • ${c.bio || ""}`, id: c.id })),
    ...LV3_CLASSES.flatMap(c => c.builds.map(b => ({ type: "Lv3 PC", label: `${b.name} (${b.className} Lv.3)`, sub: `${b.subclass} • ${b.ancestry} • ${b.role} • ${b.bio || ""}`, id: `lv3-build-${b.id}` }))),
    ...MULTI_CLASSES.flatMap(c => c.builds.map(b => ({ type: "Multi PC", label: `${b.name} (${b.className} Lv.${b.level})`, sub: `${b.subclass} • ${b.ancestry} • ${b.role} • ${b.bio || ""}`, id: `multi-build-${b.id}` }))),
    ...CREATURES.map(c => ({ type: "Creature", label: `${c.name} (Lv. ${c.level})`, sub: `${c.theme} • ${c.traits.join(", ")} • ${c.description}`, id: `creature-${c.id}` })),
    ...COMBAT_ACTIONS.map(a => ({ type: "Action", label: a.name, sub: `${a.cost} • ${a.desc}`, id: "combatActionsGrid" })),
    ...CLASSES_DATA.map(c => ({ type: "Class", label: c.name, sub: `${c.role} • ${c.keyAttr} • ${c.description}`, id: `class-${c.id}` })),
    ...CLASSES_DATA.flatMap(c => (c.subclassDetails || []).map(sc => ({ type: "Subclass", label: `${sc.name} (${c.name})`, sub: `${sc.focus} • ${sc.desc}`, id: `class-${c.id}` }))),
    ...CONDITIONS_DATA.map(c => ({ type: "Condition", label: c.name, sub: `${c.cat} • ${c.desc}`, id: `cond-${c.id}` })),
    ...SKILLS_DATA.map(s => ({ type: "Skill", label: s.name, sub: `${s.attr} • ${s.combat}`, id: `skill-${s.id}` })),
    ...TRAITS_DATA.map(tItem => ({ type: "Trait", label: tItem.name, sub: `${tItem.cat} • ${tItem.desc} ${tItem.example || ""}`, id: `trait-${tItem.id}` }))
  ];

  globalSearch.addEventListener("input", () => {
    const q = globalSearch.value.trim().toLowerCase();
    clearGlobalBtn.classList.toggle("hidden", !q);
    if (q.length < 2) {
      globalResults.classList.add("hidden");
      globalSummary.classList.add("hidden");
      return;
    }

    const matches = GLOBAL_INDEX.filter(item =>
      item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q)
    );

    const counts = {};
    matches.forEach(m => { counts[m.type] = (counts[m.type] || 0) + 1; });

    globalSummary.innerHTML = Object.entries(counts)
      .map(([type, count]) => `<span class="px-1.5 py-0.5 rounded bg-[#161b26] border border-[#283044] text-[#eab308]">${type}: ${count}</span>`)
      .join("");
    globalSummary.classList.toggle("hidden", matches.length === 0);

    if (!matches.length) {
      globalResults.innerHTML = `<div class="p-3 text-xs text-[#94a3b8]">No matching entries found.</div>`;
    } else {
      globalResults.innerHTML = matches.slice(0, 18).map(m => `
        <button data-jump="${m.id}" class="w-full text-left px-3.5 py-2.5 hover:bg-[#0d1017] transition flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-semibold text-white truncate">${m.label}</div>
            <div class="text-[10px] text-[#94a3b8] truncate">${m.sub}</div>
          </div>
          <span class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-[#eab308] shrink-0">${m.type}</span>
        </button>
      `).join("");
    }
    globalResults.classList.remove("hidden");
  });

  globalResults.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump]");
    if (!btn) return;
    globalResults.classList.add("hidden");
    toggleMobileMenu(false);
    jumpToElement(btn.dataset.jump);
  });

  clearGlobalBtn.addEventListener("click", () => {
    globalSearch.value = "";
    clearGlobalBtn.classList.add("hidden");
    globalResults.classList.add("hidden");
    globalSummary.classList.add("hidden");
  });

  // Command Palette Search Modal
  const cmdSearchModal = document.getElementById("cmdSearchModal");
  const cmdSearchInput = document.getElementById("cmdSearchInput");
  const cmdSearchResults = document.getElementById("cmdSearchResults");
  const cmdSearchStatus = document.getElementById("cmdSearchStatus");
  let activeCmdType = "all";
  let cmdSelectedIdx = 0;

  function matchesCmdCategory(item, cat) {
    if (cat === "all") return true;
    if (cat === "pc") return item.type === "PC" || item.type === "Lv3 PC" || item.type === "Multi PC";
    if (cat === "Class") return item.type === "Class" || item.type === "Subclass";
    if (cat === "rule") return item.type === "Rule" || item.type === "Action" || item.type === "GM";
    return item.type === cat;
  }

  function renderCmdResults() {
    const q = cmdSearchInput.value.trim().toLowerCase();
    const byCat = GLOBAL_INDEX.filter(item => matchesCmdCategory(item, activeCmdType));
    const matches = q.length >= 1
      ? byCat.filter(item => item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q))
      : byCat;

    const shown = matches.slice(0, 30);
    if (cmdSelectedIdx >= shown.length) cmdSelectedIdx = Math.max(0, shown.length - 1);

    cmdSearchStatus.textContent = q
      ? `${matches.length} result(s) (${shown.length} shown)`
      : (activeCmdType === "all" ? t("cmdHint") : `${matches.length} item(s) in category (${shown.length} shown)`);

    if (!shown.length) {
      cmdSearchResults.innerHTML = `<div class="p-6 text-center text-xs text-[#94a3b8]">No matching entries found.</div>`;
      return;
    }

    cmdSearchResults.innerHTML = shown.map((m, idx) => `
      <button data-cmd-jump="${m.id}" class="cmd-result-item ${idx === cmdSelectedIdx ? "is-selected" : ""} w-full text-left px-4 py-2.5 hover:bg-[#0d1017] transition flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="text-xs sm:text-sm font-semibold text-white truncate">${escapeHtml(m.label)}</div>
          <div class="text-[11px] text-[#94a3b8] truncate">${escapeHtml(m.sub)}</div>
        </div>
        <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-[#eab308] shrink-0">${escapeHtml(m.type)}</span>
      </button>
    `).join("");
  }

  function openCmdModal() {
    cmdSearchModal.classList.remove("hidden");
    cmdSearchModal.classList.add("flex");
    cmdSelectedIdx = 0;
    renderCmdResults();
    setTimeout(() => { cmdSearchInput.focus(); cmdSearchInput.select(); }, 20);
  }

  function closeCmdModal() {
    cmdSearchModal.classList.add("hidden");
    cmdSearchModal.classList.remove("flex");
  }

  document.getElementById("openCmdSearchBtn").addEventListener("click", openCmdModal);
  document.getElementById("mobileSearchBtn").addEventListener("click", openCmdModal);
  document.getElementById("sidebarCmdBtn").addEventListener("click", openCmdModal);
  document.getElementById("closeCmdSearchBtn").addEventListener("click", closeCmdModal);
  cmdSearchModal.addEventListener("click", (e) => { if (e.target === cmdSearchModal) closeCmdModal(); });

  cmdSearchInput.addEventListener("input", () => { cmdSelectedIdx = 0; renderCmdResults(); });
  bindButtonGroup("cmdFilterGroup", "cmd-type-btn", (btn) => {
    activeCmdType = btn.dataset.cmdType;
    cmdSelectedIdx = 0;
    renderCmdResults();
    cmdSearchInput.focus();
  });

  cmdSearchResults.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-jump]");
    if (!btn) return;
    closeCmdModal();
    toggleMobileMenu(false);
    jumpToElement(btn.dataset.cmdJump);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdSearchModal.classList.contains("hidden")) openCmdModal();
      else closeCmdModal();
      return;
    }
    if (e.key === "/" && cmdSearchModal.classList.contains("hidden") &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement && document.activeElement.tagName) || "")) {
      e.preventDefault();
      openCmdModal();
      return;
    }
    if (e.key === "Escape") {
      closeQuickModal();
      closePresetModal();
      closeCmdModal();
      return;
    }
    if (!cmdSearchModal.classList.contains("hidden")) {
      const items = cmdSearchResults.querySelectorAll("[data-cmd-jump]");
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % items.length;
        renderCmdResults();
        const sel = cmdSearchResults.querySelector(".cmd-result-item.is-selected");
        if (sel) sel.scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + items.length) % items.length;
        renderCmdResults();
        const sel = cmdSearchResults.querySelector(".cmd-result-item.is-selected");
        if (sel) sel.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        const targetBtn = items[cmdSelectedIdx];
        if (targetBtn) {
          closeCmdModal();
          toggleMobileMenu(false);
          jumpToElement(targetBtn.dataset.cmdJump);
        }
      }
    }
  });

  // =========================================================================
  // 10. GLOBAL DELEGATED CLICK HANDLERS & FILTER BINDINGS
  // =========================================================================
  document.addEventListener("click", (e) => {
    const printBtn = e.target.closest("[data-print-article]");
    if (printBtn) {
      printSingleArticle(printBtn.closest("article"));
      return;
    }

    const tplBtn = e.target.closest("[data-creature-tpl]");
    if (tplBtn) {
      const [cid, mode] = tplBtn.dataset.creatureTpl.split(":");
      const creature = CREATURES.find(x => x.id === cid);
      const article = document.getElementById(`creature-${cid}`);
      if (creature && article) {
        creatureTemplateState[cid] = mode;
        article.innerHTML = renderCreatureCardInner(creature);
      }
      return;
    }

    const traitEl = e.target.closest("[data-quick-trait]");
    if (traitEl) {
      const trait = TRAIT_MAP[traitEl.dataset.quickTrait];
      if (trait) openQuickModal({ category: `Trait • ${trait.cat}`, title: trait.name, bodyHtml: formatTraitBodyHtml(trait, currentLang === "fr"), aonUrl: trait.url, jumpId: `trait-${trait.id}` });
      return;
    }

    const condEl = e.target.closest("[data-quick-cond]");
    if (condEl) {
      const cond = COND_MAP[condEl.dataset.quickCond];
      if (cond) openQuickModal({ category: `Condition • ${cond.cat}`, title: `${cond.name}${cond.val ? " X" : ""}`, bodyHtml: `<p>${cond.desc}</p><p class="text-xs text-[#94a3b8] pt-2"><strong class="text-white">${currentLang === "fr" ? "Fin / Récupération :" : "Ends / Recovery:"}</strong> ${cond.end}</p>`, aonUrl: cond.url, jumpId: `cond-${cond.id}` });
      return;
    }

    const skillEl = e.target.closest("[data-quick-skill]");
    if (skillEl) {
      const sk = SKILL_MAP[skillEl.dataset.quickSkill];
      if (sk) openQuickModal({
        category: `${currentLang === "fr" ? "Compétence" : "Skill"} • ${sk.attr}${sk.acp ? (currentLang === "fr" ? " (Malus d'armure)" : " (Armor Check Penalty)") : ""}`,
        title: sk.name,
        bodyHtml: `<p class="text-xs text-emerald-400 font-semibold">${currentLang === "fr" ? "Actions sans formation :" : "Untrained Actions:"}</p><ul class="list-disc list-inside text-xs space-y-1">${sk.untrained.map(u => `<li><strong>${u.act}:</strong> ${u.text}</li>`).join("")}</ul><p class="text-xs text-sky-400 font-semibold pt-2">${currentLang === "fr" ? "Actions avec formation :" : "Trained Actions:"}</p><ul class="list-disc list-inside text-xs space-y-1">${sk.trained.map(tItem => `<li><strong>${tItem.act}:</strong> ${tItem.text}</li>`).join("")}</ul>`,
        aonUrl: sk.url,
        jumpId: `skill-${sk.id}`
      });
      return;
    }

    const addEncBtn = e.target.closest("[data-add-creature-xp]");
    if (addEncBtn) {
      const cLvl = parseInt(addEncBtn.dataset.addCreatureXp, 10);
      const pLvl = Math.max(1, Math.min(20, parseInt(document.getElementById("partyLevel").value, 10) || 3));
      const diff = Math.max(-4, Math.min(4, cLvl - pLvl));
      encList.push({ diff, name: addEncBtn.dataset.creatureName || "Creature" });
      saveEncList();
      renderEncounter();
      addEncBtn.textContent = t("addedEncounter");
      setTimeout(() => { addEncBtn.textContent = t("addEncounter"); }, 900);
      return;
    }

    const toggleBtn = e.target.closest("[data-toggle-party]");
    if (toggleBtn) {
      const id = toggleBtn.dataset.toggleParty;
      if (selectedParty.includes(id)) selectedParty = selectedParty.filter(x => x !== id);
      else if (selectedParty.length < 4) selectedParty.push(id);
      else { selectedParty.shift(); selectedParty.push(id); }
      saveParty();
      renderPartyBar();
      lv3Catalog.render();
      return;
    }

    const remBtn = e.target.closest("[data-remove-party]");
    if (remBtn) {
      selectedParty = selectedParty.filter(x => x !== remBtn.dataset.removeParty);
      saveParty();
      renderPartyBar();
      lv3Catalog.render();
      return;
    }

    const jumpPartyBtn = e.target.closest("[data-jump-party]");
    if (jumpPartyBtn) {
      jumpToElement(jumpPartyBtn.dataset.jumpParty);
      return;
    }

    const qtBtn = e.target.closest(".quick-theme-nav");
    if (qtBtn) {
      setActiveHub("bestiary", { scroll: false, sectionId: "chapter-bestiary" });
      activeCreatureTheme = qtBtn.dataset.quickTheme;
      document.querySelectorAll(".theme-btn").forEach(b => setButtonActive(b, b.dataset.theme === activeCreatureTheme));
      renderCreatures();
      document.getElementById("bestiary").scrollIntoView({ behavior: "smooth" });
      toggleMobileMenu(false);
      return;
    }

    if (e.target.closest(".nav-link")) toggleMobileMenu(false);
  });

  bindButtonGroup("roleFilterGroup", "role-filter-btn", (btn) => { activeSheetRole = btn.dataset.role; renderSheets(); });
  bindButtonGroup("themeFilterGroup", "theme-btn", (btn) => { activeCreatureTheme = btn.dataset.theme; renderCreatures(); });
  bindButtonGroup("classRoleFilters", "role-btn", (btn) => { activeClassRole = btn.dataset.role; renderClasses(); });
  bindButtonGroup("condCatFilters", "cond-btn", (btn) => { activeCondCat = btn.dataset.cat; renderConditions(); });
  bindButtonGroup("skillAttrFilters", "skill-btn", (btn) => { activeSkillAttr = btn.dataset.attr; renderSkills(); });
  bindButtonGroup("traitCatFilters", "trait-btn", (btn) => { activeTraitCat = btn.dataset.cat; renderTraits(); });
  document.getElementById("traitSortBtn").addEventListener("click", () => {
    traitGrouped = !traitGrouped;
    renderTraits();
  });

  document.getElementById("sheetSearch").addEventListener("input", renderSheets);
  document.getElementById("tierFilter").addEventListener("change", renderSheets);
  document.getElementById("creatureSearch").addEventListener("input", renderCreatures);
  document.getElementById("levelTierSelect").addEventListener("change", renderCreatures);
  document.getElementById("classSearch").addEventListener("input", renderClasses);
  document.getElementById("classTraditionFilter").addEventListener("change", renderClasses);
  document.getElementById("condSearch").addEventListener("input", renderConditions);
  document.getElementById("skillSearch").addEventListener("input", renderSkills);
  document.getElementById("traitSearch").addEventListener("input", renderTraits);

  document.getElementById("clearPartyBtn").addEventListener("click", () => {
    selectedParty = [];
    saveParty();
    renderPartyBar();
    lv3Catalog.render();
  });

  document.getElementById("toggleAllClassesBtn").addEventListener("click", (e) => {
    allClassesExpanded = !allClassesExpanded;
    e.target.textContent = allClassesExpanded ? t("collapseAllBtn") : t("expandAllBtn");
    document.querySelectorAll(".class-details").forEach(d => { d.open = allClassesExpanded; });
  });

  // =========================================================================
  // 11. FORMULAS / GM NOTES / LANGUAGE TOGGLES
  // =========================================================================
  const PEDAGOGY_KEY = "pf2e_show_pedagogy_v1";
  const GM_MODE_KEY = "pf2e_show_gm_v1";
  const togglePedagogyBtn = document.getElementById("togglePedagogyBtn");
  const toggleGmModeBtn = document.getElementById("toggleGmModeBtn");
  const toggleLangBtn = document.getElementById("toggleLangBtn");

  let showPedagogy = storage.getJSON(PEDAGOGY_KEY, true);
  let showGmNotes = storage.getJSON(GM_MODE_KEY, true);

  function applyToggleBtnStyle(btn, active) {
    btn.classList.toggle("bg-[#d4af37]", active);
    btn.classList.toggle("text-[#0d1017]", active);
    btn.classList.toggle("bg-[#161b26]", !active);
    btn.classList.toggle("text-[#eab308]", !active);
    btn.classList.toggle("border", !active);
    btn.classList.toggle("border-[#d4af37]", !active);
  }

  function applyUiState() {
    document.body.classList.toggle("hide-pedagogy", !showPedagogy);
    document.body.classList.toggle("hide-gm-notes", !showGmNotes);
    togglePedagogyBtn.innerHTML = `<span>${showPedagogy ? t("formulasOn") : t("formulasOff")}</span>`;
    toggleGmModeBtn.innerHTML = `<span>${showGmNotes ? t("gmOn") : t("gmOff")}</span>`;
    toggleLangBtn.innerHTML = `<span>${t("langLabel")}</span>`;
    globalSearch.placeholder = t("searchPlaceholder").replace(/&amp;/g, "&");
    if (cmdSearchInput) cmdSearchInput.placeholder = t("cmdSearchPlaceholder").replace(/&amp;/g, "&");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (I18N[currentLang] && I18N[currentLang][key]) {
        if (el.tagName === "OPTION") {
          el.textContent = I18N[currentLang][key].replace(/&amp;/g, "&");
        } else {
          el.innerHTML = I18N[currentLang][key];
        }
      }
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      const key = el.dataset.i18nPh;
      if (I18N[currentLang] && I18N[currentLang][key]) {
        el.placeholder = I18N[currentLang][key].replace(/&amp;/g, "&");
      }
    });
    document.querySelectorAll("[data-fr]").forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = currentLang === "fr" ? el.dataset.fr : el.dataset.en;
    });
    const toggleClsBtn = document.getElementById("toggleAllClassesBtn");
    if (toggleClsBtn) {
      toggleClsBtn.textContent = allClassesExpanded ? t("collapseAllBtn") : t("expandAllBtn");
    }
    applyToggleBtnStyle(togglePedagogyBtn, showPedagogy);
    applyToggleBtnStyle(toggleGmModeBtn, showGmNotes);
    renderHubLayout();
    renderPcSubLayout();
    updateSidebarActiveLink(activeSectionId);
  }

  togglePedagogyBtn.addEventListener("click", () => {
    showPedagogy = !showPedagogy;
    storage.setJSON(PEDAGOGY_KEY, showPedagogy);
    applyUiState();
  });

  toggleGmModeBtn.addEventListener("click", () => {
    showGmNotes = !showGmNotes;
    storage.setJSON(GM_MODE_KEY, showGmNotes);
    applyUiState();
  });

  const reenableGmBtn = document.getElementById("reenableGmNotesBtn");
  if (reenableGmBtn) {
    reenableGmBtn.addEventListener("click", () => {
      showGmNotes = true;
      storage.setJSON(GM_MODE_KEY, true);
      applyUiState();
    });
  }

  function rerenderForLang() {
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute("data-lang", currentLang);
    applyUiState();
    updateSimulator();
    renderCombatActions();
    renderEncounter();
    renderPartyBar();
    renderSheets();
    lv3Catalog.render();
    multiCatalog.render();
    renderCreatures();
    renderClasses();
    renderConditions();
    renderSkills();
    renderTraits();
    if (window.PF2EGmTools) window.PF2EGmTools.rerenderAll();
    window.PF2ECore.updateThemeButtons(window.PF2ECore.getTheme());
  }

  toggleLangBtn.addEventListener("click", () => {
    currentLang = window.PF2ECore.setLang(currentLang === "en" ? "fr" : "en", LANG_KEY);
    rerenderForLang();
  });

  window.PF2ECore.onLangChange((newLang) => {
    if (newLang !== currentLang) {
      currentLang = newLang;
      rerenderForLang();
    }
  });
  document.documentElement.lang = currentLang;
  document.documentElement.setAttribute("data-lang", currentLang);

  window.PF2E_ENCYCLOPEDIA_BRIDGE = {
    getLang: () => currentLang,
    getPartyLevel: () => Math.max(1, Math.min(20, parseInt(document.getElementById("partyLevel").value, 10) || 3)),
    getPartyIds: () => [...selectedParty],
    getEncounterList: () => [...encList],
    addEncounterEntry: (entry) => {
      encList.push(entry);
      saveEncList();
      renderEncounter();
    },
    setEncounterList: (entries) => {
      encList = Array.isArray(entries) ? entries : [];
      saveEncList();
      renderEncounter();
    }
  };

  window.addEventListener("hashchange", () => {
    if (window.location.hash && window.location.hash.length > 1) {
      jumpToElement(window.location.hash.slice(1));
    }
  });

  applyUiState();
  setActiveHub(activeHub, { scroll: false });
  setPcSubTab(activePcSub);

  // Mobile Menu
  const sidebar = document.getElementById("sidebar");
  const mobileOverlay = document.getElementById("mobileOverlay");
  function toggleMobileMenu(open) {
    sidebar.classList.toggle("-translate-x-full", !open);
    mobileOverlay.classList.toggle("hidden", !open);
  }
  document.getElementById("mobileMenuBtn").addEventListener("click", () => toggleMobileMenu(true));
  document.getElementById("closeMenuBtn").addEventListener("click", () => toggleMobileMenu(false));
  mobileOverlay.addEventListener("click", () => toggleMobileMenu(false));

  // Initialize lightweight sections first, then paginated catalogs & compendium
  renderCombatActions();
  renderStaticCharacterNav();
  renderSheets();
  lv3Catalog.initNav();
  multiCatalog.initNav();
  renderSidebarCreatureIndex();
  renderPartyBar();
  renderConditions();
  renderSkills();
  renderTraits();

  requestAnimationFrame(() => {
    lv3Catalog.render();
    multiCatalog.render();
    renderCreatures();
    renderClasses();
    if (window.location.hash && window.location.hash.length > 1) {
      jumpToElement(window.location.hash.slice(1));
    }
  });
})();
