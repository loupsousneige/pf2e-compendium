/**
 * Recall Knowledge & Cantrips Guide — Modular UI Controller
 * Depends on: PF2ECore (assets/pf2e-core.js) and PF2E_DATA.CANTRIPS_QUICK_REF (data/rules.js).
 */
(function () {
  "use strict";

  const {
    LEVEL_DC,
    evaluateDegree,
    evaluateCantrip,
    bindButtonGroup,
    storage,
    escapeHtml
  } = window.PF2ECore;
  const CANTRIPS = (window.PF2E_DATA && window.PF2E_DATA.CANTRIPS_QUICK_REF) || [];

  // =========================================================================
  // 0. PLAYER / GM TOGGLE & FR/EN LANGUAGE SWITCHER
  // =========================================================================
  const LANG_KEY = "pf2e_rk_lang_v1";
  const GM_KEY = "pf2e_rk_gm_v1";
  let lang = window.PF2ECore.getLang("fr", LANG_KEY);
  let showGm = storage.getJSON(GM_KEY, true);

  const toggleGmBtn = document.getElementById("toggleRkGmBtn");
  const toggleLangBtn = document.getElementById("toggleRkLangBtn");

  const UI_STRINGS = {
    fr: {
      gmOn: "Mode MJ : ON",
      gmOff: "Mode Joueur",
      langBtn: "Langue : FR",
      navRk: "1. Recall Knowledge",
      navCantrips: "2. Cantrips",
      navExamples: "3. Exemples de Combat",
      navSim: "Simulateur MJ",
      navEnc: "Encyclopédie EN ↗",
      navClassesGuide: "Guide 25 Classes ↗",
      navBestiaryGuide: "Bestiaire 40 ↗",
      navTraitsGuide: "561 Traits ↗",
      heroTitle: 'Maîtriser <span class="text-[#d4af37]">Recall Knowledge</span> &amp; les <span class="text-[#d4af37]">Cantrips</span>',
      rkTitle: "1. Recall Knowledge (Se souvenir)",
      cantripTitle: "2. Les Cantrips (Tours de magie)",
      cantripCalcTitle: "Calculateur Cantrip : Rang, Dégâts &amp; Sauvegarde",
      examplesTitle: "3. Exemples de Tours de Combat : Recall Knowledge + Cantrips",
      simTitle: "Simulateur de Jet Secret — Recall Knowledge",
      rollRk: "Lancer le d20 secret du MJ",
      rollCantrip: "Lancer le d20"
    },
    en: {
      gmOn: "GM Mode: ON",
      gmOff: "Player Mode",
      langBtn: "Lang: EN",
      navRk: "1. Recall Knowledge",
      navCantrips: "2. Cantrips",
      navExamples: "3. Combat Examples",
      navSim: "GM Simulator",
      navEnc: "Encyclopedia EN ↗",
      navClassesGuide: "25 Classes Guide ↗",
      navBestiaryGuide: "40 Creatures Bestiary ↗",
      navTraitsGuide: "561 Traits ↗",
      heroTitle: 'Mastering <span class="text-[#d4af37]">Recall Knowledge</span> &amp; <span class="text-[#d4af37]">Cantrips</span>',
      rkTitle: "1. Recall Knowledge",
      cantripTitle: "2. Cantrips (Auto-Heightened Spells)",
      cantripCalcTitle: "Cantrip Calculator: Rank, Damage &amp; Save",
      examplesTitle: "3. Combat Turn Examples: Recall Knowledge + Cantrips",
      simTitle: "Secret Roll Simulator — Recall Knowledge",
      rollRk: "Roll GM Secret d20",
      rollCantrip: "Roll d20"
    }
  };

  function applyI18n() {
    const s = UI_STRINGS[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (s[key]) el.innerHTML = s[key];
    });
    if (toggleLangBtn) toggleLangBtn.textContent = s.langBtn;
    if (toggleGmBtn) {
      toggleGmBtn.textContent = showGm ? s.gmOn : s.gmOff;
      toggleGmBtn.classList.toggle("bg-[#d4af37]", showGm);
      toggleGmBtn.classList.toggle("text-[#0d1017]", showGm);
      toggleGmBtn.classList.toggle("bg-[#161b26]", !showGm);
      toggleGmBtn.classList.toggle("text-[#eab308]", !showGm);
    }
    document.body.classList.toggle("hide-gm-notes", !showGm);
  }

  // =========================================================================
  // 1. CANTRIPS BY TRADITION & TARGET DEFENSE TABLE
  // =========================================================================
  const cantripsBody = document.getElementById("cantripsTableBody");
  let activeTradition = "all";

  function renderCantripsTable() {
    if (!cantripsBody) return;
    const filtered = CANTRIPS.filter(c => activeTradition === "all" || c.traditions.includes("Toutes") || c.traditions.includes(activeTradition));
    cantripsBody.innerHTML = filtered.map(c => `
      <tr class="hover:bg-[#0d1017]/60">
        <td class="py-2.5 px-3 font-semibold text-white">${escapeHtml(c.name)} <span class="pf-act text-[10px] ml-1">${escapeHtml(c.action)}</span></td>
        <td class="py-2.5 px-3 text-sky-300">${escapeHtml(c.traditions.join(", "))}</td>
        <td class="py-2.5 px-3 font-semibold text-[#eab308]">${escapeHtml(lang === "en" ? (c.defenseEn || c.defense) : c.defense)}</td>
        <td class="py-2.5 px-3 font-mono text-[#94a3b8]">${escapeHtml(c.range)}</td>
        <td class="py-2.5 px-3 text-[#e6e9f0]/90">${escapeHtml(lang === "en" ? (c.summaryEn || c.summary) : c.summary)}</td>
      </tr>
    `).join("");
  }

  bindButtonGroup("cantripTradFilters", "cantrip-trad-btn", (btn) => {
    activeTradition = btn.dataset.trad;
    renderCantripsTable();
  });

  // =========================================================================
  // 2. CANTRIP RANK, DAMAGE & SAVE CALCULATOR
  // =========================================================================
  const ccLevel = document.getElementById("ccLevel");
  const ccSpell = document.getElementById("ccSpell");
  const ccDc = document.getElementById("ccDc");
  const ccTargetMod = document.getElementById("ccTargetMod");
  const ccDie = document.getElementById("ccDie");
  const ccDmg = document.getElementById("ccDmg");
  const ccWeakness = document.getElementById("ccWeakness");
  const ccOutput = document.getElementById("ccOutput");
  const ccRollBtn = document.getElementById("ccRollBtn");

  const DAMAGE_CANTRIPS = CANTRIPS.filter(c => c.mode === "save" || c.mode === "attack");
  if (ccSpell && DAMAGE_CANTRIPS.length) {
    ccSpell.innerHTML = DAMAGE_CANTRIPS.map(c => `<option value="${c.id}">${c.name} (${c.mode === "save" ? c.defense : c.defense})</option>`).join("");
  }

  function updateCantripLabelsForMode(spell) {
    const modLabel = document.getElementById("ccModLabel");
    const dcLabel = document.getElementById("ccDcLabel");
    if (!modLabel || !dcLabel) return;
    if (spell.mode === "attack") {
      modLabel.textContent = lang === "en" ? "Spell Attack Mod" : "Attaque de sort";
      dcLabel.textContent = lang === "en" ? "Target AC" : "CA de la cible";
    } else {
      modLabel.textContent = lang === "en" ? "Monster Save Mod" : "Bonus Sauv. monstre";
      dcLabel.textContent = lang === "en" ? "Caster Spell DC" : "DD de Sort du PJ";
    }
  }

  function evalCantripCalc(rerollDmg = false) {
    if (!ccSpell) return;
    const spell = DAMAGE_CANTRIPS.find(c => c.id === ccSpell.value) || DAMAGE_CANTRIPS[0];
    updateCantripLabelsForMode(spell);

    const charLevel = Math.max(1, Math.min(20, parseInt(ccLevel.value, 10) || 3));
    const cantripRank = Math.ceil(charLevel / 2);
    const diceCount = spell.baseDice + Math.floor((cantripRank - 1) / spell.stepRanks) * spell.dicePerRank;

    if (rerollDmg) {
      let sum = 0;
      for (let i = 0; i < diceCount; i++) sum += Math.floor(Math.random() * spell.dieSize) + 1;
      ccDmg.value = String(sum);
    }

    const res = evaluateCantrip({
      charLevel,
      baseDice: spell.baseDice,
      dicePerRank: spell.dicePerRank,
      stepRanks: spell.stepRanks,
      dieSize: spell.dieSize,
      rolledDmg: ccDmg.value,
      weakness: ccWeakness.value,
      mode: spell.mode,
      die: ccDie.value,
      mod: spell.mode === "attack" ? ccTargetMod.value : ccTargetMod.value,
      dc: ccDc.value
    });

    const degNames = lang === "en"
      ? ["Critical Failure", "Failure", "Success", "Critical Success"]
      : ["Échec Critique", "Échec", "Succès", "Succès Critique"];
    const degColors = ["text-red-400", "text-amber-400", "text-sky-400", "text-emerald-400"];
    const degLabel = degNames[res.evalRes.degreeIndex];
    const degColor = degColors[res.evalRes.degreeIndex];

    const rollSummary = spell.mode === "attack"
      ? (lang === "en"
          ? `Spell Attack ${res.evalRes.die} + (${res.evalRes.mod}) = ${res.evalRes.total} vs AC ${res.evalRes.dc}`
          : `Attaque de sort ${res.evalRes.die} + (${res.evalRes.mod}) = ${res.evalRes.total} vs CA ${res.evalRes.dc}`)
      : (lang === "en"
          ? `Monster Save ${res.evalRes.die} + (${res.evalRes.mod}) = ${res.evalRes.total} vs DC ${res.evalRes.dc}`
          : `Sauvegarde monstre ${res.evalRes.die} + (${res.evalRes.mod}) = ${res.evalRes.total} vs DD ${res.evalRes.dc}`);

    ccOutput.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span class="px-2 py-0.5 rounded bg-[#161b26] border border-[#d4af37]/40 text-[#eab308] font-bold">${lang === "en" ? "Rank" : "Rang"} ${res.cantripRank} (${res.diceFormula})</span>
          <span class="text-[#94a3b8]">${rollSummary}</span>
        </div>
        <div class="font-serif font-extrabold ${degColor} text-sm">${degLabel}</div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
        <span class="text-[#94a3b8]">Base: <strong class="text-white font-mono">${res.rolledDmg}</strong>${res.weakness ? ` • ${lang === "en" ? "Weakness" : "Faiblesse"} +${res.weakness}` : ""}</span>
        <span class="text-sm font-bold text-emerald-400">${lang === "en" ? "Final Damage" : "Dégâts finaux"} : <strong class="font-mono text-base text-white">${res.finalDamage}</strong></span>
      </div>
    `;
  }

  if (ccSpell) {
    ccSpell.addEventListener("change", () => {
      const spell = DAMAGE_CANTRIPS.find(c => c.id === ccSpell.value);
      if (spell && spell.mode === "attack") {
        ccTargetMod.value = "9";
        ccDc.value = "19";
      } else {
        ccTargetMod.value = "7";
        ccDc.value = "19";
      }
      evalCantripCalc(true);
    });
    [ccLevel, ccDc, ccTargetMod, ccDie, ccDmg, ccWeakness].forEach(el => el.addEventListener("input", () => evalCantripCalc(false)));
    ccRollBtn.addEventListener("click", () => {
      ccDie.value = String(Math.floor(Math.random() * 20) + 1);
      evalCantripCalc(true);
    });
  }

  // =========================================================================
  // 3. RECALL KNOWLEDGE SECRET ROLL SIMULATOR (Powered by PF2ECore)
  // =========================================================================
  const rkLevel = document.getElementById("rkLevel");
  const rkRarity = document.getElementById("rkRarity");
  const rkLore = document.getElementById("rkLore");
  const rkMod = document.getElementById("rkMod");
  const rkDie = document.getElementById("rkDie");
  const rkOutput = document.getElementById("rkOutput");
  const rollRkBtn = document.getElementById("rollRkBtn");
  const rkTargetContext = document.getElementById("rkTargetContext");

  const sortedLevels = Object.keys(LEVEL_DC).map(Number).sort((a, b) => a - b);
  rkLevel.innerHTML = sortedLevels.map(lvl => {
    const dc = LEVEL_DC[String(lvl)];
    return `<option value="${dc}" data-lvl="${lvl}">Niv. ${lvl} (DD ${dc})</option>`;
  }).join("");

  const params = new URLSearchParams(window.location.search);
  const reqLevel = params.get("level");
  const reqName = params.get("name");
  if (reqLevel && LEVEL_DC[String(reqLevel)] !== undefined) {
    rkLevel.value = String(LEVEL_DC[String(reqLevel)]);
  } else {
    rkLevel.value = String(LEVEL_DC["3"]);
  }
  if (reqName && rkTargetContext) {
    rkTargetContext.textContent = `Cible préchargée depuis le Bestiaire : ${reqName} (Niveau ${reqLevel || "?"})`;
    rkTargetContext.classList.remove("hidden");
  }

  const RK_LABELS = {
    fr: [
      { title: "ÉCHEC CRITIQUE", color: "text-red-400", border: "border-red-700/70", guidance: "Le MJ donne avec sérieux une fausse information plausible (ex. inverser une résistance et une faiblesse)." },
      { title: "ÉCHEC", color: "text-amber-400", border: "border-amber-700/70", guidance: "Le personnage ne se souvient de rien d'exploitable et ne peut plus retenter sur cette créature." },
      { title: "SUCCÈS", color: "text-sky-400", border: "border-sky-700/70", guidance: "Le MJ répond précisément à la question du joueur (1 info fiable, ex. sauvegarde la plus faible)." },
      { title: "SUCCÈS CRITIQUE", color: "text-emerald-400", border: "border-emerald-700/70", guidance: "Le MJ répond précisément à la question ET ajoute une 2e information tactique majeure !" }
    ],
    en: [
      { title: "CRITICAL FAILURE", color: "text-red-400", border: "border-red-700/70", guidance: "The GM confidently gives plausible misinformation (e.g., swapping a resistance and a weakness)." },
      { title: "FAILURE", color: "text-amber-400", border: "border-amber-700/70", guidance: "Nothing useful comes to mind; cannot retry Recall Knowledge on this creature." },
      { title: "SUCCESS", color: "text-sky-400", border: "border-sky-700/70", guidance: "The GM gives 1 accurate, useful answer to the player's question (e.g., weakest save)." },
      { title: "CRITICAL SUCCESS", color: "text-emerald-400", border: "border-emerald-700/70", guidance: "The GM answers accurately AND gives a 2nd high-value tactical detail!" }
    ]
  };

  function evalRecallKnowledge() {
    const baseDc = parseInt(rkLevel.value, 10) || 18;
    const rarity = parseInt(rkRarity.value, 10) || 0;
    const loreAdj = parseInt(rkLore.value, 10) || 0;
    const finalDc = baseDc + rarity + loreAdj;

    const evalRes = evaluateDegree(rkDie.value, rkMod.value, finalDc);
    const res = RK_LABELS[lang][evalRes.degreeIndex];
    const natNote = evalRes.natType === "nat20"
      ? (lang === "en" ? " (Nat 20: +1 degree!)" : " (20 naturel : +1 degré !)")
      : evalRes.natType === "nat1"
        ? (lang === "en" ? " (Nat 1: -1 degree!)" : " (1 naturel : -1 degré !)")
        : "";

    rkOutput.className = `p-4 rounded-xl bg-[#0d1017] border ${res.border} text-xs sm:text-sm space-y-1.5`;
    rkOutput.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="font-mono">${lang === "en" ? "Die" : "Dé"} <strong class="text-white">${evalRes.die}</strong> + Bonus <strong class="text-[#eab308]">${evalRes.mod >= 0 ? "+" + evalRes.mod : evalRes.mod}</strong> = <strong class="text-white text-base">${evalRes.total}</strong> vs ${lang === "en" ? "Final DC" : "DD final"} <strong class="text-[#eab308] text-base">${evalRes.dc}</strong></div>
        <div class="font-serif font-extrabold ${res.color} text-base">${res.title}${natNote}</div>
      </div>
      <p class="text-[#e6e9f0]/90 text-xs">${res.guidance}</p>
    `;
  }

  [rkLevel, rkRarity, rkLore, rkMod, rkDie].forEach(el => el.addEventListener("input", evalRecallKnowledge));
  rollRkBtn.addEventListener("click", () => {
    rkDie.value = Math.floor(Math.random() * 20) + 1;
    evalRecallKnowledge();
  });

  if (toggleGmBtn) {
    toggleGmBtn.addEventListener("click", () => {
      showGm = !showGm;
      storage.setJSON(GM_KEY, showGm);
      applyI18n();
    });
  }
  if (toggleLangBtn) {
    toggleLangBtn.addEventListener("click", () => {
      lang = window.PF2ECore.setLang(lang === "fr" ? "en" : "fr", LANG_KEY);
      applyI18n();
      renderCantripsTable();
      evalCantripCalc(false);
      evalRecallKnowledge();
    });
  }
  window.PF2ECore.onLangChange((newLang) => {
    if (newLang !== lang) {
      lang = newLang;
      applyI18n();
      renderCantripsTable();
      evalCantripCalc(false);
      evalRecallKnowledge();
    }
  });
  document.documentElement.lang = lang;
  document.documentElement.setAttribute("data-lang", lang);

  applyI18n();
  renderCantripsTable();
  evalCantripCalc(false);
  evalRecallKnowledge();
})();
