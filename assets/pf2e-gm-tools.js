/**
 * Beginner GM Interactive Tools for Pathfinder 2e Remaster Encyclopedia
 * - 10-Second Interactive GM Screen (On-the-Fly DC + Treat Wounds + Cover/Dying)
 * - Exploration -> Initiative Round 1 Assistant
 * - Live Combat & Condition Tracker (Effective AC, Frightened auto-decay, Recovery & Persistent flat checks)
 * - Treasure & Fundamental Runes Planner
 * - Hazards Mini-Catalog & Ready-to-Run Lv 1 Starter One-Shot
 */
(function (global) {
  "use strict";

  const DATA = global.PF2E_DATA || {};
  const TOOLBOX = DATA.GM_TOOLBOX || {};
  const CREATURES = DATA.CREATURES || [];
  const LV3_CLASSES = DATA.LV3_CLASSES || [];
  const CHARACTERS = DATA.CHARACTERS || [];
  const CORE = global.PF2ECore;
  if (!CORE) return;

  const { LEVEL_DC, adjustCreatureForTemplate, storage, escapeHtml } = CORE;

  const CREATURE_BY_EN = {};
  const CREATURE_BY_ID = {};
  CREATURES.forEach(c => {
    CREATURE_BY_EN[String(c.enName || c.name).toLowerCase()] = c;
    CREATURE_BY_ID[c.id] = c;
  });

  const LV3_BY_ID = {};
  LV3_CLASSES.forEach(cls => (cls.builds || []).forEach(b => { LV3_BY_ID[b.id] = b; }));
  const CHAR_BY_ID = {};
  CHARACTERS.forEach(c => { CHAR_BY_ID[c.id] = c; });

  const KEYS = {
    COMBAT: "pf2e_gm_combat_v1",
    EXPLORATION: "pf2e_gm_exploration_v1",
    RUNES: "pf2e_gm_runes_v1"
  };

  function getBridge() {
    return global.PF2E_ENCYCLOPEDIA_BRIDGE || {
      getLang: () => "en",
      getPartyLevel: () => 3,
      getPartyIds: () => [],
      getEncounterList: () => [],
      addEncounterEntry: () => {},
      setEncounterList: () => {}
    };
  }

  function isFr() {
    return getBridge().getLang() === "fr";
  }

  function parseLeadingInt(val, fallback) {
    const m = String(val ?? "").match(/-?\d+/);
    return m ? parseInt(m[0], 10) : fallback;
  }

  function parseSignedFirst(val, fallback = 0) {
    const m = String(val ?? "").match(/[+-]?\d+/);
    return m ? parseInt(m[0], 10) : fallback;
  }

  // =========================================================================
  // 1. 10-SECOND INTERACTIVE GM SCREEN (#gmScreenSection)
  // =========================================================================
  function initGmScreen() {
    const root = document.getElementById("gmScreenMount");
    if (!root) return;

    let state = { level: 3, adj: 0, twDc: 15 };

    function render() {
      const fr = isFr();
      const baseDc = LEVEL_DC[String(state.level)] ?? 18;
      const finalDc = baseDc + state.adj;
      const twMap = {
        15: { prof: fr ? "Formé (DD 15)" : "Trained (DC 15)", succ: "2d8", crit: "4d8" },
        20: { prof: fr ? "Expert (DD 20)" : "Expert (DC 20)", succ: "2d8+10", crit: "4d8+10" },
        30: { prof: fr ? "Maître (DD 30)" : "Master (DC 30)", succ: "2d8+30", crit: "4d8+30" },
        40: { prof: fr ? "Légendaire (DD 40)" : "Legendary (DC 40)", succ: "2d8+50", crit: "4d8+50" }
      };
      const tw = twMap[state.twDc];

      const levelOpts = Object.keys(LEVEL_DC)
        .map(k => parseInt(k, 10))
        .sort((a, b) => a - b)
        .map(lv => `<option value="${lv}" ${lv === state.level ? "selected" : ""}>${fr ? "Niveau" : "Level"} ${lv} (DD/DC ${LEVEL_DC[String(lv)]})</option>`)
        .join("");

      const adjBtn = (val, lbl) => `
        <button data-gm-adj="${val}" class="px-2 py-1 rounded text-[11px] font-semibold border transition ${state.adj === val ? "bg-[#d4af37] text-[#0d1017] border-[#eab308]" : "bg-[#0d1017] text-[#e6e9f0] border-[#283044] hover:border-[#d4af37]"}">${lbl}</button>
      `;

      const twBtn = (dc, lbl) => `
        <button data-gm-tw="${dc}" class="px-2 py-1 rounded text-[11px] font-semibold border transition ${state.twDc === dc ? "bg-emerald-500 text-[#0d1017] border-emerald-400" : "bg-[#0d1017] text-[#e6e9f0] border-[#283044] hover:border-emerald-400"}">${lbl}</button>
      `;

      root.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <!-- On-the-Fly DC Calculator -->
          <div class="bg-[#161b26] border border-[#d4af37]/40 rounded-2xl p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <strong class="font-serif text-sm text-[#d4af37]">${fr ? "Calculateur de DD en 2 secondes" : "2-Second On-the-Fly DC Calculator"}</strong>
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-[#94a3b8]">${fr ? "Par niveau" : "Level-Based"}</span>
            </div>
            <select id="gmScreenLvlSelect" aria-label="Target Level" class="w-full bg-[#0d1017] border border-[#283044] rounded-lg px-2.5 py-2 text-white">
              ${levelOpts}
            </select>
            <div class="flex flex-wrap gap-1.5">
              ${adjBtn(-5, fr ? "Très facile (-5)" : "Very Easy (-5)")}
              ${adjBtn(-2, fr ? "Facile (-2)" : "Easy (-2)")}
              ${adjBtn(0, fr ? "Normal (0)" : "Standard (0)")}
              ${adjBtn(2, fr ? "Difficile (+2)" : "Hard (+2)")}
              ${adjBtn(5, fr ? "Très dur (+5)" : "Very Hard (+5)")}
            </div>
            <div class="p-3 rounded-xl bg-[#0d1017] border border-[#d4af37]/40 flex items-center justify-between">
              <div>
                <div class="text-[11px] text-[#94a3b8]">${fr ? "DD Final à annoncer" : "Final DC to Call"}</div>
                <div class="text-2xl font-bold font-mono text-[#eab308]">${fr ? "DD" : "DC"} ${finalDc}</div>
              </div>
              <div class="text-right font-mono text-[11px] space-y-0.5">
                <div class="text-emerald-400">${fr ? "Crit ≥" : "Crit ≥"} ${finalDc + 10}</div>
                <div class="text-sky-400">${fr ? "Succès ≥" : "Success ≥"} ${finalDc}</div>
                <div class="text-red-400">${fr ? "Échec Crit ≤" : "Crit Fail ≤"} ${finalDc - 10}</div>
              </div>
            </div>
            <div class="text-[11px] text-[#94a3b8]">
              <strong>${fr ? "DD Simples (tâches fixes) :" : "Simple DCs (fixed world tasks):"}</strong>
              <span class="font-mono text-white">U:10 • T:15 • E:20 • M:30 • L:40</span>
            </div>
          </div>

          <!-- Treat Wounds & Recovery Quick Reference -->
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-3">
            <strong class="font-serif text-sm text-emerald-400 block">${fr ? "Soigner entre les combats (Treat Wounds)" : "Between-Fight Healing (Treat Wounds)"}</strong>
            <div class="flex flex-wrap gap-1.5">
              ${twBtn(15, fr ? "DD 15 (T)" : "DC 15 (T)")}
              ${twBtn(20, fr ? "DD 20 (E)" : "DC 20 (E)")}
              ${twBtn(30, fr ? "DD 30 (M)" : "DC 30 (M)")}
              ${twBtn(40, fr ? "DD 40 (L)" : "DC 40 (L)")}
            </div>
            <div class="p-3 rounded-xl bg-[#0d1017] border border-emerald-800/50 space-y-1">
              <div class="font-semibold text-white">${tw.prof} — 10 min</div>
              <div class="text-emerald-300 font-mono">${fr ? "Succès Crit :" : "Crit Success:"} <strong>${tw.crit} HP</strong></div>
              <div class="text-sky-300 font-mono">${fr ? "Succès :" : "Success:"} <strong>${tw.succ} HP</strong></div>
              <div class="text-red-300 font-mono">${fr ? "Échec Crit :" : "Crit Fail:"} 1d8 ${fr ? "dégâts au patient" : "damage to patient"}</div>
            </div>
            <div class="p-2.5 rounded-lg bg-[#0d1017] border border-[#283044] text-[11px] text-[#e6e9f0]/90">
              <strong class="text-[#eab308]">${fr ? "0 PV / Agonie :" : "0 HP / Dying:"}</strong>
              ${fr
                ? "Tombe Inconscient + Dying 1 (+ Wounded ; +2 si critique). Test de récupération au début du tour : <strong>d20 pur vs DD (10 + Dying)</strong>. Dying 4 = mort. Soigné = Dying retiré + Wounded +1."
                : "Falls Unconscious + Dying 1 (+ Wounded; +2 on crit). Recovery check at turn start: <strong>flat d20 vs DC (10 + Dying)</strong>. Dying 4 = death. Healed = Dying removed + Wounded +1."}
            </div>
          </div>

          <!-- Cover, Visibility & Fall Damage -->
          <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-2.5">
            <strong class="font-serif text-sm text-sky-400 block">${fr ? "Aide-Mémoire Couvert, Visibilité & Chutes" : "Cover, Visibility & Fall Damage Cheat Sheet"}</strong>
            <ul class="space-y-1.5 text-[#e6e9f0]/90">
              <li><strong class="text-white">${fr ? "Abri léger (+1 CA) :" : "Lesser Cover (+1 AC):"}</strong> ${fr ? "une créature gêne la ligne de tir." : "another creature is in the line of fire."}</li>
              <li><strong class="text-white">${fr ? "Abri standard (+2 CA/Réf/Disc.) :" : "Standard Cover (+2 AC/Ref/Stealth):"}</strong> ${fr ? "pilier, muret, angle ; permet Hide." : "pillar, low wall, corner; allows Hide."}</li>
              <li><strong class="text-white">${fr ? "Abri important (+4) :" : "Greater Cover (+4):"}</strong> ${fr ? "meurtrière ou Take Cover [1]." : "arrow slit or Take Cover [1]."}</li>
              <li><strong class="text-amber-300">${fr ? "Masqué (Concealed) :" : "Concealed:"}</strong> ${fr ? "jet plat <strong>DD 5</strong>." : "<strong>DC 5</strong> flat check."}</li>
              <li><strong class="text-red-300">${fr ? "Caché (Hidden) :" : "Hidden:"}</strong> ${fr ? "jet plat <strong>DD 11</strong> pour cibler la créature cachée ; l'observateur est Off-Guard (-2 CA) face aux attaques de la créature cachée." : "<strong>DC 11</strong> flat check to target the hidden creature; the observer is Off-Guard (-2 AC) against the hidden creature's attacks."}</li>
              <li><strong class="text-purple-300">${fr ? "Chutes :" : "Falling:"}</strong> ${fr ? "dégâts = <strong>moitié de la distance en pieds</strong> (pas de dégâts ≤ 5 ft) + tombe À terre (Prone)." : "damage = <strong>half distance fallen in feet</strong> (0 if ≤ 5 ft) + lands Prone."}</li>
            </ul>
          </div>
        </div>
      `;

      const sel = document.getElementById("gmScreenLvlSelect");
      if (sel) {
        sel.addEventListener("change", () => {
          state.level = parseInt(sel.value, 10);
          render();
        });
      }
      root.querySelectorAll("[data-gm-adj]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.adj = parseInt(btn.dataset.gmAdj, 10);
          render();
        });
      });
      root.querySelectorAll("[data-gm-tw]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.twDc = parseInt(btn.dataset.gmTw, 10);
          render();
        });
      });
    }

    render();
    return { render };
  }

  // =========================================================================
  // 2. EXPLORATION -> INITIATIVE ROUND 1 ASSISTANT (#gmExplorationMount)
  // =========================================================================
  function initExplorationAssistant() {
    const root = document.getElementById("gmExplorationMount");
    if (!root) return;

    const activities = TOOLBOX.EXPLORATION_ACTIVITIES || [];
    const actById = {};
    activities.forEach(a => { actById[a.id] = a; });

    let slots = storage.getJSON(KEYS.EXPLORATION, [
      { name: "Thrain (Fighter)", act: "defend" },
      { name: "Kael (Rogue)", act: "avoid-notice" },
      { name: "Pippi (Druid)", act: "detect-magic" },
      { name: "Lyra (Wizard)", act: "search" }
    ]);
    if (!Array.isArray(slots) || !slots.length) slots = [{ name: "PC 1", act: "search" }];

    function save() {
      storage.setJSON(KEYS.EXPLORATION, slots);
    }

    function render() {
      const fr = isFr();
      const hasScout = slots.some(s => s.act === "scout");

      const rowsHtml = slots.map((s, idx) => {
        const act = actById[s.act] || activities[0];
        const opts = activities.map(a => `<option value="${a.id}" ${a.id === s.act ? "selected" : ""}>${fr ? a.nameFr : a.name}</option>`).join("");
        return `
          <div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <input data-exp-name="${idx}" type="text" value="${escapeHtml(s.name)}" class="flex-1 min-w-[130px] bg-[#161b26] border border-[#283044] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#d4af37]">
              <select data-exp-act="${idx}" aria-label="Exploration activity" class="bg-[#161b26] border border-[#283044] rounded-lg px-2.5 py-1.5 text-xs text-[#eab308] font-semibold focus:outline-none focus:border-[#d4af37]">
                ${opts}
              </select>
              ${slots.length > 1 ? `<button data-exp-del="${idx}" class="px-2 py-1 rounded bg-[#161b26] border border-[#283044] hover:border-red-500 text-red-400 text-xs">×</button>` : ""}
            </div>
            <div class="text-[11px] flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-700/50 text-sky-300 font-semibold">${fr ? "Initiative :" : "Initiative:"} ${fr ? act.initSkillFr : act.initSkill}${hasScout ? " (+1 Scout)" : ""}</span>
              <span class="px-2 py-0.5 rounded bg-[#161b26] border border-[#283044] text-[#94a3b8]">${fr ? act.speedNoteFr : act.speedNote}</span>
            </div>
            <p class="text-[11px] text-[#e6e9f0]/90">${fr ? act.round1Fr : act.round1}</p>
          </div>
        `;
      }).join("");

      root.innerHTML = `
        <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <strong class="font-serif text-base text-[#d4af37] block">${fr ? "Assistant Exploration → Round 1 d'Initiative" : "Exploration → Round 1 Initiative Assistant"}</strong>
              <p class="text-[#94a3b8] text-xs">${fr ? "Assignez l'activité d'exploration de chaque joueur avant d'ouvrir la porte pour savoir exactement quel jet d'initiative demander." : "Assign each PC's exploration activity before opening a door so you immediately know what Initiative roll and Round 1 buffs apply."}</p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button id="expSyncPartyBtn" class="px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-sky-700/60 hover:border-sky-400 text-sky-300 font-semibold">${fr ? "Importer Mon Groupe" : "Import My Party"}</button>
              <button id="expAddSlotBtn" class="px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#eab308] font-semibold">+ ${fr ? "Ajouter PJ" : "Add PC"}</button>
            </div>
          </div>

          ${hasScout
            ? `<div class="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-700/60 text-emerald-300 font-semibold">${fr ? "Bonus de groupe actif : +1 de circonstance à l'Initiative pour TOUS les PJ (grâce à Éclaireur / Scout)." : "Active Party Bonus: +1 circumstance bonus to Initiative for ALL PCs (via Scout)."}</div>`
            : `<div class="p-2.5 rounded-xl bg-[#0d1017] border border-[#283044] text-[#94a3b8]">${fr ? "Aucun Éclaireur (Scout) assigné : pas de +1 Initiative de groupe." : "No Scout assigned: standard Initiative rolls (no +1 party bonus)."}</div>`}

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${rowsHtml}
          </div>
        </div>
      `;

      root.querySelectorAll("[data-exp-name]").forEach(inp => {
        inp.addEventListener("input", () => {
          slots[parseInt(inp.dataset.expName, 10)].name = inp.value;
          save();
        });
      });
      root.querySelectorAll("[data-exp-act]").forEach(sel => {
        sel.addEventListener("change", () => {
          slots[parseInt(sel.dataset.expAct, 10)].act = sel.value;
          save();
          render();
        });
      });
      root.querySelectorAll("[data-exp-del]").forEach(btn => {
        btn.addEventListener("click", () => {
          slots.splice(parseInt(btn.dataset.expDel, 10), 1);
          save();
          render();
        });
      });
      const addBtn = document.getElementById("expAddSlotBtn");
      if (addBtn) {
        addBtn.addEventListener("click", () => {
          if (slots.length >= 6) return;
          slots.push({ name: `PC ${slots.length + 1}`, act: "search" });
          save();
          render();
        });
      }
      const syncBtn = document.getElementById("expSyncPartyBtn");
      if (syncBtn) {
        syncBtn.addEventListener("click", () => {
          const ids = getBridge().getPartyIds();
          if (!ids.length) return;
          slots = ids.map((id, i) => {
            const b = LV3_BY_ID[id];
            const roleAct = b && b.role === "Defender" ? "defend" : (b && b.classId === "rogue" ? "avoid-notice" : (b && b.tradition !== "Non-Magical" ? "detect-magic" : "search"));
            return { name: b ? `${b.name} (${b.className})` : `PC ${i + 1}`, act: roleAct };
          });
          save();
          render();
        });
      }
    }

    render();
    return { render };
  }

  // =========================================================================
  // 3. LIVE COMBAT & CONDITION TRACKER (#gmCombatTrackerMount)
  // =========================================================================
  function initCombatTracker() {
    const root = document.getElementById("gmCombatTrackerMount");
    if (!root) return;

    let state = storage.getJSON(KEYS.COMBAT, {
      round: 1,
      turnIdx: 0,
      log: "",
      combatants: []
    });
    if (!state || !Array.isArray(state.combatants)) {
      state = { round: 1, turnIdx: 0, log: "", combatants: [] };
    }

    function save() {
      storage.setJSON(KEYS.COMBAT, state);
    }

    const rollerState = {
      mode: "attack", // "attack" | "save"
      targetIdx: 0,
      atkMod: 9,
      saveDc: 18,
      dmgExpr: "1d8+4",
      result: null
    };

    function rollDiceExpr(raw) {
      const clean = String(raw || "1d6").replace(/\s+/g, "").toLowerCase();
      const m = /^(\d{1,2})d(\d{1,3})([+-]\d{1,3})?$/.exec(clean);
      if (m) {
        const count = Math.max(1, Math.min(20, parseInt(m[1], 10)));
        const sides = Math.max(2, Math.min(100, parseInt(m[2], 10)));
        const flat = m[3] ? parseInt(m[3], 10) : 0;
        const rolls = [];
        for (let i = 0; i < count; i++) rolls.push(Math.floor(Math.random() * sides) + 1);
        const total = Math.max(1, rolls.reduce((s, v) => s + v, 0) + flat);
        return { total, detail: `[${rolls.join("+")}]${flat ? (flat > 0 ? `+${flat}` : flat) : ""} = ${total}` };
      }
      const flatOnly = parseInt(clean, 10);
      const val = Number.isFinite(flatOnly) ? Math.max(0, flatOnly) : 0;
      return { total: val, detail: `${val}` };
    }

    function applyHpDelta(c, delta, fr) {
      if (!c) return;
      const prevHp = c.hp;
      c.hp = Math.max(0, Math.min(c.maxHp, c.hp + delta));
      if (c.kind === "pc" && prevHp > 0 && c.hp === 0 && c.dying === 0) {
        c.dying = 1 + (c.wounded || 0);
        state.log = fr ? `${c.name} tombe à 0 PV → Dying ${c.dying} !` : `${c.name} drops to 0 HP → Dying ${c.dying}!`;
      } else if (c.kind === "pc" && prevHp === 0 && c.hp > 0 && c.dying > 0) {
        c.dying = 0;
        c.wounded = (c.wounded || 0) + 1;
        state.log = fr ? `${c.name} soigné → Dying retiré, Wounded ${c.wounded}.` : `${c.name} healed → Dying cleared, Wounded ${c.wounded}.`;
      }
    }

    function makeCombatant(opts) {
      return {
        uid: `c_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: opts.name || "Combatant",
        kind: opts.kind || "monster", // pc | monster | hazard
        level: opts.level ?? 1,
        init: opts.init ?? 0,
        initMod: opts.initMod ?? 5,
        hp: opts.hp ?? 20,
        maxHp: opts.maxHp ?? opts.hp ?? 20,
        baseAc: opts.baseAc ?? 16,
        saves: opts.saves || "",
        note: opts.note || "",
        offGuard: false,
        shieldRaised: false,
        cover: false,
        prone: false,
        frightened: 0,
        sickened: 0,
        clumsy: 0,
        slowed: 0,
        stunned: 0,
        persistent: "",
        dying: 0,
        wounded: 0
      };
    }

    function computeEffectiveAc(c) {
      // Circumstance bonuses & penalties (only worst penalty and best bonus apply)
      let circMod = 0;
      if (c.shieldRaised) circMod += 2;
      else if (c.cover) circMod += 2;
      if (c.offGuard || c.prone) circMod -= 2;
      // Status penalties (Frightened, Sickened, Clumsy do not stack)
      const statusPen = Math.max(c.frightened || 0, c.sickened || 0, c.clumsy || 0);
      return Math.max(1, (c.baseAc || 10) + circMod - statusPen);
    }

    function importPartyFromSelection(useLv1Starter = false) {
      const fr = isFr();
      const nonPcs = state.combatants.filter(c => c.kind !== "pc");
      let pcs = [];
      const partyIds = getBridge().getPartyIds();

      if (!useLv1Starter && partyIds.length) {
        pcs = partyIds.map(id => {
          const b = LV3_BY_ID[id];
          if (!b) return null;
          return makeCombatant({
            name: `${b.name} (${b.className})`,
            kind: "pc",
            level: b.level,
            initMod: parseSignedFirst(b.perc, 7),
            hp: parseLeadingInt(b.hp, 38),
            maxHp: parseLeadingInt(b.hp, 38),
            baseAc: parseLeadingInt(b.ac, 19),
            saves: b.saves ? `F${b.saves.Fort?.val || ""} R${b.saves.Ref?.val || ""} W${b.saves.Will?.val || ""}` : ""
          });
        }).filter(Boolean);
      } else {
        const starterIds = ["thrain-lv1", "pippi-lv1"];
        starterIds.forEach(id => {
          const ch = CHAR_BY_ID[id];
          if (ch) {
            pcs.push(makeCombatant({
              name: ch.name,
              kind: "pc",
              level: ch.level,
              initMod: parseSignedFirst(ch.perc, 6),
              hp: parseLeadingInt(ch.hp, 20),
              maxHp: parseLeadingInt(ch.hp, 20),
              baseAc: parseLeadingInt(ch.ac, 17),
              saves: ch.saves ? `F${ch.saves.Fort?.val || ""} R${ch.saves.Ref?.val || ""} W${ch.saves.Will?.val || ""}` : ""
            }));
          }
        });
        // Add 2 Lv 1 builds from MULTI_CLASSES if available (Gideon & Kaoru)
        const multiAll = (DATA.MULTI_CLASSES || []).flatMap(cls => cls.builds || []);
        ["inventor-1", "monk-1"].forEach(id => {
          const b = multiAll.find(x => x.id === id);
          if (b) {
            pcs.push(makeCombatant({
              name: `${b.name} (${b.className})`,
              kind: "pc",
              level: b.level,
              initMod: parseSignedFirst(b.perc, 5),
              hp: parseLeadingInt(b.hp, 18),
              maxHp: parseLeadingInt(b.hp, 18),
              baseAc: parseLeadingInt(b.ac, 17),
              saves: b.saves ? `F${b.saves.Fort?.val || ""} R${b.saves.Ref?.val || ""} W${b.saves.Will?.val || ""}` : ""
            }));
          }
        });
      }

      state.combatants = [...pcs, ...nonPcs];
      state.turnIdx = 0;
      state.log = fr ? `${pcs.length} PJ importés dans le tracker.` : `Imported ${pcs.length} PCs into tracker.`;
      save();
      render();
    }

    function resolveEncounterEntry(entry, pLvl) {
      const diff = typeof entry === "object" ? entry.diff : entry;
      const rawName = typeof entry === "object" && entry.name ? entry.name : null;
      const cLvl = Math.max(-1, pLvl + diff);

      if (rawName) {
        let tpl = "normal";
        let cleanName = rawName;
        if (/^WEAK\s+/i.test(rawName)) { tpl = "weak"; cleanName = rawName.replace(/^WEAK\s+/i, ""); }
        else if (/^ELITE\s+/i.test(rawName)) { tpl = "elite"; cleanName = rawName.replace(/^ELITE\s+/i, ""); }
        const found = CREATURE_BY_EN[cleanName.toLowerCase()] || CREATURE_BY_ID[entry.creatureId];
        if (found) {
          const adj = adjustCreatureForTemplate(found, tpl);
          return makeCombatant({
            name: (tpl !== "normal" ? `${tpl.toUpperCase()} ` : "") + found.enName,
            kind: "monster",
            level: adj.effLevel,
            initMod: parseSignedFirst(adj.effPerc, 6),
            hp: parseLeadingInt(adj.effHp, 25),
            maxHp: parseLeadingInt(adj.effHp, 25),
            baseAc: parseLeadingInt(adj.effAc, 16),
            saves: adj.effSaves || ""
          });
        }
        // Check if it's a Hazard entry
        const haz = (TOOLBOX.HAZARDS_DATA || []).find(h => h.id === entry.hazardId || h.name.toLowerCase() === cleanName.toLowerCase());
        if (haz) {
          return makeCombatant({
            name: haz.name,
            kind: "hazard",
            level: haz.level,
            initMod: parseSignedFirst(haz.initMod, 8),
            hp: haz.hp || 10,
            maxHp: haz.hp || 10,
            baseAc: haz.ac || 16,
            note: haz.disable
          });
        }
      }

      // Generic monster math fallback based on level
      const approxHp = Math.max(8, 12 + cLvl * 15);
      const approxAc = 15 + cLvl;
      const approxPerc = 5 + cLvl;
      return makeCombatant({
        name: rawName || `Creature (Lv ${cLvl})`,
        kind: "monster",
        level: cLvl,
        initMod: approxPerc,
        hp: approxHp,
        maxHp: approxHp,
        baseAc: approxAc
      });
    }

    function importEncounterMonsters() {
      const fr = isFr();
      const pcs = state.combatants.filter(c => c.kind === "pc");
      const pLvl = getBridge().getPartyLevel();
      const list = getBridge().getEncounterList();
      const mons = list.map(e => resolveEncounterEntry(e, pLvl));
      state.combatants = [...pcs, ...mons];
      state.turnIdx = 0;
      state.round = 1;
      state.log = fr ? `${mons.length} ennemi(s)/péril(s) importés depuis le Constructeur XP.` : `Imported ${mons.length} enemy/hazard entries from Encounter XP Builder.`;
      save();
      render();
    }

    function addCreatureOrHazardToTracker(item) {
      state.combatants.push(makeCombatant(item));
      state.log = isFr() ? `Ajouté : ${item.name}` : `Added: ${item.name}`;
      save();
      render();
    }

    function advanceTurn(step) {
      const fr = isFr();
      if (!state.combatants.length) return;
      const notes = [];
      if (step > 0) {
        const ending = state.combatants[state.turnIdx];
        if (ending) {
          if (ending.frightened > 0) {
            ending.frightened -= 1;
            notes.push(fr ? `${ending.name} : Frightened réduit à ${ending.frightened}.` : `${ending.name}: Frightened decayed to ${ending.frightened}.`);
          }
          if (ending.persistent) {
            notes.push(fr ? `${ending.name} : subit dégâts persistants (${ending.persistent}) → test plat DD 15 !` : `${ending.name}: takes Persistent Damage (${ending.persistent}) → roll DC 15 flat check!`);
          }
        }
      }

      let next = state.turnIdx + step;
      if (next >= state.combatants.length) {
        next = 0;
        state.round += 1;
      } else if (next < 0) {
        next = state.combatants.length - 1;
        state.round = Math.max(1, state.round - 1);
      }
      state.turnIdx = next;

      const starting = state.combatants[state.turnIdx];
      if (starting && step > 0) {
        if (starting.shieldRaised) {
          starting.shieldRaised = false;
          notes.push(fr ? `${starting.name} : Bouclier baissé au début du tour.` : `${starting.name}: Shield lowered at start of turn.`);
        }
        if (starting.dying > 0) {
          notes.push(fr ? `${starting.name} : Agonisant (Dying ${starting.dying}) → jet de récupération DD ${10 + starting.dying} requis !` : `${starting.name}: Dying ${starting.dying} → Recovery Check (DC ${10 + starting.dying}) required!`);
        }
      }

      state.log = notes.join(" • ") || (starting ? (fr ? `Tour de ${starting.name}` : `${starting.name}'s turn`) : "");
      save();
      render();
    }

    function render() {
      const fr = isFr();
      if (state.turnIdx >= state.combatants.length) state.turnIdx = 0;
      const active = state.combatants[state.turnIdx];

      const listHtml = !state.combatants.length
        ? `<div class="p-6 text-center rounded-xl bg-[#0d1017] border border-[#283044] text-[#94a3b8]">${fr ? "Aucun combattant pour l'instant. Cliquez sur « Importer Groupe » et « Importer Rencontre » pour démarrer en 2 secondes !" : "No combatants yet. Click \"Import Party\" and \"Import Encounter\" above to start in 2 seconds!"}</div>`
        : state.combatants.map((c, idx) => {
            const isActive = idx === state.turnIdx;
            const effAc = computeEffectiveAc(c);
            const acDiff = effAc - c.baseAc;
            const hpPct = c.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((c.hp / c.maxHp) * 100))) : 0;
            const kindBadge = c.kind === "pc"
              ? `<span class="px-1.5 py-0.5 rounded bg-sky-950 border border-sky-700 text-sky-300 text-[10px] font-bold">PJ/PC</span>`
              : c.kind === "hazard"
                ? `<span class="px-1.5 py-0.5 rounded bg-amber-950 border border-amber-700 text-amber-300 text-[10px] font-bold">${fr ? "Péril" : "Hazard"}</span>`
                : `<span class="px-1.5 py-0.5 rounded bg-red-950 border border-red-700 text-red-300 text-[10px] font-bold">${fr ? "Monstre" : "Monster"}</span>`;

            const toggleBtn = (field, label, activeCls) => `
              <button data-ct-toggle="${idx}:${field}" class="px-2 py-0.5 rounded text-[10px] font-semibold border transition ${c[field] ? activeCls : "bg-[#161b26] text-[#94a3b8] border-[#283044] hover:text-white"}">${label}</button>
            `;

            const counterBtn = (field, label) => `
              <div class="inline-flex items-center rounded bg-[#161b26] border border-[#283044] text-[10px] overflow-hidden">
                <button data-ct-dec="${idx}:${field}" class="px-1.5 py-0.5 hover:bg-[#283044] text-[#94a3b8] font-bold">-</button>
                <span class="px-1.5 py-0.5 font-semibold ${c[field] > 0 ? "text-amber-300" : "text-[#94a3b8]"}">${label} ${c[field] || 0}</span>
                <button data-ct-inc="${idx}:${field}" class="px-1.5 py-0.5 hover:bg-[#283044] text-white font-bold">+</button>
              </div>
            `;

            return `
              <div class="rounded-xl p-3.5 border transition ${isActive ? "bg-[#1a1f2e] border-[#eab308] shadow-lg" : "bg-[#0d1017] border-[#283044]"}">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    ${isActive ? `<span class="px-1.5 py-0.5 rounded bg-[#d4af37] text-[#0d1017] text-[10px] font-bold uppercase">${fr ? "Actif" : "Active"}</span>` : ""}
                    <label class="text-[10px] text-[#94a3b8]">Init
                      <input data-ct-init="${idx}" type="number" value="${c.init}" class="w-12 ml-1 bg-[#161b26] border border-[#283044] rounded px-1.5 py-0.5 text-white font-mono text-center">
                    </label>
                    ${kindBadge}
                    <strong class="text-white text-sm truncate">${escapeHtml(c.name)}</strong>
                    <span class="text-[11px] text-[#94a3b8] font-mono">Lv ${c.level}</span>
                  </div>

                  <div class="flex flex-wrap items-center gap-2">
                    <div class="px-2 py-1 rounded bg-[#161b26] border ${acDiff < 0 ? "border-red-700/70" : acDiff > 0 ? "border-emerald-700/70" : "border-[#283044]"} text-xs font-mono">
                      <span class="text-[#94a3b8]">${fr ? "CA" : "AC"}</span>
                      <strong class="${acDiff < 0 ? "text-red-400" : acDiff > 0 ? "text-emerald-400" : "text-white"}">${effAc}</strong>
                      ${acDiff !== 0 ? `<span class="text-[10px] text-[#94a3b8]">(${c.baseAc}${acDiff > 0 ? "+" + acDiff : acDiff})</span>` : ""}
                    </div>
                    <div class="flex items-center gap-1 bg-[#161b26] border border-[#283044] rounded px-2 py-1 font-mono text-xs">
                      <span class="text-[#94a3b8]">HP</span>
                      <strong class="${c.hp <= 0 ? "text-red-400" : c.hp <= c.maxHp / 2 ? "text-amber-300" : "text-emerald-400"}">${c.hp}/${c.maxHp}</strong>
                    </div>
                    <div class="flex items-center gap-1 text-[11px] font-mono">
                      <button data-ct-hp="${idx}:-10" class="px-1.5 py-0.5 rounded bg-red-950/70 border border-red-800/70 hover:bg-red-900 text-red-200">-10</button>
                      <button data-ct-hp="${idx}:-5" class="px-1.5 py-0.5 rounded bg-red-950/70 border border-red-800/70 hover:bg-red-900 text-red-200">-5</button>
                      <button data-ct-hp="${idx}:-1" class="px-1.5 py-0.5 rounded bg-red-950/70 border border-red-800/70 hover:bg-red-900 text-red-200">-1</button>
                      <button data-ct-hp="${idx}:5" class="px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-800/70 hover:bg-emerald-900 text-emerald-200">+5</button>
                      <button data-ct-del="${idx}" title="${fr ? "Retirer" : "Remove"}" class="px-1.5 py-0.5 rounded bg-[#161b26] border border-[#283044] hover:border-red-500 text-red-400">×</button>
                    </div>
                  </div>
                </div>

                <div class="w-full h-1.5 rounded-full bg-[#161b26] overflow-hidden mt-2">
                  <div class="h-full ${hpPct <= 25 ? "bg-red-500" : hpPct <= 50 ? "bg-amber-400" : "bg-emerald-500"}" style="width:${hpPct}%"></div>
                </div>

                <div class="flex flex-wrap items-center gap-1.5 mt-2.5">
                  ${toggleBtn("offGuard", "Off-Guard (-2)", "bg-red-950 text-red-200 border-red-600")}
                  ${toggleBtn("shieldRaised", fr ? "Bouclier (+2)" : "Shield (+2)", "bg-emerald-950 text-emerald-200 border-emerald-600")}
                  ${toggleBtn("cover", fr ? "Abri (+2)" : "Cover (+2)", "bg-sky-950 text-sky-200 border-sky-600")}
                  ${toggleBtn("prone", fr ? "À terre" : "Prone", "bg-amber-950 text-amber-200 border-amber-600")}
                  ${counterBtn("frightened", "Frightened")}
                  ${counterBtn("sickened", "Sickened")}
                  ${counterBtn("clumsy", "Clumsy")}
                  ${counterBtn("slowed", "Slowed")}
                  ${counterBtn("stunned", "Stunned")}
                  ${counterBtn("dying", "Dying")}
                  ${counterBtn("wounded", "Wounded")}
                  <input data-ct-pers="${idx}" type="text" value="${escapeHtml(c.persistent)}" placeholder="${fr ? "Persist. (ex: 1d6 feu)" : "Persist. (e.g. 1d6 fire)"}" class="w-28 bg-[#161b26] border border-[#283044] rounded px-2 py-0.5 text-[10px] text-amber-200 placeholder-[#94a3b8]">
                  ${c.persistent ? `<button data-ct-flat="${idx}" class="px-2 py-0.5 rounded bg-amber-950 border border-amber-600 text-amber-200 text-[10px] font-bold hover:bg-amber-900">${fr ? "Test DD 15" : "Roll DC 15"}</button>` : ""}
                  ${c.dying > 0 ? `<button data-ct-rec="${idx}" class="px-2 py-0.5 rounded bg-red-950 border border-red-500 text-red-200 text-[10px] font-bold hover:bg-red-900">${fr ? `Récup DD ${10 + c.dying}` : `Recovery DC ${10 + c.dying}`}</button>` : ""}
                </div>
                ${c.saves ? `<div class="text-[10px] text-[#94a3b8] font-mono mt-1.5">${escapeHtml(c.saves)}${c.note ? " • " + escapeHtml(c.note) : ""}</div>` : ""}
              </div>
            `;
          }).join("");

      root.innerHTML = `
        <div class="bg-[#161b26] border border-[#d4af37]/50 rounded-2xl p-5 space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <strong class="font-serif text-base text-[#d4af37] block">${fr ? "Tracker de Combat & Conditions en Direct" : "Live Combat & Condition Tracker"}</strong>
              <span class="text-[#94a3b8]">${fr ? "Round" : "Round"} <strong class="text-white font-mono">${state.round}</strong> • ${active ? `${fr ? "Tour :" : "Turn:"} <strong class="text-[#eab308]">${escapeHtml(active.name)}</strong>` : (fr ? "Prêt" : "Ready")}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button id="ctImportPartyBtn" class="px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-sky-700/60 hover:border-sky-400 text-sky-300 font-semibold">${fr ? "Importer Groupe (Niv.3)" : "Import My Party"}</button>
              <button id="ctImportLv1Btn" class="px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-sky-700/60 hover:border-sky-400 text-sky-300 font-semibold">${fr ? "Groupe Départ Niv.1" : "Load Lv 1 Party"}</button>
              <button id="ctImportEncBtn" class="px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-red-700/60 hover:border-red-400 text-red-300 font-semibold">${fr ? "Importer Rencontre XP" : "Import Encounter XP"}</button>
              <button id="ctRollInitBtn" class="px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[#eab308] font-semibold">${fr ? "Trier & Init Auto" : "Roll & Sort Init"}</button>
              <button id="ctPrevBtn" class="px-2.5 py-1.5 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-white text-white font-semibold">←</button>
              <button id="ctNextBtn" class="px-3 py-1.5 rounded-lg bg-[#d4af37] hover:bg-[#eab308] text-[#0d1017] font-bold">${fr ? "Tour Suivant →" : "Next Turn →"}</button>
              <button id="ctClearBtn" class="px-2 py-1.5 rounded-lg bg-[#0d1017] border border-[#283044] hover:border-red-500 text-red-400">${fr ? "Vider" : "Clear"}</button>
            </div>
          </div>

          ${state.log ? `<div class="p-2.5 rounded-xl bg-[#0d1017] border border-[#d4af37]/40 text-[#eab308] text-[11px] font-medium">${escapeHtml(state.log)}</div>` : ""}

          <div class="space-y-2.5">${listHtml}</div>

          <!-- Quick Attack / Save & Damage Dice Roller -->
          <div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <strong class="text-[#d4af37] uppercase tracking-wider text-[10px]">${fr ? "Lanceur d'Attaque / Sauvegarde &amp; Dégâts" : "Quick Attack / Save &amp; Damage Roller"}</strong>
              <div class="flex flex-wrap items-center gap-1">
                ${[0, -4, -5, -8, -10].map(map => `<button type="button" data-ct-map="${map}" class="px-1.5 py-0.5 rounded bg-[#161b26] border border-[#283044] hover:border-[#d4af37] text-[10px] font-mono text-[#94a3b8] hover:text-white">${map === 0 ? "No MAP" : `MAP ${map}`}</button>`).join("")}
              </div>
            </div>
            <div class="flex flex-wrap items-end gap-2">
              <div>
                <label class="block text-[10px] text-[#94a3b8] mb-0.5">${fr ? "Mode" : "Mode"}</label>
                <select id="ctRollMode" aria-label="Roll mode" class="bg-[#161b26] border border-[#283044] rounded-lg px-2 py-1.5 text-white">
                  <option value="attack" ${rollerState.mode === "attack" ? "selected" : ""}>${fr ? "Attaque vs CA" : "Attack vs AC"}</option>
                  <option value="save" ${rollerState.mode === "save" ? "selected" : ""}>${fr ? "Save Basique vs DD" : "Basic Save vs DC"}</option>
                </select>
              </div>
              <div>
                <label class="block text-[10px] text-[#94a3b8] mb-0.5">${fr ? "Cible (CA eff.)" : "Target (Eff. AC)"}</label>
                <select id="ctRollTarget" aria-label="Target combatant" class="bg-[#161b26] border border-[#283044] rounded-lg px-2 py-1.5 text-white max-w-[180px]">
                  ${state.combatants.length
                    ? state.combatants.map((c, idx) => `<option value="${idx}" ${idx === Math.min(rollerState.targetIdx, state.combatants.length - 1) ? "selected" : ""}>${escapeHtml(c.name)} (${fr ? "CA" : "AC"} ${computeEffectiveAc(c)})</option>`).join("")
                    : `<option value="-1">${fr ? "Aucune cible (DD 16)" : "No target (DC 16)"}</option>`}
                </select>
              </div>
              <div>
                <label class="block text-[10px] text-[#94a3b8] mb-0.5">${rollerState.mode === "attack" ? (fr ? "Bonus Att." : "Atk Bonus") : (fr ? "Bonus Save" : "Save Bonus")}</label>
                <input id="ctRollMod" type="number" value="${rollerState.atkMod}" class="bg-[#161b26] border border-[#283044] rounded-lg px-2 py-1.5 text-white w-16 font-mono">
              </div>
              ${rollerState.mode === "save" ? `
                <div>
                  <label class="block text-[10px] text-[#94a3b8] mb-0.5">${fr ? "DD" : "DC"}</label>
                  <input id="ctRollDc" type="number" value="${rollerState.saveDc}" class="bg-[#161b26] border border-[#283044] rounded-lg px-2 py-1.5 text-white w-16 font-mono">
                </div>
              ` : ""}
              <div>
                <label class="block text-[10px] text-[#94a3b8] mb-0.5">${fr ? "Dés Dégâts" : "Damage"}</label>
                <input id="ctRollDmg" type="text" value="${escapeHtml(rollerState.dmgExpr)}" placeholder="1d8+4" class="bg-[#161b26] border border-[#283044] rounded-lg px-2 py-1.5 text-white w-24 font-mono">
              </div>
              <button id="ctExecRollBtn" type="button" class="px-3 py-1.5 rounded-lg bg-[#d4af37] hover:bg-[#eab308] text-[#0d1017] font-bold transition">${fr ? "Lancer !" : "Roll!"}</button>
            </div>
            ${rollerState.result ? (() => {
              const r = rollerState.result;
              const degColors = ["text-red-400", "text-amber-300", "text-sky-300", "text-emerald-400"];
              const degNames = fr
                ? ["Échec Critique", "Échec", "Succès", "Succès Critique"]
                : ["Critical Failure", "Failure", "Success", "Critical Success"];
              return `
                <div class="p-2.5 rounded-lg bg-[#161b26] border border-[#d4af37]/40 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div class="space-y-0.5">
                    <div>
                      <span class="font-mono text-[#94a3b8]">d20(${r.d20}) ${r.mod >= 0 ? "+" : ""}${r.mod} = <strong class="text-white">${r.total}</strong> vs ${r.dcLbl} ${r.dc}</span>
                      → <strong class="${degColors[r.degIdx]}">${degNames[r.degIdx]}</strong>
                    </div>
                    <div class="text-[#e6e9f0]/90">${fr ? "Dégâts :" : "Damage:"} <strong class="text-white font-mono">${r.finalDmg}</strong> <span class="text-[#94a3b8]">(${escapeHtml(r.dmgNote)})</span></div>
                  </div>
                  ${r.finalDmg > 0 && state.combatants[r.targetIdx] ? `<button type="button" id="ctApplyRolledDmgBtn" class="px-2.5 py-1 rounded bg-red-950 border border-red-600 hover:border-red-400 text-red-200 font-bold transition">${fr ? `Appliquer -${r.finalDmg} PV à ${escapeHtml(state.combatants[r.targetIdx].name)}` : `Apply -${r.finalDmg} HP to ${escapeHtml(state.combatants[r.targetIdx].name)}`}</button>` : ""}
                </div>
              `;
            })() : ""}
          </div>

          <!-- Quick Add Custom Combatant -->
          <div class="pt-2 border-t border-[#283044] flex flex-wrap items-end gap-2">
            <div>
              <label class="block text-[10px] text-[#94a3b8] mb-0.5">${fr ? "Nom" : "Name"}</label>
              <input id="ctAddName" type="text" placeholder="${fr ? "Gobelin / PJ..." : "Goblin / PC..."}" class="bg-[#0d1017] border border-[#283044] rounded-lg px-2.5 py-1.5 text-white w-36">
            </div>
            <div>
              <label class="block text-[10px] text-[#94a3b8] mb-0.5">${fr ? "Type" : "Type"}</label>
              <select id="ctAddKind" aria-label="Combatant type" class="bg-[#0d1017] border border-[#283044] rounded-lg px-2 py-1.5 text-white">
                <option value="monster">${fr ? "Monstre" : "Monster"}</option>
                <option value="pc">${fr ? "PJ" : "PC"}</option>
                <option value="hazard">${fr ? "Péril" : "Hazard"}</option>
              </select>
            </div>
            <div>
              <label class="block text-[10px] text-[#94a3b8] mb-0.5">HP</label>
              <input id="ctAddHp" type="number" value="20" class="bg-[#0d1017] border border-[#283044] rounded-lg px-2 py-1.5 text-white w-16 font-mono">
            </div>
            <div>
              <label class="block text-[10px] text-[#94a3b8] mb-0.5">${fr ? "CA" : "AC"}</label>
              <input id="ctAddAc" type="number" value="16" class="bg-[#0d1017] border border-[#283044] rounded-lg px-2 py-1.5 text-white w-16 font-mono">
            </div>
            <div>
              <label class="block text-[10px] text-[#94a3b8] mb-0.5">Init+</label>
              <input id="ctAddInitMod" type="number" value="6" class="bg-[#0d1017] border border-[#283044] rounded-lg px-2 py-1.5 text-white w-16 font-mono">
            </div>
            <button id="ctAddCustomBtn" class="px-3 py-1.5 rounded-lg bg-[#0d1017] border border-[#d4af37] text-[#eab308] font-bold hover:bg-[#d4af37] hover:text-[#0d1017] transition">+ ${fr ? "Ajouter" : "Add"}</button>
          </div>
        </div>
      `;

      document.getElementById("ctImportPartyBtn")?.addEventListener("click", () => importPartyFromSelection(false));
      document.getElementById("ctImportLv1Btn")?.addEventListener("click", () => importPartyFromSelection(true));
      document.getElementById("ctImportEncBtn")?.addEventListener("click", importEncounterMonsters);
      document.getElementById("ctRollInitBtn")?.addEventListener("click", () => {
        state.combatants.forEach(c => {
          if (!c.init) c.init = Math.floor(Math.random() * 20) + 1 + (c.initMod || 0);
        });
        state.combatants.sort((a, b) => (b.init - a.init) || (a.kind === "monster" ? -1 : 1));
        state.turnIdx = 0;
        state.log = fr ? "Initiative lancée et triée !" : "Initiative rolled and sorted!";
        save();
        render();
      });
      document.getElementById("ctNextBtn")?.addEventListener("click", () => advanceTurn(1));
      document.getElementById("ctPrevBtn")?.addEventListener("click", () => advanceTurn(-1));
      document.getElementById("ctClearBtn")?.addEventListener("click", () => {
        state = { round: 1, turnIdx: 0, log: "", combatants: [] };
        save();
        render();
      });
      document.getElementById("ctAddCustomBtn")?.addEventListener("click", () => {
        const name = (document.getElementById("ctAddName").value || "").trim() || (fr ? "Combattant" : "Combatant");
        const kind = document.getElementById("ctAddKind").value;
        const hp = Math.max(1, parseInt(document.getElementById("ctAddHp").value, 10) || 20);
        const baseAc = Math.max(1, parseInt(document.getElementById("ctAddAc").value, 10) || 16);
        const initMod = parseInt(document.getElementById("ctAddInitMod").value, 10) || 0;
        addCreatureOrHazardToTracker({ name, kind, hp, maxHp: hp, baseAc, initMod, level: 1 });
      });

      root.querySelectorAll("[data-ct-init]").forEach(inp => {
        inp.addEventListener("change", () => {
          state.combatants[parseInt(inp.dataset.ctInit, 10)].init = parseInt(inp.value, 10) || 0;
          save();
        });
      });
      root.querySelectorAll("[data-ct-hp]").forEach(btn => {
        btn.addEventListener("click", () => {
          const [i, d] = btn.dataset.ctHp.split(":").map(Number);
          const c = state.combatants[i];
          if (!c) return;
          applyHpDelta(c, d, fr);
          save();
          render();
        });
      });

      document.getElementById("ctRollMode")?.addEventListener("change", (e) => {
        rollerState.mode = e.target.value;
        rollerState.result = null;
        render();
      });
      document.getElementById("ctRollTarget")?.addEventListener("change", (e) => {
        rollerState.targetIdx = Math.max(0, parseInt(e.target.value, 10) || 0);
      });
      document.getElementById("ctRollMod")?.addEventListener("input", (e) => {
        rollerState.atkMod = parseInt(e.target.value, 10) || 0;
      });
      document.getElementById("ctRollDc")?.addEventListener("input", (e) => {
        rollerState.saveDc = parseInt(e.target.value, 10) || 15;
      });
      document.getElementById("ctRollDmg")?.addEventListener("input", (e) => {
        rollerState.dmgExpr = e.target.value;
      });
      root.querySelectorAll("[data-ct-map]").forEach(btn => {
        btn.addEventListener("click", () => {
          const delta = parseInt(btn.dataset.ctMap, 10) || 0;
          const modInp = document.getElementById("ctRollMod");
          const execBtn = document.getElementById("ctExecRollBtn");
          if (modInp) modInp.value = String((rollerState.atkMod || 0) + delta);
          if (execBtn) {
            rollerState.atkMod = (rollerState.atkMod || 0) + delta;
            execBtn.click();
            rollerState.atkMod = (rollerState.atkMod || 0) - delta; // restore base mod after quick MAP roll
          }
        });
      });
      document.getElementById("ctExecRollBtn")?.addEventListener("click", () => {
        const mod = parseInt(document.getElementById("ctRollMod")?.value, 10) || 0;
        const dmgExpr = document.getElementById("ctRollDmg")?.value || "1d6";
        const idx = Math.max(0, parseInt(document.getElementById("ctRollTarget")?.value, 10) || 0);
        rollerState.targetIdx = idx;
        rollerState.dmgExpr = dmgExpr;
        const target = state.combatants[idx];
        const dc = rollerState.mode === "attack"
          ? (target ? computeEffectiveAc(target) : 16)
          : (parseInt(document.getElementById("ctRollDc")?.value, 10) || 18);
        if (rollerState.mode === "save") rollerState.saveDc = dc;

        const d20 = Math.floor(Math.random() * 20) + 1;
        const ev = CORE.evaluateDegree(d20, mod, dc);
        const dmg = rollDiceExpr(dmgExpr);
        let finalDmg = 0;
        let dmgNote = dmg.detail;
        if (rollerState.mode === "attack") {
          if (ev.degreeIndex === 3) { finalDmg = dmg.total * 2; dmgNote = `Crit 2×(${dmg.detail})`; }
          else if (ev.degreeIndex === 2) { finalDmg = dmg.total; dmgNote = dmg.detail; }
          else { finalDmg = 0; dmgNote = fr ? "Attaque manquée (0 dégât)" : "Attack missed (0 damage)"; }
        } else {
          if (ev.degreeIndex === 0) { finalDmg = dmg.total * 2; dmgNote = `Crit Fail 2×(${dmg.detail})`; }
          else if (ev.degreeIndex === 1) { finalDmg = dmg.total; dmgNote = dmg.detail; }
          else if (ev.degreeIndex === 2) { finalDmg = Math.floor(dmg.total / 2); dmgNote = `Half (${dmg.detail})`; }
          else { finalDmg = 0; dmgNote = fr ? "Aucune blessure (Crit Save)" : "No damage (Crit Save)"; }
        }
        rollerState.result = {
          d20, mod, total: ev.total, dc,
          dcLbl: rollerState.mode === "attack" ? (fr ? "CA" : "AC") : (fr ? "DD" : "DC"),
          degIdx: ev.degreeIndex, finalDmg, dmgNote, targetIdx: idx
        };
        render();
      });
      document.getElementById("ctApplyRolledDmgBtn")?.addEventListener("click", () => {
        const r = rollerState.result;
        if (!r || r.finalDmg <= 0) return;
        const c = state.combatants[r.targetIdx];
        if (!c) return;
        applyHpDelta(c, -r.finalDmg, fr);
        state.log = fr ? `${c.name} subit ${r.finalDmg} dégâts (${c.hp}/${c.maxHp} PV).` : `${c.name} takes ${r.finalDmg} damage (${c.hp}/${c.maxHp} HP).`;
        rollerState.result = null;
        save();
        render();
      });
      root.querySelectorAll("[data-ct-del]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.combatants.splice(parseInt(btn.dataset.ctDel, 10), 1);
          save();
          render();
        });
      });
      root.querySelectorAll("[data-ct-toggle]").forEach(btn => {
        btn.addEventListener("click", () => {
          const [i, field] = btn.dataset.ctToggle.split(":");
          const c = state.combatants[parseInt(i, 10)];
          if (!c) return;
          c[field] = !c[field];
          save();
          render();
        });
      });
      root.querySelectorAll("[data-ct-inc], [data-ct-dec]").forEach(btn => {
        btn.addEventListener("click", () => {
          const isInc = btn.hasAttribute("data-ct-inc");
          const [i, field] = (isInc ? btn.dataset.ctInc : btn.dataset.ctDec).split(":");
          const c = state.combatants[parseInt(i, 10)];
          if (!c) return;
          const max = field === "dying" ? 4 : 6;
          c[field] = Math.max(0, Math.min(max, (c[field] || 0) + (isInc ? 1 : -1)));
          save();
          render();
        });
      });
      root.querySelectorAll("[data-ct-pers]").forEach(inp => {
        inp.addEventListener("change", () => {
          state.combatants[parseInt(inp.dataset.ctPers, 10)].persistent = inp.value.trim();
          save();
          render();
        });
      });
      root.querySelectorAll("[data-ct-flat]").forEach(btn => {
        btn.addEventListener("click", () => {
          const c = state.combatants[parseInt(btn.dataset.ctFlat, 10)];
          if (!c) return;
          const roll = Math.floor(Math.random() * 20) + 1;
          if (roll >= 15) {
            c.persistent = "";
            state.log = fr ? `${c.name} : Jet plat ${roll} ≥ 15 → Dégâts persistants terminés !` : `${c.name}: Flat check ${roll} ≥ 15 → Persistent damage ended!`;
          } else {
            state.log = fr ? `${c.name} : Jet plat ${roll} < 15 → Les dégâts persistants continuent.` : `${c.name}: Flat check ${roll} < 15 → Persistent damage continues.`;
          }
          save();
          render();
        });
      });
      root.querySelectorAll("[data-ct-rec]").forEach(btn => {
        btn.addEventListener("click", () => {
          const c = state.combatants[parseInt(btn.dataset.ctRec, 10)];
          if (!c || !c.dying) return;
          const dc = 10 + c.dying;
          const roll = Math.floor(Math.random() * 20) + 1;
          if (roll === 20 || roll >= dc + 10) {
            c.dying = Math.max(0, c.dying - 2);
          } else if (roll >= dc) {
            c.dying = Math.max(0, c.dying - 1);
          } else if (roll === 1 || roll <= dc - 10) {
            c.dying = Math.min(4, c.dying + 2);
          } else {
            c.dying = Math.min(4, c.dying + 1);
          }
          if (c.dying === 0) {
            c.wounded = (c.wounded || 0) + 1;
            state.log = fr ? `${c.name} (d20=${roll} vs DD ${dc}) → Stabilisé (Wounded ${c.wounded}) !` : `${c.name} (d20=${roll} vs DC ${dc}) → Stabilized (Wounded ${c.wounded})!`;
          } else if (c.dying >= 4) {
            state.log = fr ? `${c.name} (d20=${roll} vs DD ${dc}) → Dying 4 (Mort à moins d'un Hero Point !).` : `${c.name} (d20=${roll} vs DC ${dc}) → Dying 4 (Dead unless Hero Point spent!).`;
          } else {
            state.log = fr ? `${c.name} (d20=${roll} vs DD ${dc}) → Désormais Dying ${c.dying}.` : `${c.name} (d20=${roll} vs DC ${dc}) → Now Dying ${c.dying}.`;
          }
          save();
          render();
        });
      });
    }

    render();
    return { render, addCreatureOrHazardToTracker, importPartyFromSelection, importEncounterMonsters };
  }

  // =========================================================================
  // 4. TREASURE & FUNDAMENTAL RUNES PLANNER (#gmTreasureMount)
  // =========================================================================
  function initTreasurePlanner() {
    const root = document.getElementById("gmTreasureMount");
    if (!root) return;

    const tbl = TOOLBOX.TREASURE_BY_LEVEL || [];
    const runes = TOOLBOX.RUNE_MILESTONES || [];
    let selectedLevel = Math.max(1, Math.min(20, getBridge().getPartyLevel() || 3));
    let checked = storage.getJSON(KEYS.RUNES, {});

    function render() {
      const fr = isFr();
      const row = tbl.find(r => r.level === selectedLevel) || tbl[0] || {};
      const opts = tbl.map(r => `<option value="${r.level}" ${r.level === selectedLevel ? "selected" : ""}>${fr ? "Niveau du groupe" : "Party Level"} ${r.level}</option>`).join("");

      root.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
          <div class="lg:col-span-5 bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <strong class="font-serif text-base text-[#d4af37]">${fr ? "Budget de Trésor par Niveau (4 PJ)" : "Party Treasure Budget by Level (4 PCs)"}</strong>
              <select id="gmTreasureLvl" aria-label="Treasure level" class="bg-[#0d1017] border border-[#283044] rounded-lg px-2.5 py-1.5 text-white">${opts}</select>
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              <div class="p-3 rounded-xl bg-[#0d1017] border border-[#d4af37]/40">
                <div class="text-[10px] text-[#94a3b8]">${fr ? "Valeur totale attendue" : "Total Expected Value"}</div>
                <div class="text-lg font-bold font-mono text-[#eab308]">${row.totalGp || 0} ${fr ? "po" : "gp"}</div>
              </div>
              <div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044]">
                <div class="text-[10px] text-[#94a3b8]">${fr ? "Pièces / Monnaie" : "Currency"}</div>
                <div class="text-lg font-bold font-mono text-white">${row.currencyGp || 0} ${fr ? "po" : "gp"}</div>
              </div>
            </div>
            <div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] space-y-1.5">
              <div><strong class="text-sky-300">${fr ? "Objets permanents :" : "Permanent Items:"}</strong> ${fr ? row.permFr : row.perm}</div>
              <div><strong class="text-emerald-300">${fr ? "Consommables :" : "Consumables:"}</strong> ${fr ? row.consFr : row.cons}</div>
            </div>
            <p class="text-[11px] text-[#94a3b8]">
              ${fr ? "Astuce MJ : chaque PJ supplémentaire au-delà de 4 ajoute ~25 % de trésor (1 objet permanent ou des consommables)." : "GM Tip: each PC beyond 4 adds ~25% treasure value (extra permanent/consumable items)."}
            </p>
          </div>

          <div class="lg:col-span-7 bg-[#161b26] border border-[#d4af37]/40 rounded-2xl p-5 space-y-3">
            <strong class="font-serif text-base text-[#d4af37] block">${fr ? "Checklist des Runes Fondamentales (Indispensables aux maths)" : "Fundamental Runes Checklist (Expected by Game Math)"}</strong>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${runes.map(r => {
                const due = r.level <= selectedLevel;
                const done = Boolean(checked[r.id]);
                return `
                  <label class="flex items-start gap-2 p-2.5 rounded-xl border cursor-pointer transition ${done ? "bg-emerald-950/35 border-emerald-700/60" : due ? "bg-[#0d1017] border-[#eab308]/60" : "bg-[#0d1017] border-[#283044] opacity-75"}">
                    <input data-rune-chk="${r.id}" type="checkbox" ${done ? "checked" : ""} class="mt-0.5 accent-[#d4af37]">
                    <div class="min-w-0">
                      <div class="font-semibold text-white flex items-center gap-1.5 flex-wrap">
                        <span class="px-1.5 py-0.5 rounded bg-[#161b26] border border-[#283044] text-[10px] font-mono ${due ? "text-[#eab308]" : "text-[#94a3b8]"}">Lv ${r.level}</span>
                        <span>${fr ? r.itemFr : r.item}</span>
                      </div>
                      <div class="text-[11px] text-[#94a3b8] mt-0.5">${fr ? r.effectFr : r.effect}</div>
                    </div>
                  </label>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      `;

      document.getElementById("gmTreasureLvl")?.addEventListener("change", (e) => {
        selectedLevel = parseInt(e.target.value, 10);
        render();
      });
      root.querySelectorAll("[data-rune-chk]").forEach(chk => {
        chk.addEventListener("change", () => {
          checked[chk.dataset.runeChk] = chk.checked;
          storage.setJSON(KEYS.RUNES, checked);
          render();
        });
      });
    }

    render();
    return { render };
  }

  // =========================================================================
  // 5. HAZARDS MINI-CATALOG & LV 1 STARTER ONE-SHOT (#gmHazardsMount, #gmOneshotMount)
  // =========================================================================
  function initHazardsAndOneshot(trackerApi) {
    const hazRoot = document.getElementById("gmHazardsMount");
    const oneRoot = document.getElementById("gmOneshotMount");
    let hazFilter = "all";

    function renderHazards() {
      if (!hazRoot) return;
      const fr = isFr();
      const hazards = (TOOLBOX.HAZARDS_DATA || []).filter(h => hazFilter === "all" || h.type.toLowerCase() === hazFilter);

      const filterBtn = (val, lbl) => `
        <button data-haz-filter="${val}" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${hazFilter === val ? "bg-[#d4af37] text-[#0d1017] border-[#eab308]" : "bg-[#0d1017] text-[#e6e9f0] border-[#283044] hover:border-[#d4af37]"}">${lbl}</button>
      `;

      hazRoot.innerHTML = `
        <div class="bg-[#161b26] border border-[#283044] rounded-2xl p-5 space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <strong class="font-serif text-base text-[#d4af37] block">${fr ? "Mini-Catalogue de Pièges & Périls (Niv. 0–5)" : "Hazards & Traps Mini-Catalog (Levels 0–5)"}</strong>
              <p class="text-[#94a3b8]">${fr ? "Un péril coûte autant d'XP qu'une créature de même niveau (péril Simple = coût réduit en pratique, mais même niveau de référence)." : "Add hazards directly to the Encounter XP Builder or push Complex Hazards into the Combat Tracker."}</p>
            </div>
            <div class="flex gap-1.5">
              ${filterBtn("all", fr ? "Tous (8)" : "All (8)")}
              ${filterBtn("simple", fr ? "Simples" : "Simple")}
              ${filterBtn("complex", fr ? "Complexes" : "Complex")}
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${hazards.map(h => `
              <div class="p-4 rounded-xl bg-[#0d1017] border border-[#283044] flex flex-col justify-between gap-2.5">
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <strong class="text-white text-sm">${fr ? h.nameFr : h.name}</strong>
                    <span class="px-2 py-0.5 rounded font-mono text-[10px] font-bold ${h.type === "Complex" ? "bg-amber-950 border border-amber-700 text-amber-300" : "bg-sky-950 border border-sky-700 text-sky-300"}">Lv ${h.level} • ${fr ? h.typeFr : h.type}</span>
                  </div>
                  <div class="text-[11px] text-[#94a3b8]">
                    <strong>${fr ? "Détection :" : "Stealth:"}</strong> DC ${h.stealthDc} •
                    <strong>${fr ? "Désamorçage :" : "Disable:"}</strong> ${fr ? h.disableFr : h.disable}
                    ${h.ac ? ` • <span class="text-white font-mono">AC ${h.ac}, HP ${h.hp} (Hardness ${h.hardness})</span>` : ""}
                  </div>
                  <p class="text-[#e6e9f0]/90"><strong>${fr ? "Déclencheur :" : "Trigger:"}</strong> ${fr ? h.triggerFr : h.trigger}</p>
                  <p class="text-[#e6e9f0]/90"><strong>${fr ? "Effet :" : "Effect:"}</strong> ${fr ? h.effectFr : h.effect}</p>
                </div>
                <div class="flex flex-wrap gap-2 pt-2 border-t border-[#283044]">
                  <button data-haz-enc="${h.id}" class="px-2.5 py-1 rounded bg-[#161b26] border border-[#283044] hover:border-[#d4af37] text-[#eab308] font-semibold">${fr ? "+ Rencontre XP" : "+ Encounter XP"}</button>
                  <button data-haz-ct="${h.id}" class="px-2.5 py-1 rounded bg-[#161b26] border border-sky-700/60 hover:border-sky-400 text-sky-300 font-semibold">${fr ? "+ Tracker Combat" : "+ Combat Tracker"}</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;

      hazRoot.querySelectorAll("[data-haz-filter]").forEach(b => {
        b.addEventListener("click", () => {
          hazFilter = b.dataset.hazFilter;
          renderHazards();
        });
      });
      hazRoot.querySelectorAll("[data-haz-enc]").forEach(b => {
        b.addEventListener("click", () => {
          const h = (TOOLBOX.HAZARDS_DATA || []).find(x => x.id === b.dataset.hazEnc);
          if (!h) return;
          const pLvl = getBridge().getPartyLevel();
          const diff = Math.max(-4, Math.min(4, h.level - pLvl));
          getBridge().addEncounterEntry({ diff, name: fr ? h.nameFr : h.name, hazardId: h.id });
          b.textContent = fr ? "✓ Ajouté !" : "✓ Added!";
          setTimeout(() => { b.textContent = fr ? "+ Rencontre XP" : "+ Encounter XP"; }, 900);
        });
      });
      hazRoot.querySelectorAll("[data-haz-ct]").forEach(b => {
        b.addEventListener("click", () => {
          const h = (TOOLBOX.HAZARDS_DATA || []).find(x => x.id === b.dataset.hazCt);
          if (!h || !trackerApi) return;
          trackerApi.addCreatureOrHazardToTracker({
            name: fr ? h.nameFr : h.name,
            kind: "hazard",
            level: h.level,
            hp: h.hp || 10,
            maxHp: h.hp || 10,
            baseAc: h.ac || 16,
            initMod: parseSignedFirst(h.initMod, 8),
            note: fr ? h.disableFr : h.disable
          });
        });
      });
    }

    function renderOneshot() {
      if (!oneRoot) return;
      const fr = isFr();
      const os = TOOLBOX.STARTER_ONESHOT;
      if (!os) return;

      oneRoot.innerHTML = `
        <div class="bg-[#161b26] border border-[#d4af37]/50 rounded-2xl p-5 space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <strong class="font-serif text-base text-[#d4af37] block">${fr ? os.titleFr : os.title}</strong>
              <p class="text-[#e6e9f0]/90 mt-0.5">${fr ? os.summaryFr : os.summary}</p>
              <p class="text-[11px] text-[#94a3b8] mt-1">${fr ? os.starterPartyNoteFr : os.starterPartyNote}</p>
            </div>
            <button id="osLoadPartyBtn" class="px-3 py-1.5 rounded-lg bg-sky-950/70 border border-sky-600 hover:bg-sky-900 text-sky-200 font-bold">${fr ? "1. Charger Groupe Niv.1 dans le Tracker" : "1. Load Lv 1 Party into Tracker"}</button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            ${(os.scenes || []).map(sc => `
              <div class="p-4 rounded-xl bg-[#0d1017] border border-[#283044] flex flex-col justify-between gap-2.5">
                <div class="space-y-1.5">
                  <strong class="text-white text-sm block">${fr ? sc.titleFr : sc.title}</strong>
                  <p class="text-[#e6e9f0]/90 leading-relaxed">${fr ? sc.setupFr : sc.setup}</p>
                  <div class="p-2 rounded bg-[#161b26] border border-[#d4af37]/30 text-[11px] text-[#eab308]">
                    <strong>${fr ? "Conseil MJ :" : "GM Tip:"}</strong> ${fr ? sc.gmTipFr : sc.gmTip}
                  </div>
                  <div class="text-[11px] text-emerald-300"><strong>${fr ? "Butin :" : "Loot:"}</strong> ${fr ? sc.lootFr : sc.loot}</div>
                </div>
                <button data-os-scene="${sc.id}" class="w-full py-1.5 rounded-lg bg-[#d4af37] hover:bg-[#eab308] text-[#0d1017] font-bold transition">${fr ? "Charger Salle → XP & Tracker" : "Load Room → XP & Tracker"}</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;

      document.getElementById("osLoadPartyBtn")?.addEventListener("click", () => {
        if (trackerApi) trackerApi.importPartyFromSelection(true);
        const partyLvlInput = document.getElementById("partyLevel");
        if (partyLvlInput) {
          partyLvlInput.value = 1;
          partyLvlInput.dispatchEvent(new Event("input"));
        }
      });

      oneRoot.querySelectorAll("[data-os-scene]").forEach(btn => {
        btn.addEventListener("click", () => {
          const sc = (os.scenes || []).find(x => x.id === btn.dataset.osScene);
          if (!sc) return;
          const partyLvlInput = document.getElementById("partyLevel");
          if (partyLvlInput) partyLvlInput.value = 1;
          const entries = [];
          (sc.creatures || []).forEach(spec => {
            const cr = CREATURE_BY_ID[spec.creatureId];
            if (!cr) return;
            for (let i = 0; i < (spec.count || 1); i++) {
              entries.push({
                diff: Math.max(-4, Math.min(4, cr.level - 1)),
                name: cr.enName,
                creatureId: cr.id
              });
            }
          });
          if (sc.hazardId) {
            const hz = (TOOLBOX.HAZARDS_DATA || []).find(h => h.id === sc.hazardId);
            if (hz) {
              entries.push({
                diff: Math.max(-4, Math.min(4, hz.level - 1)),
                name: hz.name,
                hazardId: hz.id
              });
            }
          }
          getBridge().setEncounterList(entries);
          if (trackerApi) trackerApi.importEncounterMonsters();
          btn.textContent = fr ? "✓ Chargé dans XP & Tracker !" : "✓ Loaded in XP & Tracker!";
          setTimeout(() => { btn.textContent = fr ? "Charger Salle → XP & Tracker" : "Load Room → XP & Tracker"; }, 1200);
        });
      });
    }

    renderHazards();
    renderOneshot();
    return {
      render() {
        renderHazards();
        renderOneshot();
      }
    };
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  function bootGmTools() {
    const screenApi = initGmScreen();
    const expApi = initExplorationAssistant();
    const trackerApi = initCombatTracker();
    const treasureApi = initTreasurePlanner();
    const hazApi = initHazardsAndOneshot(trackerApi);

    global.PF2EGmTools = {
      rerenderAll() {
        screenApi && screenApi.render();
        expApi && expApi.render();
        trackerApi && trackerApi.render();
        treasureApi && treasureApi.render();
        hazApi && hazApi.render();
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootGmTools);
  } else {
    bootGmTools();
  }
})(window);
