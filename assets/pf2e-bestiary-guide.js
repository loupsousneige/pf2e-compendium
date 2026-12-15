/**
 * Illustrated Guide to the PF2e Remaster Bestiary (40 Creatures) — UI Controller
 * Depends on: PF2ECore, data/compendium.js, data/creatures.js, data/bestiary_guide_lore.js.
 */
(function () {
  "use strict";

  const DATA = window.PF2E_DATA || {};
  const CREATURES = DATA.CREATURES || [];
  const EXTRA = DATA.BESTIARY_GUIDE_EXTRA || {};
  const CONDITIONS_DATA = DATA.CONDITIONS_DATA || [];
  const SKILLS_DATA = DATA.SKILLS_DATA || [];
  const TRAITS_DATA = DATA.TRAITS_DATA || [];

  const {
    adjustCreatureForTemplate,
    suggestRecallSkills,
    bindButtonGroup,
    storage,
    highlightElement,
    printSingleArticle,
    escapeHtml,
    createGlossaryHelper,
    bindModal
  } = window.PF2ECore;

  // =========================================================================
  // 1. STATE & BILINGUAL I18N (FR / EN)
  // =========================================================================
  const GM_KEY = "pf2e_bg_gm_v1";
  const LANG_KEY = "pf2e_bg_lang_v1";
  const ENC_KEY = "pf2e_bg_enc_v1";
  const SHARED_ENC_KEY = "pf2e_enc_list_v1";

  let showGm = storage.getJSON(GM_KEY, true);
  let lang = window.PF2ECore.getLang("fr", LANG_KEY);
  let activeTheme = "all";
  let allDossiersOpen = true;
  const tplState = {}; // { [creatureId]: "weak" | "normal" | "elite" }

  const DEFAULT_ENCOUNTER = {
    partyLevel: 3,
    partySize: 4,
    slots: [
      { id: "wight", tpl: "normal", qty: 1 },
      { id: "skeleton-guard", tpl: "normal", qty: 3 }
    ]
  };
  let encounterState = storage.getJSON(ENC_KEY, DEFAULT_ENCOUNTER);
  if (!encounterState || !Array.isArray(encounterState.slots)) {
    encounterState = JSON.parse(JSON.stringify(DEFAULT_ENCOUNTER));
  }

  const I18N = {
    fr: {
      headerTitle: "Atlas Illustré du Bestiaire PF2e",
      headerSub: "Pathfinder 2e Remaster • 40 Créatures, Budget XP, Tactiques &amp; Guide MJ Débutant",
      navIntro: "1. Schémas &amp; Règles",
      navGm: "2. Outils MJ Débutant",
      navAtlas: "3. 40 Créatures (Niv. -1→23)",
      navCompare: "4. Comparateur",
      navEnc: "Encyclopédie ↗",
      navClasses: "25 Classes ↗",
      navRk: "RK &amp; Cantrips ↗",
      gmOn: "Mode MJ : ON",
      gmOff: "Mode MJ : MASQUÉ",
      langLabel: "Langue : FR",
      heroBadge: "Pathfinder 2e Remaster • Atlas du Bestiaire &amp; Compagnon du MJ Débutant",
      heroTitle: 'Maîtriser le <span class="text-[#d4af37]">Bestiaire (40 Créatures)</span> du Niveau -1 à 23',
      heroLead: "Lore approfondi, statblocks annotés, emblèmes SVG uniques, boucles d'actions en combat, contre-mesures (faibles sauvegardes &amp; matériaux précieux), réglages instantanés Weak / Elite et constructeur de rencontre XP pour équilibrer vos scènes sans stress.",
      heroPill1: '<strong class="text-[#eab308]">40 Créatures &amp; Emblèmes SVG :</strong> Démons, Vilains, Morts-Vivants &amp; Célestes',
      heroPill2: '<strong class="text-sky-300">Weak / Normal / Elite en Direct :</strong> Recalcule CA, PV, DD &amp; Attaques en 1 clic',
      heroPill3: '<strong class="text-emerald-400">Constructeur de Rencontre XP :</strong> Calcule la difficulté réelle pour 3–6 PJ',
      sec1Title: "1. Cartographie Visuelle : Familles, Budget XP &amp; Statblocks",
      sec1Sub: "Comprendre en un coup d'œil comment fonctionnent les monstres, leurs faiblesses Remaster et la mathématique des rencontres.",
      diag1Title: "1.1 Les 4 Familles &amp; Matériaux Clés",
      diag1Desc: "En PF2e Remaster, l'ancien alignement est remplacé par la <strong>Sanctification (Holy / Unholy)</strong> et les dégâts <strong>Spirit / Vitality / Void</strong>.",
      diag2Title: "1.2 Échelle XP par Monstre (Pour 4 PJ)",
      diag2Desc: "Un combat <strong>Modéré (80 XP)</strong> composé d'<strong>1 chef PL+1 (60 XP) + 2 sbires PL-3 (2×10 XP)</strong> est presque toujours plus fun qu'un seul monstre PL+2.",
      diag3Title: "1.3 Animer un Statblock &amp; Weak / Elite",
      diag3Desc: "Chaque fiche ci-dessous intègre des boutons <strong>Weak / Normal / Elite</strong> qui recalculent automatiquement toutes les stats en direct !",
      diag4Title: "1.4 Mémo Recall Knowledge : Quelle Compétence &amp; Quel Contre par Trait ?",
      diag4Badge: "Rareté : Peu commun +2 DD • Rare +5 DD • Unique +10 DD",
      svgFam1T: "DÉMONS & DIABLES (10)",
      svgFam1A: "RK : Religion • Trait : Unholy / Fiend",
      svgFam1B: "Démons = Fer Froid • Diables = Argent",
      svgFam1C: "✓ Vulnérables aux sorts Holy (Saint)",
      svgFam2T: "VILAINS & CULTISTES (10)",
      svgFam2A: "RK : Society • Trait : Humanoid",
      svgFam2B: "Tenaille, sorts de contrôle & gardes",
      svgFam2C: "! Loot d'équipement & indices sociaux",
      svgFam3T: "MORTS-VIVANTS & OMBRES (10)",
      svgFam3A: "RK : Religion / Occultism",
      svgFam3B: "Imm. Poison/Mort/Mental (si Sans-esprit)",
      svgFam3C: "✓ Vitalité (Heal!), Argent, Force, Lumière",
      svgFam4T: "ANGES & CÉLESTES (10)",
      svgFam4A: "RK : Religion • Trait : Holy / Celestial",
      svgFam4B: "Alliés, épreuves morales & auras +1/+2",
      svgFam4C: "! Azatas : aussi faibles au Fer Froid",
      svgCenterBestiary: "40 CRÉATURES ANNOTÉES",
      svgXpHead: "COÛT XP SELON L'ÉCART DE NIVEAU (PL)",
      svgXpM4: "PL -4 / -3 : 10–15 XP",
      svgXpM4Sub: "Horde / Sbires (tombent vite)",
      svgXpM2: "PL -2 / -1 : 20–30 XP",
      svgXpM2Sub: "Troupes fiables en nombre",
      svgXp0: "PL +0 : 40 XP (1 pour 1)",
      svgXp0Sub: "Force égale à 1 PJ (2 = Modéré)",
      svgXpP1: "PL +1 / +2 : 60–80 XP",
      svgXpP1Sub: "Lieutenant ou Boss idéal",
      svgXpP3: "PL +3 (120 XP) & PL +4 (160 XP) — ZONE LÉTALE",
      svgXpP3Sub: "Boss solitaires dangereux : très haute CA & critiques fréquents à bas niveau",
      svgBudgetHead: "BUDGET TOTAL D'UNE RENCONTRE (4 PJ) :",
      svgBudgetL1: "• Trivial : 40 XP   • Faible (Low) : 60 XP   • Modéré : 80 XP (standard)",
      svgBudgetL2: "• Sévère : 120 XP (boss majeur)   • Extrême : 160 XP (risque de TPK !)",
      svgTurn1T: "ÉVITER LE PIÈGE DES « 3 FRAPPES DE SUITE »",
      svgTurn1A: "Les monstres subissent la Pénalité -5 / -10 comme les PJ !",
      svgTurn1B: "Priorité : Pouvoir signature [2] + Mouvement/Intimidation [1] + Réaction [R]",
      svgWeakT: "GABARIT WEAK (Niv. -1)",
      svgWeakA: "• -2 Attaques, CA, DD, JS & dégâts",
      svgWeakB: "• -10 / -15 / -20 PV selon niveau",
      svgWeakC: "Idéal pour groupes de 3 PJ",
      svgEliteT: "GABARIT ELITE (Niv. +1)",
      svgEliteA: "• +2 Attaques, CA, DD, JS & dégâts",
      svgEliteB: "• +10 / +15 / +20 PV selon niveau",
      svgEliteC: "Transforme un sbire en mini-boss",
      svgSaveT: "CHAQUE CRÉATURE A UNE SAUVEGARDE FAIBLE",
      svgSaveA: "Un colosse fort a souvent Réflexes ou Volonté bas ; un mage a Vigueur basse.",
      svgSaveB: "Récompensez Recall Knowledge [1] en révélant la pire sauvegarde ou faiblesse !",
      svgRkHead: "IDENTIFIER UN MONSTRE & EXPLOITER SES FAILLES",
      svgRk1T: "DÉMONS (Unholy • Demon)",
      svgRk1A: "Compétence : Religion",
      svgRk1B: "Faiblesses : Fer Froid & Saint",
      svgRk1C: "Vulnérabilité de péché unique !",
      svgRk2T: "DIABLES (Unholy • Devil)",
      svgRk2A: "Compétence : Religion",
      svgRk2B: "Faiblesses : Saint • Résist. sauf Argent",
      svgRk2C: "Immunité Feu + +1 JS vs magie",
      svgRk3T: "MORTS-VIVANTS (Undead)",
      svgRk3A: "Compétence : Religion",
      svgRk3B: "Soignés par Void • Brûlés par Vitality",
      svgRk3C: "Squelette : Contondant | Zombie : Tranch.",
      svgRk4T: "INCORPORELS & OMBRES",
      svgRk4A: "Compétence : Occultism / Religion",
      svgRk4B: "Résistance x2 vs armes non-magiques",
      svgRk4C: "Contres : Force, Ghost Touch, Lumière",
      svgRk5T: "HUMANOÏDES & SECTES",
      svgRk5A: "Compétence : Society (+ Hell Lore)",
      svgRk5B: "Sensibles à Peur, Mental & Contrôle",
      svgRk5C: "Peuvent fuir, se rendre ou négocier",
      svgRk6T: "CÉLESTES (Holy • Celestial)",
      svgRk6A: "Compétence : Religion",
      svgRk6B: "Anges/Archontes : faiblesse Unholy",
      svgRk6C: "Azatas : aussi faiblesse Fer Froid !",
      svgRk7T: "SANS-ESPRIT (Mindless)",
      svgRk7A: "Squelettes, Zombies, Vases, Golems",
      svgRk7B: "Immunité TOTALE : Peur, Mental,",
      svgRk7C: "Démoraliser, Bon Mot & Illusions",
      svgRk8T: "LORE SPÉCIFIQUE = -5 DD",
      svgRk8A: "Undead Lore, Fiend Lore, Hell Lore...",
      svgRk8B: "Lore précis = -5 DD • Lore large = -2",
      svgRk8C: "Énigme, Thaumaturge & Ranger brillent",
      sceneTitle: "1.5 Quelle Créature Choisir selon Votre Scène ?",
      sceneHint: "Cliquez sur une créature pour ouvrir directement son dossier tactique ci-dessous",
      scene1T: "Crypte &amp; Premiers Donjons (Niv. 1–3)",
      scene1D: "Apprendre les types de dégâts (contondant vs tranchant), la Paralysie et le Drain de Vie dans une atmosphère gothique.",
      scene2T: "Route, Ville &amp; Garnison (Niv. 1–4)",
      scene2D: "Embuscades de brigands, murs de boucliers en phalange et cellules fanatiques faciles à motiver en roleplay.",
      scene3T: "Infiltration &amp; Culte Fiélon (Niv. 1–5)",
      scene3D: "Paranoïa en village, familiers invisibles, pactes signés, et la leçon Fer Froid (Démon) vs Argent (Diable).",
      scene4T: "Horreur Nocturne &amp; Ombres (Niv. 3–7)",
      scene4D: "Jeux de lumière et d'ombres, créatures incorporelles traversant les murs, vampires et cavalier sans tête.",
      scene5T: "Alliés Célestes &amp; Sanctuaires (Niv. 1–10)",
      scene5D: "Messagers divins, épreuves morales de temples et gardiens alliés contre des invasions démoniaques.",
      scene6T: "Grands Boss &amp; Fins de Campagne (Niv. 5–23)",
      scene6D: "Antagonistes emblématiques de mi-campagne à épique pour des affrontements tactiques mémorables.",
      gmBadge: "Spécial Maître de Jeu Débutant",
      sec2Title: "2. Construire ses Rencontres &amp; Animer les Monstres",
      sec2Sub: "Calculateur XP officiel, diagnostic de létalité et pièges classiques du Bestiaire pour éviter les TPK accidentels.",
      encTitle: "2.1 Constructeur de Rencontre XP &amp; Analyseur de Risque",
      encDesc: "Réglez le niveau et la taille de votre groupe, puis ajoutez vos créatures (avec gabarits Weak / Elite) pour vérifier le budget XP et les alertes tactiques.",
      encPresetPlaceholder: "Scènes prêtes (Niv. 3–5)...",
      encPresetCrypt: "Crypte Niv. 3 (60 XP) : 1 Wight + 3 Squelettes",
      encPresetCult: "Culte Niv. 3 (80 XP) : 1 Vermlek + 2 Cultistes",
      encPresetAmbush: "Ombre Niv. 3 (80 XP) : 2 Shadow Hounds",
      encPresetHell: "Siège Niv. 5 (100 XP) : 1 Adiutor + 4 Recrues",
      encAddBtn: "+ Ajouter Monstre",
      resetBtn: "Réinitialiser",
      lblPartyLevel: "Niveau moyen du Groupe (PL)",
      lblPartySize: "Nombre de Joueurs (PJ)",
      opt3Pc: "3 Joueurs (-25% budget)",
      opt4Pc: "4 Joueurs (Standard PF2e)",
      opt5Pc: "5 Joueurs (+25% budget)",
      opt6Pc: "6 Joueurs (+50% budget)",
      lblRuleSummary: "Rappel Budget (Base 4 PJ)",
      lblRuleThresholds: "Trivial 40 • Faible 60 • Modéré 80 • Sévère 120 • Extrême 160",
      gmPillar1T: "1. Jouez les Pouvoirs Signature [2]",
      gmPillar1D: 'Un monstre qui frappe 3 fois à 0 / -5 / -10 est ennuyeux. Utilisez ses capacités <span class="pf-act">[2]</span>, son souffle, sa toile ou une manœuvre (Croc-en-jambe / Démoraliser) pour créer du suspense !',
      gmPillar2T: "2. Télégraphiez les Faiblesses &amp; Résistances",
      gmPillar2D: 'Quand une épée rebondit sur un Squelette ou un Diable, décrivez-le visuellement ! Cela incite les joueurs à tenter <strong>Recall Knowledge</strong> <span class="pf-act">[1]</span> et à changer de tactique.',
      gmPillar3T: "3. Laissez Briller les Réactions des PJ",
      gmPillar3D: "Si vos joueurs ont un Champion ou un Fighter, ne faites pas contourner parfaitement tous vos monstres comme des robots : laissez un goule imprudent provoquer une Frappe Réactive !",
      gmPillar4T: "4. Moral &amp; Repli des Créatures",
      gmPillar4D: "Les bandits, diablotins ou goules ne se battent pas à mort sans raison. Faire fuir ou se rendre les derniers survivants raccourcit la fin de combat et crée des alliés ou témoins.",
      gmTrapsTitle: "2.2 Les 8 Pièges du Bestiaire qui Surprennent les MJ Débutants",
      gmTrap1: '<strong class="text-red-300">Squelette (4 PV, Résist. 5) :</strong> <span class="text-[#e6e9f0]/90">Un coup d\'arc à 5 dégâts fait 0 ! Il faut du Contondant (masse/bâton) ou de la Vitalité pour l\'exploser d\'un coup.</span>',
      gmTrap2: '<strong class="text-emerald-300">Zombie (Slowed 1 permanent) :</strong> <span class="text-[#e6e9f0]/90">Un Zombie n\'a que <strong>2 actions par tour</strong> (pas 3 !), mais sa CA 12 attire énormément de critiques gratifiants.</span>',
      gmTrap3: '<strong class="text-amber-300">Barbazu (Niv. 5 tueur de Niv. 3) :</strong> <span class="text-[#e6e9f0]/90">Avec Allonge 3 m + Frappe Réactive + Résistance 5 (sauf Argent) + saignement maudit, ne le lancez jamais sans avertissement sur des PJ Niv. 3 !</span>',
      gmTrap4: '<strong class="text-purple-300">Incorporel (Shadow Spawn / Wraith) :</strong> <span class="text-[#e6e9f0]/90">Double Résistance 10 vs armes non-magiques et immunité Précision (Attaque Sournoise) : donnez de l\'Huile de Spectre ou Force Barrage avant !</span>',
      gmTrap5: '<strong class="text-sky-300">Grab + Action Suivante (Zombie / Vampire) :</strong> <span class="text-[#e6e9f0]/90">Dans le Bestiaire Remaster, certaines attaques disent « + Grab » (action [1] auto sans jet) pour pouvoir enchaîner Morsure / Boire le Sang.</span>',
      gmTrap6: '<strong class="text-red-400">Boss Solo Niv.+3 aux Niveaux 1–3 :</strong> <span class="text-[#e6e9f0]/90">À très bas niveau, les PJ manquent de PV : un boss Niv.+3 peut one-shot un mage sur un critique. Préférez 1 chef Niv.+1 + 2 sbires !</span>',
      gmTrap7: '<strong class="text-teal-300">Sorts &amp; Traits Sans-Esprit (Mindless) :</strong> <span class="text-[#e6e9f0]/90">Squelettes et Zombies sont immunisés à Démoraliser, Peur, Bon Mot et Illusions mentales. Annoncez-le vite si le Barde ou Intimidateur tente sa chance !</span>',
      gmTrap8: '<strong class="text-sky-400">Démon (Fer Froid) vs Diable (Argent) :</strong> <span class="text-[#e6e9f0]/90">Ne confondez pas : les Démons ont une faiblesse au <strong>Fer Froid</strong> et pas de résistance physique ; les Diables résistent au physique (sauf <strong>Argent</strong>) et sont immunisés au Feu !</span>',
      gmPrepTitle: "2.3 Préparer le Groupe : Matériaux Précieux &amp; Cadence de Rencontres",
      gmPrepBadge: "Quand distribuer Argent, Fer Froid &amp; Ghost Oil",
      thPrepTier: "Palier PJ",
      thPrepFoes: "Menaces typiques",
      thPrepLoot: "Outils &amp; Butin à glisser avant",
      thPrepTip: "Réglage recommandé",
      prep1T: "Niv. 1–2",
      prep1F: "Squelettes, Zombies, Goules, Bandits, Quasit/Imp",
      prep1L: "Arme contondante de secours, Torches, Eau bénite, Flèches d'argent/fer froid (5–10)",
      prep1P: "Beaucoup de combats Faibles/Modérés (60–80 XP), 10 min de pause entre salles.",
      prep2T: "Niv. 3–4",
      prep2F: "Wight, Vermlek, Shadow Hound/Spawn, Vampire Spawn",
      prep2L: "Runes +1 &amp; Striking, Huile de Spectre (Ghost Oil), Symbole religieux, Silversheen",
      prep2P: "Introduire lumière tactique (Shadow Hound) et réactions de folklore (Vampire).",
      prep3T: "Niv. 5–9",
      prep3F: "Adiutor, Necromancer, Barbazu, Wraith, Dullahan, Succubus",
      prep3L: "Arme en Argent / Fer Froid bas grade, Rune Ghost Touch, Contre-poisons/dissipation",
      prep3P: "Combiner chef + sbires ; récompenser Recall Knowledge par la pire sauvegarde !",
      prep4T: "Niv. 10+",
      prep4F: "Osyluth, Vrock, Lich, Warlord, Devas, Marilith, Solar",
      prep4L: "Armes +2/+3, Vol (ailes/potions), Dissipation, objets Apex &amp; matériaux supérieurs",
      prep4P: "Terrain vertical, murs de force/glace et multiples réactions (Warlord/Marilith).",
      sec3Title: "3. Atlas Illustré du Bestiaire — 40 Créatures Détaillées",
      sec3Sub: "Lore, statblock interactif (Weak / Normal / Elite), emblème vectoriel, tactiques tour par tour, contre-mesures et dossier MJ débutant.",
      expandDossiersBtn: "Tout déplier (Dossiers)",
      collapseDossiersBtn: "Tout replier",
      searchPlaceholder: "Rechercher monstre, faiblesse (cold iron, silver, vitality), sort, capacité ou conseil MJ...",
      optAllTiers: "Tous Niveaux (-1 à 23)",
      optTierLow: "Bas Niveau (Niv. -1 à 2)",
      optTierMidLow: "Début Aventure (Niv. 3 à 4)",
      optTierMid: "Mi-Campagne (Niv. 5 à 9)",
      optTierHigh: "Haut Niveau (Niv. 10 à 23)",
      optAllThreatRoles: "Tous Rôles",
      optAllWeakSaves: "Toute Faible Sauvegarde",
      optWeakFort: "Faible : Fortitude",
      optWeakRef: "Faible : Reflex",
      optWeakWill: "Faible : Will",
      optAllThemes: "Toutes Familles (40)",
      optThemeDemonic: "Démons &amp; Fiélons (10)",
      optThemeVillain: "Vilains &amp; Sectes (10)",
      optThemeDark: "Morts-Vivants &amp; Ombres (10)",
      optThemeAngel: "Anges &amp; Célestes (10)",
      emptyMsg: "Aucune créature ne correspond à vos filtres.",
      sec4Title: "4. Tableau Comparatif Rapide des 40 Créatures",
      sec4Sub: "Synthèse immédiate : Niveau, Rôle, CA/PV, Pire Sauvegarde, Faiblesse/Résistance clé et DD de Recall Knowledge.",
      thCreature: "Créature",
      thFamily: "Famille",
      thLv: "Niv.",
      thRole: "Rôle",
      thAcHp: "CA / PV",
      thWeakSave: "Pire Sauvegarde",
      thWeakRes: "Faiblesses / Résist.",
      thRk: "Recall Knowledge",
      loreLbl: "Lore &amp; Identité",
      statLbl: "Bloc de Statistiques",
      tacticsLbl: "Boucle Tactique (3 Actions)",
      turnExampleLbl: "Exemple de Tour en Combat",
      counterplayLbl: "Comment le Vaincre / Contre-mesures",
      gmDossierSummary: "Dossier Spécial MJ Débutant (Scène, Tactique, Piège &amp; Butin)",
      gmIntroLbl: "Comment l'introduire",
      gmTacticsLbl: "Tactique &amp; Économie d'actions",
      gmTrapLbl: "Piège de règles à éviter",
      gmLootLbl: "Butin &amp; Indices suggérés",
      addEncLbl: "+ Rencontre",
      printLbl: "🖨 Imprimer",
      encJumpLbl: "Fiche Encyclopédie ↗",
      aonLbl: "AoN ↗"
    },
    en: {
      headerTitle: "Illustrated PF2e Bestiary Atlas",
      headerSub: "Pathfinder 2e Remaster • 40 Creatures, XP Budget, Tactics &amp; Beginner GM Guide",
      navIntro: "1. Diagrams &amp; Rules",
      navGm: "2. Beginner GM Tools",
      navAtlas: "3. 40 Creatures (Lv -1→23)",
      navCompare: "4. Comparison Table",
      navEnc: "Encyclopedia ↗",
      navClasses: "25 Classes ↗",
      navRk: "RK &amp; Cantrips ↗",
      gmOn: "GM Mode: ON",
      gmOff: "GM Mode: HIDDEN",
      langLabel: "Lang: EN",
      heroBadge: "Pathfinder 2e Remaster • Bestiary Atlas &amp; Beginner GM Companion",
      heroTitle: 'Master the <span class="text-[#d4af37]">Bestiary (40 Creatures)</span> from Level -1 to 23',
      heroLead: "Deep creature lore, annotated stat blocks, custom SVG emblems, 3-action combat loops, counterplay guides (weak saves &amp; precious materials), instant Weak / Elite template scaling, and an interactive XP Encounter Builder.",
      heroPill1: '<strong class="text-[#eab308]">40 Creatures &amp; SVG Emblems:</strong> Fiends, Villains, Undead &amp; Celestials',
      heroPill2: '<strong class="text-sky-300">Live Weak / Normal / Elite:</strong> Recalculates AC, HP, DC &amp; Attacks in 1 click',
      heroPill3: '<strong class="text-emerald-400">XP Encounter Builder:</strong> Diagnoses real threat for 3–6 PCs',
      sec1Title: "1. Visual Mapping: Families, XP Budget &amp; Stat Blocks",
      sec1Sub: "Understand at a glance how PF2e monsters work, their Remaster weaknesses, and the encounter math.",
      diag1Title: "1.1 The 4 Families &amp; Key Materials",
      diag1Desc: "In PF2e Remaster, alignment is replaced by <strong>Sanctification (Holy / Unholy)</strong> and <strong>Spirit / Vitality / Void</strong> damage.",
      diag2Title: "1.2 XP Scale per Monster (4-PC Party)",
      diag2Desc: "A <strong>Moderate (80 XP)</strong> encounter built from <strong>1 PL+1 leader (60 XP) + 2 PL-3 minions (2×10 XP)</strong> is almost always more fun than one solo PL+2 boss.",
      diag3Title: "1.3 Running Stat Blocks &amp; Weak / Elite",
      diag3Desc: "Every creature profile below includes live <strong>Weak / Normal / Elite</strong> buttons that recalculate all stats automatically!",
      diag4Title: "1.4 Recall Knowledge Cheat Sheet: Skill &amp; Counterplay by Trait",
      diag4Badge: "Rarity: Uncommon +2 DC • Rare +5 DC • Unique +10 DC",
      svgFam1T: "DEMONS & DEVILS (10)",
      svgFam1A: "RK: Religion • Trait: Unholy / Fiend",
      svgFam1B: "Demons = Cold Iron • Devils = Silver",
      svgFam1C: "✓ Vulnerable to Holy sanctification",
      svgFam2T: "VILLAINS & CULTISTS (10)",
      svgFam2A: "RK: Society • Trait: Humanoid",
      svgFam2B: "Flanking, control spells & guards",
      svgFam2C: "! Gear loot & social clues",
      svgFam3T: "UNDEAD & SHADOWS (10)",
      svgFam3A: "RK: Religion / Occultism",
      svgFam3B: "Imm. Poison/Death/Mental (if Mindless)",
      svgFam3C: "✓ Vitality (Heal!), Silver, Force, Light",
      svgFam4T: "ANGELS & CELESTIALS (10)",
      svgFam4A: "RK: Religion • Trait: Holy / Celestial",
      svgFam4B: "Allies, moral trials & +1/+2 auras",
      svgFam4C: "! Azatas also take Cold Iron damage",
      svgCenterBestiary: "40 ANNOTATED CREATURES",
      svgXpHead: "XP COST BY LEVEL GAP VS. PARTY (PL)",
      svgXpM4: "PL -4 / -3: 10–15 XP",
      svgXpM4Sub: "Minions / Horde (drop quickly)",
      svgXpM2: "PL -2 / -1: 20–30 XP",
      svgXpM2Sub: "Reliable troops in groups",
      svgXp0: "PL +0: 40 XP (1-to-1)",
      svgXp0Sub: "Equal to 1 PC (2 = Moderate)",
      svgXpP1: "PL +1 / +2: 60–80 XP",
      svgXpP1Sub: "Ideal Lieutenant or Boss",
      svgXpP3: "PL +3 (120 XP) & PL +4 (160 XP) — LETHAL ZONE",
      svgXpP3Sub: "Deadly solo bosses: very high AC & frequent crits at low levels",
      svgBudgetHead: "TOTAL ENCOUNTER BUDGET (4 PCs):",
      svgBudgetL1: "• Trivial: 40 XP   • Low: 60 XP   • Moderate: 80 XP (standard)",
      svgBudgetL2: "• Severe: 120 XP (major boss)   • Extreme: 160 XP (TPK risk!)",
      svgTurn1T: "AVOID THE « 3 STRIKES IN A ROW » TRAP",
      svgTurn1A: "Monsters suffer the -5 / -10 Multiple Attack Penalty just like PCs!",
      svgTurn1B: "Priority: Signature [2] ability + Stride/Demoralize [1] + Reaction [R]",
      svgWeakT: "WEAK TEMPLATE (Lv -1)",
      svgWeakA: "• -2 Attacks, AC, DC, Saves & Dmg",
      svgWeakB: "• -10 / -15 / -20 HP by level",
      svgWeakC: "Great for 3-player parties",
      svgEliteT: "ELITE TEMPLATE (Lv +1)",
      svgEliteA: "• +2 Attacks, AC, DC, Saves & Dmg",
      svgEliteB: "• +10 / +15 / +20 HP by level",
      svgEliteC: "Turns a minion into a mini-boss",
      svgSaveT: "EVERY CREATURE HAS ONE WEAK SAVE",
      svgSaveA: "Strong brutes often have low Reflex or Will; casters have low Fortitude.",
      svgSaveB: "Reward Recall Knowledge [1] by revealing their lowest save or weakness!",
      svgRkHead: "IDENTIFY A MONSTER & EXPLOIT ITS FLAWS",
      svgRk1T: "DEMONS (Unholy • Demon)",
      svgRk1A: "Skill: Religion",
      svgRk1B: "Weakness: Cold Iron & Holy",
      svgRk1C: "Watch for unique Sin Vulnerability!",
      svgRk2T: "DEVILS (Unholy • Devil)",
      svgRk2A: "Skill: Religion",
      svgRk2B: "Weak: Holy • Resist except Silver",
      svgRk2C: "Fire Immunity + +1 Saves vs magic",
      svgRk3T: "UNDEAD (Undead)",
      svgRk3A: "Skill: Religion",
      svgRk3B: "Healed by Void • Burned by Vitality",
      svgRk3C: "Skeleton: Bludgeoning | Zombie: Slashing",
      svgRk4T: "INCORPOREAL & SHADOW",
      svgRk4A: "Skill: Occultism / Religion",
      svgRk4B: "2x Resistance vs non-magical weapons",
      svgRk4C: "Counters: Force, Ghost Touch, Light",
      svgRk5T: "HUMANOIDS & CULTS",
      svgRk5A: "Skill: Society (+ Hell Lore)",
      svgRk5B: "Vulnerable to Fear, Mental & Control",
      svgRk5C: "Can flee, surrender, or negotiate",
      svgRk6T: "CELESTIALS (Holy • Celestial)",
      svgRk6A: "Skill: Religion",
      svgRk6B: "Angels/Archons: Unholy weakness",
      svgRk6C: "Azatas: also Cold Iron weakness!",
      svgRk7T: "MINDLESS CREATURES",
      svgRk7A: "Skeletons, Zombies, Oozes, Golems",
      svgRk7B: "TOTAL Immunity: Fear, Mental,",
      svgRk7C: "Demoralize, Bon Mot & Illusions",
      svgRk8T: "SPECIFIC LORE = -5 DC",
      svgRk8A: "Undead Lore, Fiend Lore, Hell Lore...",
      svgRk8B: "Specific Lore = -5 DC • Broad = -2",
      svgRk8C: "Enigma, Thaumaturge & Ranger shine",
      sceneTitle: "1.5 Which Creature Fits Your Scene?",
      sceneHint: "Click any creature to jump directly to its full tactical dossier below",
      scene1T: "Crypt &amp; Early Dungeons (Lv 1–3)",
      scene1D: "Teach damage types (bludgeoning vs. slashing), Paralysis, and Drain Life in classic gothic style.",
      scene2T: "Roads, Streets &amp; Garrisons (Lv 1–4)",
      scene2D: "Bandit ambushes, disciplined shield walls, and cult cells with clear roleplay motives.",
      scene3T: "Infiltration &amp; Fiendish Cults (Lv 1–5)",
      scene3D: "Village paranoia, invisible spies, infernal pacts, and Cold Iron (Demon) vs. Silver (Devil).",
      scene4T: "Night Horror &amp; Shadows (Lv 3–7)",
      scene4D: "Light vs. darkness tactics, wall-phasing incorporeals, vampires, and the headless horseman.",
      scene5T: "Celestial Allies &amp; Shrines (Lv 1–10)",
      scene5D: "Divine messengers, temple trials, and heroic allies guarding against fiendish incursions.",
      scene6T: "Major Bosses &amp; Campaign Finales (Lv 5–23)",
      scene6D: "Iconic mid-campaign to epic antagonists built for unforgettable tactical showdowns.",
      gmBadge: "Beginner Game Master Special",
      sec2Title: "2. Building Encounters &amp; Running Monsters",
      sec2Sub: "Official XP budget calculator, lethality alerts, and classic Bestiary pitfalls to prevent accidental TPKs.",
      encTitle: "2.1 XP Encounter Builder &amp; Risk Analyzer",
      encDesc: "Set your party's level and size, then add monsters (with Weak / Elite templates) for an instant difficulty &amp; tactics diagnosis.",
      encPresetPlaceholder: "Quick Presets (Lv 3–5)...",
      encPresetCrypt: "Lv 3 Crypt (60 XP): 1 Wight + 3 Skeletons",
      encPresetCult: "Lv 3 Cult (80 XP): 1 Vermlek + 2 Cultists",
      encPresetAmbush: "Lv 3 Shadow (80 XP): 2 Shadow Hounds",
      encPresetHell: "Lv 5 Siege (100 XP): 1 Adiutor + 4 Recruits",
      encAddBtn: "+ Add Monster",
      resetBtn: "Reset",
      lblPartyLevel: "Average Party Level (PL)",
      lblPartySize: "Party Size (PCs)",
      opt3Pc: "3 Players (-25% budget)",
      opt4Pc: "4 Players (Standard PF2e)",
      opt5Pc: "5 Players (+25% budget)",
      opt6Pc: "6 Players (+50% budget)",
      lblRuleSummary: "Budget Reference (4 PCs)",
      lblRuleThresholds: "Trivial 40 • Low 60 • Moderate 80 • Severe 120 • Extreme 160",
      gmPillar1T: "1. Use Signature Abilities [2]",
      gmPillar1D: 'A monster swinging 3 times at 0 / -5 / -10 is dull. Prioritize signature <span class="pf-act">[2]</span> actions, breaths, webs, or maneuvers (Trip / Demoralize)!',
      gmPillar2T: "2. Telegraph Weaknesses &amp; Resistances",
      gmPillar2D: 'When steel bounces off a Skeleton or Devil, narrate it clearly! That invites <strong>Recall Knowledge</strong> <span class="pf-act">[1]</span> and smart tactical pivots.',
      gmPillar3T: "3. Let PC Reactions Shine",
      gmPillar3D: "If your players built a Champion or Fighter, don't let every monster play like an omniscient robot—let reckless foes trigger Reactive Strikes!",
      gmPillar4T: "4. Morale &amp; Monster Retreat",
      gmPillar4D: "Bandits, imps, and ghouls rarely fight mindlessly to the death. Having survivors flee or surrender speeds up cleanup and yields witnesses.",
      gmTrapsTitle: "2.2 8 Bestiary Rules That Surprise Beginner GMs",
      gmTrap1: '<strong class="text-red-300">Skeleton (4 HP, Resist 5):</strong> <span class="text-[#e6e9f0]/90">A 5-damage arrow deals 0! PCs need Bludgeoning (club/mace) or Vitality to shatter it in one blow.</span>',
      gmTrap2: '<strong class="text-emerald-300">Zombie (Permanently Slowed 1):</strong> <span class="text-[#e6e9f0]/90">A Zombie gets ONLY <strong>2 actions per turn</strong> (never 3!), while its AC 12 invites gratifying critical hits.</span>',
      gmTrap3: '<strong class="text-amber-300">Barbazu (Lv 5 Party Killer):</strong> <span class="text-[#e6e9f0]/90">With 10-ft Reach + Reactive Strike + Resist 5 (except Silver) + cursed bleed, never spring it blindly on Lv 3 PCs!</span>',
      gmTrap4: '<strong class="text-purple-300">Incorporeal (Shadow Spawn / Wraith):</strong> <span class="text-[#e6e9f0]/90">Double Resistance 10 vs non-magical weapons &amp; Precision immunity (Sneak Attack)—seed Ghost Oil or Force spells first!</span>',
      gmTrap5: '<strong class="text-sky-300">Grab + Follow-up (Zombie / Vampire):</strong> <span class="text-[#e6e9f0]/90">Strikes saying "+ Grab" grant an automatic [1] Grab follow-up without a check to enable Bite or Drink Blood.</span>',
      gmTrap6: '<strong class="text-red-400">Solo PL+3 Bosses at Levels 1–3:</strong> <span class="text-[#e6e9f0]/90">Low-level PCs have thin HP pools: a PL+3 boss can one-shot a caster on a crit. Prefer a PL+1 leader + 2 minions!</span>',
      gmTrap7: '<strong class="text-teal-300">Mindless Creatures &amp; Mental Magic:</strong> <span class="text-[#e6e9f0]/90">Skeletons and Zombies are immune to Demoralize, Fear, Bon Mot &amp; mental illusions. Tell players promptly when attempted!</span>',
      gmTrap8: '<strong class="text-sky-400">Demon (Cold Iron) vs. Devil (Silver):</strong> <span class="text-[#e6e9f0]/90">Demons fear <strong>Cold Iron</strong> and take normal steel damage; Devils resist physical damage except <strong>Silver</strong> and are Fire-immune!</span>',
      gmPrepTitle: "2.3 Preparing the Party: Precious Materials &amp; Encounter Pacing",
      gmPrepBadge: "When to seed Silver, Cold Iron &amp; Ghost Oil",
      thPrepTier: "Party Tier",
      thPrepFoes: "Typical Threats",
      thPrepLoot: "Prep Tools &amp; Loot to Seed",
      thPrepTip: "Recommended Pacing",
      prep1T: "Lv 1–2",
      prep1F: "Skeletons, Zombies, Ghouls, Bandits, Quasit/Imp",
      prep1L: "Backup bludgeoning weapon, Torches, Holy Water, Cold Iron/Silver arrows (5–10)",
      prep1P: "Mostly Low/Moderate fights (60–80 XP) with 10-min Recovery breathers.",
      prep2T: "Lv 3–4",
      prep2F: "Wight, Vermlek, Shadow Hound/Spawn, Vampire Spawn",
      prep2L: "+1 &amp; Striking Runes, Ghost Oil, Religious Symbol, Silversheen",
      prep2P: "Introduce light tactics (Shadow Hound) and folklore revulsions (Vampire).",
      prep3T: "Lv 5–9",
      prep3F: "Adiutor, Necromancer, Barbazu, Wraith, Dullahan, Succubus",
      prep3L: "Low-grade Silver/Cold Iron weapons, Ghost Touch rune, anti-poison/dispel",
      prep3P: "Mix leaders + minions; reward Recall Knowledge with the monster's lowest save!",
      prep4T: "Lv 10+",
      prep4F: "Osyluth, Vrock, Lich, Warlord, Devas, Marilith, Solar",
      prep4L: "+2/+3 runes, Flight options, Dispel Magic, Apex items &amp; high materials",
      prep4P: "Vertical arenas, walls of force/ice, and multi-reaction bosses (Warlord/Marilith).",
      sec3Title: "3. Illustrated Bestiary Atlas — 40 Detailed Creatures",
      sec3Sub: "Lore, live Weak / Normal / Elite stat block, custom SVG emblem, 3-action tactics, counterplay &amp; beginner GM dossier.",
      expandDossiersBtn: "Expand All (Dossiers)",
      collapseDossiersBtn: "Collapse All",
      searchPlaceholder: "Search monster, weakness (cold iron, silver, vitality), spell, ability, or GM tip...",
      optAllTiers: "All Levels (-1 to 23)",
      optTierLow: "Low Levels (Lv -1 to 2)",
      optTierMidLow: "Early Adventure (Lv 3 to 4)",
      optTierMid: "Mid Campaign (Lv 5 to 9)",
      optTierHigh: "High Levels (Lv 10 to 23)",
      optAllThreatRoles: "All Roles",
      optAllWeakSaves: "Any Weakest Save",
      optWeakFort: "Weakest: Fortitude",
      optWeakRef: "Weakest: Reflex",
      optWeakWill: "Weakest: Will",
      optAllThemes: "All Families (40)",
      optThemeDemonic: "Demons &amp; Fiends (10)",
      optThemeVillain: "Villains &amp; Cults (10)",
      optThemeDark: "Undead &amp; Shadows (10)",
      optThemeAngel: "Angels &amp; Celestials (10)",
      emptyMsg: "No creatures match your current filters.",
      sec4Title: "4. Quick Comparison Table of All 40 Creatures",
      sec4Sub: "At-a-glance reference for Level, Threat Role, AC/HP, Weakest Save, Key Weakness/Resistance, and Recall Knowledge DC.",
      thCreature: "Creature",
      thFamily: "Family",
      thLv: "Lv",
      thRole: "Role",
      thAcHp: "AC / HP",
      thWeakSave: "Weakest Save",
      thWeakRes: "Weaknesses / Resist.",
      thRk: "Recall Knowledge",
      loreLbl: "Lore &amp; Identity",
      statLbl: "Combat Stat Block",
      tacticsLbl: "3-Action Tactical Loop",
      turnExampleLbl: "Sample Combat Turn",
      counterplayLbl: "How to Beat / Counterplay",
      gmDossierSummary: "Beginner GM Dossier (Scene Hook, Tactics, Pitfall &amp; Loot)",
      gmIntroLbl: "How to Introduce It",
      gmTacticsLbl: "Tactics &amp; Action Economy",
      gmTrapLbl: "Rules Trap to Avoid",
      gmLootLbl: "Suggested Loot &amp; Clues",
      addEncLbl: "+ Encounter",
      printLbl: "🖨 Print",
      encJumpLbl: "Encyclopedia Card ↗",
      aonLbl: "AoN ↗"
    }
  };

  function t(k) {
    return (I18N[lang] && I18N[lang][k]) || I18N.fr[k] || k;
  }

  // =========================================================================
  // 2. GLOSSARY AUTO-LINKER & QUICK MODAL
  // =========================================================================
  const {
    traitMap: TRAIT_MAP,
    condMap: COND_MAP,
    skillMap: SKILL_MAP,
    autoLinkHtml,
    renderTraitBadges
  } = createGlossaryHelper(CONDITIONS_DATA, SKILLS_DATA, TRAITS_DATA);

  const modalCtrl = bindModal("bgQuickModal", ["bgCloseModalBtn", "bgCloseModalOkBtn"]);
  function openModal({ cat, title, bodyHtml, url }) {
    modalCtrl.open(() => {
      document.getElementById("bgModalCategory").textContent = cat;
      document.getElementById("bgModalTitle").textContent = title;
      document.getElementById("bgModalBody").innerHTML = bodyHtml;
      document.getElementById("bgModalAonLink").href = url;
    });
  }

  // =========================================================================
  // 3. CUSTOM SVG CREATURE EMBLEMS
  // =========================================================================
  function getMonsterIllustrationSvg(motif, accent) {
    const c = accent || "#d4af37";
    const m = {
      "demon-small": `<path d="M26 30c6 12 10 14 22 14s16-2 22-14l-5 24-17 18-17-18z" fill="#0d1017" stroke="${c}" stroke-width="2.2"/><path d="M32 28l-8-10M64 28l8-10" stroke="#fde047" stroke-width="2.4"/><circle cx="40" cy="48" r="2.5" fill="#f87171"/><circle cx="56" cy="48" r="2.5" fill="#f87171"/>`,
      "devil-small": `<path d="M48 22l18 28-18 22-18-22z" fill="#0d1017" stroke="${c}" stroke-width="2.2"/><path d="M48 22c-12-8-22-4-24 6M48 22c12-8 22-4 24 6" stroke="#fde047" stroke-width="2" fill="none"/><path d="M48 64v12l8-6" stroke="${c}" stroke-width="2.2" fill="none"/>`,
      "demon-brute": `<path d="M28 40c0-10 9-18 20-18s20 8 20 18v20c0 8-9 14-20 14s-20-6-20-14z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><path d="M36 56h24M40 50v10M48 50v10M56 50v10" stroke="#e6e9f0" stroke-width="2"/>`,
      "daemon-orb": `<circle cx="48" cy="48" r="22" fill="#0d1017" stroke="${c}" stroke-width="2.4"/><path d="M32 48c6 10 26 10 32 0" stroke="#f87171" stroke-width="2.2" fill="none"/><path d="M36 48l3 6 4-6 5 7 5-7 4 6 3-6" fill="#e6e9f0"/><circle cx="48" cy="34" r="3" fill="#a855f7"/>`,
      "demon-worm": `<path d="M48 22c14 0 22 10 22 24 0 15-8 26-22 26S26 61 26 46c0-14 8-24 22-24z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><path d="M36 42l12 8 12-8M36 58l12-8 12 8" stroke="#fca5a5" stroke-width="2.2" fill="none"/>`,
      "devil-glaive": `<path d="M48 20l6 48M48 20c14 2 18 14 14 24l-14-6z" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="2.3"/><path d="M30 34l8 4M66 34l-8 4" stroke="#fde047" stroke-width="2.2"/>`,
      "demon-wings": `<path d="M48 34c-12-16-28-12-28 4 0 10 12 18 28 32 16-14 28-22 28-32 0-16-16-20-28-4z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="48" cy="44" r="4" fill="#fde047"/>`,
      "devil-bone": `<path d="M48 20v54M32 34l16 8 16-8M34 48l14 6 14-6" stroke="#e6e9f0" stroke-width="2.5" fill="none"/><circle cx="48" cy="24" r="6" fill="${c}"/>`,
      "demon-marilith": `<circle cx="48" cy="48" r="14" fill="#0d1017" stroke="${c}" stroke-width="2.4"/><path d="M22 30l52 36M22 48h52M22 66l52-36" stroke="#fde047" stroke-width="2"/>`,
      "soldier": `<path d="M30 28h36v20c0 14-18 24-18 24S30 62 30 48z" fill="#0d1017" stroke="${c}" stroke-width="2.4"/><path d="M48 28v44M30 44h36" stroke="#94a3b8" stroke-width="2"/>`,
      "cultist": `<path d="M48 20L26 70h44z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="48" cy="44" r="7" fill="${c}" fill-opacity="0.3" stroke="#fde047" stroke-width="1.8"/>`,
      "devil-knight": `<path d="M48 20l20 14-6 32-14 10-14-10-6-32z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><path d="M34 38l14 14 14-14M48 28v38" stroke="#fde047" stroke-width="2" fill="none"/>`,
      "shield-knight": `<path d="M28 24h40v24c0 16-20 26-20 26S28 64 28 48z" fill="#0d1017" stroke="${c}" stroke-width="2.5"/><path d="M38 36l10 10 10-10v16l-10 8-10-8z" fill="${c}" fill-opacity="0.35"/>`,
      "rogue-dagger": `<path d="M26 70L68 22l-6 18-24 24z" fill="#0d1017" stroke="${c}" stroke-width="2.2"/><path d="M28 56l12 12" stroke="#fde047" stroke-width="2.6"/><circle cx="62" cy="28" r="2.5" fill="#22c55e"/>`,
      "skull-staff": `<path d="M48 74V36" stroke="#94a3b8" stroke-width="2.6"/><circle cx="48" cy="30" r="10" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="44" cy="29" r="2" fill="#a855f7"/><circle cx="52" cy="29" r="2" fill="#a855f7"/>`,
      "mask-caster": `<path d="M32 24h32v28c0 12-16 20-16 20S32 64 32 52z" fill="#0d1017" stroke="${c}" stroke-width="2.4"/><path d="M38 42h20M48 24v46" stroke="#fde047" stroke-width="2"/>`,
      "warlord-crown": `<path d="M24 58l6-26 18 14 18-14 6 26z" fill="#0d1017" stroke="${c}" stroke-width="2.4"/><rect x="24" y="62" width="48" height="8" rx="3" fill="${c}" fill-opacity="0.4" stroke="${c}" stroke-width="1.8"/>`,
      "skeleton": `<circle cx="48" cy="40" r="15" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="42" cy="39" r="3" fill="#e6e9f0"/><circle cx="54" cy="39" r="3" fill="#e6e9f0"/><path d="M40 55v10M48 55v12M56 55v10" stroke="#e6e9f0" stroke-width="2.2"/>`,
      "zombie": `<circle cx="48" cy="44" r="17" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><path d="M38 38l8 4-8 4M54 38l6 4" stroke="#6ee7b7" stroke-width="2" fill="none"/><path d="M38 56q10-4 20 2" stroke="#f87171" stroke-width="2" fill="none"/>`,
      "ghoul": `<path d="M48 22l18 18-6 28-12 8-12-8-6-28z" fill="#0d1017" stroke="${c}" stroke-width="2.2"/><path d="M38 52l4 8 6-6 6 6 4-8" stroke="#e6e9f0" stroke-width="2" fill="none"/><circle cx="42" cy="39" r="2.5" fill="#fde047"/><circle cx="54" cy="39" r="2.5" fill="#fde047"/>`,
      "shadow-beast": `<path d="M24 58l14-26 10 8 10-8 14 26-24 14z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="41" cy="46" r="2.5" fill="#38bdf8"/><circle cx="55" cy="46" r="2.5" fill="#38bdf8"/>`,
      "wight-knight": `<path d="M48 20l18 14v22L48 74 30 56V34z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="42" cy="42" r="2.5" fill="#38bdf8"/><circle cx="54" cy="42" r="2.5" fill="#38bdf8"/><path d="M48 20v54" stroke="${c}" stroke-opacity="0.45" stroke-width="1.5"/>`,
      "specter": `<path d="M48 20c-14 0-20 12-20 28l6 22 14-8 14 8 6-22c0-16-6-28-20-28z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="42" cy="42" r="2.8" fill="#a5b4fc"/><circle cx="54" cy="42" r="2.8" fill="#a5b4fc"/>`,
      "vampire-bat": `<path d="M48 38c-10-12-26-8-28 6 10 2 16 10 28 24 12-14 18-22 28-24-2-14-18-18-28-6z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><path d="M43 44l2 6M53 44l-2 6" stroke="#ffffff" stroke-width="2"/>`,
      "headless-knight": `<path d="M28 52c0-14 9-20 20-20s20 6 20 20v18H28z" fill="#0d1017" stroke="${c}" stroke-width="2.2"/><circle cx="66" cy="54" r="8" fill="#161b26" stroke="#2dd4bf" stroke-width="2"/><path d="M62 54h8" stroke="#fde047" stroke-width="1.6"/>`,
      "lich-crown": `<path d="M26 38l8-16 14 10 14-10 8 16-6 30-16 8-16-8z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="48" cy="48" r="5" fill="#a855f7"/><circle cx="48" cy="48" r="2" fill="#fde047"/>`,
      "angel-helm": `<path d="M28 46c0-14 9-24 20-24s20 10 20 24v16H28z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><path d="M28 42l-10-12M68 42l10-12M40 50h16" stroke="#fde047" stroke-width="2"/>`,
      "angel-orb": `<circle cx="48" cy="48" r="18" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="2.5"/><circle cx="48" cy="48" r="8" fill="#fef08a"/><path d="M48 20v8M48 68v8M20 48h8M68 48h8" stroke="#fde047" stroke-width="2"/>`,
      "angel-fairy": `<path d="M48 44c-16-20-28-8-22 6-6 12 8 20 22 8 14 12 28 4 22-8 6-14-6-26-22-6z" fill="#0d1017" stroke="${c}" stroke-width="2.2"/><circle cx="48" cy="48" r="4" fill="#fde047"/>`,
      "angel-hound": `<path d="M32 66V40l16-18 16 18v26z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><path d="M48 22v44M36 46h24" stroke="#fde047" stroke-width="2"/>`,
      "angel-wings": `<path d="M48 38c-12-18-28-14-28 2 0 14 14 24 28 32 14-8 28-18 28-32 0-16-16-20-28-2z" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><circle cx="48" cy="30" r="7" fill="none" stroke="#fde047" stroke-width="2"/>`,
      "angel-storm": `<path d="M52 20L32 50h14l-4 26 22-32H50z" fill="${c}" fill-opacity="0.35" stroke="#fde047" stroke-width="2.2"/>`,
      "angel-mace": `<path d="M48 74V38" stroke="#e6e9f0" stroke-width="2.6"/><circle cx="48" cy="32" r="12" fill="#0d1017" stroke="${c}" stroke-width="2.3"/><path d="M40 24l16 16M56 24L40 40" stroke="#fde047" stroke-width="1.8"/>`,
      "angel-sword": `<path d="M48 18v56M34 56h28" stroke="#fde047" stroke-width="2.6"/><path d="M48 18l-6 36h12z" fill="${c}" fill-opacity="0.4" stroke="${c}" stroke-width="2"/>`,
      "solar-halo": `<circle cx="48" cy="48" r="24" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="5 3"/><circle cx="48" cy="48" r="12" fill="${c}" fill-opacity="0.4" stroke="#ffffff" stroke-width="2"/><path d="M48 16v64M16 48h64" stroke="#fde047" stroke-width="1.6"/>`
    };
    const inner = m[motif] || m["soldier"];
    return `
      <svg viewBox="0 0 96 96" class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-[#0d1017] border border-[#283044] shadow-inner" role="img" aria-label="Creature emblem">
        <circle cx="48" cy="48" r="40" fill="${c}" fill-opacity="0.08" stroke="${c}" stroke-opacity="0.45" stroke-width="1.2"/>
        ${inner}
      </svg>
    `;
  }

  // =========================================================================
  // 4. ENCOUNTER XP BUILDER & RISK ANALYZER (SECTION 2.1)
  // =========================================================================
  const CREATURE_MAP = Object.fromEntries(CREATURES.map(c => [c.id, c]));
  const partyLevelSel = document.getElementById("bgPartyLevel");
  const partySizeSel = document.getElementById("bgPartySize");
  const encSlotsEl = document.getElementById("bgEncSlots");
  const encOutputEl = document.getElementById("bgEncOutput");
  const encXpPillEl = document.getElementById("bgEncXpPill");

  for (let lv = 1; lv <= 20; lv++) {
    const opt = document.createElement("option");
    opt.value = String(lv);
    opt.textContent = `Level ${lv}`;
    if (lv === encounterState.partyLevel) opt.selected = true;
    partyLevelSel.appendChild(opt);
  }
  partySizeSel.value = String(encounterState.partySize || 4);

  function saveEncounter() {
    storage.setJSON(ENC_KEY, encounterState);
    // Keep Encyclopedia / Combat Tracker shared encounter key synced
    const pl = parseInt(encounterState.partyLevel, 10) || 3;
    const shared = [];
    (encounterState.slots || []).forEach(slot => {
      const c = CREATURE_MAP[slot.id];
      if (!c) return;
      const tpl = slot.tpl || "normal";
      const adj = adjustCreatureForTemplate(c, tpl);
      const qty = Math.max(1, parseInt(slot.qty, 10) || 1);
      const label = (tpl !== "normal" ? `${tpl.toUpperCase()} ` : "") + (c.enName || c.name);
      for (let i = 0; i < qty; i++) {
        shared.push({ diff: adj.effLevel - pl, name: label, creatureId: c.id });
      }
    });
    storage.setJSON(SHARED_ENC_KEY, shared);
  }

  function xpForDiff(diff) {
    if (diff <= -5) return 5;
    if (diff === -4) return 10;
    if (diff === -3) return 15;
    if (diff === -2) return 20;
    if (diff === -1) return 30;
    if (diff === 0) return 40;
    if (diff === 1) return 60;
    if (diff === 2) return 80;
    if (diff === 3) return 120;
    if (diff === 4) return 160;
    return 160 + (diff - 4) * 80;
  }

  function renderEncounterBuilder() {
    const pl = parseInt(encounterState.partyLevel, 10) || 3;
    const pSize = parseInt(encounterState.partySize, 10) || 4;

    encSlotsEl.innerHTML = encounterState.slots.map((slot, idx) => {
      const creature = CREATURE_MAP[slot.id] || CREATURES[0];
      const adj = adjustCreatureForTemplate(creature, slot.tpl || "normal");
      const eachXp = xpForDiff(adj.effLevel - pl);
      const qty = Math.max(1, parseInt(slot.qty, 10) || 1);

      return `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#0d1017] border border-[#283044]">
          <select data-enc-idx="${idx}" data-enc-field="id" aria-label="Select monster" class="md:col-span-5 bg-[#161b26] border border-[#283044] rounded-lg px-2.5 py-1.5 text-[#e6e9f0] focus:outline-none focus:border-[#d4af37]">
            ${CREATURES.map(c => {
              const ex = EXTRA[c.id] || {};
              const lbl = lang === "fr" ? `${ex.frName || c.name} (Niv. ${c.level})` : `${c.name} (Lv ${c.level})`;
              return `<option value="${c.id}" ${c.id === creature.id ? "selected" : ""}>${escapeHtml(lbl)}</option>`;
            }).join("")}
          </select>
          <select data-enc-idx="${idx}" data-enc-field="tpl" aria-label="Select template" class="md:col-span-3 bg-[#161b26] border border-[#283044] rounded-lg px-2 py-1.5 text-[#e6e9f0] focus:outline-none focus:border-[#d4af37]">
            <option value="weak" ${slot.tpl === "weak" ? "selected" : ""}>Weak (Lv ${Math.max(-1, creature.level - 1)})</option>
            <option value="normal" ${(!slot.tpl || slot.tpl === "normal") ? "selected" : ""}>Normal (Lv ${creature.level})</option>
            <option value="elite" ${slot.tpl === "elite" ? "selected" : ""}>Elite (Lv ${creature.level + 1})</option>
          </select>
          <select data-enc-idx="${idx}" data-enc-field="qty" aria-label="Select quantity" class="md:col-span-2 bg-[#161b26] border border-[#283044] rounded-lg px-2 py-1.5 text-[#e6e9f0] focus:outline-none focus:border-[#d4af37]">
            ${[1, 2, 3, 4, 5, 6, 8].map(n => `<option value="${n}" ${qty === n ? "selected" : ""}>×${n}</option>`).join("")}
          </select>
          <div class="md:col-span-2 flex items-center justify-between gap-2 pl-1">
            <span class="font-mono text-[#eab308] font-bold">${eachXp * qty} XP</span>
            <button data-enc-del="${idx}" class="px-2 py-1 rounded bg-[#161b26] border border-[#283044] hover:border-red-500 text-red-300 font-bold" title="Remove">✕</button>
          </div>
        </div>
      `;
    }).join("");

    // Scale thresholds for partySize
    const factor = pSize / 4;
    const tTrivial = Math.round(40 * factor);
    const tLow = Math.round(60 * factor);
    const tMod = Math.round(80 * factor);
    const tSev = Math.round(120 * factor);
    const tExt = Math.round(160 * factor);

    let totalXp = 0;
    let maxDiff = -99;
    let hasIncorporeal = false;
    let hasDemon = false;
    let hasDevil = false;
    let hasMindless = false;
    const activeCreatures = [];

    encounterState.slots.forEach(slot => {
      const c = CREATURE_MAP[slot.id];
      if (!c) return;
      const adj = adjustCreatureForTemplate(c, slot.tpl || "normal");
      const qty = Math.max(1, parseInt(slot.qty, 10) || 1);
      const diff = adj.effLevel - pl;
      totalXp += xpForDiff(diff) * qty;
      if (diff > maxDiff) maxDiff = diff;
      const trLower = (c.traits || []).map(x => x.toLowerCase());
      if (trLower.includes("incorporeal")) hasIncorporeal = true;
      if (trLower.includes("demon")) hasDemon = true;
      if (trLower.includes("devil")) hasDevil = true;
      if (trLower.includes("mindless")) hasMindless = true;
      activeCreatures.push({ c, adj, qty });
    });

    encXpPillEl.textContent = `${totalXp} XP`;

    let tierBadge = "";
    if (!activeCreatures.length) {
      tierBadge = `<span class="text-[#94a3b8]">${lang === "fr" ? "Aucune créature sélectionnée" : "No creatures added"}</span>`;
    } else if (totalXp <= tTrivial) {
      tierBadge = `<span class="px-2.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-700 text-emerald-300 font-bold">${lang === "fr" ? "Trivial (Échauffement)" : "Trivial (Warmup)"}</span>`;
    } else if (totalXp <= tLow) {
      tierBadge = `<span class="px-2.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-700 text-emerald-300 font-bold">${lang === "fr" ? "Faible / Low (Ressources légères)" : "Low Threat (Light Burn)"}</span>`;
    } else if (totalXp <= tMod) {
      tierBadge = `<span class="px-2.5 py-0.5 rounded bg-sky-950/70 border border-sky-700 text-sky-300 font-bold">${lang === "fr" ? "Modéré (Combat Standard PF2e)" : "Moderate (Standard PF2e Fight)"}</span>`;
    } else if (totalXp <= tSev) {
      tierBadge = `<span class="px-2.5 py-0.5 rounded bg-amber-950/20 border border-amber-700 text-amber-300 font-bold">${lang === "fr" ? "Sévère (Boss / Risque d'inconscience)" : "Severe (Boss / Real KO Threat)"}</span>`;
    } else {
      tierBadge = `<span class="px-2.5 py-0.5 rounded bg-red-950/70 border border-red-700 text-red-300 font-bold">${lang === "fr" ? "EXTRÊME (Risque de TPK !)" : "EXTREME (High TPK Risk!)"}</span>`;
    }

    const alerts = [];
    if (pl <= 3 && maxDiff >= 3) {
      alerts.push(lang === "fr"
        ? `🚨 <strong>Alerte Boss PL+${maxDiff} à bas niveau :</strong> à Niv. 1–3, un ennemi très au-dessus du groupe peut abattre un lanceur en 1 coup critique. Passez-le en <em>Weak</em> ou remplacez-le par PL+1 + sbires.`
        : `🚨 <strong>Low-level PL+${maxDiff} Boss Warning:</strong> At Lv 1–3, high-level bosses can one-shot casters on crits. Consider switching to <em>Weak</em> or using PL+1 + minions.`);
    }
    if (hasIncorporeal) {
      alerts.push(lang === "fr"
        ? `👻 <strong>Incorporel détecté :</strong> résistance x2 contre les armes non-magiques et immunité aux dégâts de Précision. Assurez-vous que les PJ disposent de sorts de Force/Vitalité ou d'Huile de Spectre.`
        : `👻 <strong>Incorporeal Foe:</strong> Double resistance vs. non-magical steel and Precision immunity. Ensure Force/Vitality spells or Ghost Oil are seeded!`);
    }
    if (hasDemon) {
      alerts.push(lang === "fr"
        ? `🔥 <strong>Démon présent :</strong> faiblesse clé au <strong>Fer Froid (Cold Iron)</strong> et aux dégâts <strong>Saints (Holy)</strong>.`
        : `🔥 <strong>Demon Present:</strong> Key weakness to <strong>Cold Iron</strong> and <strong>Holy</strong> sanctification.`);
    }
    if (hasDevil) {
      alerts.push(lang === "fr"
        ? `📜 <strong>Diable présent :</strong> immunisé au Feu avec Résistance physique (sauf <strong>Argent</strong>) et faiblesse <strong>Saint (Holy)</strong>.`
        : `📜 <strong>Devil Present:</strong> Immune to Fire with physical resistance (except <strong>Silver</strong>) and <strong>Holy</strong> weakness.`);
    }
    if (hasMindless) {
      alerts.push(lang === "fr"
        ? `🦴 <strong>Créatures Sans-Esprit (Mindless) :</strong> immunisées à <em>Démoraliser</em>, <em>Peur</em>, <em>Bon Mot</em> et illusions mentales.`
        : `🦴 <strong>Mindless Trait Present:</strong> Immune to <em>Demoralize</em>, <em>Fear</em>, <em>Bon Mot</em>, and mental illusions.`);
    }
    if (!alerts.length && activeCreatures.length) {
      alerts.push(lang === "fr"
        ? "✅ <strong>Rencontre saine et bien calibrée !</strong> N'oubliez pas d'accorder 10 minutes de pause (Soins / Refocus) après le combat."
        : "✅ <strong>Clean, balanced encounter!</strong> Remember to grant a 10-minute Treat Wounds / Refocus breather afterward.");
    }

    const gmLines = activeCreatures.map(({ c, adj, qty }) => {
      const ex = EXTRA[c.id] || {};
      const cname = lang === "fr" ? (ex.frName || c.name) : c.name;
      const tac = lang === "fr" ? (ex.frTactics || "") : (ex.enTactics || "");
      return `<li><strong class="text-[#eab308]">${qty}× ${escapeHtml(cname)} (Lv ${adj.effLevel}, AC ${adj.effAc}, HP ${adj.effHp}) :</strong> <span class="text-[#e6e9f0]/90">${escapeHtml(tac)}</span></li>`;
    }).join("");

    encOutputEl.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#283044]">
        <div class="flex flex-wrap items-center gap-2">
          ${tierBadge}
          <span class="font-mono text-[#94a3b8]">${pSize} PCs Lv ${pl}</span>
        </div>
        <div class="text-[11px] text-[#94a3b8] font-mono">
          Low ≤${tLow} • Mod ≤${tMod} • Sev ≤${tSev} • Ext ${tExt}+
        </div>
      </div>
      <div class="space-y-1 text-xs">${alerts.map(a => `<p class="text-[#e6e9f0]">${a}</p>`).join("")}</div>
      ${gmLines ? `
        <div class="pt-2 border-t border-[#283044]">
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#d4af37] mb-1">${lang === "fr" ? "Fiche de Jeu Rapide du MJ :" : "Quick GM Run Sheet:"}</div>
          <ul class="space-y-1 text-xs">${gmLines}</ul>
        </div>
      ` : ""}
    `;
  }

  partyLevelSel.addEventListener("change", () => {
    encounterState.partyLevel = parseInt(partyLevelSel.value, 10) || 3;
    saveEncounter();
    renderEncounterBuilder();
  });
  partySizeSel.addEventListener("change", () => {
    encounterState.partySize = parseInt(partySizeSel.value, 10) || 4;
    saveEncounter();
    renderEncounterBuilder();
  });

  encSlotsEl.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-enc-idx]");
    if (!sel) return;
    const idx = parseInt(sel.dataset.encIdx, 10);
    const field = sel.dataset.encField;
    if (!encounterState.slots[idx]) return;
    encounterState.slots[idx][field] = field === "qty" ? (parseInt(sel.value, 10) || 1) : sel.value;
    saveEncounter();
    renderEncounterBuilder();
  });

  encSlotsEl.addEventListener("click", (e) => {
    const del = e.target.closest("[data-enc-del]");
    if (!del) return;
    const idx = parseInt(del.dataset.encDel, 10);
    encounterState.slots.splice(idx, 1);
    saveEncounter();
    renderEncounterBuilder();
  });

  document.getElementById("bgAddSlotBtn").addEventListener("click", () => {
    encounterState.slots.push({ id: "skeleton-guard", tpl: "normal", qty: 1 });
    saveEncounter();
    renderEncounterBuilder();
  });

  document.getElementById("bgEncResetBtn").addEventListener("click", () => {
    encounterState = JSON.parse(JSON.stringify(DEFAULT_ENCOUNTER));
    partyLevelSel.value = String(encounterState.partyLevel);
    partySizeSel.value = String(encounterState.partySize);
    document.getElementById("bgEncPresetSelect").value = "";
    saveEncounter();
    renderEncounterBuilder();
  });

  document.getElementById("bgEncPresetSelect").addEventListener("change", (e) => {
    const p = e.target.value;
    if (!p) return;
    if (p === "crypt") {
      encounterState = { partyLevel: 3, partySize: 4, slots: [{ id: "wight", tpl: "normal", qty: 1 }, { id: "skeleton-guard", tpl: "normal", qty: 3 }] };
    } else if (p === "cult") {
      encounterState = { partyLevel: 3, partySize: 4, slots: [{ id: "vermlek", tpl: "normal", qty: 1 }, { id: "cultist", tpl: "normal", qty: 2 }] };
    } else if (p === "ambush") {
      encounterState = { partyLevel: 3, partySize: 4, slots: [{ id: "shadow-hound", tpl: "normal", qty: 2 }] };
    } else if (p === "hell") {
      encounterState = { partyLevel: 5, partySize: 4, slots: [{ id: "adiutor", tpl: "normal", qty: 1 }, { id: "chelaxian-recruit", tpl: "normal", qty: 4 }] };
    }
    partyLevelSel.value = String(encounterState.partyLevel);
    partySizeSel.value = String(encounterState.partySize);
    saveEncounter();
    renderEncounterBuilder();
  });

  // =========================================================================
  // 5. ATLAS RENDERER (40 CREATURES + COMPARISON TABLE)
  // =========================================================================
  const container = document.getElementById("bgCreaturesContainer");
  const quickIndex = document.getElementById("bgQuickIndex");
  const countBadge = document.getElementById("bgCountBadge");
  const emptyMsg = document.getElementById("bgEmptyMsg");
  const tableBody = document.getElementById("bgCompareTableBody");

  function themeStyle(theme) {
    if (theme === "Demonic") return { border: "border-red-800/75", badge: "bg-red-950 border-red-700 text-red-200", fr: "Démons & Fiélons" };
    if (theme === "Villain") return { border: "border-amber-700/75", badge: "bg-amber-950 border-amber-700 text-amber-200", fr: "Vilains & Sectes" };
    if (theme === "Dark") return { border: "border-purple-800/75", badge: "bg-purple-950 border-purple-700 text-purple-200", fr: "Morts-Vivants & Ombres" };
    return { border: "border-sky-700/75", badge: "bg-sky-950 border-sky-700 text-sky-200", fr: "Anges & Célestes" };
  }

  function renderQuickIndex() {
    quickIndex.innerHTML = CREATURES.map(c => {
      const ex = EXTRA[c.id] || {};
      const label = lang === "fr" ? (ex.frName || c.name) : c.name;
      return `
        <a href="#bg-creature-${c.id}" class="px-2 py-1 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#e6e9f0] hover:text-[#eab308] transition font-medium">
          ${escapeHtml(label)} <span class="text-[10px] text-[#94a3b8]">(${c.level})</span>
        </a>
      `;
    }).join("");
  }

  function renderComparisonTable() {
    tableBody.innerHTML = CREATURES.map(c => {
      const ex = EXTRA[c.id] || {};
      const st = themeStyle(c.theme);
      const rk = suggestRecallSkills(c.traits).join(" / ");
      const adj = adjustCreatureForTemplate(c, "normal");
      const cname = lang === "fr" ? (ex.frName || c.name) : c.name;
      const wrParts = [];
      if (c.weaknesses && c.weaknesses !== "—") wrParts.push(`W: ${c.weaknesses}`);
      if (c.resistances && c.resistances !== "—") wrParts.push(`R: ${c.resistances}`);
      const wr = wrParts.length ? wrParts.join(" • ") : "—";

      return `
        <tr class="hover:bg-[#0d1017]/60">
          <td class="py-2.5 px-3.5 font-bold text-white"><a href="#bg-creature-${c.id}" class="hover:text-[#eab308]">${escapeHtml(cname)}</a></td>
          <td class="py-2.5 px-3.5 text-[#94a3b8]">${escapeHtml(lang === "fr" ? st.fr : c.theme)}</td>
          <td class="py-2.5 px-3.5 font-mono text-[#eab308]">Lv ${c.level}</td>
          <td class="py-2.5 px-3.5 text-sky-300 font-semibold">${escapeHtml(ex.threatRole || "—")}</td>
          <td class="py-2.5 px-3.5 font-mono text-emerald-300">AC ${escapeHtml(c.ac)} • HP ${escapeHtml(c.hp)}</td>
          <td class="py-2.5 px-3.5 text-red-300 font-semibold">${escapeHtml(ex.weakestSave || "—")}</td>
          <td class="py-2.5 px-3.5 text-xs">${escapeHtml(wr)}</td>
          <td class="py-2.5 px-3.5 text-[#94a3b8]">${escapeHtml(rk)} (DC ${adj.effDc})</td>
        </tr>
      `;
    }).join("");
  }

  function renderCreatureCard(c) {
    const ex = EXTRA[c.id] || {};
    const st = themeStyle(c.theme);
    const tpl = tplState[c.id] || "normal";
    const adj = adjustCreatureForTemplate(c, tpl);
    const rkSkills = suggestRecallSkills(c.traits).join(" / ");
    const cname = lang === "fr" ? (ex.frName || c.name) : c.name;
    const lore = lang === "fr" ? (ex.frLore || c.description) : c.description;
    const loreDeep = lang === "fr" ? (ex.frLoreDeep || "") : (ex.enLoreDeep || "");
    const tactics = lang === "fr" ? (ex.frTactics || "") : (ex.enTactics || "");
    const turnExample = lang === "fr" ? (ex.frTurnExample || "") : (ex.enTurnExample || "");
    const counterplay = lang === "fr" ? (ex.frCounterplay || "") : (ex.enCounterplay || "");
    const gmHooks = lang === "fr" ? ex.gmHooksFr : ex.gmHooksEn;
    const statNote = adj.statDelta !== 0 ? ` (${adj.statDelta > 0 ? "+2" : "-2"} atk/DC/dmg)` : "";

    const tplBtn = (mode, label) => {
      const active = tpl === mode;
      return `<button data-bg-tpl="${c.id}:${mode}" class="px-2 py-0.5 rounded text-[10px] font-bold border transition ${active ? "bg-[#d4af37] text-[#0d1017] border-[#eab308]" : "bg-[#0d1017] text-[#94a3b8] border-[#283044] hover:text-white"}">${label}</button>`;
    };

    return `
      <article id="bg-creature-${c.id}" class="scroll-mt-24 rounded-2xl bg-[#161b26] border ${st.border} p-5 sm:p-6 shadow-xl space-y-5 transition">
        <!-- Header with Emblem & Weak/Normal/Elite controls -->
        <div class="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-[#283044] pb-4">
          <div class="flex items-start gap-4 min-w-0">
            ${getMonsterIllustrationSvg(ex.motif, ex.accent)}
            <div class="space-y-1.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="font-serif text-xl sm:text-2xl font-bold text-white">${escapeHtml(cname)}</h3>
                <span class="px-2 py-0.5 rounded border ${st.badge} text-[11px] font-bold uppercase">${escapeHtml(lang === "fr" ? st.fr : c.theme)}</span>
                <span class="px-2.5 py-0.5 rounded-full bg-[#0d1017] border border-[#d4af37]/50 text-[#eab308] font-mono text-xs font-bold">Creature ${adj.effLevel}${tpl !== "normal" ? ` (${tpl.toUpperCase()})` : ""}</span>
                ${ex.threatRole ? `<span class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-sky-300 text-[11px] font-semibold">${escapeHtml(ex.threatRole)}</span>` : ""}
              </div>
              <div class="flex flex-wrap gap-1">${renderTraitBadges(c.traits)}</div>
              <div class="text-[11px] text-[#94a3b8]">
                <strong class="text-sky-300">Recall Knowledge:</strong> ${escapeHtml(rkSkills)} • <span class="font-mono text-[#eab308]">Base DC ${adj.effDc}${statNote}</span>
                ${ex.weakestSave ? ` • <strong class="text-red-300">${lang === "fr" ? "Pire JS" : "Weak Save"}:</strong> ${escapeHtml(ex.weakestSave)}` : ""}
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2 shrink-0 no-print">
            <div class="flex items-center gap-1">${tplBtn("weak", "Weak")}${tplBtn("normal", "Normal")}${tplBtn("elite", "Elite")}</div>
            <div class="flex flex-wrap gap-1.5 text-xs">
              <button data-bg-add-enc="${c.id}" class="px-2.5 py-1 rounded-lg bg-[#0d1017] border border-emerald-800/70 hover:border-emerald-400 text-emerald-300 font-semibold transition">${t("addEncLbl")}</button>
              <button data-print-article class="px-2.5 py-1 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#e6e9f0] hover:text-[#eab308] transition">${t("printLbl")}</button>
              <a href="../outils/ultimate_pathfinder_2e_encyclopedia_en.html#creature-${c.id}" class="px-2.5 py-1 rounded-lg bg-[#0d1017] border border-sky-800/60 hover:border-sky-400 text-sky-300 font-semibold transition">${t("encJumpLbl")}</a>
              <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-[#0d1017] border border-[#d4af37]/40 hover:border-[#eab308] text-[#eab308] font-semibold transition">${t("aonLbl")}</a>
            </div>
          </div>
        </div>

        <!-- Lore + Statblock Snapshot -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div class="p-4 rounded-xl bg-[#0d1017]/80 border-l-4 border-[#d4af37]/70 space-y-2">
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#d4af37]">${t("loreLbl")}</div>
            <p class="text-[#e6e9f0]/90 leading-relaxed italic">${autoLinkHtml(lore)}</p>
            ${loreDeep ? `<p class="text-[#e6e9f0]/85 leading-relaxed text-xs pt-2 border-t border-[#283044]">${autoLinkHtml(loreDeep)}</p>` : ""}
            <div class="pt-1.5 border-t border-[#283044] text-[11px] text-[#94a3b8] space-y-0.5">
              <div><strong class="text-white">Speed:</strong> ${escapeHtml(c.speed)} • <strong class="text-white">Langs:</strong> ${escapeHtml(c.langs)}</div>
              <div><strong class="text-white">Skills:</strong> ${escapeHtml(adj.effSkills)}</div>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-[#0d1017]/80 border border-[#283044] space-y-2 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-sky-300">${t("statLbl")}</span>
              <span class="font-mono text-[#eab308] text-[11px]">Perc ${escapeHtml(adj.effPerc)}</span>
            </div>
            <div class="p-2.5 rounded-lg bg-[#161b26] border border-[#283044] space-y-1">
              <div class="flex flex-wrap gap-x-4 gap-y-1">
                <span><strong class="text-sky-400">AC</strong> <strong class="font-mono text-white">${escapeHtml(adj.effAc)}</strong></span>
                <span><strong class="text-emerald-400">HP</strong> <strong class="font-mono text-white">${escapeHtml(adj.effHp)}</strong></span>
                <span><strong class="text-white">Saves</strong> <span class="font-mono">${escapeHtml(adj.effSaves)}</span></span>
              </div>
              <div class="font-mono text-[11px] text-[#94a3b8]">${escapeHtml(c.attrs)}</div>
              ${c.immunities !== "—" ? `<div><strong class="text-white">Immunities:</strong> <span class="text-[#94a3b8]">${escapeHtml(c.immunities)}</span></div>` : ""}
              <div class="flex flex-wrap gap-x-4 gap-y-1">
                ${c.weaknesses !== "—" ? `<span><strong class="text-red-400">Weaknesses:</strong> <span class="text-red-200">${escapeHtml(c.weaknesses)}</span></span>` : ""}
                ${c.resistances !== "—" ? `<span><strong class="text-amber-400">Resistances:</strong> <span class="text-amber-200">${escapeHtml(c.resistances)}</span></span>` : ""}
              </div>
            </div>
            <div class="space-y-1">${c.strikes.map(s => `<div class="pl-2.5 border-l-2 border-[#d4af37]/60">${autoLinkHtml(s)}</div>`).join("")}</div>
            <div class="space-y-1 pt-1">${c.abilities.map(a => `<div class="leading-relaxed">${autoLinkHtml(a)}</div>`).join("")}</div>
          </div>
        </div>

        <!-- 3-Action Tactics + Concrete Round + Counterplay -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <div class="p-3.5 rounded-xl bg-[#0d1017] border border-[#283044] space-y-1">
            <div class="font-bold uppercase tracking-wider text-[#eab308] text-[11px]">${t("tacticsLbl")}</div>
            <p class="text-[#e6e9f0]/95 leading-relaxed">${autoLinkHtml(tactics)}</p>
          </div>
          <div class="p-3.5 rounded-xl bg-amber-950/20 border border-amber-800/50 space-y-1">
            <div class="font-bold uppercase tracking-wider text-amber-400 text-[11px]">${t("turnExampleLbl")}</div>
            <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkHtml(turnExample)}</p>
          </div>
          <div class="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-800/50 space-y-1">
            <div class="font-bold uppercase tracking-wider text-emerald-400 text-[11px]">${t("counterplayLbl")}</div>
            <p class="text-[#e6e9f0]/90 leading-relaxed">${autoLinkHtml(counterplay)}</p>
          </div>
        </div>

        <!-- Collapsible Beginner GM Dossier -->
        <details class="gm-only bg-dossier group" ${allDossiersOpen ? "open" : ""}>
          <summary class="cursor-pointer px-4 py-2.5 rounded-xl bg-red-950/25 border border-[#d4af37]/40 hover:border-[#eab308] text-xs font-bold text-[#eab308] select-none flex items-center justify-between">
            <span>${t("gmDossierSummary")}</span>
            <span class="group-open:rotate-180 transition-transform text-xs">▼</span>
          </summary>
          <div class="mt-3 p-4 rounded-xl bg-red-950/25 border border-[#d4af37]/40 text-xs leading-relaxed space-y-3">
            ${lang === "en" && c.gmNote ? `<p class="text-[#e6e9f0]/95">${autoLinkHtml(c.gmNote)}</p>` : ""}
            ${gmHooks ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div class="p-3 rounded-lg bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold text-sky-300 text-[11px]">${t("gmIntroLbl")}</div>
                  <p class="text-[#e6e9f0]/90">${autoLinkHtml(gmHooks.intro)}</p>
                </div>
                <div class="p-3 rounded-lg bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold text-emerald-300 text-[11px]">${t("gmTacticsLbl")}</div>
                  <p class="text-[#e6e9f0]/90">${autoLinkHtml(gmHooks.tactics)}</p>
                </div>
                <div class="p-3 rounded-lg bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold text-red-300 text-[11px]">${t("gmTrapLbl")}</div>
                  <p class="text-[#e6e9f0]/90">${autoLinkHtml(gmHooks.trap)}</p>
                </div>
                <div class="p-3 rounded-lg bg-[#0d1017]/80 border border-[#283044] space-y-1">
                  <div class="font-bold text-amber-300 text-[11px]">${t("gmLootLbl")}</div>
                  <p class="text-[#e6e9f0]/90">${autoLinkHtml(gmHooks.loot)}</p>
                </div>
              </div>
            ` : ""}
          </div>
        </details>
      </article>
    `;
  }

  function renderBestiaryAtlas() {
    const q = document.getElementById("bgSearchInput").value.trim().toLowerCase();
    const tier = document.getElementById("bgTierSelect").value;
    const role = document.getElementById("bgRoleSelect").value;
    const save = document.getElementById("bgSaveSelect").value;

    const filtered = CREATURES.filter(c => {
      const ex = EXTRA[c.id] || {};
      const mTheme = activeTheme === "all" || c.theme === activeTheme;
      const mTier = tier === "all" || c.tier === tier;
      const mRole = role === "all" || ex.threatRole === role;
      const mSave = save === "all" || ex.weakestSave === save;

      const gmBlob = [
        ex.gmHooksFr ? Object.values(ex.gmHooksFr).join(" ") : "",
        ex.gmHooksEn ? Object.values(ex.gmHooksEn).join(" ") : ""
      ].join(" ");

      const blob = (
        `${c.name} ${c.enName} ${ex.frName || ""} ${c.theme} lv ${c.level} level ${c.level} ${c.traits.join(" ")} ` +
        `${c.weaknesses} ${c.resistances} ${c.immunities} ${c.description} ${ex.frLore || ""} ${ex.frLoreDeep || ""} ${ex.enLoreDeep || ""} ` +
        `${ex.frTactics || ""} ${ex.enTactics || ""} ${ex.frCounterplay || ""} ${ex.enCounterplay || ""} ${c.strikes.join(" ")} ${c.abilities.join(" ")} ${c.gmNote || ""} ${gmBlob}`
      ).toLowerCase();

      return mTheme && mTier && mRole && mSave && (!q || blob.includes(q));
    });

    countBadge.textContent = lang === "fr"
      ? `${filtered.length} créature(s) affichée(s)`
      : `${filtered.length} creature(s) displayed`;
    emptyMsg.classList.toggle("hidden", filtered.length > 0);

    container.innerHTML = filtered.map(c => renderCreatureCard(c)).join("");
  }

  // =========================================================================
  // 6. EVENTS & LANGUAGE / GM TOGGLE
  // =========================================================================
  bindButtonGroup("bgThemeFilterGroup", "bg-theme-btn", (btn) => {
    activeTheme = btn.dataset.theme;
    renderBestiaryAtlas();
  });

  ["bgSearchInput", "bgTierSelect", "bgRoleSelect", "bgSaveSelect"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("input", renderBestiaryAtlas);
    el.addEventListener("change", renderBestiaryAtlas);
  });

  document.getElementById("bgResetFiltersBtn").addEventListener("click", () => {
    document.getElementById("bgSearchInput").value = "";
    document.getElementById("bgTierSelect").value = "all";
    document.getElementById("bgRoleSelect").value = "all";
    document.getElementById("bgSaveSelect").value = "all";
    activeTheme = "all";
    const allBtn = document.querySelector('#bgThemeFilterGroup .bg-theme-btn[data-theme="all"]');
    if (allBtn) allBtn.click();
    else renderBestiaryAtlas();
  });

  document.getElementById("bgExpandAllBtn").addEventListener("click", () => {
    allDossiersOpen = true;
    document.querySelectorAll(".bg-dossier").forEach(d => { d.open = true; });
  });
  document.getElementById("bgCollapseAllBtn").addEventListener("click", () => {
    allDossiersOpen = false;
    document.querySelectorAll(".bg-dossier").forEach(d => { d.open = false; });
  });

  document.addEventListener("click", (e) => {
    const tplBtn = e.target.closest("[data-bg-tpl]");
    if (tplBtn) {
      const [cid, mode] = tplBtn.dataset.bgTpl.split(":");
      tplState[cid] = mode;
      const c = CREATURE_MAP[cid];
      const art = document.getElementById(`bg-creature-${cid}`);
      if (c && art) {
        art.outerHTML = renderCreatureCard(c);
      }
      return;
    }

    const addBtn = e.target.closest("[data-bg-add-enc]");
    if (addBtn) {
      const cid = addBtn.dataset.bgAddEnc;
      const tpl = tplState[cid] || "normal";
      const existing = encounterState.slots.find(s => s.id === cid && (s.tpl || "normal") === tpl);
      if (existing) existing.qty = Math.min(8, (existing.qty || 1) + 1);
      else encounterState.slots.push({ id: cid, tpl, qty: 1 });
      saveEncounter();
      renderEncounterBuilder();
      if (!showGm) {
        showGm = true;
        storage.setJSON(GM_KEY, true);
        applyUi();
      }
      const encSection = document.getElementById("gm-bestiaire");
      if (encSection) highlightElement(encSection, false);
      return;
    }

    const printBtn = e.target.closest("[data-print-article]");
    if (printBtn) {
      printSingleArticle(printBtn.closest("article"));
      return;
    }

    const traitEl = e.target.closest("[data-quick-trait]");
    if (traitEl) {
      const tr = TRAIT_MAP[traitEl.dataset.quickTrait];
      if (tr) {
        const fr = lang === "fr";
        const sum = fr && tr.descFr ? tr.descFr : tr.desc;
        const det = fr && tr.detailsFr ? tr.detailsFr : tr.details;
        const ex = fr && tr.exampleFr ? tr.exampleFr : tr.example;
        const bodyHtml = `
          <p class="text-white">${escapeHtml(sum)}</p>
          ${det ? `<div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] text-xs text-[#e6e9f0]/90"><strong class="text-[#d4af37]">${fr ? "Mécanique :" : "Mechanics:"}</strong> ${escapeHtml(det)}</div>` : ""}
          ${ex ? `<div class="p-3 rounded-xl bg-emerald-950/25 border border-emerald-700/50 text-xs text-emerald-200"><strong class="text-emerald-400">${fr ? "Exemple :" : "Example:"}</strong> ${escapeHtml(ex)}</div>` : ""}
        `;
        openModal({ cat: `Trait • ${tr.cat}`, title: tr.name, bodyHtml, url: tr.url });
      }
      return;
    }

    const condEl = e.target.closest("[data-quick-cond]");
    if (condEl) {
      const c = COND_MAP[condEl.dataset.quickCond];
      if (c) openModal({ cat: `Condition • ${c.cat}`, title: c.name, bodyHtml: `<p>${escapeHtml(c.desc)}</p><p class="text-xs text-[#94a3b8]"><strong>Recovery:</strong> ${escapeHtml(c.end)}</p>`, url: c.url });
      return;
    }

    const skillEl = e.target.closest("[data-quick-skill]");
    if (skillEl) {
      const s = SKILL_MAP[skillEl.dataset.quickSkill];
      if (s) openModal({ cat: `Skill (${s.attr})`, title: s.name, bodyHtml: `<p>${escapeHtml(s.combat)}</p>`, url: s.url });
    }
  });

  document.getElementById("bgQuickIndex").addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#bg-creature-"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      highlightElement(target);
    }
  });

  function applyUi() {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.body.classList.toggle("gm-hidden", !showGm);
    document.getElementById("toggleBgGmBtn").textContent = showGm ? t("gmOn") : t("gmOff");
    document.getElementById("toggleBgLangBtn").textContent = t("langLabel");
    window.PF2ECore.updateThemeButtons(window.PF2ECore.getTheme());

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const val = t(el.dataset.i18n);
      if (!val) return;
      if (el instanceof SVGElement || el.tagName === "OPTION") {
        el.textContent = val;
      } else {
        el.innerHTML = val;
      }
    });

    document.getElementById("bgSearchInput").placeholder = t("searchPlaceholder");
    renderEncounterBuilder();
    renderQuickIndex();
    renderBestiaryAtlas();
    renderComparisonTable();
  }

  document.getElementById("toggleBgGmBtn").addEventListener("click", () => {
    showGm = !showGm;
    storage.setJSON(GM_KEY, showGm);
    applyUi();
  });

  document.getElementById("toggleBgLangBtn").addEventListener("click", () => {
    lang = window.PF2ECore.setLang(lang === "fr" ? "en" : "fr", LANG_KEY);
    applyUi();
  });

  window.PF2ECore.onLangChange((newLang) => {
    if (newLang !== lang) {
      lang = newLang;
      applyUi();
    }
  });

  applyUi();
})();
