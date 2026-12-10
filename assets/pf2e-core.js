/**
 * Shared Pathfinder 2e Remaster Core Utilities
 * Compatible with file://, offline usage, and standalone bundles.
 */
(function (global) {
  "use strict";

  // Official PF2e Level-Based DCs (Levels -1 to 25)
  const LEVEL_DC = {
    "-1": 13, "0": 14, "1": 15, "2": 16, "3": 18, "4": 19, "5": 20,
    "6": 22, "7": 23, "8": 24, "9": 26, "10": 27, "11": 28, "12": 30,
    "13": 31, "14": 32, "15": 34, "16": 35, "17": 36, "18": 38, "19": 39,
    "20": 40, "21": 42, "22": 44, "23": 46, "24": 48, "25": 50
  };

  // Trait -> Recall Knowledge Skill mapping
  const RK_SKILL_BY_TRAIT = {
    arcane: "Arcana",
    beast: "Arcana / Nature",
    construct: "Arcana / Crafting",
    dragon: "Arcana",
    animal: "Nature",
    fey: "Nature",
    fungus: "Nature",
    leshy: "Nature",
    plant: "Nature",
    aberration: "Occultism",
    astral: "Occultism",
    dream: "Occultism",
    ethereal: "Occultism",
    ooze: "Occultism",
    shadow: "Occultism",
    spirit: "Occultism / Religion",
    celestial: "Religion",
    demon: "Religion",
    devil: "Religion",
    fiend: "Religion",
    monitor: "Religion",
    undead: "Religion",
    unholy: "Religion",
    holy: "Religion",
    humanoid: "Society"
  };

  /**
   * Evaluate a PF2e check using +/- 10 and natural 1 / natural 20 rules.
   * Returns degreeIndex: 0 = Crit Fail, 1 = Fail, 2 = Success, 3 = Crit Success.
   */
  function evaluateDegree(rawDie, rawMod, rawDc) {
    const die = Math.max(1, Math.min(20, parseInt(rawDie, 10) || 1));
    const mod = parseInt(rawMod, 10) || 0;
    const dc = parseInt(rawDc, 10);
    const safeDc = Number.isFinite(dc) ? dc : 10;
    const total = die + mod;

    let degreeIndex = 1;
    if (total >= safeDc + 10) degreeIndex = 3;
    else if (total >= safeDc) degreeIndex = 2;
    else if (total <= safeDc - 10) degreeIndex = 0;

    let natType = null;
    if (die === 20 && degreeIndex < 3) {
      degreeIndex += 1;
      natType = "nat20";
    } else if (die === 1 && degreeIndex > 0) {
      degreeIndex -= 1;
      natType = "nat1";
    }

    return { die, mod, dc: safeDc, total, degreeIndex, natType };
  }

  /**
   * Official PF2e Weak / Elite template adjustments.
   * HP delta by creature base level: <=1 -> 10, 2-4 -> 15, 5-19 -> 20, 20+ -> 30.
   */
  function getTemplateHpDelta(baseLevel) {
    const lvl = parseInt(baseLevel, 10) || 0;
    if (lvl <= 1) return 10;
    if (lvl <= 4) return 15;
    if (lvl <= 19) return 20;
    return 30;
  }

  function shiftSignedNumbers(text, delta) {
    if (!delta || !text) return text;
    return String(text).replace(/([+-]\d+)/g, (m) => {
      const val = parseInt(m, 10) + delta;
      return val >= 0 ? `+${val}` : String(val);
    });
  }

  function adjustCreatureForTemplate(creature, mode) {
    const template = mode === "weak" || mode === "elite" ? mode : "normal";
    const lvlDelta = template === "weak" ? -1 : template === "elite" ? 1 : 0;
    const statDelta = template === "weak" ? -2 : template === "elite" ? 2 : 0;
    const hpDelta = template === "normal" ? 0 : (template === "weak" ? -1 : 1) * getTemplateHpDelta(creature.level);

    const effLevel = Math.max(-1, creature.level + lvlDelta);
    const effAc = statDelta
      ? String(creature.ac).replace(/\d+/g, (m) => String(Math.max(1, parseInt(m, 10) + statDelta)))
      : String(creature.ac);

    const hpMatch = String(creature.hp).match(/^(\d+)(.*)$/);
    const effHp = hpMatch ? `${Math.max(1, parseInt(hpMatch[1], 10) + hpDelta)}${hpMatch[2]}` : creature.hp;

    return {
      template,
      lvlDelta,
      statDelta,
      hpDelta,
      effLevel,
      effAc,
      effHp,
      effPerc: shiftSignedNumbers(creature.perc, statDelta),
      effSaves: shiftSignedNumbers(creature.saves, statDelta),
      effSkills: shiftSignedNumbers(creature.skills, statDelta),
      effDc: LEVEL_DC[String(effLevel)] ?? LEVEL_DC["25"]
    };
  }

  /**
   * Calculate cantrip rank, dice, and save/attack outcome.
   * mode: "save" (basic save: CritSucc=0, Succ=floor(dmg/2), Fail=dmg, CritFail=dmg*2)
   *       or "attack" (spell attack: CritSucc=dmg*2, Succ=dmg, Fail=0, CritFail=0)
   */
  function evaluateCantrip(opts) {
    const charLevel = Math.max(1, Math.min(20, parseInt(opts.charLevel, 10) || 1));
    const cantripRank = Math.ceil(charLevel / 2);
    const baseDice = parseInt(opts.baseDice, 10) || 2;
    const dicePerRank = parseInt(opts.dicePerRank, 10) || 1;
    const stepRanks = parseInt(opts.stepRanks, 10) || 1;
    const dieSize = parseInt(opts.dieSize, 10) || 4;
    const diceCount = baseDice + Math.floor((cantripRank - 1) / stepRanks) * dicePerRank;

    const rolledDmg = Math.max(1, parseInt(opts.rolledDmg, 10) || Math.round(diceCount * ((dieSize + 1) / 2)));
    const weakness = Math.max(0, parseInt(opts.weakness, 10) || 0);
    const evalRes = evaluateDegree(opts.die, opts.mod, opts.dc);

    let finalDamage = 0;
    if (opts.mode === "attack") {
      if (evalRes.degreeIndex === 3) finalDamage = rolledDmg * 2 + weakness;
      else if (evalRes.degreeIndex === 2) finalDamage = rolledDmg + weakness;
    } else {
      // Basic saving throw rolled by monster against caster's DC
      if (evalRes.degreeIndex === 0) finalDamage = rolledDmg * 2 + weakness;
      else if (evalRes.degreeIndex === 1) finalDamage = rolledDmg + weakness;
      else if (evalRes.degreeIndex === 2) finalDamage = Math.floor(rolledDmg / 2) + (Math.floor(rolledDmg / 2) > 0 ? weakness : 0);
      else finalDamage = 0;
    }

    return {
      charLevel,
      cantripRank,
      diceFormula: `${diceCount}d${dieSize}`,
      diceCount,
      dieSize,
      rolledDmg,
      weakness,
      evalRes,
      finalDamage
    };
  }

  function suggestRecallSkills(traits) {
    if (!Array.isArray(traits)) return ["Arcana / Nature / Occultism / Religion"];
    const found = new Set();
    traits.forEach(t => {
      const key = String(t).trim().toLowerCase();
      if (RK_SKILL_BY_TRAIT[key]) found.add(RK_SKILL_BY_TRAIT[key]);
    });
    return found.size ? [...found] : ["Society / Lore"];
  }

  function setButtonActive(btn, active) {
    btn.classList.toggle("bg-[#d4af37]", active);
    btn.classList.toggle("text-[#0d1017]", active);
    btn.classList.toggle("font-bold", active);
    btn.classList.toggle("border-[#eab308]", active);
    btn.classList.toggle("bg-[#0d1017]", !active);
    btn.classList.toggle("text-[#e6e9f0]", !active);
    btn.classList.toggle("border-[#283044]", !active);
  }

  function bindButtonGroup(containerOrId, btnClass, onSelect) {
    const container = typeof containerOrId === "string"
      ? document.getElementById(containerOrId)
      : containerOrId;
    if (!container) return;
    container.addEventListener("click", (e) => {
      const btn = e.target.closest(`.${btnClass}`);
      if (!btn) return;
      container.querySelectorAll(`.${btnClass}`).forEach(b => setButtonActive(b, b === btn));
      onSelect(btn);
    });
  }

  const storage = {
    getJSON(key, fallback) {
      try {
        const raw = global.localStorage ? global.localStorage.getItem(key) : null;
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    },
    setJSON(key, value) {
      try {
        if (global.localStorage) global.localStorage.setItem(key, JSON.stringify(value));
      } catch (_) { /* ignore */ }
    }
  };

  function highlightElement(el, updateHash = true) {
    if (!el) return;
    if (updateHash && el.id && global.history && global.history.replaceState) {
      try {
        global.history.replaceState(null, "", `#${el.id}`);
      } catch (_) { /* ignore */ }
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.classList.remove("target-highlight");
    void el.offsetWidth;
    el.classList.add("target-highlight");
  }

  function printSingleArticle(articleEl) {
    if (!articleEl) return;
    document.querySelectorAll(".print-single-target").forEach(el => el.classList.remove("print-single-target"));
    articleEl.classList.add("print-single-target");
    document.body.classList.add("print-single-mode");
    const cleanup = () => {
      document.body.classList.remove("print-single-mode");
      articleEl.classList.remove("print-single-target");
      global.removeEventListener("afterprint", cleanup);
    };
    global.addEventListener("afterprint", cleanup);
    global.print();
    setTimeout(cleanup, 1200);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Creates shared lookup maps, safe HTML auto-linking for Conditions & Skills,
   * and clickable Trait badge rendering across pages.
   */
  function createGlossaryHelper(conditions = [], skills = [], traits = []) {
    const condMap = Object.fromEntries(conditions.map(c => [c.id, c]));
    const skillMap = Object.fromEntries(skills.map(s => [s.id, s]));
    const traitMap = Object.fromEntries(traits.map(tr => [tr.id, tr]));
    const traitByName = {};
    traits.forEach(tr => {
      traitByName[tr.id.toLowerCase()] = tr;
      traitByName[tr.name.toLowerCase()] = tr;
    });

    const glossaryTerms = {};
    conditions.forEach(c => { glossaryTerms[c.name.toLowerCase()] = { type: "cond", id: c.id }; });
    skills.forEach(s => { glossaryTerms[s.name.toLowerCase()] = { type: "skill", id: s.id }; });

    const termKeys = Object.keys(glossaryTerms);
    const glossaryPattern = termKeys.length
      ? new RegExp(
          "\\b(" +
            termKeys
              .sort((a, b) => b.length - a.length)
              .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
              .join("|") +
          ")\\b",
          "gi"
        )
      : null;

    function autoLinkHtml(html, withTitles = false) {
      if (!html || !glossaryPattern) return html || "";
      const parts = String(html).split(/(<[^>]+>)/g);
      let skipDepth = 0;
      return parts.map(part => {
        if (part.startsWith("<")) {
          const lower = part.toLowerCase();
          if (/^<(a|button|code)\b/.test(lower) || /class="[^"]*badge-/.test(lower)) skipDepth++;
          else if (/^<\/(a|button|code|span)>/.test(lower) && skipDepth > 0) skipDepth--;
          return part;
        }
        if (skipDepth > 0) return part;
        return part.replace(glossaryPattern, (match) => {
          const entry = glossaryTerms[match.toLowerCase()];
          if (!entry) return match;
          if (entry.type === "cond") {
            const titleAttr = withTitles ? ' title="Click for condition"' : "";
            return `<span class="badge-cond" data-quick-cond="${entry.id}"${titleAttr}>${match}</span>`;
          }
          const titleAttr = withTitles ? ' title="Click for skill"' : "";
          return `<span class="badge-skill" data-quick-skill="${entry.id}"${titleAttr}>${match}</span>`;
        });
      }).join("");
    }

    function resolveTrait(rawTrait) {
      const clean = String(rawTrait || "").trim().toLowerCase();
      if (!clean) return null;
      if (traitByName[clean]) return traitByName[clean];
      const baseWord = clean.split(/\s+/)[0].replace(/[^a-z-]/g, "");
      return traitByName[baseWord] || null;
    }

    function renderTraitBadges(traitList, withTitles = false) {
      if (!Array.isArray(traitList) || !traitList.length) return "";
      const titleAttr = withTitles ? ' title="Click for trait rules"' : "";
      return traitList.map(raw => {
        const matched = resolveTrait(raw);
        if (matched) {
          return `<span class="badge-trait" data-quick-trait="${matched.id}"${titleAttr}>${escapeHtml(raw)}</span>`;
        }
        return `<span class="badge-trait">${escapeHtml(raw)}</span>`;
      }).join("");
    }

    return {
      condMap,
      skillMap,
      traitMap,
      traitByName,
      resolveTrait,
      autoLinkHtml,
      renderTraitBadges
    };
  }

  /**
   * Binds a flex/hidden modal with close buttons, backdrop clicks, and Escape key.
   */
  function bindModal(modalId, closeBtnIds = []) {
    const el = document.getElementById(modalId);
    if (!el) return { el: null, open: () => {}, close: () => {} };

    function close() {
      el.classList.add("hidden");
      el.classList.remove("flex");
    }

    function open(onOpen) {
      if (typeof onOpen === "function") onOpen(el);
      el.classList.remove("hidden");
      el.classList.add("flex");
    }

    closeBtnIds.forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", close);
    });
    el.addEventListener("click", (e) => { if (e.target === el) close(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.classList.contains("hidden")) close();
    });

    return { el, open, close };
  }

  // =========================================================================
  // Dual Theme Manager — Parchemin & Encre (light) <-> Ardoise Moderne (dark)
  // =========================================================================
  const THEME_KEY = "pf2e-theme";

  function getTheme() {
    try {
      const saved = global.localStorage ? global.localStorage.getItem(THEME_KEY) : null;
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) { /* ignore */ }
    return "light";
  }

  function updateThemeButtons(mode) {
    const label = mode === "dark" ? "☀ Parchemin" : "🌙 Ardoise";
    const title = mode === "dark"
      ? "Passer au thème clair (Parchemin & Encre)"
      : "Passer au thème sombre (Ardoise Moderne)";
    document.querySelectorAll(".pf2e-theme-toggle").forEach(btn => {
      btn.textContent = label;
      btn.setAttribute("title", title);
      btn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    });
  }

  function setTheme(mode) {
    const clean = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", clean);
    try {
      if (global.localStorage) global.localStorage.setItem(THEME_KEY, clean);
    } catch (_) { /* ignore */ }
    updateThemeButtons(clean);
    return clean;
  }

  function toggleTheme() {
    return setTheme(getTheme() === "dark" ? "light" : "dark");
  }

  function createThemeButton(extraClass) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pf2e-theme-toggle no-print" + (extraClass ? " " + extraClass : "");
    btn.addEventListener("click", toggleTheme);
    return btn;
  }

  function mountThemeToggle() {
    if (document.querySelector(".pf2e-theme-toggle")) {
      updateThemeButtons(getTheme());
      return;
    }
    const langBtn = document.getElementById("toggleLangBtn");
    if (langBtn && langBtn.parentElement && langBtn.parentElement.parentElement) {
      const sideBtn = createThemeButton("w-full justify-center");
      langBtn.parentElement.parentElement.appendChild(sideBtn);
      const mobHeader = document.querySelector("header");
      if (mobHeader) {
        const mobBtn = createThemeButton("");
        mobHeader.appendChild(mobBtn);
      }
    } else {
      const headerNav = document.querySelector("header nav");
      if (headerNav) {
        headerNav.appendChild(createThemeButton(""));
      } else {
        document.body.appendChild(createThemeButton("pf2e-theme-toggle-float"));
      }
    }
    updateThemeButtons(getTheme());
  }

  // Apply saved theme immediately
  document.documentElement.setAttribute("data-theme", getTheme());
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountThemeToggle);
  } else {
    mountThemeToggle();
  }
  global.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY) {
      const mode = e.newValue === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", mode);
      updateThemeButtons(mode);
    }
  });

  global.PF2ECore = {
    LEVEL_DC,
    RK_SKILL_BY_TRAIT,
    evaluateDegree,
    getTemplateHpDelta,
    adjustCreatureForTemplate,
    evaluateCantrip,
    suggestRecallSkills,
    setButtonActive,
    bindButtonGroup,
    storage,
    highlightElement,
    printSingleArticle,
    escapeHtml,
    createGlossaryHelper,
    bindModal,
    getTheme,
    setTheme,
    toggleTheme
  };
})(window);
