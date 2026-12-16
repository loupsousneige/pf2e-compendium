/**
 * Pathfinder 2e Remaster Character Builder Engine (Pathbuilder-inspired)
 * Detailed transparent math breakdown for every statistic (Levels 1-20).
 * 100% offline & standalone-compatible (reads PF2E_DATA.ANCESTRIES_DICT, BACKGROUNDS_DICT, BUILDER_DATA).
 */
(function (global) {
  "use strict";

  const core = global.PF2ECore;
  const esc = core ? core.escapeHtml : (s) => String(s ?? "");

  const STORAGE_KEY = "pf2e-builder-roster-v1";
  const ACTIVE_KEY = "pf2e-builder-active-v1";
  const GUIDE_KEY = "pf2e-builder-guide-v1";

  // Pedagogical section explanations & official PF2e Remaster rules (bilingual FR / EN)
  const SECTION_GUIDES = {
    abc: {
      titleFr: "Étape 1 — Les 3 piliers A-B-C (Ascendance, Historique, Classe)",
      titleEn: "Step 1 — The A-B-C Pillars (Ancestry, Background, Class)",
      goalFr: "Tu poses ici l'identité mécanique et narrative de ton personnage. Ces 3 choix déterminent automatiquement tes PV de base, ta Vitesse, ta Vision, tes compétences de départ, ton Attribut Clé et toutes tes maîtrises TEML du niveau 1 au 20.",
      goalEn: "Here you set your character's mechanical and narrative foundation. These 3 choices automatically determine starting HP, Speed, Vision, starting skills, Key Attribute, and all TEML proficiencies from Level 1 to 20.",
      rulesFr: [
        "<strong>A — Ascendance &amp; Héritage :</strong> donne tes <strong>PV fixes d'ascendance</strong> (6, 8 ou 10, ajoutés une seule fois), ta Taille, ta Vitesse, tes Langues et tes 1res améliorations d'attribut. Au niveau 1, tu choisis soit un <em>Héritage d'ascendance</em>, soit un <em>Héritage polyvalent</em> (applicable à presque toute ascendance, ex. Néphilim ou Sang-de-Dragon).",
        "<strong>B — Historique :</strong> reflète ta vie avant l'aventure. Il accorde en standard <strong>2 améliorations d'attribut</strong> (1 au choix parmi 2 + 1 libre), <strong>1 Compétence entraînée + 1 Connaissance (Lore)</strong> et <strong>1 Don de compétence</strong> (les historiques Rares remplacent parfois le don par une capacité unique).",
        "<strong>C — Classe :</strong> cœur du personnage. Définit tes <strong>PV par niveau</strong> (6, 8, 10 ou 12 + CON), ton <strong>Attribut Clé (+1)</strong>, ton DD de classe, tes maîtrises d'armes/armures/sauvegardes et ta magie éventuelle."
      ],
      rulesEn: [
        "<strong>A — Ancestry &amp; Heritage:</strong> grants flat starting <strong>Ancestry HP</strong> (6, 8, or 10—added once at Lv 1), Size, Speed, Languages, and initial attribute boosts. At Lv 1 pick either an <em>Ancestry Heritage</em> or a <em>Versatile Heritage</em> (works on nearly any ancestry, e.g., Nephilim or Dragonblood).",
        "<strong>B — Background:</strong> represents your pre-adventuring life. Standard formula: <strong>2 attribute boosts</strong> (1 from 2 listed + 1 Free), <strong>1 Trained skill + 1 Lore</strong>, and <strong>1 Skill Feat</strong> (Rare backgrounds often swap the feat for a unique ability).",
        "<strong>C — Class:</strong> the mechanical engine. Sets your <strong>HP per level</strong> (6/8/10/12 + CON), <strong>Key Attribute (+1)</strong>, Class DC, weapon/armor/save proficiencies, and spellcasting progression."
      ]
    },
    attrs: {
      titleFr: "Étape 2 — Calculer ses 6 Attributs (Règles PF2e Remaster)",
      titleEn: "Step 2 — Building Your 6 Attributes (PF2e Remaster Rules)",
      goalFr: "Tu répartis tes améliorations d'attributs étape par étape. En PF2e Remaster, tous les attributs démarrent à <strong>+0</strong> et on manipule directement les <strong>modificateurs</strong> (plus besoin de scores 10–18 !). Vise <strong>+4</strong> dans ton Attribut Clé dès le niveau 1.",
      goalEn: "Assign your attribute boosts step by step. In PF2e Remaster, all attributes start at <strong>+0</strong> and use <strong>modifiers directly</strong> (no more 10–18 scores!). Aim for <strong>+4</strong> in your Key Attribute at Level 1.",
      rulesFr: [
        "<strong>Méthode officielle en 4 étapes (Niveau 1) :</strong> (1) Ascendance, (2) Historique, (3) Attribut Clé de Classe, (4) <strong>4 améliorations libres distinctes</strong> → total exact de <strong>9 améliorations</strong> (plafonné à <strong>+4</strong> max au niv. 1).",
        "<strong>Zéro doublon par étape :</strong> tu ne peux jamais mettre deux améliorations sur le même attribut dans une même ligne (ex. tes 4 choix libres du niveau 1 doivent viser 4 attributs différents).",
        "<strong>Améliorations alternatives (Remaster) :</strong> en cochant « Ascendance Alt. (2 Libres) », n'importe quelle ascendance peut remplacer ses bonus et son défaut par 2 améliorations libres sans défaut.",
        "<strong>Demi-améliorations (Niveaux 5, 10, 15, 20) :</strong> sous +4, chaque boost donne <strong>+1</strong>. À partir de <strong>+4</strong>, il faut <strong>2 boosts</strong> pour monter de +1 (le 1er donne une demi-amélioration <code>½</code>, le 2e complète à <code>+5</code> !)."
      ],
      rulesEn: [
        "<strong>Official 4-Step Method (Level 1):</strong> (1) Ancestry, (2) Background, (3) Class Key Attribute, (4) <strong>4 distinct Free boosts</strong> → exactly <strong>9 boosts</strong> total (capped at <strong>+4</strong> max at Lv 1).",
        "<strong>No duplicates within one step:</strong> you can never boost the same attribute twice inside the same step (e.g., your 4 Lv 1 Free boosts must go to 4 different attributes).",
        "<strong>Alternative Ancestry Boosts (Remaster):</strong> toggling “Alt Ancestry (2 Free)” lets any ancestry replace its standard boosts &amp; flaw with two Free boosts and no flaw.",
        "<strong>Partial Boosts (Levels 5, 10, 15, 20):</strong> below +4, 1 boost = <strong>+1</strong>. At <strong>+4 or higher</strong>, it takes <strong>2 boosts</strong> to gain +1 (1st boost gives a partial <code>½</code>, 2nd finishes it to <code>+5</code>!)."
      ]
    },
    skills: {
      titleFr: "Étape 3 — Compétences & Échelle de Maîtrise TEML",
      titleEn: "Step 3 — Skills & The TEML Proficiency Ladder",
      goalFr: "Tu choisis les compétences dans lesquelles ton personnage est entraîné au niveau 1, puis tu dépenses tes <strong>augmentations de compétence</strong> (Expert, Maître, Légendaire) accordées par ton niveau.",
      goalEn: "Pick your starting Trained skills at Level 1, then spend your level-based <strong>Skill Increases</strong> (Expert, Master, Legendary) as your character advances.",
      rulesFr: [
        "<strong>Formule universelle :</strong> <code>Modificateur d'Attribut + Maîtrise TEML + Bonus d'Objet − Malus d'Armure</code> (le malus d'armure ne s'applique qu'aux compétences FOR/DEX si ta FOR est sous le seuil requis).",
        "<strong>Valeurs TEML :</strong> <strong>U</strong> (Non entraîné) = <code>+0</code> • <strong>T</strong> (Entraîné) = <code>Niv + 2</code> • <strong>E</strong> (Expert) = <code>Niv + 4</code> • <strong>M</strong> (Maître) = <code>Niv + 6</code> • <strong>L</strong> (Légendaire) = <code>Niv + 8</code>. <em>(En mode Maîtrise sans Niveau, on retire +Niv.)</em>",
        "<strong>Paliers de niveau légaux :</strong> <strong>Expert</strong> dès le niv. 3 (ou niv. 1 via certains dons), <strong>Maître</strong> dès le <strong>niv. 7</strong>, <strong>Légendaire</strong> dès le <strong>niv. 15</strong>.",
        "<strong>Cadence des augmentations :</strong> 1 augmentation aux niveaux impairs (<strong>3, 5, 7, 9...</strong>), ou <strong>à chaque niveau dès le niv. 2</strong> pour le <strong>Roublard</strong> et l'<strong>Enquêteur</strong> ! Chaque +1 en INT ajoute aussi +1 compétence Entraînée."
      ],
      rulesEn: [
        "<strong>Universal Formula:</strong> <code>Attribute Mod + TEML Proficiency + Item Bonus − Armor Check Penalty</code> (armor penalty only applies to STR/DEX skills when STR is below the armor's Strength threshold).",
        "<strong>TEML Values:</strong> <strong>U</strong> (Untrained) = <code>+0</code> • <strong>T</strong> (Trained) = <code>Lv + 2</code> • <strong>E</strong> (Expert) = <code>Lv + 4</code> • <strong>M</strong> (Master) = <code>Lv + 6</code> • <strong>L</strong> (Legendary) = <code>Lv + 8</code>. <em>(Proficiency Without Level omits +Lv.)</em>",
        "<strong>Legal Level Caps:</strong> <strong>Expert</strong> from Lv 3 (or Lv 1 via special features), <strong>Master</strong> from <strong>Lv 7</strong>, <strong>Legendary</strong> from <strong>Lv 15</strong>.",
        "<strong>Increase Cadence:</strong> 1 increase at odd levels (<strong>3, 5, 7, 9...</strong>), or <strong>every level from Lv 2</strong> for <strong>Rogue</strong> and <strong>Investigator</strong>! Each +1 permanent INT also grants +1 Trained skill."
      ]
    },
    gear: {
      titleFr: "Étape 4 — Armure, Bouclier, Armes, Runes & Encombrement",
      titleEn: "Step 4 — Armor, Shield, Weapons, Runes & Bulk",
      goalFr: "Tu équipes ton armure, ton bouclier, tes armes et tes <strong>runes fondamentales</strong> pour calculer ta CA exacte, tes jets d'attaque (avec PAM/MAP), tes dégâts, ta Vitesse et ton Encombrement.",
      goalEn: "Equip your armor, shield, weapons, and <strong>fundamental runes</strong> to compute exact AC, Strike bonuses (with MAP), damage dice, Speed, and Bulk limits.",
      rulesFr: [
        "<strong>Classe d'Armure (CA) :</strong> <code>10 + min(DEX, Cap DEX armure) + Maîtrise armure + Armure + Rune Puissance (+1/+2/+3) [+ Bouclier levé]</code>. Vise généralement un total <code>Armure + Cap DEX = 5</code> (6 en Harnois).",
        "<strong>Seuil de FOR &amp; Bouclier :</strong> atteindre la FOR requise de l'armure annule son malus de test et réduit sa pénalité de Vitesse de 5 ft. Un bouclier n'ajoute sa CA (+1/+2) que si tu utilises <strong>Lever le bouclier [1]</strong> !",
        "<strong>Frappes, PAM/MAP &amp; Dégâts :</strong> Mêlée = FOR (ou DEX si <em>Finesse</em>) ; Distance = DEX. Le <strong>Malus d'Attaques Multiples</strong> est <code>0 / −5 / −10</code> (ou <code>0 / −4 / −8</code> si arme <em>Agile</em>). Les <strong>Runes de Frappe (Striking)</strong> montent les dés à 2d/3d/4d et la <strong>Spécialisation d'arme</strong> ajoute +2/+3/+4 (puis +4/+6/+8).",
        "<strong>Runes &amp; Encombrement :</strong> Puissance d'arme (+1 niv. 2, +2 niv. 10, +3 niv. 16) • Frappe (niv. 4/12/19) • Armure (+1 niv. 5, +2 niv. 11, +3 niv. 18) • Résiliente (+1/+2/+3 sauvegardes niv. 8/14/20). Encombré au-delà de <code>5 + FOR</code> (<strong>Maladroit 1</strong> &amp; −10 ft Vitesse), max <code>10 + FOR</code>."
      ],
      rulesEn: [
        "<strong>Armor Class (AC):</strong> <code>10 + min(DEX, Armor Dex Cap) + Armor Prof + Armor Bonus + Potency Rune (+1/+2/+3) [+ Raised Shield]</code>. Standard target is <code>Armor + Dex Cap = 5</code> (6 in Full Plate).",
        "<strong>Strength Threshold &amp; Shields:</strong> meeting armor Strength removes the check penalty and cuts Speed penalty by 5 ft. A shield only adds its AC (+1/+2) when you spend <strong>Raise a Shield [1]</strong>!",
        "<strong>Strikes, MAP &amp; Damage:</strong> Melee uses STR (or DEX if <em>Finesse</em>); Ranged uses DEX. <strong>Multiple Attack Penalty</strong> is <code>0 / −5 / −10</code> (or <code>0 / −4 / −8</code> if <em>Agile</em>). <strong>Striking runes</strong> raise weapon dice to 2d/3d/4d and <strong>Weapon Specialization</strong> adds +2/+3/+4 (or +4/+6/+8 Greater).",
        "<strong>Fundamental Runes &amp; Bulk:</strong> Weapon Potency (Lv 2/10/16) • Striking (Lv 4/12/19) • Armor Potency (Lv 5/11/18) • Resilient (+1/+2/+3 saves Lv 8/14/20). Encumbered above <code>5 + STR</code> (<strong>Clumsy 1</strong> &amp; −10 ft Speed), max <code>10 + STR</code>."
      ]
    },
    feats: {
      titleFr: "Étape 5 — Progression des Dons & Magie",
      titleEn: "Step 5 — Feat Progression & Spellcasting",
      goalFr: "Tu visualises tous les emplacements de dons débloqués jusqu'à ton niveau (pour y noter tes choix) ainsi que tes statistiques d'incantation, Points de Focalisation et emplacements de sorts par jour.",
      goalEn: "Track every feat slot unlocked up to your current level (and jot down your picks), plus your Spell Attack, Spell DC, Focus Points, and daily spell slots.",
      rulesFr: [
        "<strong>5 familles de dons séparées :</strong> <strong>Ascendance</strong> (niv. 1, 5, 9, 13, 17), <strong>Classe</strong> (niv. 1 pour la plupart des martiaux + niveaux pairs 2, 4, 6...), <strong>Compétence</strong> (niveaux pairs, ou chaque niveau dès 2 pour Roublard/Enquêteur), <strong>Général</strong> (niv. 3, 7, 11, 15, 19), et <strong>Archétype Libre</strong> (niveaux pairs si l'option est active).",
        "<strong>Attaque &amp; DD de Sort :</strong> <code>Attaque = Attribut d'incantation + Maîtrise Sorts</code> ; <code>DD = 10 + Attaque</code>. En PF2e Remaster, tous les lanceurs progressent sur une maîtrise de sort unifiée (T → E niv. 7 → M niv. 15 → L niv. 19 pour les lanceurs complets).",
        "<strong>Tours de magie &amp; Focalisation :</strong> les Tours de magie (illimités) et Sorts focalisés s'intensifient automatiquement au rang <code>⌈Niveau / 2⌉</code>. En Remaster, tu peux Refocaliser 10 min plusieurs fois de suite pour récupérer tous tes Points de Focalisation (max 3)."
      ],
      rulesEn: [
        "<strong>5 Separate Feat Tracks:</strong> <strong>Ancestry</strong> (Lv 1, 5, 9, 13, 17), <strong>Class</strong> (Lv 1 for most martials + even levels 2, 4, 6...), <strong>Skill</strong> (even levels, or every level from 2 for Rogue/Investigator), <strong>General</strong> (Lv 3, 7, 11, 15, 19), plus <strong>Free Archetype</strong> (even levels when enabled).",
        "<strong>Spell Attack &amp; DC:</strong> <code>Attack = Spellcasting Attribute + Spell Prof</code>; <code>DC = 10 + Attack</code>. Full casters scale T → E (Lv 7) → M (Lv 15) → L (Lv 19).",
        "<strong>Cantrips &amp; Focus Points:</strong> Cantrips and Focus Spells auto-heighten to rank <code>⌈Level / 2⌉</code>. In Remaster, you can Refocus (10 min) repeatedly between fights up to your Focus Pool max (3)."
      ]
    },
    sheet: {
      titleFr: "Étape 6 — Fiche Complète & Vérification des Formules",
      titleEn: "Step 6 — Full Character Sheet & Formula Audit",
      goalFr: "Tu retrouves ici l'ensemble de ton personnage sur une vue prête à imprimer, avec le détail mathématique exact de chaque statistique pour comprendre d'où vient chaque bonus à table.",
      goalEn: "Review your complete character in a print-ready view showing the exact math behind every single number so you always know where every bonus comes from at the table.",
      rulesFr: [
        "<strong>Règle d'or ±10 (4 Degrés de Succès) :</strong> <code>Total ≥ DD + 10</code> = <strong>Succès critique</strong> • <code>≥ DD</code> = <strong>Succès</strong> • <code>&lt; DD</code> = <strong>Échec</strong> • <code>≤ DD − 10</code> = <strong>Échec critique</strong>. Un 20 naturel améliore le résultat d'un cran ; un 1 naturel le dégrade d'un cran.",
        "<strong>Économie des 3 Actions :</strong> à chaque tour tu disposes de <strong>3 Actions [1]</strong> + <strong>1 Réaction [R]</strong> (à utiliser en attaque, déplacement, sort, Manœuvre, Lever le bouclier, Aider ou Souvenir/Recall Knowledge).",
        "<strong>Sauvegarde &amp; Partage :</strong> ton personnage est enregistré automatiquement sur cet appareil ; utilise <strong>⬇ JSON</strong> pour le sauvegarder en fichier ou l'envoyer à ton MJ."
      ],
      rulesEn: [
        "<strong>The Golden ±10 Rule (4 Degrees of Success):</strong> <code>Total ≥ DC + 10</code> = <strong>Critical Success</strong> • <code>≥ DC</code> = <strong>Success</strong> • <code>&lt; DC</code> = <strong>Failure</strong> • <code>≤ DC − 10</code> = <strong>Critical Failure</strong>. A natural 20 steps up one degree; a natural 1 steps down one degree.",
        "<strong>3-Action Economy:</strong> each turn you get <strong>3 Actions [1]</strong> + <strong>1 Reaction [R]</strong> to mix Strikes, Strides, Spells, Maneuvers, Raise a Shield, Aid, or Recall Knowledge.",
        "<strong>Save &amp; Share:</strong> your character saves automatically to this device; click <strong>⬇ JSON</strong> to back it up or share it with your GM."
      ]
    }
  };

  const ATTRS = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];
  const ATTR_FR = { STR: "FOR", DEX: "DEX", CON: "CON", INT: "INT", WIS: "SAG", CHA: "CHA" };
  const ATTR_FULL_FR = { STR: "Force", DEX: "Dextérité", CON: "Constitution", INT: "Intelligence", WIS: "Sagesse", CHA: "Charisme" };
  const ATTR_FULL_EN = { STR: "Strength", DEX: "Dexterity", CON: "Constitution", INT: "Intelligence", WIS: "Wisdom", CHA: "Charisma" };

  const SKILLS = [
    { id: "Acrobatics", fr: "Acrobaties", attr: "DEX", armorPen: true },
    { id: "Arcana", fr: "Arcanes", attr: "INT", armorPen: false },
    { id: "Athletics", fr: "Athlétisme", attr: "STR", armorPen: true },
    { id: "Crafting", fr: "Artisanat", attr: "INT", armorPen: false },
    { id: "Deception", fr: "Duperie", attr: "CHA", armorPen: false },
    { id: "Diplomacy", fr: "Diplomatie", attr: "CHA", armorPen: false },
    { id: "Intimidation", fr: "Intimidation", attr: "CHA", armorPen: false },
    { id: "Medicine", fr: "Médecine", attr: "WIS", armorPen: false },
    { id: "Nature", fr: "Nature", attr: "WIS", armorPen: false },
    { id: "Occultism", fr: "Occultisme", attr: "INT", armorPen: false },
    { id: "Performance", fr: "Représentation", attr: "CHA", armorPen: false },
    { id: "Religion", fr: "Religion", attr: "WIS", armorPen: false },
    { id: "Society", fr: "Société", attr: "INT", armorPen: false },
    { id: "Stealth", fr: "Discrétion", attr: "DEX", armorPen: true },
    { id: "Survival", fr: "Survie", attr: "WIS", armorPen: false },
    { id: "Thievery", fr: "Larcin", attr: "DEX", armorPen: true }
  ];

  const RANK_ORDER = { U: 0, T: 1, E: 2, M: 3, L: 4 };
  const RANK_BONUS = { U: 0, T: 2, E: 4, M: 6, L: 8 };
  const RANK_LABEL_FR = { U: "Non entraîné (U)", T: "Entraîné (T)", E: "Expert (E)", M: "Maître (M)", L: "Légendaire (L)" };
  const RANK_LABEL_EN = { U: "Untrained (U)", T: "Trained (T)", E: "Expert (E)", M: "Master (M)", L: "Legendary (L)" };
  const RANK_BADGE = {
    U: "bg-[#0d1017] text-[#94a3b8] border-[#283044]",
    T: "bg-sky-950/60 text-sky-300 border-sky-700/60",
    E: "bg-emerald-950/60 text-emerald-300 border-emerald-700/60",
    M: "bg-purple-950/60 text-purple-300 border-purple-700/60",
    L: "bg-amber-950/60 text-amber-300 border-amber-600/70"
  };

  function sign(n) {
    const v = Number(n) || 0;
    return v >= 0 ? `+${v}` : String(v);
  }

  function rankAt(milestones, level) {
    let r = "U";
    if (!Array.isArray(milestones)) return r;
    for (const [lv, rk] of milestones) {
      if (lv <= level) r = rk;
    }
    return r;
  }

  function profBonus(rank, level, pwl) {
    if (rank === "U") return 0;
    return RANK_BONUS[rank] + (pwl ? 0 : level);
  }

  function profFormula(rank, level, pwl, isEn) {
    if (rank === "U") return isEn ? "U (0)" : "U (0)";
    const base = RANK_BONUS[rank];
    if (pwl) return `${rank} (+${base}, PwL)`;
    return `${rank} (+${base} + ${isEn ? "Lv" : "Niv"} ${level} = +${base + level})`;
  }

  function createDefaultBuild(name) {
    return {
      id: "char-" + Date.now() + "-" + Math.floor(Math.random() * 9999),
      name: name || "Nouveau Héros",
      level: 1,
      ancestryId: "human",
      heritageMode: "standard", // "standard" | "versatile"
      heritageName: "",
      versatileId: "vh-aiuvarin",
      backgroundId: "warrior",
      classId: "fighter",
      keyAttr: "STR",
      altAncestryBoosts: false,
      freeArchetype: false,
      profWithoutLevel: false,
      // Attribute boost choices
      boosts: {
        ancFree: ["STR", "CON"],   // for Human/Orc or alt 2-free; for standard 1-free, only index 0 used
        bgChoice: "STR",
        bgFree: "CON",
        lv1: ["STR", "DEX", "CON", "WIS"],
        lv5: ["STR", "DEX", "CON", "WIS"],
        lv10: ["STR", "DEX", "CON", "WIS"],
        lv15: ["STR", "DEX", "CON", "WIS"],
        lv20: ["STR", "DEX", "CON", "WIS"]
      },
      // Skills: user-selected rank overrides & item bonuses
      skillRanks: {},
      skillItemBonus: {},
      extraLore: "",
      // Equipment
      armorId: "breastplate",
      armorPotency: 0,
      armorResilient: 0,
      shieldId: "steel-shield",
      shieldRaised: false,
      weapons: [
        { weaponId: "longsword", potency: 0, striking: 1, twoHand: false },
        { weaponId: "shortbow", potency: 0, striking: 1, twoHand: false }
      ],
      extraBulk: 1,
      // General feat checkboxes that affect math directly
      featToughness: false,
      featFleet: false,
      featCannyAcumen: "none", // "none" | "perception" | "fort" | "ref" | "will"
      // Free-form feat notes by slot key (e.g. "anc-1", "cls-2", "sk-2", "gen-3", "fa-2")
      featNotes: {}
    };
  }

  /**
   * Core Pure Calculation Engine — computes every single stat & detailed breakdown formula.
   * Exposed as window.PF2EBuilder.computeStats(state, datasets, isEn) for easy automated testing!
   */
  function computeStats(state, datasets, isEn) {
    const ancList = datasets.ancestries || [];
    const vhList = datasets.versatileHeritages || [];
    const bgList = datasets.backgrounds || [];
    const clsList = datasets.classes || [];
    const armorList = datasets.armors || [];
    const shieldList = datasets.shields || [];
    const weaponList = datasets.weapons || [];

    const anc = ancList.find((a) => a.id === state.ancestryId) || ancList[0];
    const vh = state.heritageMode === "versatile" ? (vhList.find((v) => v.id === state.versatileId) || vhList[0]) : null;
    const bg = bgList.find((b) => b.id === state.backgroundId) || bgList[0];
    const cls = clsList.find((c) => c.id === state.classId) || clsList[0];
    const armor = armorList.find((a) => a.id === state.armorId) || armorList[0];
    const shield = shieldList.find((s) => s.id === state.shieldId) || shieldList[0];

    const level = Math.max(1, Math.min(20, parseInt(state.level, 10) || 1));
    const pwl = !!state.profWithoutLevel;
    const keyAttr = cls.keyAttrs.includes(state.keyAttr) ? state.keyAttr : cls.keyAttrs[0];

    // 1. ATTRIBUTES (Exact PF2e Remaster 4-step Lv1 + Lv5/10/15/20 with half-boost rule at +4!)
    const rawSteps = { STR: [], DEX: [], CON: [], INT: [], WIS: [], CHA: [] };
    const warnings = [];

    // Step A: Ancestry
    let ancFixed = [];
    let ancFreeCount = 0;
    let ancFlaw = null;
    if (state.altAncestryBoosts) {
      ancFreeCount = 2;
    } else {
      ancFixed = (anc.boosts || []).filter((x) => x !== "FREE");
      ancFreeCount = (anc.boosts || []).filter((x) => x === "FREE").length;
      ancFlaw = anc.flaw || null;
    }
    const ancUsed = new Set();
    ancFixed.forEach((a) => {
      if (ATTRS.includes(a)) {
        rawSteps[a].push({ src: isEn ? "Ancestry" : "Ascendance", delta: 1 });
        ancUsed.add(a);
      }
    });
    if (ancFlaw && ATTRS.includes(ancFlaw)) {
      rawSteps[ancFlaw].push({ src: isEn ? "Ancestry Flaw" : "Défaut Asc.", delta: -1 });
    }
    const ancFreeChosen = (state.boosts.ancFree || []).slice(0, ancFreeCount);
    const ancFreeSeen = new Set();
    ancFreeChosen.forEach((a) => {
      if (!ATTRS.includes(a)) return;
      if (ancUsed.has(a) || ancFreeSeen.has(a)) {
        warnings.push(isEn ? `Ancestry: duplicate boost on ${a}` : `Ascendance : doublon sur ${ATTR_FR[a]}`);
      } else {
        rawSteps[a].push({ src: isEn ? "Ancestry (Free)" : "Ascendance (Libre)", delta: 1 });
        ancFreeSeen.add(a);
      }
    });
    if (ancFreeSeen.size < ancFreeCount) {
      warnings.push(isEn ? `Ancestry: select ${ancFreeCount} free boost(s)` : `Ascendance : choisis ${ancFreeCount} amélioration(s) libre(s)`);
    }

    // Step B: Background
    const bgAllowed = (bg.boosts || []).filter((x) => ATTRS.includes(x));
    const isSingleBoostBg = ["Feral Child", "Song of the Deep", "Seer of the Dead"].includes(bg.name);
    const bgChoice = bgAllowed.length
      ? (bgAllowed.includes(state.boosts.bgChoice) ? state.boosts.bgChoice : bgAllowed[0])
      : (ATTRS.includes(state.boosts.bgChoice) ? state.boosts.bgChoice : keyAttr);
    if (ATTRS.includes(bgChoice)) {
      rawSteps[bgChoice].push({ src: isEn ? "Background" : "Historique", delta: 1 });
    }
    if (!isSingleBoostBg) {
      const bgFree = ATTRS.includes(state.boosts.bgFree) ? state.boosts.bgFree : null;
      if (!bgFree || bgFree === bgChoice) {
        warnings.push(isEn ? "Background: Free boost must differ from the 1st Background boost" : "Historique : l'amélioration Libre doit être différente du 1er choix d'historique");
      } else {
        rawSteps[bgFree].push({ src: isEn ? "Background (Free)" : "Historique (Libre)", delta: 1 });
      }
    }

    // Step C: Class Key Attribute
    rawSteps[keyAttr].push({ src: isEn ? "Class (Key)" : "Classe (Clé)", delta: 1 });

    // Step D: Level 1 (4 Free Boosts)
    const lv1Set = new Set((state.boosts.lv1 || []).filter((a) => ATTRS.includes(a)));
    if (lv1Set.size !== 4) {
      warnings.push(isEn ? `Level 1: select exactly 4 distinct free boosts (${lv1Set.size}/4)` : `Niveau 1 : sélectionne exactement 4 améliorations libres distinctes (${lv1Set.size}/4)`);
    }
    lv1Set.forEach((a) => rawSteps[a].push({ src: isEn ? "Lv 1 Free" : "Niv. 1 Libre", delta: 1 }));

    // Higher-level boosts (Lv 5, 10, 15, 20)
    const highMilestones = [5, 10, 15, 20].filter((m) => level >= m);
    highMilestones.forEach((m) => {
      const key = "lv" + m;
      const set = new Set((state.boosts[key] || []).filter((a) => ATTRS.includes(a)));
      if (set.size !== 4) {
        warnings.push(isEn ? `Level ${m}: select exactly 4 distinct boosts (${set.size}/4)` : `Niveau ${m} : sélectionne exactement 4 améliorations distinctes (${set.size}/4)`);
      }
      set.forEach((a) => rawSteps[a].push({ src: isEn ? `Lv ${m}` : `Niv. ${m}`, delta: 1 }));
    });

    // Apply PF2e Remaster boost math: below +4 each boost = +1; at +4 or higher, 1st boost = partial (+0.5), 2nd = +1!
    const attrMods = {};
    const attrPartial = {};
    const attrBreakdowns = {};
    ATTRS.forEach((a) => {
      let val = 0;
      let partial = false;
      const parts = [];
      for (const st of rawSteps[a]) {
        if (st.delta < 0) {
          val -= 1;
          parts.push(`${st.src} (−1)`);
        } else {
          if (val >= 4) {
            if (partial) {
              val += 1;
              partial = false;
              parts.push(`${st.src} (+1, ½→+1)`);
            } else {
              partial = true;
              parts.push(`${st.src} (½)`);
            }
          } else {
            val += 1;
            parts.push(`${st.src} (+1)`);
          }
        }
      }
      attrMods[a] = val;
      attrPartial[a] = partial;
      attrBreakdowns[a] = parts.length
        ? parts.join(" + ").replace(/\+ ([^+]*−1\))/, "− $1")
        : (isEn ? "Base 0" : "Base 0");
    });

    // 2. HIT POINTS
    const ancHp = typeof anc.hp === "number" ? anc.hp : 8;
    const clsHp = cls.hp || 8;
    const perLv = Math.max(1, clsHp + attrMods.CON);
    const toughBonus = state.featToughness ? level : 0;
    const hpTotal = ancHp + perLv * level + toughBonus;
    const hpParts = [
      `${isEn ? "Ancestry" : "Ascendance"} (${ancHp})`,
      `(${isEn ? "Class" : "Classe"} ${clsHp} + ${isEn ? "CON" : "CON"} ${sign(attrMods.CON)}) × ${isEn ? "Lv" : "Niv"} ${level} = ${perLv * level}`
    ];
    if (toughBonus) hpParts.push(`${isEn ? "Toughness" : "Robustesse"} (+${toughBonus})`);
    const hpFormula = hpParts.join(" + ");

    // 3. BULK & ENCUMBERED (PF2e Remaster: Encumbered above 5+STR imposes Clumsy 1 AND -10 ft Speed)
    const weaponBulk = (state.weapons || []).reduce((acc, w) => {
      const wd = weaponList.find((x) => x.id === w.weaponId);
      return acc + (wd ? (wd.bulk || 0) : 0);
    }, 0);
    const totalBulk = Math.round(((armor.bulk || 0) + (shield.bulk || 0) + weaponBulk + (Number(state.extraBulk) || 0)) * 10) / 10;
    const bulkEncumbered = 5 + attrMods.STR;
    const bulkMax = 10 + attrMods.STR;
    const isEncumbered = totalBulk > bulkEncumbered;
    const encClumsyPen = isEncumbered ? -1 : 0;
    const encSpdPen = isEncumbered ? -10 : 0;

    // 4. ARMOR CLASS & ARMOR PENALTIES
    const armorCat = armor.category || "unarmored";
    const armorProfRank = rankAt(cls.prof[armorCat], level);
    const armorProfVal = profBonus(armorProfRank, level, pwl);
    const armorPotency = parseInt(state.armorPotency, 10) || 0;
    const armorResilient = parseInt(state.armorResilient, 10) || 0;
    const dexCap = armor.dexCap !== undefined ? armor.dexCap : 99;
    const dexApplied = Math.min(attrMods.DEX, dexCap);
    const shieldAc = (state.shieldRaised && shield.ac) ? shield.ac : 0;
    const acTotal = 10 + dexApplied + armorProfVal + (armor.ac || 0) + armorPotency + shieldAc + encClumsyPen;

    const strMet = armor.strReq <= -90 || attrMods.STR >= armor.strReq;
    const checkPenApplied = (!strMet && armor.checkPen) ? armor.checkPen : 0;
    // PF2e Rule: meeting Str reduces Speed penalty by 5 ft (to minimum 0)
    const armorSpdPen = armor.speedPen ? (strMet ? Math.min(0, armor.speedPen + 5) : armor.speedPen) : 0;
    const totalSpdPen = armorSpdPen + (shield.speedPen || 0);

    if (armorProfRank === "U" && armorCat !== "unarmored") {
      warnings.push(isEn
        ? `Untrained in ${armorCat} armor (${armor.name}): 0 proficiency bonus to AC!`
        : `Non entraîné en armure (${armor.nameFr}) : bonus de maîtrise +0 à la CA !`);
    }
    if (!strMet) {
      warnings.push(isEn
        ? `Armor Strength req (+${armor.strReq}) not met (STR ${sign(attrMods.STR)}): Check penalty ${checkPenApplied} on STR/DEX skills & full Speed penalty (${armor.speedPen} ft).`
        : `FOR insuffisante pour ${armor.nameFr} (requis +${armor.strReq}, actuel ${sign(attrMods.STR)}) : malus ${checkPenApplied} aux compétences FOR/DEX et pénalité de Vitesse complète (${armor.speedPen} ft).`);
    }
    if (isEncumbered) {
      warnings.push(isEn
        ? `Encumbered (${totalBulk}/${bulkEncumbered} Bulk): Clumsy 1 (−1 AC, Reflex, DEX checks/attacks) and −10 ft Speed.`
        : `Encombré (${totalBulk}/${bulkEncumbered} Encombrement) : Maladroit 1 (−1 CA, Réflexes, tests/attaques DEX) et −10 ft Vitesse.`);
    }

    const acParts = [
      "Base 10",
      `${isEn ? "DEX" : "DEX"} ${sign(dexApplied)}${dexCap < 99 && attrMods.DEX > dexCap ? ` (${isEn ? "capped at" : "plafonné à"} +${dexCap})` : ""}`,
      `${isEn ? "Prof" : "Maîtrise"} ${profFormula(armorProfRank, level, pwl, isEn)}`,
      `${isEn ? "Armor" : "Armure"} (+${armor.ac || 0})`
    ];
    if (armorPotency) acParts.push(`${isEn ? "Potency Rune" : "Rune Puissance"} (+${armorPotency})`);
    if (shieldAc) acParts.push(`${isEn ? "Shield Raised" : "Bouclier levé"} (+${shieldAc})`);
    if (encClumsyPen) acParts.push(`${isEn ? "Encumbered / Clumsy 1" : "Encombré / Maladroit 1"} (−1)`);
    const acFormula = acParts.join(" + ");

    // 4b. SPEED
    const baseSpeed = anc.speedLand || 25;
    const fleetBonus = state.featFleet ? 5 : 0;
    const speedFinal = Math.max(5, baseSpeed + totalSpdPen + fleetBonus + encSpdPen);
    const speedMeters = String(Math.round(speedFinal * 0.3 * 10) / 10).replace(".", ",");
    const speedParts = [`${isEn ? "Ancestry" : "Ascendance"} (${baseSpeed} ft)`];
    if (totalSpdPen) speedParts.push(`${isEn ? "Armor/Shield" : "Armure/Bouclier"} (${totalSpdPen} ft)`);
    if (fleetBonus) speedParts.push(`${isEn ? "Fleet" : "Vélocité"} (+5 ft)`);
    if (encSpdPen) speedParts.push(`${isEn ? "Encumbered" : "Encombré"} (−10 ft)`);
    const speedFormula = speedParts.join(" ");

    // 5. PERCEPTION & SAVING THROWS (with Canny Acumen option & Resilient Rune & Bulwark note)
    function applyCanny(statKey, baseRank) {
      if (state.featCannyAcumen !== statKey) return baseRank;
      const cannyRank = level >= 17 ? "M" : "E";
      return RANK_ORDER[cannyRank] > RANK_ORDER[baseRank] ? cannyRank : baseRank;
    }

    const percRank = applyCanny("perception", rankAt(cls.prof.perception, level));
    const percProf = profBonus(percRank, level, pwl);
    const percTotal = attrMods.WIS + percProf;
    const percFormula = `${isEn ? "WIS" : "SAG"} (${sign(attrMods.WIS)}) + ${profFormula(percRank, level, pwl, isEn)}`;

    const hasBulwark = (armor.traits || []).includes("Bulwark");
    const saves = ["fort", "ref", "will"].map((sk) => {
      const attrKey = sk === "fort" ? "CON" : sk === "ref" ? "DEX" : "WIS";
      const rk = applyCanny(sk, rankAt(cls.prof[sk], level));
      const pVal = profBonus(rk, level, pwl);
      const saveClumsy = (sk === "ref" && encClumsyPen) ? encClumsyPen : 0;
      const total = attrMods[attrKey] + pVal + armorResilient + saveClumsy;
      const parts = [
        `${isEn ? attrKey : ATTR_FR[attrKey]} (${sign(attrMods[attrKey])})`,
        profFormula(rk, level, pwl, isEn)
      ];
      if (armorResilient) parts.push(`${isEn ? "Resilient" : "Résiliente"} (+${armorResilient})`);
      if (saveClumsy) parts.push(`${isEn ? "Clumsy 1" : "Maladroit 1"} (−1)`);
      let note = "";
      if (sk === "ref" && hasBulwark) {
        const bulwarkTotal = 3 + pVal + armorResilient;
        note = isEn
          ? `Bulwark: +${bulwarkTotal} vs damaging effects (+3 instead of DEX)`
          : `Rempart (Bulwark) : +${bulwarkTotal} contre les effets de dégâts (+3 au lieu de DEX)`;
      }
      return {
        id: sk,
        labelFr: sk === "fort" ? "Vigueur" : sk === "ref" ? "Réflexes" : "Volonté",
        labelEn: sk === "fort" ? "Fortitude" : sk === "ref" ? "Reflex" : "Will",
        attr: attrKey,
        rank: rk,
        total,
        formula: parts.join(" + "),
        note
      };
    });

    // 6. CLASS DC & SPELLCASTING
    const classDcRank = rankAt(cls.prof.classDc, level);
    const classDcProf = profBonus(classDcRank, level, pwl);
    const classDcTotal = 10 + attrMods[keyAttr] + classDcProf;
    const classDcFormula = `10 + ${isEn ? keyAttr : ATTR_FR[keyAttr]} (${sign(attrMods[keyAttr])}) + ${profFormula(classDcRank, level, pwl, isEn)}`;

    let spells = null;
    if (cls.castType && cls.castType !== "none") {
      const spRank = rankAt(cls.prof.spell, level);
      const spProf = profBonus(spRank, level, pwl);
      const spAttr = cls.castAttr === "KEY" ? keyAttr : (cls.castAttr || keyAttr);
      const spAtk = attrMods[spAttr] + spProf;
      const spDc = 10 + spAtk;
      const cantripRank = Math.ceil(level / 2);
      const tables = datasets.spellTables || {};
      let slots = null;
      if (cls.castType.startsWith("full3")) slots = (tables.full3 || {})[String(level)] || null;
      else if (cls.castType === "full4") slots = (tables.full4 || {})[String(level)] || null;
      else if (cls.castType.startsWith("full2")) slots = (tables.full2 || {})[String(level)] || null;
      else if (cls.castType === "bounded") slots = (tables.bounded || {})[String(level)] || null;

      let extraNoteFr = "", extraNoteEn = "";
      if (cls.castType === "full3_font") {
        const fontCount = level >= 15 ? 6 : level >= 5 ? 5 : 4;
        extraNoteFr = `Fontaine divine Remaster : +${fontCount} emplacements de Guérison ou Mise à mal au rang max (${cantripRank}) !`;
        extraNoteEn = `Remaster Divine Font: +${fontCount} Heal or Harm slots at max rank (${cantripRank})!`;
      } else if (cls.castType === "full3_school") {
        extraNoteFr = "Programme d'école (Wizard) : +1 emplacement d'école par rang de sort accessible.";
        extraNoteEn = "Curriculum (Wizard): +1 school slot per spell rank available.";
      } else if (cls.castType === "impulse") {
        extraNoteFr = "Kinétiste : les Impulsions utilisent le DD de classe / Attaque d'impulsion (CON) sans emplacements de sorts !";
        extraNoteEn = "Kineticist: Impulses scale with CON using Impulse Attack & Class DC (no daily spell slots!).";
      }

      spells = {
        tradition: cls.tradition,
        attr: spAttr,
        rank: spRank,
        atk: spAtk,
        dc: spDc,
        atkFormula: `${isEn ? spAttr : ATTR_FR[spAttr]} (${sign(attrMods[spAttr])}) + ${profFormula(spRank, level, pwl, isEn)}`,
        dcFormula: `10 + ${isEn ? spAttr : ATTR_FR[spAttr]} (${sign(attrMods[spAttr])}) + ${profFormula(spRank, level, pwl, isEn)}`,
        cantripRank,
        focus: cls.focus || 0,
        slots,
        extraNoteFr,
        extraNoteEn
      };
    }

    // 7. SKILLS (Auto-trained from Background + Class; PF2e duplicate overlap grants +1 free Trained skill!)
    const autoTrained = new Set();
    let autoOverlap = 0;
    (bg.skills || []).forEach((s) => autoTrained.add(s));
    (cls.fixedSkills || []).forEach((s) => {
      if (autoTrained.has(s)) autoOverlap += 1;
      autoTrained.add(s);
    });
    // Trained budget: class extraSkills + INT mod + overlap replacements
    const freeTrainedBudget = Math.max(0, (cls.extraSkills || 2) + attrMods.INT + autoOverlap);
    // Skill increases budget by level
    let skillIncBudget = 0;
    for (let lv = 2; lv <= level; lv++) {
      if (cls.skillIncEveryLevel) skillIncBudget += 1;
      else if (lv >= 3 && lv % 2 === 1) skillIncBudget += 1;
    }

    let freeTrainedUsed = 0;
    let skillIncUsed = 0;

    const skillsOut = SKILLS.map((sk) => {
      const isAuto = autoTrained.has(sk.id);
      const userRank = (state.skillRanks && state.skillRanks[sk.id]) || "U";
      let effRank = userRank;
      if (isAuto && RANK_ORDER[effRank] < 1) effRank = "T";
      // Enforce PF2e max rank by level (E at lv1+, M at lv7+, L at lv15+)
      const maxAllowed = level >= 15 ? "L" : level >= 7 ? "M" : "E";
      if (RANK_ORDER[effRank] > RANK_ORDER[maxAllowed]) effRank = maxAllowed;

      if (!isAuto && RANK_ORDER[effRank] >= 1) freeTrainedUsed += 1;
      if (RANK_ORDER[effRank] >= 2) skillIncUsed += (RANK_ORDER[effRank] - 1);

      const pVal = profBonus(effRank, level, pwl);
      const itemB = parseInt((state.skillItemBonus && state.skillItemBonus[sk.id]) || 0, 10) || 0;
      const pen = sk.armorPen ? checkPenApplied : 0;
      const dexClumsy = (sk.attr === "DEX" && encClumsyPen) ? encClumsyPen : 0;
      const total = attrMods[sk.attr] + pVal + itemB + pen + dexClumsy;
      const parts = [
        `${isEn ? sk.attr : ATTR_FR[sk.attr]} (${sign(attrMods[sk.attr])})`,
        profFormula(effRank, level, pwl, isEn)
      ];
      if (itemB) parts.push(`${isEn ? "Item" : "Objet"} (+${itemB})`);
      if (pen) parts.push(`${isEn ? "Armor Pen" : "Malus Arm."} (${pen})`);
      if (dexClumsy) parts.push(`${isEn ? "Clumsy 1" : "Maladroit 1"} (−1)`);

      return {
        ...sk,
        isAuto,
        rank: effRank,
        itemBonus: itemB,
        armorPenalty: pen,
        total,
        formula: parts.join(" + ")
      };
    });

    if (freeTrainedUsed > freeTrainedBudget) {
      warnings.push(isEn
        ? `Skills: ${freeTrainedUsed}/${freeTrainedBudget} free Trained skills used (${freeTrainedUsed - freeTrainedBudget} too many).`
        : `Compétences : ${freeTrainedUsed}/${freeTrainedBudget} compétences entraînées libres utilisées (${freeTrainedUsed - freeTrainedBudget} en trop).`);
    }
    if (skillIncUsed > skillIncBudget) {
      warnings.push(isEn
        ? `Skill Increases: ${skillIncUsed}/${skillIncBudget} increases used at Level ${level}.`
        : `Augmentations de compétences : ${skillIncUsed}/${skillIncBudget} utilisées au niveau ${level}.`);
    }

    // 8. WEAPON STRIKES (Attack, MAP, Damage, Weapon Specialization)
    const strikes = (state.weapons || []).map((slot, idx) => {
      const w = weaponList.find((x) => x.id === slot.weaponId);
      if (!w) return null;
      const traits = w.traits || [];
      const isAgile = traits.includes("Agile");
      const isFinesse = traits.includes("Finesse");
      const isPropulsive = traits.includes("Propulsive");
      const isThrown = traits.includes("Thrown");
      const isRanged = w.type === "ranged";

      // Determine exact proficiency rank for this weapon
      let wRank = "U";
      if (cls.name === "Gunslinger") {
        if (w.isGunslingerSpec) {
          wRank = w.category === "advanced" ? rankAt(cls.prof.advanced, level) : rankAt(cls.prof.firearms, level);
        } else if (w.category === "advanced") {
          wRank = "U"; // Gunslinger is only proficient in advanced firearms & crossbows
        } else {
          wRank = rankAt(cls.prof[w.category] || cls.prof.simple, level);
        }
      } else {
        wRank = rankAt(cls.prof[w.category] || cls.prof.simple, level);
      }
      const wProf = profBonus(wRank, level, pwl);
      const potency = parseInt(slot.potency, 10) || 0;
      const striking = Math.max(1, Math.min(4, parseInt(slot.striking, 10) || 1));

      // Attack attribute: Ranged -> DEX; Melee Finesse -> max(STR, DEX); Melee -> STR
      let atkAttr = "STR";
      if (isRanged) atkAttr = "DEX";
      else if (isFinesse && attrMods.DEX > attrMods.STR) atkAttr = "DEX";

      const atkClumsy = (atkAttr === "DEX" && encClumsyPen) ? encClumsyPen : 0;
      const atkTotal = attrMods[atkAttr] + wProf + potency + atkClumsy;
      const mapStep = isAgile ? 4 : 5;
      const mapStr = `${sign(atkTotal)} / ${sign(atkTotal - mapStep)} / ${sign(atkTotal - mapStep * 2)}`;

      const atkParts = [
        `${isEn ? atkAttr : ATTR_FR[atkAttr]} (${sign(attrMods[atkAttr])})`,
        profFormula(wRank, level, pwl, isEn)
      ];
      if (potency) atkParts.push(`${isEn ? "Potency" : "Puissance"} (+${potency})`);
      if (atkClumsy) atkParts.push(`${isEn ? "Clumsy 1" : "Maladroit 1"} (−1)`);

      // Damage calculation
      let dmgAttrBonus = 0;
      let dmgAttrLabel = "";
      if (!isRanged || isThrown) {
        dmgAttrBonus = attrMods.STR;
        dmgAttrLabel = `${isEn ? "STR" : "FOR"} (${sign(attrMods.STR)})`;
      } else if (isPropulsive) {
        dmgAttrBonus = attrMods.STR >= 0 ? Math.floor(attrMods.STR / 2) : attrMods.STR;
        dmgAttrLabel = `Propulsive (${sign(dmgAttrBonus)})`;
      }

      // Weapon Specialization bonus (PF2e Remaster exact: E=+2, M=+3, L=+4; Greater: E=+4, M=+6, L=+8)
      let wspecBonus = 0;
      const hasGreater = cls.gwspecLv && level >= cls.gwspecLv;
      const hasBase = cls.wspecLv && level >= cls.wspecLv;
      if (hasGreater) {
        wspecBonus = wRank === "L" ? 8 : wRank === "M" ? 6 : wRank === "E" ? 4 : 0;
      } else if (hasBase) {
        wspecBonus = wRank === "L" ? 4 : wRank === "M" ? 3 : wRank === "E" ? 2 : 0;
      }

      // Two-Hand dX trait support
      let effDie = w.die;
      if (slot.twoHand) {
        const thTrait = traits.find((t) => /^Two-Hand\s+d(\d+)/i.test(t));
        if (thTrait) {
          const mDie = thTrait.match(/d(\d+)/i);
          if (mDie) effDie = parseInt(mDie[1], 10);
        }
      }

      const flatDmg = dmgAttrBonus + wspecBonus;
      const dmgFormulaShort = `${striking}d${effDie}${flatDmg > 0 ? "+" + flatDmg : flatDmg < 0 ? flatDmg : ""} ${w.dmgType}`;
      const dmgParts = [`${striking}d${effDie}${striking > 1 ? ` (${isEn ? "Striking" : "Frappe"})` : ""}`];
      if (dmgAttrLabel) dmgParts.push(dmgAttrLabel);
      if (wspecBonus) dmgParts.push(`${isEn ? (hasGreater ? "Greater W.Spec" : "W.Spec") : (hasGreater ? "Spéc. Sup." : "Spéc. Arme")} (+${wspecBonus})`);

      return {
        index: idx,
        weapon: w,
        rank: wRank,
        potency,
        striking,
        atkAttr,
        atkTotal,
        mapStr,
        isAgile,
        atkFormula: atkParts.join(" + "),
        dmgShort: dmgFormulaShort,
        dmgFormula: dmgParts.join(" + ")
      };
    }).filter(Boolean);

    // 9. FEAT SLOTS UNLOCKED FROM LEVEL 1 TO CURRENT LEVEL (Alchemist gets Lv 1 class feat; Magus & Summoner do NOT)
    const featSlots = [];
    const martialLv1ClassFeat = !["Animist", "Bard", "Cleric", "Druid", "Magus", "Necromancer", "Oracle", "Psychic", "Sorcerer", "Summoner", "Witch", "Wizard"].includes(cls.name);
    for (let lv = 1; lv <= level; lv++) {
      if ([1, 5, 9, 13, 17].includes(lv)) {
        featSlots.push({ key: `anc-${lv}`, lv, type: "anc", labelFr: `Don d'Ascendance (Niv. ${lv})`, labelEn: `Ancestry Feat (Lv ${lv})` });
      }
      if ((lv === 1 && martialLv1ClassFeat) || (lv >= 2 && lv % 2 === 0)) {
        featSlots.push({ key: `cls-${lv}`, lv, type: "cls", labelFr: `Don de Classe (Niv. ${lv})`, labelEn: `Class Feat (Lv ${lv})` });
      }
      if (lv >= 2 && (cls.skillIncEveryLevel || lv % 2 === 0)) {
        featSlots.push({ key: `sk-${lv}`, lv, type: "sk", labelFr: `Don de Compétence (Niv. ${lv})`, labelEn: `Skill Feat (Lv ${lv})` });
      }
      if ([3, 7, 11, 15, 19].includes(lv)) {
        featSlots.push({ key: `gen-${lv}`, lv, type: "gen", labelFr: `Don Général (Niv. ${lv})`, labelEn: `General Feat (Lv ${lv})` });
      }
      if (state.freeArchetype && lv >= 2 && lv % 2 === 0) {
        featSlots.push({ key: `fa-${lv}`, lv, type: "fa", labelFr: `Archétype Libre (Niv. ${lv})`, labelEn: `Free Archetype (Lv ${lv})` });
      }
    }

    const wealth = (datasets.wealth || {})[String(level)] || { items: "—", currency: "15 gp", lumpSum: "15 gp", maxItemLv: 0 };

    return {
      anc, vh, bg, cls, armor, shield, level, keyAttr, pwl,
      ancFixed, ancFreeCount, ancFlaw, bgAllowed, isSingleBoostBg,
      attrMods, attrPartial, attrBreakdowns,
      hp: { total: hpTotal, formula: hpFormula },
      ac: { total: acTotal, rank: armorProfRank, formula: acFormula, strMet, checkPenApplied, hasBulwark },
      speed: { total: speedFinal, meters: speedMeters, formula: speedFormula },
      bulk: { total: totalBulk, encumbered: bulkEncumbered, max: bulkMax, isEncumbered },
      perception: { total: percTotal, rank: percRank, formula: percFormula },
      saves,
      classDc: { total: classDcTotal, rank: classDcRank, formula: classDcFormula },
      spells,
      skills: skillsOut,
      skillBudgets: { freeTrainedUsed, freeTrainedBudget, skillIncUsed, skillIncBudget },
      strikes,
      featSlots,
      wealth,
      warnings
    };
  }

  // Expose pure engine for Node tests & external scripts
  global.PF2EBuilder = {
    ATTRS, SKILLS, RANK_ORDER, RANK_BONUS,
    createDefaultBuild,
    computeStats
  };

  // --- DOM CONTROLLER ---
  if (typeof document === "undefined") return;

  function boot() {
    const root = document.getElementById("builderApp");
    if (!root) return;

    const ancDict = (global.PF2E_DATA && global.PF2E_DATA.ANCESTRIES_DICT) || { ancestries: [], versatileHeritages: [] };
    const bgDict = (global.PF2E_DATA && global.PF2E_DATA.BACKGROUNDS_DICT) || { backgrounds: [] };
    const bData = (global.PF2E_DATA && global.PF2E_DATA.BUILDER_DATA) || { classes: [], armors: [], shields: [], weapons: [], wealth: {}, spellTables: {}, runes: {} };

    const datasets = {
      ancestries: ancDict.ancestries || [],
      versatileHeritages: ancDict.versatileHeritages || [],
      backgrounds: bgDict.backgrounds || [],
      classes: bData.classes || [],
      armors: bData.armors || [],
      shields: bData.shields || [],
      weapons: bData.weapons || [],
      wealth: bData.wealth || {},
      spellTables: bData.spellTables || {},
      runes: bData.runes || {}
    };

    let lang = core ? core.getLang() : "fr";
    let activeStep = "abc"; // "abc" | "attrs" | "skills" | "gear" | "feats" | "sheet"
    let guideMode = (() => {
      try {
        const saved = localStorage.getItem(GUIDE_KEY);
        if (saved === "0" || saved === "false") return false;
      } catch (_) {}
      return true; // ON by default to guide character creation
    })();

    function setGuideMode(next) {
      guideMode = !!next;
      try { localStorage.setItem(GUIDE_KEY, guideMode ? "1" : "0"); } catch (_) {}
      renderAll();
    }

    function renderSectionGuide(stepKey, isEn) {
      if (!guideMode) return "";
      const g = SECTION_GUIDES[stepKey];
      if (!g) return "";
      const rules = isEn ? g.rulesEn : g.rulesFr;
      return `
        <details open class="rounded-2xl bg-sky-950/30 border border-sky-600/50 p-4 space-y-2.5 text-xs no-print">
          <summary class="cursor-pointer select-none flex items-center justify-between gap-2 font-serif text-sm font-bold text-sky-300">
            <span>📖 ${esc(isEn ? g.titleEn : g.titleFr)}</span>
            <span class="text-[10px] font-sans uppercase tracking-wider text-sky-200/80">${isEn ? "Hide / Show ▾" : "Masquer / Afficher ▾"}</span>
          </summary>
          <p class="text-[#e6e9f0] leading-relaxed pt-1">
            <strong class="text-[#eab308]">${isEn ? "What you're doing here:" : "Ce qu'on fait ici :"}</strong>
            ${isEn ? g.goalEn : g.goalFr}
          </p>
          <div class="rounded-xl bg-[#0d1017]/85 border border-[#283044] p-3 space-y-1.5">
            <div class="text-[10.5px] font-bold uppercase tracking-wider text-sky-300">${isEn ? "Key PF2e Remaster Rules for This Section" : "Règles PF2e Remaster de cette section"}</div>
            <ul class="list-disc pl-4 space-y-1 text-[#cbd5e1] leading-relaxed">
              ${rules.map((r) => `<li>${r}</li>`).join("")}
            </ul>
          </div>
        </details>
      `;
    }

    function loadRoster() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr) && arr.length) return arr;
        }
      } catch (_) {}
      return [createDefaultBuild("Valeros — Guerrier Niv. 1")];
    }

    function saveRoster(list, activeId) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        if (activeId) localStorage.setItem(ACTIVE_KEY, activeId);
      } catch (_) {}
    }

    let roster = loadRoster();
    let activeId = (() => {
      try { return localStorage.getItem(ACTIVE_KEY) || roster[0].id; } catch (_) { return roster[0].id; }
    })();
    let state = roster.find((c) => c.id === activeId) || roster[0];
    activeId = state.id;

    function persist() {
      const idx = roster.findIndex((c) => c.id === state.id);
      if (idx >= 0) roster[idx] = state;
      else roster.push(state);
      saveRoster(roster, state.id);
    }

    // Presets for 1-click demos
    const PRESETS = [
      {
        labelFr: "⚔ Guerrier Nain Niv. 3",
        labelEn: "⚔ Dwarf Fighter Lv 3",
        build: () => ({
          ...createDefaultBuild("Thorin — Guerrier Nain"),
          level: 3, ancestryId: "dwarf", heritageMode: "standard", heritageName: "Rock Dwarf",
          backgroundId: "warrior", classId: "fighter", keyAttr: "STR",
          boosts: { ancFree: ["STR"], bgChoice: "STR", bgFree: "DEX", lv1: ["STR", "DEX", "CON", "WIS"], lv5: ["STR", "DEX", "CON", "WIS"], lv10: ["STR", "DEX", "CON", "WIS"], lv15: ["STR", "DEX", "CON", "WIS"], lv20: ["STR", "DEX", "CON", "WIS"] },
          skillRanks: { Athletics: "E", Intimidation: "T", Crafting: "T", Medicine: "T", Survival: "T" },
          armorId: "full-plate", shieldId: "steel-shield", shieldRaised: true,
          weapons: [{ weaponId: "battle-axe", potency: 1, striking: 1 }, { weaponId: "javelin", potency: 0, striking: 1 }],
          featToughness: true
        })
      },
      {
        labelFr: "🔫 Pistolero Gobelin Niv. 5",
        labelEn: "🔫 Goblin Gunslinger Lv 5",
        build: () => ({
          ...createDefaultBuild("Bang — Pistolero Gobelin"),
          level: 5, ancestryId: "goblin", heritageMode: "standard", heritageName: "Unbreakable Goblin",
          backgroundId: "criminal", classId: "gunslinger", keyAttr: "DEX",
          boosts: { ancFree: ["CON"], bgChoice: "DEX", bgFree: "WIS", lv1: ["DEX", "CON", "WIS", "CHA"], lv5: ["DEX", "CON", "WIS", "CHA"], lv10: ["DEX", "CON", "WIS", "CHA"], lv15: ["DEX", "CON", "WIS", "CHA"], lv20: ["DEX", "CON", "WIS", "CHA"] },
          skillRanks: { Stealth: "E", Acrobatics: "E", Crafting: "T", Intimidation: "T", Thievery: "T", Deception: "T" },
          armorId: "studded-leather-armor", armorPotency: 1, shieldId: "none",
          weapons: [{ weaponId: "dueling-pistol", potency: 1, striking: 2 }, { weaponId: "dagger", potency: 0, striking: 1 }]
        })
      },
      {
        labelFr: "✨ Clerc Elfe Niv. 10",
        labelEn: "✨ Elf Cleric Lv 10",
        build: () => ({
          ...createDefaultBuild("Lyra — Clerc Elfe"),
          level: 10, ancestryId: "elf", heritageMode: "versatile", versatileId: "vh-nephilim",
          backgroundId: "field-medic", classId: "cleric", keyAttr: "WIS", altAncestryBoosts: true,
          boosts: { ancFree: ["WIS", "CON"], bgChoice: "WIS", bgFree: "CHA", lv1: ["DEX", "CON", "WIS", "CHA"], lv5: ["DEX", "CON", "WIS", "CHA"], lv10: ["DEX", "CON", "WIS", "CHA"], lv15: ["DEX", "CON", "WIS", "CHA"], lv20: ["DEX", "CON", "WIS", "CHA"] },
          skillRanks: { Medicine: "M", Religion: "M", Diplomacy: "E", Nature: "T", Society: "T" },
          armorId: "explorer-s-clothing", armorPotency: 1, armorResilient: 1, shieldId: "buckler", shieldRaised: false,
          weapons: [{ weaponId: "staff", potency: 1, striking: 2 }],
          featFleet: true
        })
      }
    ];

    function renderAll() {
      const isEn = lang === "en";
      const stats = computeStats(state, datasets, isEn);

      // Roster bar
      const rosterSelect = document.getElementById("bldRosterSelect");
      if (rosterSelect) {
        rosterSelect.innerHTML = roster.map((c) => `<option value="${esc(c.id)}"${c.id === state.id ? " selected" : ""}>${esc(c.name)} (Niv. ${c.level})</option>`).join("");
      }

      // Sync top controls
      const nameInp = document.getElementById("bldCharName");
      if (nameInp && nameInp.value !== state.name) nameInp.value = state.name;
      const lvDisp = document.getElementById("bldLevelVal");
      if (lvDisp) lvDisp.textContent = String(stats.level);
      const lvSel = document.getElementById("bldLevelSelect");
      if (lvSel && Number(lvSel.value) !== stats.level) lvSel.value = String(stats.level);

      const cbAlt = document.getElementById("optAltBoosts");
      if (cbAlt) cbAlt.checked = !!state.altAncestryBoosts;
      const cbFa = document.getElementById("optFreeArch");
      if (cbFa) cbFa.checked = !!state.freeArchetype;
      const cbPwl = document.getElementById("optPwl");
      if (cbPwl) cbPwl.checked = !!state.profWithoutLevel;
      const gBtn = document.getElementById("optGuideBtn");
      if (gBtn) {
        gBtn.textContent = isEn
          ? (guideMode ? "📖 Guide Mode: ON" : "📖 Guide Mode: OFF")
          : (guideMode ? "📖 Mode Guide : ON" : "📖 Mode Guide : OFF");
        gBtn.classList.toggle("bg-sky-950/70", guideMode);
        gBtn.classList.toggle("border-sky-500/70", guideMode);
        gBtn.classList.toggle("text-sky-200", guideMode);
        gBtn.classList.toggle("bg-[#0d1017]", !guideMode);
        gBtn.classList.toggle("border-[#283044]", !guideMode);
        gBtn.classList.toggle("text-[#94a3b8]", !guideMode);
      }

      const wealthEl = document.getElementById("bldWealthBanner");
      if (wealthEl) {
        const w = stats.wealth;
        wealthEl.innerHTML = isEn
          ? `<strong>Starting Wealth (Lv ${stats.level}, GM Core):</strong> ${esc(w.items)} + ${esc(w.currency)} <em>(or Lump Sum: ${esc(w.lumpSum)}, max item Lv ${w.maxItemLv})</em>`
          : `<strong>Richesse de départ (Niv. ${stats.level}, GM Core) :</strong> ${esc(w.items)} + ${esc(w.currency)} <em>(ou Forfait : ${esc(w.lumpSum)}, niv. objet max ${w.maxItemLv})</em>`;
      }

      // Presets bar
      const presetsHost = document.getElementById("bldPresetsBar");
      if (presetsHost) {
        presetsHost.innerHTML = PRESETS.map((p, i) =>
          `<button type="button" data-preset="${i}" class="px-2.5 py-1 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[11px] font-semibold text-[#e6e9f0] transition">${esc(isEn ? p.labelEn : p.labelFr)}</button>`
        ).join("");
      }

      // Update Stepper buttons
      document.querySelectorAll(".bld-step-btn").forEach((btn) => {
        const on = btn.getAttribute("data-step") === activeStep;
        btn.classList.toggle("bg-[#d4af37]", on);
        btn.classList.toggle("text-[#0d1017]", on);
        btn.classList.toggle("border-[#eab308]", on);
        btn.classList.toggle("font-bold", on);
        btn.classList.toggle("bg-[#161b26]", !on);
        btn.classList.toggle("text-[#e6e9f0]", !on);
        btn.classList.toggle("border-[#283044]", !on);
        btn.classList.toggle("font-semibold", !on);
      });

      // Warnings strip
      const warnBox = document.getElementById("bldWarnings");
      if (warnBox) {
        if (stats.warnings.length) {
          warnBox.classList.remove("hidden");
          warnBox.innerHTML = `<div class="font-bold text-amber-300 mb-1">⚠ ${isEn ? "Validation Alerts" : "Points à vérifier"} (${stats.warnings.length})</div><ul class="list-disc pl-5 space-y-0.5 text-amber-100/95">${stats.warnings.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`;
        } else {
          warnBox.classList.add("hidden");
        }
      }

      // Render active step workspace
      const mainPane = document.getElementById("bldMainPane");
      if (mainPane) {
        const guideHtml = renderSectionGuide(activeStep, isEn);
        if (activeStep === "abc") mainPane.innerHTML = guideHtml + renderStepAbc(stats, isEn);
        else if (activeStep === "attrs") mainPane.innerHTML = guideHtml + renderStepAttrs(stats, isEn);
        else if (activeStep === "skills") mainPane.innerHTML = guideHtml + renderStepSkills(stats, isEn);
        else if (activeStep === "gear") mainPane.innerHTML = guideHtml + renderStepGear(stats, isEn);
        else if (activeStep === "feats") mainPane.innerHTML = guideHtml + renderStepFeats(stats, isEn);
        else if (activeStep === "sheet") mainPane.innerHTML = guideHtml + renderStepFullSheet(stats, isEn);
      }

      // Render right-side sticky detailed summary (hide when in Full Sheet print view)
      const sidePane = document.getElementById("bldSideSummary");
      const layoutGrid = document.getElementById("bldLayoutGrid");
      if (sidePane && layoutGrid) {
        const isFull = activeStep === "sheet";
        sidePane.classList.toggle("hidden", isFull);
        layoutGrid.classList.toggle("lg:grid-cols-12", !isFull);
        if (!isFull) sidePane.innerHTML = renderSideSummary(stats, isEn);
      }
    }

    function renderStepAbc(stats, isEn) {
      const { anc, vh, bg, cls } = stats;
      const ancOpts = datasets.ancestries.map((a) => `<option value="${esc(a.id)}"${a.id === anc.id ? " selected" : ""}>${esc(isEn ? a.name : `${a.nameFr} (${a.name})`)} — ${a.hp} ${isEn ? "HP" : "PV"}, ${esc(a.speedEn)}</option>`).join("");
      const herOpts = (anc.heritages || []).map((h) => `<option value="${esc(h.name)}"${h.name === state.heritageName ? " selected" : ""}>${esc(h.name)} (${esc(h.source)})</option>`).join("");
      const vhOpts = datasets.versatileHeritages.map((v) => `<option value="${esc(v.id)}"${v.id === state.versatileId ? " selected" : ""}>${esc(isEn ? v.name : `${v.nameFr}`)} (${esc(v.sourceBook)})</option>`).join("");
      const bgOpts = datasets.backgrounds.map((b) => `<option value="${esc(b.id)}"${b.id === bg.id ? " selected" : ""}>${esc(isEn ? b.name : `${b.nameFr} (${b.name})`)} — ${esc(isEn ? b.boostRuleEn : b.boostRuleFr)}</option>`).join("");
      const clsOpts = datasets.classes.map((c) => `<option value="${esc(c.id)}"${c.id === cls.id ? " selected" : ""}>${esc(isEn ? c.name : `${c.nameFr} (${c.name})`)} — ${c.hp} ${isEn ? "HP" : "PV"} (${esc(isEn ? c.roleEn : c.roleFr)})</option>`).join("");

      const keyAttrButtons = cls.keyAttrs.map((a) => {
        const on = a === stats.keyAttr;
        return `<button type="button" data-action="setKeyAttr" data-val="${a}" class="px-3 py-1.5 rounded-lg border text-xs font-bold transition ${on ? "bg-[#d4af37] text-[#0d1017] border-[#eab308]" : "bg-[#0d1017] text-[#e6e9f0] border-[#283044] hover:border-[#d4af37]"}">${esc(isEn ? ATTR_FULL_EN[a] : ATTR_FULL_FR[a])} (${isEn ? a : ATTR_FR[a]})</button>`;
      }).join("");

      return `
        <div class="space-y-5">
          <!-- A: Ancestry -->
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-serif text-lg font-bold text-[#d4af37]">A. ${isEn ? "Ancestry & Heritage" : "Ascendance & Héritage"}</h2>
              <a href="${esc(anc.aonUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-[#eab308] hover:underline">AoN ↗</a>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label class="space-y-1">
                <span class="font-semibold text-[#94a3b8] uppercase text-[11px]">${isEn ? "Ancestry (54 official)" : "Ascendance (54 officielles)"}</span>
                <select data-bind="ancestryId" class="w-full px-3 py-2.5 rounded-xl bg-[#0d1017] border border-[#283044] text-white focus:border-[#d4af37]">${ancOpts}</select>
              </label>
              <div class="space-y-1">
                <span class="font-semibold text-[#94a3b8] uppercase text-[11px]">${isEn ? "Heritage Type" : "Type d'héritage"}</span>
                <div class="flex gap-2">
                  <button type="button" data-action="setHeritageMode" data-val="standard" class="flex-1 py-2 rounded-xl border text-xs font-bold ${state.heritageMode === "standard" ? "bg-[#d4af37] text-[#0d1017] border-[#eab308]" : "bg-[#0d1017] text-[#e6e9f0] border-[#283044]"}">${isEn ? "Ancestry Heritage" : "Héritage d'ascendance"}</button>
                  <button type="button" data-action="setHeritageMode" data-val="versatile" class="flex-1 py-2 rounded-xl border text-xs font-bold ${state.heritageMode === "versatile" ? "bg-[#d4af37] text-[#0d1017] border-[#eab308]" : "bg-[#0d1017] text-[#e6e9f0] border-[#283044]"}">${isEn ? "Versatile Heritage" : "Héritage polyvalent"}</button>
                </div>
              </div>
            </div>
            ${state.heritageMode === "standard"
              ? `<label class="block space-y-1 text-xs">
                  <span class="font-semibold text-[#94a3b8] uppercase text-[11px]">${isEn ? `Select Heritage (${(anc.heritages || []).length} available)` : `Choisir l'héritage (${(anc.heritages || []).length} disponibles)`}</span>
                  <select data-bind="heritageName" class="w-full px-3 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-white">
                    <option value="">— ${isEn ? "Default / Custom" : "Standard / Personnalisé"} —</option>
                    ${herOpts}
                  </select>
                </label>`
              : `<label class="block space-y-1 text-xs">
                  <span class="font-semibold text-[#94a3b8] uppercase text-[11px]">${isEn ? "Versatile Heritage (18 official)" : "Héritage Polyvalent (18 officiels)"}</span>
                  <select data-bind="versatileId" class="w-full px-3 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-white">${vhOpts}</select>
                  ${vh ? `<div class="mt-2 rounded-lg bg-[#0d1017] border border-sky-700/40 px-3 py-2 text-xs text-sky-200"><strong>${esc(isEn ? vh.name : vh.nameFr)} :</strong> ${esc(isEn ? vh.mechEn : vh.mechFr)}</div>` : ""}
                </label>`
            }
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8]">${isEn ? "Ancestry HP" : "PV Ascendance"}</div><div class="font-bold text-white">${anc.hp} ${isEn ? "HP" : "PV"}</div></div>
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8]">${isEn ? "Size" : "Taille"}</div><div class="font-bold text-white">${esc((anc.sizes || []).join("/"))}</div></div>
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8]">${isEn ? "Speed" : "Vitesse"}</div><div class="font-bold text-white">${esc(isEn ? anc.speedEn : anc.speedFr)}</div></div>
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8]">${isEn ? "Vision" : "Vision"}</div><div class="font-bold text-white">${esc(anc.vision)}</div></div>
            </div>
            <p class="text-xs text-[#cbd5e1] leading-relaxed">${esc(isEn ? anc.loreEn : anc.loreFr)}</p>
          </div>

          <!-- B: Background -->
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-serif text-lg font-bold text-[#d4af37]">B. ${isEn ? "Background (166 official)" : "Historique (166 officiels)"}</h2>
              <a href="${esc(bg.aonUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-[#eab308] hover:underline">AoN ↗</a>
            </div>
            <select data-bind="backgroundId" class="w-full px-3 py-2.5 rounded-xl bg-[#0d1017] border border-[#283044] text-xs sm:text-sm text-white focus:border-[#d4af37]">${bgOpts}</select>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8] uppercase">${isEn ? "Boosts" : "Attributs"}</div><div class="font-bold text-emerald-300 mt-0.5">${esc(isEn ? bg.boostRuleEn : bg.boostRuleFr)}</div></div>
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8] uppercase">${isEn ? "Trained Skills" : "Compétences"}</div><div class="font-bold text-sky-300 mt-0.5">${esc((isEn ? bg.skills : bg.skillsFr).join(", ") || "—")}</div><div class="text-[11px] text-[#94a3b8]">${esc((isEn ? bg.loresEn : bg.loresFr).join(", "))}</div></div>
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8] uppercase">${isEn ? "Feat / Special" : "Don / Spécial"}</div><div class="font-bold text-[#eab308] mt-0.5">${esc((isEn ? bg.featsEn : bg.featsFr).join(", ") || (isEn ? "Special Ability" : "Capacité spéciale"))}</div></div>
            </div>
            ${bg.specialFr ? `<div class="rounded-lg bg-purple-950/30 border border-purple-700/45 px-3 py-2 text-xs text-purple-100">${esc(isEn ? bg.specialEn : bg.specialFr)}</div>` : ""}
          </div>

          <!-- C: Class -->
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-serif text-lg font-bold text-[#d4af37]">C. ${isEn ? "Class (29 Remaster Classes)" : "Classe (29 Classes Remaster)"}</h2>
              <a href="${esc(cls.aonUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-[#eab308] hover:underline">AoN ↗</a>
            </div>
            <select data-bind="classId" class="w-full px-3 py-2.5 rounded-xl bg-[#0d1017] border border-[#283044] text-xs sm:text-sm text-white focus:border-[#d4af37]">${clsOpts}</select>
            <div class="space-y-2">
              <div class="text-xs font-semibold text-[#94a3b8]">${isEn ? "Key Attribute (+1 boost, determines Class DC):" : "Attribut Clé (+1 amélioration, détermine le DD de classe) :"}</div>
              <div class="flex flex-wrap gap-2">${keyAttrButtons}</div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8]">${isEn ? "HP / Level" : "PV / Niveau"}</div><div class="font-bold text-white">${cls.hp} + CON</div></div>
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8]">Perception</div><div class="font-bold text-sky-300">${esc(isEn ? RANK_LABEL_EN[stats.perception.rank] : RANK_LABEL_FR[stats.perception.rank])}</div></div>
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8]">${isEn ? "Free Skills" : "Comp. libres"}</div><div class="font-bold text-white">${cls.extraSkills} + INT</div></div>
              <div class="rounded-lg bg-[#0d1017] border border-[#283044] p-2.5"><div class="text-[10px] text-[#94a3b8]">${isEn ? "Magic" : "Magie"}</div><div class="font-bold text-[#eab308]">${esc(cls.tradition || (isEn ? "Martial / Non-caster" : "Martial / Non-lanceur"))}</div></div>
            </div>
            <div class="flex justify-end">
              <button type="button" data-step-jump="attrs" class="px-4 py-2 rounded-xl bg-[#d4af37] hover:bg-[#eab308] text-[#0d1017] text-xs font-bold transition">${isEn ? "Next: Attributes →" : "Suivant : Attributs →"}</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderStepAttrs(stats, isEn) {
      const { anc, bg, cls } = stats;

      function boostBtn(group, attr, active, disabled, label) {
        const base = active
          ? "bg-emerald-600 text-white border-emerald-400 font-bold"
          : disabled
            ? "bg-[#0a0d13] text-[#475569] border-[#1e293b] cursor-not-allowed opacity-50"
            : "bg-[#0d1017] text-[#e6e9f0] border-[#283044] hover:border-[#d4af37]";
        return `<button type="button" ${disabled ? "disabled" : ""} data-boost-group="${group}" data-attr="${attr}" class="w-full py-1.5 rounded-lg border text-xs transition ${base}">${esc(label || (active ? "+1" : "—"))}</button>`;
      }

      const ancRow = ATTRS.map((a) => {
        if (stats.ancFixed.includes(a)) {
          return `<div class="py-1.5 rounded-lg bg-emerald-950/70 border border-emerald-600/60 text-emerald-300 text-xs font-bold text-center">✓ +1</div>`;
        }
        if (stats.ancFlaw === a && !state.altAncestryBoosts) {
          return `<div class="py-1.5 rounded-lg bg-red-950/70 border border-red-700/60 text-red-300 text-xs font-bold text-center">−1</div>`;
        }
        const chosen = (state.boosts.ancFree || []).slice(0, stats.ancFreeCount).includes(a);
        return boostBtn("ancFree", a, chosen, false, chosen ? "+1" : "+");
      }).join("");

      const bgRow = ATTRS.map((a) => {
        const isFirst = state.boosts.bgChoice === a || (stats.bgAllowed.length && !stats.bgAllowed.includes(state.boosts.bgChoice) && stats.bgAllowed[0] === a);
        const isSecond = !stats.isSingleBoostBg && state.boosts.bgFree === a;
        const allowedFirst = !stats.bgAllowed.length || stats.bgAllowed.includes(a);
        if (isFirst) return boostBtn("bgToggle", a, true, false, isEn ? "1st +1" : "Choix +1");
        if (isSecond) return boostBtn("bgToggle", a, true, false, isEn ? "Free +1" : "Libre +1");
        return boostBtn("bgToggle", a, false, false, allowedFirst ? "★ +" : "+");
      }).join("");

      const clsRow = ATTRS.map((a) => {
        if (a === stats.keyAttr) return `<div class="py-1.5 rounded-lg bg-amber-950/70 border border-amber-500/70 text-[#eab308] text-xs font-bold text-center">★ +1</div>`;
        if (cls.keyAttrs.includes(a)) return `<button type="button" data-action="setKeyAttr" data-val="${a}" class="w-full py-1.5 rounded-lg border bg-[#0d1017] text-[#94a3b8] border-[#283044] hover:border-[#d4af37] text-xs">${isEn ? "Pick" : "Choisir"}</button>`;
        return `<div class="py-1.5 text-center text-xs text-[#475569]">—</div>`;
      }).join("");

      function freeStepRow(groupKey, title, lvNum) {
        const arr = state.boosts[groupKey] || [];
        const locked = stats.level < lvNum;
        return `
          <div class="grid grid-cols-7 gap-2 items-center ${locked ? "opacity-40" : ""}">
            <div class="text-xs font-semibold ${locked ? "text-[#64748b]" : "text-white"}">${esc(title)} <span class="text-[10px] font-mono text-[#eab308]">(${arr.length}/4)</span></div>
            ${ATTRS.map((a) => {
              const on = arr.includes(a);
              return boostBtn(groupKey, a, on, locked, on ? "+1" : "+");
            }).join("")}
          </div>
        `;
      }

      return `
        <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="font-serif text-lg font-bold text-[#d4af37]">${isEn ? "Attribute Boost Grid (PF2e Remaster)" : "Grille d'Amélioration d'Attributs (PF2e Remaster)"}</h2>
              <p class="text-xs text-[#94a3b8]">${isEn ? "Rule: At +4 or higher, 1 boost grants a Partial Boost (½) and a 2nd boost raises the modifier by +1." : "Règle : à partir de +4, une amélioration donne une demi-amélioration (½) et la suivante augmente le modificateur de +1."}</p>
            </div>
          </div>

          <!-- Header Columns -->
          <div class="overflow-x-auto">
            <div class="min-w-[560px] space-y-2.5">
              <div class="grid grid-cols-7 gap-2 text-center text-xs font-bold uppercase tracking-wider text-[#d4af37] pb-1 border-b border-[#283044]">
                <div class="text-left text-[#94a3b8]">${isEn ? "Step" : "Étape"}</div>
                ${ATTRS.map((a) => `<div>${isEn ? a : ATTR_FR[a]}</div>`).join("")}
              </div>

              <!-- Row 1: Ancestry -->
              <div class="grid grid-cols-7 gap-2 items-center">
                <div class="text-xs font-semibold text-white">1. ${isEn ? "Ancestry" : "Ascendance"} <div class="text-[10px] text-[#94a3b8]">${state.altAncestryBoosts ? (isEn ? "Alt: 2 Free" : "Alt : 2 Libres") : `${stats.ancFreeCount} ${isEn ? "Free" : "Libre"}`}</div></div>
                ${ancRow}
              </div>

              <!-- Row 2: Background -->
              <div class="grid grid-cols-7 gap-2 items-center">
                <div class="text-xs font-semibold text-white">2. ${isEn ? "Background" : "Historique"} <div class="text-[10px] text-[#94a3b8]">★ ${stats.bgAllowed.map((a) => isEn ? a : ATTR_FR[a]).join("/") || (isEn ? "Any" : "Libre")}</div></div>
                ${bgRow}
              </div>

              <!-- Row 3: Class -->
              <div class="grid grid-cols-7 gap-2 items-center">
                <div class="text-xs font-semibold text-white">3. ${isEn ? "Class Key" : "Classe (Clé)"}</div>
                ${clsRow}
              </div>

              <!-- Row 4: Lv 1 Free -->
              ${freeStepRow("lv1", isEn ? "4. Lv 1 Free" : "4. Niv. 1 Libres", 1)}

              <!-- High-level Milestones -->
              ${stats.level >= 5 ? `<div class="pt-2 border-t border-[#283044]/80 space-y-2.5">
                ${freeStepRow("lv5", isEn ? "Level 5 Boosts" : "Paliers Niv. 5", 5)}
                ${stats.level >= 10 ? freeStepRow("lv10", isEn ? "Level 10 Boosts" : "Paliers Niv. 10", 10) : ""}
                ${stats.level >= 15 ? freeStepRow("lv15", isEn ? "Level 15 Boosts" : "Paliers Niv. 15", 15) : ""}
                ${stats.level >= 20 ? freeStepRow("lv20", isEn ? "Level 20 Boosts" : "Paliers Niv. 20", 20) : ""}
              </div>` : ""}

              <!-- Final Totals Row -->
              <div class="grid grid-cols-7 gap-2 items-center pt-3 border-t-2 border-[#d4af37]/50">
                <div class="text-xs font-extrabold uppercase text-[#eab308]">TOTAL</div>
                ${ATTRS.map((a) => {
                  const m = stats.attrMods[a];
                  const part = stats.attrPartial[a];
                  return `<div class="rounded-xl bg-[#0d1017] border border-[#d4af37]/60 py-2 text-center">
                    <div class="text-base font-extrabold text-white font-mono">${sign(m)}${part ? "<span class='text-xs text-[#eab308]'>½</span>" : ""}</div>
                  </div>`;
                }).join("")}
              </div>
            </div>
          </div>

          <!-- Detailed Breakdown per Attribute -->
          <div class="space-y-2 pt-2 border-t border-[#283044]">
            <div class="text-xs font-bold uppercase tracking-wider text-sky-300">${isEn ? "Detailed Calculation Breakdown" : "Détail des calculs par attribut"}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              ${ATTRS.map((a) => `
                <div class="rounded-xl bg-[#0d1017] border border-[#283044] px-3 py-2 flex items-center justify-between gap-2">
                  <div>
                    <span class="font-bold text-white">${esc(isEn ? ATTR_FULL_EN[a] : ATTR_FULL_FR[a])} (${isEn ? a : ATTR_FR[a]}) :</span>
                    <span class="text-[#94a3b8] text-[11px] ml-1">${esc(stats.attrBreakdowns[a])}</span>
                  </div>
                  <span class="font-mono font-extrabold text-[#eab308] shrink-0">${sign(stats.attrMods[a])}${stats.attrPartial[a] ? "½" : ""}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="flex justify-between pt-2">
            <button type="button" data-step-jump="abc" class="px-4 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-xs font-semibold text-[#e6e9f0]">← A-B-C</button>
            <button type="button" data-step-jump="skills" class="px-4 py-2 rounded-xl bg-[#d4af37] text-[#0d1017] text-xs font-bold">${isEn ? "Next: Skills →" : "Suivant : Compétences →"}</button>
          </div>
        </div>
      `;
    }

    function renderStepSkills(stats, isEn) {
      const { freeTrainedUsed, freeTrainedBudget, skillIncUsed, skillIncBudget } = stats.skillBudgets;
      const maxRk = stats.level >= 15 ? "L" : stats.level >= 7 ? "M" : "E";
      const rkChoices = ["U", "T", "E", "M", "L"].filter((r) => RANK_ORDER[r] <= RANK_ORDER[maxRk]);

      return `
        <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="font-serif text-lg font-bold text-[#d4af37]">${isEn ? "Skills & Proficiency Increases" : "Compétences & Augmentations TEML"}</h2>
              <p class="text-xs text-[#94a3b8]">${isEn ? `Max rank at Level ${stats.level}: ${RANK_LABEL_EN[maxRk]}. Formula: Attribute Mod + Rank Bonus (+2/+4/+6/+8) ${stats.pwl ? "(PwL: no +Level)" : `+ Level (${stats.level})`} + Item − Armor Check Penalty.` : `Rang max au Niveau ${stats.level} : ${RANK_LABEL_FR[maxRk]}. Formule : Mod Attribut + Maîtrise (+2/+4/+6/+8) ${stats.pwl ? "(Sans Niveau)" : `+ Niveau (${stats.level})`} + Objet − Malus Armure.`}</p>
            </div>
            <div class="flex flex-wrap gap-2 text-xs font-mono">
              <span class="px-2.5 py-1 rounded-lg border ${freeTrainedUsed > freeTrainedBudget ? "bg-red-950/60 border-red-600 text-red-300" : "bg-[#0d1017] border-[#d4af37]/40 text-[#eab308]"}">${isEn ? "Free Trained:" : "Entraînées libres :"} ${freeTrainedUsed}/${freeTrainedBudget}</span>
              <span class="px-2.5 py-1 rounded-lg border ${skillIncUsed > skillIncBudget ? "bg-red-950/60 border-red-600 text-red-300" : "bg-[#0d1017] border-sky-700/50 text-sky-300"}">${isEn ? "Increases (E/M/L):" : "Augmentations (E/M/L) :"} ${skillIncUsed}/${skillIncBudget}</span>
            </div>
          </div>

          <div class="space-y-2">
            ${stats.skills.map((sk) => `
              <div class="rounded-xl bg-[#0d1017] border border-[#283044] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-bold text-sm text-white">${esc(isEn ? sk.id : sk.fr)}</span>
                    <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#161b26] border border-[#283044] text-[#94a3b8]">${isEn ? sk.attr : ATTR_FR[sk.attr]}</span>
                    ${sk.isAuto ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/60 text-emerald-300">${isEn ? "Auto (BG/Class)" : "Auto (Hist/Classe)"}</span>` : ""}
                  </div>
                  <div class="text-[11px] font-mono text-[#94a3b8] mt-0.5">= ${esc(sk.formula)}</div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <div class="flex gap-1">
                    ${rkChoices.map((r) => {
                      const dis = sk.isAuto && r === "U";
                      const on = sk.rank === r;
                      return `<button type="button" ${dis ? "disabled" : ""} data-skill-rank="${sk.id}" data-rank="${r}" class="w-7 h-7 rounded-lg border text-xs font-bold transition ${on ? RANK_BADGE[r] + " ring-1 ring-[#d4af37]" : dis ? "bg-[#0a0d13] text-[#334155] border-[#1e293b] cursor-not-allowed" : "bg-[#161b26] text-[#94a3b8] border-[#283044] hover:border-[#d4af37]"}">${r}</button>`;
                    }).join("")}
                  </div>
                  <select data-skill-item="${sk.id}" title="${isEn ? "Item bonus" : "Bonus d'objet"}" class="px-1.5 py-1 rounded-lg bg-[#161b26] border border-[#283044] text-[11px] text-[#cbd5e1]">
                    ${[0, 1, 2, 3].map((v) => `<option value="${v}"${sk.itemBonus === v ? " selected" : ""}>+${v}</option>`).join("")}
                  </select>
                  <div class="w-12 text-right font-mono text-base font-extrabold text-[#eab308]">${sign(sk.total)}</div>
                </div>
              </div>
            `).join("")}
          </div>

          <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3 text-xs space-y-1">
            <div class="font-bold text-sky-300">${isEn ? "Background Lore:" : "Connaissance (Lore) d'Historique :"} <span class="text-white">${esc((isEn ? stats.bg.loresEn : stats.bg.loresFr).join(", ") || "—")}</span> — <span class="font-mono text-[#eab308]">${sign(stats.attrMods.INT + profBonus("T", stats.level, stats.pwl))}</span> <span class="text-[#94a3b8] font-mono">(= INT ${sign(stats.attrMods.INT)} + ${profFormula("T", stats.level, stats.pwl, isEn)})</span></div>
          </div>

          <div class="flex justify-between pt-2">
            <button type="button" data-step-jump="attrs" class="px-4 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-xs font-semibold text-[#e6e9f0]">← ${isEn ? "Attributes" : "Attributs"}</button>
            <button type="button" data-step-jump="gear" class="px-4 py-2 rounded-xl bg-[#d4af37] text-[#0d1017] text-xs font-bold">${isEn ? "Next: Gear & Weapons →" : "Suivant : Équipement & Armes →"}</button>
          </div>
        </div>
      `;
    }

    function renderStepGear(stats, isEn) {
      const runes = datasets.runes || {};
      const armorOpts = datasets.armors.map((a) => `<option value="${esc(a.id)}"${a.id === stats.armor.id ? " selected" : ""}>${esc(isEn ? a.name : a.nameFr)} (${a.category}, +${a.ac} CA, Cap DEX ${a.dexCap >= 99 ? "∞" : "+" + a.dexCap}, FOR ${a.strReq <= -90 ? "—" : "+" + a.strReq})</option>`).join("");
      const shieldOpts = datasets.shields.map((s) => `<option value="${esc(s.id)}"${s.id === stats.shield.id ? " selected" : ""}>${esc(isEn ? s.name : s.nameFr)}${s.ac ? ` (+${s.ac} CA, Solidité ${s.hardness}, PV ${s.hp})` : ""}</option>`).join("");
      const weaponOpts = (selId) => datasets.weapons.map((w) => `<option value="${esc(w.id)}"${w.id === selId ? " selected" : ""}>${esc(isEn ? w.name : w.nameFr)} (1d${w.die} ${w.dmgType}, ${w.category}${w.traits.length ? " • " + w.traits.slice(0, 3).join(", ") : ""})</option>`).join("");

      return `
        <div class="space-y-5">
          <!-- Armor & Shield -->
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-4">
            <h2 class="font-serif text-lg font-bold text-[#d4af37]">🛡 ${isEn ? "Armor, Shield & Defense Runes" : "Armure, Bouclier & Runes Défensives"}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label class="space-y-1">
                <span class="font-semibold text-[#94a3b8] uppercase text-[11px]">${isEn ? "Armor" : "Armure"}</span>
                <select data-bind="armorId" class="w-full px-3 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-white">${armorOpts}</select>
              </label>
              <label class="space-y-1">
                <span class="font-semibold text-[#94a3b8] uppercase text-[11px]">${isEn ? "Shield" : "Bouclier"}</span>
                <select data-bind="shieldId" class="w-full px-3 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-white">${shieldOpts}</select>
              </label>
              <label class="space-y-1">
                <span class="font-semibold text-[#94a3b8] uppercase text-[11px]">${isEn ? "Armor Potency Rune" : "Rune de Puissance d'armure"}</span>
                <select data-bind-num="armorPotency" class="w-full px-3 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-white">
                  ${(runes.armorPotency || []).map((r) => `<option value="${r.val}"${Number(state.armorPotency) === r.val ? " selected" : ""}>${esc(isEn ? r.en : r.fr)}</option>`).join("")}
                </select>
              </label>
              <label class="space-y-1">
                <span class="font-semibold text-[#94a3b8] uppercase text-[11px]">${isEn ? "Armor Resilient Rune (+Saves)" : "Rune Résiliente (+Sauvegardes)"}</span>
                <select data-bind-num="armorResilient" class="w-full px-3 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-white">
                  ${(runes.armorResilient || []).map((r) => `<option value="${r.val}"${Number(state.armorResilient) === r.val ? " selected" : ""}>${esc(isEn ? r.en : r.fr)}</option>`).join("")}
                </select>
              </label>
            </div>
            <label class="inline-flex items-center gap-2 text-xs font-semibold text-[#eab308] cursor-pointer">
              <input type="checkbox" data-bind-bool="shieldRaised" ${state.shieldRaised ? "checked" : ""} class="rounded">
              <span>${isEn ? "Raise a Shield [1] active in AC calculation" : "Lever le bouclier [1] actif dans le calcul de CA"}</span>
            </label>
            <div class="rounded-xl bg-[#0d1017] border border-[#d4af37]/40 px-3.5 py-2.5 text-xs">
              <div class="font-bold text-white">${isEn ? "Detailed AC Formula:" : "Formule détaillée de la CA :"} <span class="font-mono text-[#eab308] text-sm ml-1">${stats.ac.total}</span></div>
              <div class="font-mono text-[#94a3b8] mt-0.5">= ${esc(stats.ac.formula)}</div>
            </div>
          </div>

          <!-- Weapons -->
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-serif text-lg font-bold text-[#d4af37]">⚔ ${isEn ? "Weapons & Fundamental Runes" : "Armes & Runes Fondamentales"}</h2>
              ${(state.weapons || []).length < 3 ? `<button type="button" data-action="addWeapon" class="px-3 py-1.5 rounded-lg bg-[#0d1017] border border-[#d4af37]/60 text-xs font-bold text-[#eab308]">+ ${isEn ? "Add Weapon" : "Ajouter une arme"}</button>` : ""}
            </div>
            <div class="space-y-3">
              ${stats.strikes.map((st, idx) => `
                <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3.5 space-y-2.5 text-xs">
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <select data-weapon-field="weaponId" data-widx="${idx}" class="px-2.5 py-2 rounded-lg bg-[#161b26] border border-[#283044] text-white">${weaponOpts(st.weapon.id)}</select>
                    <select data-weapon-field="potency" data-widx="${idx}" class="px-2.5 py-2 rounded-lg bg-[#161b26] border border-[#283044] text-white">
                      ${(runes.weaponPotency || []).map((r) => `<option value="${r.val}"${st.potency === r.val ? " selected" : ""}>${esc(isEn ? r.en : r.fr)}</option>`).join("")}
                    </select>
                    <div class="flex gap-1.5">
                      <select data-weapon-field="striking" data-widx="${idx}" class="flex-1 px-2.5 py-2 rounded-lg bg-[#161b26] border border-[#283044] text-white">
                        ${(runes.weaponStriking || []).map((r) => `<option value="${r.dice}"${st.striking === r.dice ? " selected" : ""}>${esc(isEn ? r.en : r.fr)}</option>`).join("")}
                      </select>
                      ${(state.weapons || []).length > 1 ? `<button type="button" data-action="removeWeapon" data-widx="${idx}" class="px-2.5 rounded-lg bg-red-950/60 border border-red-700/60 text-red-300 font-bold">✕</button>` : ""}
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div class="rounded-lg bg-[#161b26] border border-[#283044] px-3 py-2">
                      <div class="flex items-center justify-between"><span class="text-[#94a3b8] font-semibold">${isEn ? "Attack & MAP" : "Attaque & PAM"}</span><span class="font-mono font-bold text-[#eab308]">${esc(st.mapStr)}</span></div>
                      <div class="font-mono text-[11px] text-[#94a3b8] mt-0.5">= ${esc(st.atkFormula)}</div>
                    </div>
                    <div class="rounded-lg bg-[#161b26] border border-[#283044] px-3 py-2">
                      <div class="flex items-center justify-between"><span class="text-[#94a3b8] font-semibold">${isEn ? "Damage" : "Dégâts"}</span><span class="font-mono font-bold text-emerald-300">${esc(st.dmgShort)}</span></div>
                      <div class="font-mono text-[11px] text-[#94a3b8] mt-0.5">= ${esc(st.dmgFormula)}</div>
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Bulk & Math-Impacting General Feats -->
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-3 text-xs">
            <h2 class="font-serif text-base font-bold text-[#d4af37]">🎒 ${isEn ? "Bulk & Core Stat General Feats" : "Encombrement & Dons Généraux de Stats"}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label class="flex items-center gap-2 rounded-xl bg-[#0d1017] border border-[#283044] p-3 cursor-pointer">
                <input type="checkbox" data-bind-bool="featToughness" ${state.featToughness ? "checked" : ""}>
                <span><strong>${isEn ? "Toughness" : "Robustesse"}</strong> (+${stats.level} ${isEn ? "HP" : "PV"})</span>
              </label>
              <label class="flex items-center gap-2 rounded-xl bg-[#0d1017] border border-[#283044] p-3 cursor-pointer">
                <input type="checkbox" data-bind-bool="featFleet" ${state.featFleet ? "checked" : ""}>
                <span><strong>${isEn ? "Fleet" : "Vélocité"}</strong> (+5 ft)</span>
              </label>
              <label class="space-y-1 rounded-xl bg-[#0d1017] border border-[#283044] p-2.5">
                <span class="text-[10px] font-bold uppercase text-[#94a3b8]">${isEn ? "Canny Acumen (Expert / Master at 17)" : "Sens Aiguisé (Expert / Maître niv. 17)"}</span>
                <select data-bind="featCannyAcumen" class="w-full px-2 py-1 rounded bg-[#161b26] border border-[#283044] text-white">
                  <option value="none"${state.featCannyAcumen === "none" ? " selected" : ""}>— ${isEn ? "None" : "Aucun"} —</option>
                  <option value="perception"${state.featCannyAcumen === "perception" ? " selected" : ""}>Perception</option>
                  <option value="fort"${state.featCannyAcumen === "fort" ? " selected" : ""}>${isEn ? "Fortitude" : "Vigueur"}</option>
                  <option value="ref"${state.featCannyAcumen === "ref" ? " selected" : ""}>${isEn ? "Reflex" : "Réflexes"}</option>
                  <option value="will"${state.featCannyAcumen === "will" ? " selected" : ""}>${isEn ? "Will" : "Volonté"}</option>
                </select>
              </label>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0d1017] border ${stats.bulk.isEncumbered ? "border-red-600 text-red-200" : "border-[#283044] text-[#cbd5e1]"} px-3.5 py-2.5">
              <div><strong>${isEn ? "Bulk:" : "Encombrement :"}</strong> ${stats.bulk.total} / ${isEn ? "Encumbered" : "Encombré"} ${stats.bulk.encumbered} (5 + FOR) / Max ${stats.bulk.max} (10 + FOR)</div>
              <label class="inline-flex items-center gap-2">
                <span>${isEn ? "Backpack Bulk:" : "Sac / divers :"}</span>
                <input type="number" min="0" max="30" step="0.5" data-bind-num="extraBulk" value="${state.extraBulk}" class="w-16 px-2 py-1 rounded bg-[#161b26] border border-[#283044] text-white font-mono">
              </label>
            </div>
            <div class="flex justify-between pt-2">
              <button type="button" data-step-jump="skills" class="px-4 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-xs font-semibold text-[#e6e9f0]">← ${isEn ? "Skills" : "Compétences"}</button>
              <button type="button" data-step-jump="feats" class="px-4 py-2 rounded-xl bg-[#d4af37] text-[#0d1017] text-xs font-bold">${isEn ? "Next: Feats & Spells →" : "Suivant : Dons & Sorts →"}</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderStepFeats(stats, isEn) {
      const badgeCls = {
        anc: "bg-emerald-950/60 text-emerald-300 border-emerald-700/60",
        cls: "bg-amber-950/60 text-[#eab308] border-amber-700/60",
        sk: "bg-sky-950/60 text-sky-300 border-sky-700/60",
        gen: "bg-slate-800 text-slate-200 border-slate-600",
        fa: "bg-purple-950/60 text-purple-300 border-purple-700/60"
      };

      const spellBlock = stats.spells ? `
        <div class="bg-[#161b26] border border-[#d4af37]/45 rounded-2xl p-5 space-y-3 text-xs">
          <h2 class="font-serif text-lg font-bold text-[#d4af37]">✨ ${isEn ? "Spellcasting & Spell Slots" : "Magie & Emplacements de Sorts"} (${esc(stats.spells.tradition)})</h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3">
              <div class="text-[10px] uppercase text-[#94a3b8]">${isEn ? "Spell Attack" : "Attaque de Sort"}</div>
              <div class="text-lg font-extrabold font-mono text-[#eab308]">${sign(stats.spells.atk)}</div>
              <div class="text-[11px] font-mono text-[#94a3b8]">= ${esc(stats.spells.atkFormula)}</div>
            </div>
            <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3">
              <div class="text-[10px] uppercase text-[#94a3b8]">${isEn ? "Spell DC" : "DD de Sort"}</div>
              <div class="text-lg font-extrabold font-mono text-sky-300">${stats.spells.dc}</div>
              <div class="text-[11px] font-mono text-[#94a3b8]">= ${esc(stats.spells.dcFormula)}</div>
            </div>
            <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3">
              <div class="text-[10px] uppercase text-[#94a3b8]">${isEn ? "Cantrip Rank & Focus" : "Rang Tours & Focalisation"}</div>
              <div class="text-base font-extrabold text-white">${isEn ? `Rank ${stats.spells.cantripRank}` : `Rang ${stats.spells.cantripRank}`} • ${stats.spells.focus} FP</div>
              <div class="text-[11px] text-[#94a3b8]">⌈${stats.level} / 2⌉ = ${stats.spells.cantripRank}</div>
            </div>
          </div>
          ${stats.spells.slots ? `
            <div class="flex flex-wrap gap-2">
              ${Object.entries(stats.spells.slots).map(([rk, cnt]) =>
                `<div class="px-3 py-1.5 rounded-lg bg-[#0d1017] border border-[#d4af37]/40 font-mono"><span class="text-[#94a3b8]">${isEn ? "R" : "Rg "}${rk}:</span> <strong class="text-white">${cnt}</strong></div>`
              ).join("")}
            </div>
          ` : ""}
          ${stats.spells.extraNoteFr ? `<div class="rounded-lg bg-sky-950/35 border border-sky-700/45 px-3 py-2 text-sky-200">${esc(isEn ? stats.spells.extraNoteEn : stats.spells.extraNoteFr)}</div>` : ""}
        </div>
      ` : "";

      return `
        <div class="space-y-5">
          ${spellBlock}
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h2 class="font-serif text-lg font-bold text-[#d4af37]">📜 ${isEn ? `Feat Progression Slots (Levels 1–${stats.level})` : `Emplacements de Dons Débloqués (Niveaux 1–${stats.level})`}</h2>
              <span class="text-xs font-mono text-[#94a3b8]">${stats.featSlots.length} ${isEn ? "slots" : "emplacements"}</span>
            </div>
            <div class="space-y-2 max-h-[28rem] overflow-y-auto pr-1">
              ${stats.featSlots.map((sl) => `
                <div class="flex flex-col sm:flex-row sm:items-center gap-2 rounded-xl bg-[#0d1017] border border-[#283044] px-3 py-2 text-xs">
                  <span class="shrink-0 px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${badgeCls[sl.type]}">${esc(isEn ? sl.labelEn : sl.labelFr)}</span>
                  <input type="text" data-feat-slot="${sl.key}" value="${esc((state.featNotes && state.featNotes[sl.key]) || "")}" placeholder="${isEn ? "Note your chosen feat here..." : "Note ton don choisi ici..."}" class="flex-1 bg-transparent text-white placeholder-[#64748b] focus:outline-none">
                </div>
              `).join("")}
            </div>
            <div class="flex justify-between pt-2">
              <button type="button" data-step-jump="gear" class="px-4 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-xs font-semibold text-[#e6e9f0]">← ${isEn ? "Gear" : "Équipement"}</button>
              <button type="button" data-step-jump="sheet" class="px-4 py-2 rounded-xl bg-[#d4af37] text-[#0d1017] text-xs font-bold">${isEn ? "View Full Sheet & All Formulas →" : "Voir la Fiche Complète & Toutes les Formules →"}</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderSideSummary(stats, isEn) {
      return `
        <div class="sticky top-20 space-y-4">
          <div class="bg-[#161b26] border border-[#d4af37]/50 rounded-2xl p-5 shadow-2xl space-y-4">
            <div class="border-b border-[#283044] pb-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h2 class="font-serif text-lg font-extrabold text-white leading-tight">${esc(state.name || "Héros")}</h2>
                  <div class="text-xs text-[#eab308] font-semibold mt-0.5">
                    ${esc(isEn ? stats.anc.name : stats.anc.nameFr)}${stats.vh ? ` (${esc(isEn ? stats.vh.name : stats.vh.nameFr)})` : ""} • ${esc(isEn ? stats.cls.name : stats.cls.nameFr)} ${isEn ? "Lv" : "Niv."} ${stats.level}
                  </div>
                  <div class="text-[11px] text-[#94a3b8]">${esc(isEn ? stats.bg.name : stats.bg.nameFr)} • ${esc(stats.anc.vision)}</div>
                </div>
                <button type="button" data-step-jump="sheet" class="px-2.5 py-1.5 rounded-lg bg-[#d4af37] text-[#0d1017] text-[11px] font-bold shrink-0">${isEn ? "Full Sheet" : "Fiche"}</button>
              </div>
            </div>

              <div class="text-xs font-bold text-sky-300 bg-sky-950/30 border border-sky-700/40 rounded-xl px-3 py-2 ${guideMode ? "" : "hidden"}">
                📖 ${isEn ? "Live Formula Panel: every stat below updates automatically with its exact PF2e calculation breakdown." : "Panneau de calcul en direct : chaque stat ci-dessous se recalcule en temps réel avec sa formule PF2e complète."}
              </div>

            <!-- 6 Attributes Mini Strip -->
            <div class="grid grid-cols-6 gap-1.5 text-center">
              ${ATTRS.map((a) => `
                <div class="rounded-lg bg-[#0d1017] border ${a === stats.keyAttr ? "border-[#d4af37]" : "border-[#283044]"} py-1.5">
                  <div class="text-[9.5px] font-bold text-[#94a3b8]">${isEn ? a : ATTR_FR[a]}</div>
                  <div class="text-sm font-extrabold font-mono text-white">${sign(stats.attrMods[a])}</div>
                </div>
              `).join("")}
            </div>

            <!-- Key Defenses with Explicit Formulas -->
            <div class="space-y-2 text-xs">
              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3">
                <div class="flex items-center justify-between"><span class="font-bold text-emerald-300">❤ ${isEn ? "Max Hit Points" : "Points de Vie Max"}</span><span class="font-mono text-lg font-extrabold text-white">${stats.hp.total}</span></div>
                <div class="font-mono text-[10.5px] text-[#94a3b8] mt-0.5">= ${esc(stats.hp.formula)}</div>
              </div>

              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3">
                <div class="flex items-center justify-between"><span class="font-bold text-sky-300">🛡 ${isEn ? "Armor Class (AC)" : "Classe d'Armure (CA)"}</span><span class="font-mono text-lg font-extrabold text-white">${stats.ac.total}</span></div>
                <div class="font-mono text-[10.5px] text-[#94a3b8] mt-0.5">= ${esc(stats.ac.formula)}</div>
              </div>

              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3">
                <div class="flex items-center justify-between"><span class="font-bold text-[#eab308]">👁 Perception</span><span class="font-mono text-base font-extrabold text-white">${sign(stats.perception.total)}</span></div>
                <div class="font-mono text-[10.5px] text-[#94a3b8] mt-0.5">= ${esc(stats.perception.formula)}</div>
              </div>

              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3 space-y-2">
                <div class="text-[10.5px] font-bold uppercase tracking-wider text-[#d4af37]">${isEn ? "Saving Throws" : "Jets de Sauvegarde"}</div>
                ${stats.saves.map((sv) => `
                  <div class="border-t border-[#283044]/60 pt-1.5 first:border-t-0 first:pt-0">
                    <div class="flex items-center justify-between">
                      <span class="font-semibold text-white">${esc(isEn ? sv.labelEn : sv.labelFr)} <span class="px-1 rounded border text-[9px] font-bold ${RANK_BADGE[sv.rank]}">${sv.rank}</span></span>
                      <span class="font-mono font-extrabold text-[#eab308]">${sign(sv.total)}</span>
                    </div>
                    <div class="font-mono text-[10px] text-[#94a3b8]">= ${esc(sv.formula)}</div>
                    ${sv.note ? `<div class="text-[10px] text-sky-300">${esc(sv.note)}</div>` : ""}
                  </div>
                `).join("")}
              </div>

              <div class="grid grid-cols-2 gap-2">
                <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-2.5">
                  <div class="text-[10px] uppercase text-[#94a3b8]">${isEn ? "Class DC" : "DD de Classe"}</div>
                  <div class="font-mono text-base font-extrabold text-white">${stats.classDc.total}</div>
                  <div class="font-mono text-[9.5px] text-[#94a3b8] leading-tight">= ${esc(stats.classDc.formula)}</div>
                </div>
                <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-2.5">
                  <div class="text-[10px] uppercase text-[#94a3b8]">${isEn ? "Speed" : "Vitesse"}</div>
                  <div class="font-mono text-base font-extrabold text-white">${stats.speed.total} ft <span class="text-[11px] font-normal text-[#94a3b8]">(${stats.speed.meters} m)</span></div>
                  <div class="font-mono text-[9.5px] text-[#94a3b8] leading-tight">${esc(stats.speed.formula)}</div>
                </div>
              </div>

              ${stats.spells ? `
                <div class="rounded-xl bg-[#0d1017] border border-purple-700/50 p-3">
                  <div class="flex items-center justify-between"><span class="font-bold text-purple-300">✨ ${isEn ? "Spell Atk / DC" : "Sort Att. / DD"}</span><span class="font-mono font-extrabold text-white">${sign(stats.spells.atk)} / DD ${stats.spells.dc}</span></div>
                  <div class="font-mono text-[10px] text-[#94a3b8] mt-0.5">= ${esc(stats.spells.dcFormula)}</div>
                </div>
              ` : ""}

              <!-- Strikes Compact -->
              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3 space-y-2">
                <div class="text-[10.5px] font-bold uppercase tracking-wider text-[#d4af37]">⚔ ${isEn ? "Weapon Strikes" : "Frappes d'Armes"}</div>
                ${stats.strikes.map((st) => `
                  <div class="border-t border-[#283044]/60 pt-1.5 first:border-t-0 first:pt-0">
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-bold text-white">${esc(isEn ? st.weapon.name : st.weapon.nameFr)}</span>
                      <span class="font-mono font-bold text-[#eab308]">${esc(st.mapStr)}</span>
                    </div>
                    <div class="flex items-center justify-between text-[10.5px]">
                      <span class="font-mono text-[#94a3b8]">= ${esc(st.atkFormula)}</span>
                      <span class="font-mono font-bold text-emerald-300">${esc(st.dmgShort)}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderStepFullSheet(stats, isEn) {
      return `
        <div class="bg-[#161b26] border border-[#d4af37]/60 rounded-2xl p-6 sm:p-8 space-y-6">
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-[#283044] pb-4">
            <div>
              <h2 class="font-serif text-2xl sm:text-3xl font-extrabold text-white">${esc(state.name || "Héros")}</h2>
              <div class="text-sm text-[#eab308] font-bold mt-1">
                ${esc(isEn ? stats.anc.name : stats.anc.nameFr)}${stats.vh ? ` (${esc(isEn ? stats.vh.name : stats.vh.nameFr)})` : (state.heritageName ? ` (${esc(state.heritageName)})` : "")}
                • ${esc(isEn ? stats.bg.name : stats.bg.nameFr)}
                • ${esc(isEn ? stats.cls.name : stats.cls.nameFr)} ${isEn ? "Level" : "Niveau"} ${stats.level}
              </div>
              <div class="text-xs text-[#94a3b8] mt-1">
                ${isEn ? "Size" : "Taille"}: ${esc((stats.anc.sizes || []).join("/"))} • Vision: ${esc(stats.anc.vision)} • ${isEn ? "Languages" : "Langues"}: ${esc((stats.anc.languages || []).join(", "))}
                ${stats.pwl ? " • [Proficiency Without Level]" : ""}${state.freeArchetype ? " • [Free Archetype]" : ""}
              </div>
            </div>
            <div class="flex gap-2 no-print">
              <button type="button" data-step-jump="abc" class="px-3 py-2 rounded-xl bg-[#0d1017] border border-[#283044] text-xs font-semibold text-[#e6e9f0]">← ${isEn ? "Back to Editor" : "Retour à l'éditeur"}</button>
              <button type="button" onclick="window.print()" class="px-3.5 py-2 rounded-xl bg-[#d4af37] text-[#0d1017] text-xs font-bold">🖨 ${isEn ? "Print Sheet" : "Imprimer la fiche"}</button>
            </div>
          </div>

          <!-- Attributes Table -->
          <div class="space-y-2">
            <h3 class="font-serif text-base font-bold text-[#d4af37]">1. ${isEn ? "Attributes & Detailed Boost History" : "Attributs & Historique Détaillé des Améliorations"}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              ${ATTRS.map((a) => `
                <div class="rounded-xl bg-[#0d1017] border ${a === stats.keyAttr ? "border-[#d4af37]" : "border-[#283044]"} p-3">
                  <div class="flex items-center justify-between"><span class="font-bold text-white">${esc(isEn ? ATTR_FULL_EN[a] : ATTR_FULL_FR[a])}</span><span class="font-mono text-lg font-extrabold text-[#eab308]">${sign(stats.attrMods[a])}${stats.attrPartial[a] ? "½" : ""}</span></div>
                  <div class="font-mono text-[10.5px] text-[#94a3b8] mt-1">${esc(stats.attrBreakdowns[a])}</div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Combat & Defenses -->
          <div class="space-y-2">
            <h3 class="font-serif text-base font-bold text-[#d4af37]">2. ${isEn ? "Combat, Defenses & Complete Formulas" : "Combat, Défenses & Formules Complètes"}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3.5"><div class="flex justify-between font-bold text-white text-sm"><span>❤ ${isEn ? "Hit Points" : "Points de Vie"}</span><span class="font-mono text-emerald-300">${stats.hp.total}</span></div><div class="font-mono text-[11px] text-[#94a3b8] mt-1">= ${esc(stats.hp.formula)}</div></div>
              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3.5"><div class="flex justify-between font-bold text-white text-sm"><span>🛡 ${isEn ? "Armor Class" : "Classe d'Armure"}</span><span class="font-mono text-sky-300">${stats.ac.total}</span></div><div class="font-mono text-[11px] text-[#94a3b8] mt-1">= ${esc(stats.ac.formula)}</div></div>
              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3.5"><div class="flex justify-between font-bold text-white text-sm"><span>👁 Perception</span><span class="font-mono text-[#eab308]">${sign(stats.perception.total)}</span></div><div class="font-mono text-[11px] text-[#94a3b8] mt-1">= ${esc(stats.perception.formula)}</div></div>
              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3.5"><div class="flex justify-between font-bold text-white text-sm"><span>🏃 ${isEn ? "Speed & Bulk" : "Vitesse & Encombrement"}</span><span class="font-mono text-white">${stats.speed.total} ft (${stats.speed.meters} m) • Bulk ${stats.bulk.total}/${stats.bulk.encumbered}</span></div><div class="font-mono text-[11px] text-[#94a3b8] mt-1">${esc(stats.speed.formula)}</div></div>
              ${stats.saves.map((sv) => `
                <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3.5">
                  <div class="flex justify-between font-bold text-white text-sm"><span>${esc(isEn ? sv.labelEn : sv.labelFr)} (${sv.rank})</span><span class="font-mono text-[#eab308]">${sign(sv.total)}</span></div>
                  <div class="font-mono text-[11px] text-[#94a3b8] mt-1">= ${esc(sv.formula)}</div>
                  ${sv.note ? `<div class="text-[11px] text-sky-300 mt-0.5">${esc(sv.note)}</div>` : ""}
                </div>
              `).join("")}
              <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3.5"><div class="flex justify-between font-bold text-white text-sm"><span>🎯 ${isEn ? "Class DC" : "DD de Classe"}</span><span class="font-mono text-white">${stats.classDc.total}</span></div><div class="font-mono text-[11px] text-[#94a3b8] mt-1">= ${esc(stats.classDc.formula)}</div></div>
            </div>
          </div>

          <!-- Strikes -->
          <div class="space-y-2">
            <h3 class="font-serif text-base font-bold text-[#d4af37]">3. ${isEn ? "Weapon Strikes & Damage Formulas" : "Frappes d'Armes & Formules de Dégâts"}</h3>
            <div class="space-y-2 text-xs">
              ${stats.strikes.map((st) => `
                <div class="rounded-xl bg-[#0d1017] border border-[#283044] p-3.5 grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div>
                    <div class="font-bold text-white text-sm">${esc(isEn ? st.weapon.name : st.weapon.nameFr)} <span class="font-mono text-[#eab308] ml-1">${esc(st.mapStr)}</span></div>
                    <div class="font-mono text-[11px] text-[#94a3b8] mt-0.5">${isEn ? "Attack" : "Attaque"} = ${esc(st.atkFormula)}</div>
                  </div>
                  <div>
                    <div class="font-bold text-emerald-300 text-sm">${esc(st.dmgShort)}</div>
                    <div class="font-mono text-[11px] text-[#94a3b8] mt-0.5">${isEn ? "Damage" : "Dégâts"} = ${esc(st.dmgFormula)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Spells if Caster -->
          ${stats.spells ? `
            <div class="space-y-2">
              <h3 class="font-serif text-base font-bold text-[#d4af37]">4. ${isEn ? "Spellcasting" : "Incantation"} (${esc(stats.spells.tradition)})</h3>
              <div class="rounded-xl bg-[#0d1017] border border-purple-700/50 p-3.5 text-xs space-y-1.5">
                <div class="font-bold text-white">${isEn ? "Spell Attack" : "Attaque de Sort"}: <span class="font-mono text-[#eab308]">${sign(stats.spells.atk)}</span> (${esc(stats.spells.atkFormula)}) • ${isEn ? "Spell DC" : "DD de Sort"}: <span class="font-mono text-sky-300">${stats.spells.dc}</span> (${esc(stats.spells.dcFormula)})</div>
                ${stats.spells.slots ? `<div class="font-mono text-[#cbd5e1]">${isEn ? "Slots/day:" : "Emplacements/jour :"} ${Object.entries(stats.spells.slots).map(([r, c]) => `Rg${r}:${c}`).join(" • ")} • Focus: ${stats.spells.focus}</div>` : ""}
              </div>
            </div>
          ` : ""}

          <!-- 16 Skills -->
          <div class="space-y-2">
            <h3 class="font-serif text-base font-bold text-[#d4af37]">${stats.spells ? "5" : "4"}. ${isEn ? "All 16 Skills (Detailed Math)" : "Les 16 Compétences (Calculs Détaillés)"}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              ${stats.skills.map((sk) => `
                <div class="rounded-lg bg-[#0d1017] border border-[#283044] px-3 py-2 flex items-center justify-between gap-2">
                  <div>
                    <span class="font-bold text-white">${esc(isEn ? sk.id : sk.fr)}</span>
                    <span class="ml-1 px-1.5 py-0.5 rounded border text-[9px] font-bold ${RANK_BADGE[sk.rank]}">${sk.rank}</span>
                    <div class="font-mono text-[10px] text-[#94a3b8]">= ${esc(sk.formula)}</div>
                  </div>
                  <span class="font-mono text-sm font-extrabold text-[#eab308]">${sign(sk.total)}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Feats Noted -->
          <div class="space-y-2">
            <h3 class="font-serif text-base font-bold text-[#d4af37]">${stats.spells ? "6" : "5"}. ${isEn ? "Feats & Gear Summary" : "Dons & Équipement"}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              ${stats.featSlots.map((sl) => {
                const note = (state.featNotes && state.featNotes[sl.key]) || "—";
                return `<div class="rounded-lg bg-[#0d1017] border border-[#283044] px-3 py-1.5 flex justify-between gap-2"><span class="text-[#94a3b8]">${esc(isEn ? sl.labelEn : sl.labelFr)}</span><strong class="text-white">${esc(note)}</strong></div>`;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    }

    // --- EVENT DELEGATION ---
    root.addEventListener("change", (ev) => {
      const t = ev.target;
      if (t.matches("[data-bind]")) {
        const k = t.getAttribute("data-bind");
        state[k] = t.value;
        if (k === "classId") {
          const c = datasets.classes.find((x) => x.id === state.classId);
          if (c && !c.keyAttrs.includes(state.keyAttr)) state.keyAttr = c.keyAttrs[0];
        }
        if (k === "ancestryId") state.heritageName = "";
        persist(); renderAll();
      } else if (t.matches("[data-bind-num]")) {
        state[t.getAttribute("data-bind-num")] = Number(t.value) || 0;
        persist(); renderAll();
      } else if (t.matches("[data-bind-bool]")) {
        state[t.getAttribute("data-bind-bool")] = !!t.checked;
        persist(); renderAll();
      } else if (t.matches("[data-skill-item]")) {
        state.skillItemBonus = state.skillItemBonus || {};
        state.skillItemBonus[t.getAttribute("data-skill-item")] = parseInt(t.value, 10) || 0;
        persist(); renderAll();
      } else if (t.matches("[data-weapon-field]")) {
        const idx = parseInt(t.getAttribute("data-widx"), 10);
        const fld = t.getAttribute("data-weapon-field");
        if (state.weapons && state.weapons[idx]) {
          state.weapons[idx][fld] = fld === "weaponId" ? t.value : (parseInt(t.value, 10) || 0);
          persist(); renderAll();
        }
      }
    });

    root.addEventListener("input", (ev) => {
      const t = ev.target;
      if (t.matches("[data-feat-slot]")) {
        state.featNotes = state.featNotes || {};
        state.featNotes[t.getAttribute("data-feat-slot")] = t.value;
        persist();
      }
    });

    root.addEventListener("click", (ev) => {
      const stepBtn = ev.target.closest("[data-step], [data-step-jump]");
      if (stepBtn) {
        activeStep = stepBtn.getAttribute("data-step") || stepBtn.getAttribute("data-step-jump");
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const presetBtn = ev.target.closest("[data-preset]");
      if (presetBtn) {
        const p = PRESETS[parseInt(presetBtn.getAttribute("data-preset"), 10)];
        if (p) {
          const nb = p.build();
          roster.push(nb);
          state = nb;
          activeId = nb.id;
          persist(); renderAll();
        }
        return;
      }

      const actBtn = ev.target.closest("[data-action]");
      if (actBtn) {
        const act = actBtn.getAttribute("data-action");
        if (act === "setKeyAttr") state.keyAttr = actBtn.getAttribute("data-val");
        else if (act === "setHeritageMode") state.heritageMode = actBtn.getAttribute("data-val");
        else if (act === "addWeapon") {
          state.weapons = state.weapons || [];
          if (state.weapons.length < 3) state.weapons.push({ weaponId: "dagger", potency: 0, striking: 1 });
        } else if (act === "removeWeapon") {
          const idx = parseInt(actBtn.getAttribute("data-widx"), 10);
          if (state.weapons && state.weapons.length > 1) state.weapons.splice(idx, 1);
        }
        persist(); renderAll();
        return;
      }

      const bBtn = ev.target.closest("[data-boost-group]");
      if (bBtn) {
        const grp = bBtn.getAttribute("data-boost-group");
        const attr = bBtn.getAttribute("data-attr");
        const stats = computeStats(state, datasets, lang === "en");

        if (grp === "ancFree") {
          const maxC = stats.ancFreeCount;
          let arr = (state.boosts.ancFree || []).slice(0, maxC);
          if (arr.includes(attr)) arr = arr.filter((x) => x !== attr);
          else {
            if (arr.length >= maxC) arr.shift();
            arr.push(attr);
          }
          state.boosts.ancFree = arr;
        } else if (grp === "bgToggle") {
          if (state.boosts.bgChoice === attr) {
            // do nothing if single-choice, or swap
          } else if (state.boosts.bgFree === attr) {
            state.boosts.bgFree = "";
          } else if (!stats.bgAllowed.length || stats.bgAllowed.includes(attr)) {
            if (!state.boosts.bgChoice || (stats.bgAllowed.length && !stats.bgAllowed.includes(state.boosts.bgChoice))) {
              state.boosts.bgChoice = attr;
            } else if (!stats.isSingleBoostBg && !state.boosts.bgFree) {
              state.boosts.bgFree = attr;
            } else {
              state.boosts.bgChoice = attr;
              if (state.boosts.bgFree === attr) state.boosts.bgFree = "";
            }
          } else if (!stats.isSingleBoostBg) {
            state.boosts.bgFree = attr;
          }
        } else {
          let arr = Array.isArray(state.boosts[grp]) ? [...state.boosts[grp]] : [];
          if (arr.includes(attr)) arr = arr.filter((x) => x !== attr);
          else {
            if (arr.length >= 4) arr.shift();
            arr.push(attr);
          }
          state.boosts[grp] = arr;
        }
        persist(); renderAll();
        return;
      }

      const skBtn = ev.target.closest("[data-skill-rank]");
      if (skBtn) {
        state.skillRanks = state.skillRanks || {};
        state.skillRanks[skBtn.getAttribute("data-skill-rank")] = skBtn.getAttribute("data-rank");
        persist(); renderAll();
        return;
      }
    });

    // Top controls bindings
    document.getElementById("bldCharName")?.addEventListener("input", (e) => {
      state.name = e.target.value;
      persist();
      const opt = document.querySelector(`#bldRosterSelect option[value="${state.id}"]`);
      if (opt) opt.textContent = `${state.name || "Héros"} (Niv. ${state.level})`;
    });
    document.getElementById("bldLvMinus")?.addEventListener("click", () => {
      state.level = Math.max(1, (state.level || 1) - 1);
      persist(); renderAll();
    });
    document.getElementById("bldLvPlus")?.addEventListener("click", () => {
      state.level = Math.min(20, (state.level || 1) + 1);
      persist(); renderAll();
    });
    document.getElementById("bldLevelSelect")?.addEventListener("change", (e) => {
      state.level = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1));
      persist(); renderAll();
    });
    document.getElementById("optGuideBtn")?.addEventListener("click", () => setGuideMode(!guideMode));
    document.getElementById("optAltBoosts")?.addEventListener("change", (e) => { state.altAncestryBoosts = e.target.checked; persist(); renderAll(); });
    document.getElementById("optFreeArch")?.addEventListener("change", (e) => { state.freeArchetype = e.target.checked; persist(); renderAll(); });
    document.getElementById("optPwl")?.addEventListener("change", (e) => { state.profWithoutLevel = e.target.checked; persist(); renderAll(); });

    document.getElementById("bldRosterSelect")?.addEventListener("change", (e) => {
      const found = roster.find((c) => c.id === e.target.value);
      if (found) { state = found; activeId = found.id; persist(); renderAll(); }
    });
    document.getElementById("bldNewCharBtn")?.addEventListener("click", () => {
      const nb = createDefaultBuild(`Héros #${roster.length + 1}`);
      roster.push(nb);
      state = nb;
      activeId = nb.id;
      persist(); renderAll();
    });
    document.getElementById("bldDelCharBtn")?.addEventListener("click", () => {
      if (roster.length <= 1) return;
      roster = roster.filter((c) => c.id !== state.id);
      state = roster[0];
      activeId = state.id;
      persist(); renderAll();
    });
    document.getElementById("bldExportBtn")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = (state.name || "pf2e-character").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    document.getElementById("bldImportInput")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.classId) {
            parsed.id = "char-" + Date.now();
            roster.push(parsed);
            state = parsed;
            activeId = parsed.id;
            persist(); renderAll();
          }
        } catch (_) {}
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    function applyLang(nextLang) {
      lang = nextLang === "en" ? "en" : "fr";
      document.documentElement.lang = lang;
      document.documentElement.setAttribute("data-lang", lang);
      document.title = lang === "en"
        ? "PF2e Remaster Character Builder (Pathbuilder-style) — Detailed Stat Calculations"
        : "Constructeur de Personnage PF2e Remaster (Style Pathbuilder) — Calculs Détaillés";
      if (core) {
        core.applyBilingualDom(lang);
        core.updateLangButtons(lang);
        core.updateThemeButtons(core.getTheme());
      }
      renderAll();
    }

    document.getElementById("bldLangBtn")?.addEventListener("click", () => {
      if (core) core.setLang(lang === "fr" ? "en" : "fr");
    });
    document.getElementById("bldPrintBtn")?.addEventListener("click", () => {
      activeStep = "sheet";
      renderAll();
      setTimeout(() => window.print(), 100);
    });
    if (core) {
      core.onLangChange((next) => { if (next !== lang) applyLang(next); });
    }

    applyLang(lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : global);
