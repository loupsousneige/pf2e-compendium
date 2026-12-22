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
   * Official PF2e Remaster (Monster Core) Weak / Elite template adjustments.
   * Elite HP delta by starting level: <=1 -> +10, 2-4 -> +15, 5-19 -> +20, 20+ -> +30.
   * Weak  HP delta by starting level: <=2 -> -10, 3-5 -> -15, 6-20 -> -20, 21+ -> -30.
   */
  function getTemplateHpDelta(baseLevel, template = "elite") {
    const lvl = parseInt(baseLevel, 10) || 0;
    if (template === "weak") {
      if (lvl <= 2) return 10;
      if (lvl <= 5) return 15;
      if (lvl <= 20) return 20;
      return 30;
    }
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
    const baseLv = parseInt(creature.level, 10) || 0;
    // Monster Core: Elite on Lv -1 or 0 increases level by +2; Weak on Lv 1 decreases level by -2
    let lvlDelta = 0;
    if (template === "elite") lvlDelta = (baseLv === -1 || baseLv === 0) ? 2 : 1;
    else if (template === "weak") lvlDelta = baseLv === 1 ? -2 : -1;
    const statDelta = template === "weak" ? -2 : template === "elite" ? 2 : 0;
    const hpDelta = template === "normal" ? 0 : (template === "weak" ? -1 : 1) * getTemplateHpDelta(baseLv, template);

    const effLevel = Math.max(-1, baseLv + lvlDelta);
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
  // Shared Language Manager — Français (fr) <-> English (en) via localStorage
  // =========================================================================
  const LANG_KEY = "pf2e-lang";

  function readLegacyLang(legacyKey) {
    if (!legacyKey) return null;
    try {
      const raw = global.localStorage ? global.localStorage.getItem(legacyKey) : null;
      if (!raw) return null;
      const parsed = raw.startsWith("\"") ? JSON.parse(raw) : raw;
      if (parsed === "fr" || parsed === "en") return parsed;
    } catch (_) { /* ignore */ }
    return null;
  }

  let currentLangMem = null;

  function getLang(defaultLang, legacyKey) {
    if (currentLangMem === "fr" || currentLangMem === "en") return currentLangMem;
    try {
      const saved = global.localStorage ? global.localStorage.getItem(LANG_KEY) : null;
      if (saved === "fr" || saved === "en") {
        currentLangMem = saved;
        return saved;
      }
    } catch (_) { /* ignore */ }
    const legacy = readLegacyLang(legacyKey);
    if (legacy) {
      currentLangMem = legacy;
      return legacy;
    }
    return defaultLang === "en" ? "en" : "fr";
  }

  function updateLangButtons(lang) {
    const clean = lang === "en" ? "en" : "fr";
    const title = clean === "en"
      ? "Passer en français / Switch to French"
      : "Switch to English / Passer en anglais";
    document.querySelectorAll(".pf2e-lang-toggle").forEach(btn => {
      btn.textContent = clean === "en" ? "🌐 EN" : "🌐 FR";
      btn.setAttribute("title", title);
      btn.setAttribute("aria-pressed", clean === "en" ? "true" : "false");
    });
  }

  function setLang(lang, legacyKey) {
    const clean = lang === "en" ? "en" : "fr";
    currentLangMem = clean;
    document.documentElement.lang = clean;
    document.documentElement.setAttribute("data-lang", clean);
    try {
      if (global.localStorage) {
        global.localStorage.setItem(LANG_KEY, clean);
        if (legacyKey) global.localStorage.setItem(legacyKey, JSON.stringify(clean));
      }
    } catch (_) { /* ignore */ }
    updateLangButtons(clean);
    updateThemeButtons(getTheme());
    try {
      global.dispatchEvent(new CustomEvent("pf2e:langchange", { detail: { lang: clean } }));
    } catch (_) { /* ignore */ }
    return clean;
  }

  function toggleLang(defaultLang, legacyKey) {
    return setLang(getLang(defaultLang, legacyKey) === "en" ? "fr" : "en", legacyKey);
  }

  function onLangChange(cb) {
    if (typeof cb !== "function") return;
    global.addEventListener("pf2e:langchange", (e) => {
      const l = e && e.detail && e.detail.lang === "en" ? "en" : "fr";
      cb(l);
    });
    global.addEventListener("storage", (e) => {
      if (e.key === LANG_KEY && (e.newValue === "fr" || e.newValue === "en")) {
        currentLangMem = e.newValue;
        document.documentElement.lang = e.newValue;
        document.documentElement.setAttribute("data-lang", e.newValue);
        updateLangButtons(e.newValue);
        updateThemeButtons(getTheme());
        cb(e.newValue);
      }
    });
  }

  function applyBilingualDom(lang, root) {
    const scope = root || document;
    const isEn = lang === "en";
    scope.querySelectorAll("[data-en]").forEach(el => {
      if (el.dataset.fr === undefined) el.dataset.fr = el.textContent;
      el.textContent = isEn ? el.dataset.en : el.dataset.fr;
    });
    scope.querySelectorAll("[data-en-html]").forEach(el => {
      if (el.dataset.frHtml === undefined) el.dataset.frHtml = el.innerHTML;
      el.innerHTML = isEn ? el.dataset.enHtml : el.dataset.frHtml;
    });
    scope.querySelectorAll("[data-en-ph]").forEach(el => {
      if (el.dataset.frPh === undefined) el.dataset.frPh = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", isEn ? el.dataset.enPh : el.dataset.frPh);
    });
    scope.querySelectorAll("[data-en-title]").forEach(el => {
      if (el.dataset.frTitle === undefined) el.dataset.frTitle = el.getAttribute("title") || "";
      el.setAttribute("title", isEn ? el.dataset.enTitle : el.dataset.frTitle);
    });
  }

  // =========================================================================
  // Dual Theme Manager — Parchemin & Encre (light) <-> Ardoise Moderne (dark)
  // =========================================================================
  const THEME_KEY = "pf2e-theme";
  let currentThemeMem = null;

  function getTheme() {
    if (currentThemeMem === "dark" || currentThemeMem === "light") return currentThemeMem;
    try {
      const saved = global.localStorage ? global.localStorage.getItem(THEME_KEY) : null;
      if (saved === "dark" || saved === "light") {
        currentThemeMem = saved;
        return saved;
      }
    } catch (_) { /* ignore */ }
    currentThemeMem = "dark";
    return currentThemeMem;
  }

  function updateThemeButtons(mode) {
    const isEn = (document.documentElement.getAttribute("data-lang") || document.documentElement.lang || getLang("fr")) === "en";
    const label = mode === "dark"
      ? (isEn ? "☀ Parchment" : "☀ Parchemin")
      : (isEn ? "🌙 Slate" : "🌙 Ardoise");
    const title = mode === "dark"
      ? (isEn ? "Switch to light theme (Parchment & Ink)" : "Passer au thème clair (Parchemin & Encre)")
      : (isEn ? "Switch to dark theme (Modern Slate)" : "Passer au thème sombre (Ardoise Moderne)");
    document.querySelectorAll(".pf2e-theme-toggle").forEach(btn => {
      btn.textContent = label;
      btn.setAttribute("title", title);
      btn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    });
  }

  function setTheme(mode) {
    const clean = mode === "dark" ? "dark" : "light";
    currentThemeMem = clean;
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

  const GUIDE_MENU_ITEMS = [
    { group: "nav", path: "index.html", fr: "Accueil Hub", en: "Hub Home" },
    { group: "nav", path: "outils/ultimate_pathfinder_2e_encyclopedia_en.html", standalone: "ultimate_pathfinder_2e_encyclopedia_standalone.html", fr: "Encyclopédie & Builds", en: "Encyclopedia & Builds" },
    { group: "guides", path: "guides/guide_complet_mj_pf2e.html", standalone: "guide_complet_mj_standalone.html", fr: "Guide Complet du MJ", en: "Complete New GM Manual" },
    { group: "guides", path: "guides/guide_nouveau_mj_pf2e.html", standalone: "guide_nouveau_mj_standalone.html", fr: "Guide Nouveau MJ (6 Piliers)", en: "New GM Guide (6 Pillars)" },
    { group: "guides", path: "guides/guide_mj_jets_pf2e.html", fr: "Guide Jets de Dés MJ", en: "GM Dice Rolls Guide" },
    { group: "guides", path: "dictionnaires/dictionnaire_mj_pf2e.html", standalone: "dictionnaire_mj_standalone.html", fr: "Dictionnaire MJ", en: "GM Dictionary" },
    { group: "guides", path: "dictionnaires/dictionnaire_ascendances_pf2e.html", standalone: "dictionnaire_ascendances_standalone.html", fr: "Dictionnaire Ascendances (54 + 18)", en: "Ancestries Dictionary (54 + 18)" },
    { group: "guides", path: "dictionnaires/dictionnaire_historiques_pf2e.html", standalone: "dictionnaire_historiques_standalone.html", fr: "Dictionnaire Historiques (166)", en: "Backgrounds Dictionary (166)" },
    { group: "guides", path: "guides/guide_classes_subclasses_pf2e.html", standalone: "guide_classes_subclasses_standalone.html", fr: "25 Classes & 147 Sous-classes", en: "25 Classes & 147 Subclasses" },
    { group: "guides", path: "guides/guide_bestiary_pf2e.html", standalone: "guide_bestiary_standalone.html", fr: "Bestiaire & Monstres", en: "Bestiary & Monsters" },
    { group: "guides", path: "guides/guide_traits_pf2e.html", standalone: "guide_traits_standalone.html", fr: "561 Traits PF2e", en: "561 PF2e Traits" },
    { group: "guides", path: "guides/guide_recall_knowledge_cantrips_pf2e.html", standalone: "guide_recall_knowledge_cantrips_standalone.html", fr: "Test de connaissance & Tours", en: "Recall Knowledge & Cantrips" },
    { group: "guides", path: "guides/guide_demons_daemons_diables_pf2e.html", standalone: "guide_demons_daemons_diables_standalone.html", fr: "Démons, Daemons & Diables", en: "Demons, Daemons & Devils" },
    { group: "tools", path: "outils/constructeur_personnage_pf2e.html", standalone: "constructeur_personnage_standalone.html", fr: "🛠 Constructeur de Personnage (Pathbuilder)", en: "🛠 Character Builder (Pathbuilder-style)" },
    { group: "tools", path: "outils/tracker_initiative_pf2e.html", standalone: "tracker_initiative_standalone.html", fr: "⏱ Tracker d'Initiative Temps Réel (MJ)", en: "⏱ Real-Time Initiative Tracker (GM)" },
    { group: "tools", path: "outils/bibliotheque_oneshots_pf2e.html", standalone: "bibliotheque_oneshots_standalone.html", fr: "🔒 Bibliothèque de One-Shots (MJ)", en: "🔒 One-Shots Library (GM)" },
    { group: "tools", path: "guides/guide_des_pf2e.html", fr: "Dés & Probabilités", en: "Dice & Probabilities" },
    { group: "tools", path: "guides/guide_strikers_pf2e.html", fr: "Comparatif Strikers", en: "Striker Comparison" },
    { group: "tools", path: "fiches/index.html", fr: "Fiches Expliquées", en: "Explained Sheets" }
  ];

  function getRootPrefix() {
    const p = ((global.location && global.location.pathname) || "").replace(/\\/g, "/");
    if (/\/oneshots\/[^/]+\/equipes\/[^/]+\//.test(p)) return "../../../../";
    if (/\/oneshots\/[^/]+\//.test(p)) return "../../";
    if (/\/(?:guides|dictionnaires|outils|dist|fiches)\//.test(p)) return "../";
    return "./";
  }

  function isStandalonePage() {
    const p = ((global.location && global.location.pathname) || "").replace(/\\/g, "/");
    return p.includes("_standalone.html") || /\/dist\//.test(p);
  }

  function resolveMenuHref(item) {
    const standalone = isStandalonePage();
    if (standalone && item.standalone) return "./" + item.standalone;
    return getRootPrefix() + item.path;
  }

  function renderGuidesDropdown(lang) {
    const isEn = lang === "en";
    const currentFile = ((global.location && global.location.pathname) || "").split("/").pop() || "";
    const groups = [
      { id: "nav", fr: "Navigation", en: "Navigation" },
      { id: "guides", fr: "Guides Règles & Dictionnaires", en: "Rules Guides & Dictionaries" },
      { id: "tools", fr: "Outils, Fiches & One-Shots", en: "Tools, Sheets & One-Shots" }
    ];
    let itemsHtml = "";
    groups.forEach((g) => {
      itemsHtml += `<div class="pf2e-guides-group">${escapeHtml(isEn ? g.en : g.fr)}</div>`;
      GUIDE_MENU_ITEMS.filter((it) => it.group === g.id).forEach((it) => {
        const fileName = it.path.split("/").pop();
        const isCurrent = currentFile && (fileName === currentFile || (it.standalone && it.standalone === currentFile));
        const label = isEn ? it.en : it.fr;
        const href = resolveMenuHref(it);
        itemsHtml += `<a href="${escapeHtml(href)}" class="pf2e-guides-item${isCurrent ? " is-current" : ""}"><span>${escapeHtml(label)}</span><span>${isCurrent ? "●" : "↗"}</span></a>`;
      });
    });
    return `<details class="pf2e-guides-drop"><summary class="pf2e-guides-btn">📚 Guides ▾</summary><div class="pf2e-guides-panel" role="menu">${itemsHtml}</div></details>`;
  }

  function mountGuidesMenu() {
    const hosts = document.querySelectorAll("[data-guides-menu]");
    if (!hosts.length) return;
    const lang = getLang();
    hosts.forEach((host) => {
      host.innerHTML = renderGuidesDropdown(lang);
    });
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

  function initSharedHeaderUi() {
    mountGuidesMenu();
    mountThemeToggle();
  }

  // Apply saved theme immediately
  document.documentElement.setAttribute("data-theme", getTheme());
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSharedHeaderUi);
  } else {
    initSharedHeaderUi();
  }
  document.addEventListener("click", (e) => {
    document.querySelectorAll(".pf2e-guides-drop[open]").forEach((el) => {
      if (!el.contains(e.target)) el.removeAttribute("open");
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".pf2e-guides-drop[open]").forEach((el) => {
        el.removeAttribute("open");
      });
    }
  });
  onLangChange(() => {
    mountGuidesMenu();
  });
  global.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY) {
      const mode = e.newValue === "light" ? "light" : "dark";
      currentThemeMem = mode;
      document.documentElement.setAttribute("data-theme", mode);
      updateThemeButtons(mode);
    } else if (e.key === LANG_KEY) {
      mountGuidesMenu();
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
    LANG_KEY,
    getLang,
    setLang,
    toggleLang,
    onLangChange,
    updateLangButtons,
    applyBilingualDom,
    getTheme,
    setTheme,
    toggleTheme,
    updateThemeButtons,
    mountGuidesMenu
  };
})(window);
