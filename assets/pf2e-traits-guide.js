/**
 * Complete PF2e Official Traits Encyclopedia Controller (561 AoN Traits + 10 Core Keywords)
 */
(function () {
  "use strict";

  const DATA = window.PF2E_DATA || {};
  const ALL_PAYLOAD = DATA.ALL_TRAITS || { traits: [], catLabelsFr: {} };
  const ALL_TRAITS = ALL_PAYLOAD.traits || [];
  const CREATURES = DATA.CREATURES || [];
  const COMBAT_ACTIONS = DATA.COMBAT_ACTIONS || [];
  const CAT_LABELS_FR = ALL_PAYLOAD.catLabelsFr || {};
  const DETAILED_COUNT = ALL_TRAITS.filter(tr => tr.hasDetails).length;
  const { storage, escapeHtml, bindModal } = window.PF2ECore;

  // Build reverse index: traitId -> { creatures: [...], actions: [...] }
  const TRAIT_ID_SET = new Set(ALL_TRAITS.map(tr => tr.id));
  const TRAIT_ID_BY_NAME = {};
  ALL_TRAITS.forEach(tr => {
    TRAIT_ID_BY_NAME[tr.id.toLowerCase()] = tr.id;
    TRAIT_ID_BY_NAME[tr.name.toLowerCase()] = tr.id;
  });
  function matchTraitId(raw) {
    const clean = String(raw || "").trim().toLowerCase();
    if (!clean) return null;
    if (TRAIT_ID_BY_NAME[clean]) return TRAIT_ID_BY_NAME[clean];
    const base = clean.split(/\s+/)[0].replace(/[^a-z-]/g, "");
    return TRAIT_ID_SET.has(base) ? base : (TRAIT_ID_BY_NAME[base] || null);
  }

  const USED_BY = {};
  function addRef(tid, kind, item) {
    if (!tid) return;
    if (!USED_BY[tid]) USED_BY[tid] = { creatures: [], actions: [] };
    if (!USED_BY[tid][kind].some(x => x.id === item.id)) USED_BY[tid][kind].push(item);
  }
  CREATURES.forEach(c => (c.traits || []).forEach(raw => addRef(matchTraitId(raw), "creatures", { id: c.id, name: c.name, enName: c.enName, level: c.level })));
  COMBAT_ACTIONS.forEach(a => (a.traits || []).forEach(raw => addRef(matchTraitId(raw), "actions", { id: a.name, name: a.name, cost: a.cost })));

  const LANG_KEY = "pf2e_tg_lang_v1";
  let lang = window.PF2ECore.getLang("fr", LANG_KEY);

  const I18N = {
    fr: {
      headerTitle: "Encyclopédie Complète des Traits PF2e",
      headerSub: "561 Traits Officiels Archives of Nethys • Classés par Catégorie",
      navRules: "1. Fonctionnement",
      navCatalog: "2. Catalogue (561)",
      navEnc: "Encyclopédie ↗",
      navBestiary: "Bestiaire ↗",
      navClasses: "25 Classes ↗",
      navRk: "RK &amp; Cantrips ↗",
      langLabel: "Langue : FR",
      heroBadge: "Pathfinder 2e • Index Complet Archives of Nethys (Remaster + Legacy)",
      heroTitle: 'Répertoire Intégral des <span class="text-[#d4af37]">561 Traits Officiels</span>',
      heroLead: `Extrait intégralement de la base Archives of Nethys : chaque trait officiel classé dans ses catégories officielles (Actions, Armes, Armures, Boucliers, Éléments, Équipement, Périls, Poisons, Ascendances, Classes, Monstres, Plans, Royaume…), avec explications détaillées et exemples concrets sur ${DETAILED_COUNT} traits mécaniques majeurs.`,
      heroPill1: `<strong class="text-[#eab308]">${ALL_TRAITS.length} Traits Officiels AoN :</strong> 100 % issus d'Archives of Nethys avec liens Traits.aspx?ID=`,
      heroPill2: '<strong class="text-sky-300">Catégories Officielles AoN :</strong> Filtre multi-catégories &amp; classement A→Z',
      heroPill3: `<strong class="text-emerald-400">${DETAILED_COUNT} Fiches Détaillées :</strong> Mécaniques avancées et exemples chiffrés EN/FR`,
      rule1T: "1. Comment lire les Traits",
      rule1D: "Un trait résume les règles d'interaction d'un élément : <strong>Attack</strong> augmente votre MAP, <strong>Manipulate</strong> déclenche <em>Reactive Strike</em>, <strong>Move</strong> est bloqué par <em>Immobilized</em>, et <strong>Secret</strong> impose un jet caché du MJ.",
      rule2T: "2. Rareté &amp; Recall Knowledge",
      rule2D: "La rareté ne mesure pas la puissance mais l'accès narratif et la difficulté d'identification : <strong>Common</strong> (+0 DD), <strong>Uncommon</strong> (+2 DD), <strong>Rare</strong> (+5 DD) et <strong>Unique</strong> (+10 DD).",
      rule3T: "3. Legacy vs Remaster",
      rule3D: "Les anciens traits d'<strong>Alignement</strong> (Good/Evil/Lawful/Chaotic) sont remplacés par la <strong>Sanctification</strong> (<em>Holy / Unholy</em> + dégâts <em>Spirit</em>) et les <strong>Écoles de magie</strong> par les <strong>Traditions</strong>.",
      sec2Title: "2. Catalogue Intégral des Traits (561)",
      sec2Sub: "Filtrez par catégorie Archives of Nethys, recherchez par mot-clé ou affichez uniquement les traits avec exemples détaillés.",
      searchPh: "Rechercher un trait (ex: Fatal, Bulwark, Complex, Virulent, Demon, Aasimar, Free-Hand)...",
      optAll: `Tous (${ALL_TRAITS.length})`,
      optDetailed: `Avec Exemples (${DETAILED_COUNT})`,
      optLegacy: "Legacy (Pré-Remaster)",
      emptyMsg: "Aucun trait ne correspond à vos filtres.",
      footerTxt: "Pathfinder 2e Remaster • Index complet des 561 traits officiels Archives of Nethys • 100 % hors-ligne"
    },
    en: {
      headerTitle: "Complete PF2e Official Traits Encyclopedia",
      headerSub: "561 Official Archives of Nethys Traits • Categorized",
      navRules: "1. How Traits Work",
      navCatalog: "2. Directory (561)",
      navEnc: "Encyclopedia ↗",
      navBestiary: "Bestiary ↗",
      navClasses: "25 Classes ↗",
      navRk: "RK &amp; Cantrips ↗",
      langLabel: "Lang: EN",
      heroBadge: "Pathfinder 2e • Complete Archives of Nethys Index (Remaster + Legacy)",
      heroTitle: 'Complete Directory of <span class="text-[#d4af37]">561 Official Traits</span>',
      heroLead: `Extracted directly from the saved Archives of Nethys Traits database: every official trait organized across official categories (Mechanics, Weapons, Armor, Shields, Elements, Equipment, Hazards, Poisons, Ancestries, Classes, Monsters, Planes, Kingdom…), with deep mechanics and table examples on ${DETAILED_COUNT} core traits.`,
      heroPill1: `<strong class="text-[#eab308]">${ALL_TRAITS.length} Official AoN Traits:</strong> 100% from Archives of Nethys with direct Traits.aspx?ID= links`,
      heroPill2: '<strong class="text-sky-300">Official AoN Categories:</strong> Category filter &amp; A→Z alphabetical index',
      heroPill3: `<strong class="text-emerald-400">${DETAILED_COUNT} Deep Entries:</strong> Detailed mechanics &amp; worked table examples EN/FR`,
      rule1T: "1. How to Read Traits",
      rule1D: "Traits define exact rules interactions: <strong>Attack</strong> advances MAP, <strong>Manipulate</strong> triggers <em>Reactive Strike</em>, <strong>Move</strong> is blocked by <em>Immobilized</em>, and <strong>Secret</strong> means the GM rolls behind the screen.",
      rule2T: "2. Rarity &amp; Recall Knowledge",
      rule2D: "Rarity tracks narrative access rather than power, and adjusts Recall Knowledge DCs: <strong>Common</strong> (+0 DC), <strong>Uncommon</strong> (+2 DC), <strong>Rare</strong> (+5 DC), and <strong>Unique</strong> (+10 DC).",
      rule3T: "3. Legacy vs Remaster",
      rule3D: "Legacy <strong>Alignment</strong> traits (Good/Evil/Lawful/Chaotic) are replaced by <strong>Sanctification</strong> (<em>Holy / Unholy</em> + <em>Spirit</em> damage), and Spell <strong>Schools</strong> by <strong>Traditions</strong>.",
      sec2Title: "2. Complete Traits Directory (561)",
      sec2Sub: "Filter by official Archives of Nethys category, search any keyword, or isolate traits with detailed table examples.",
      searchPh: "Search traits (e.g., Fatal, Bulwark, Complex, Virulent, Demon, Aasimar, Free-Hand)...",
      optAll: `All (${ALL_TRAITS.length})`,
      optDetailed: `With Examples (${DETAILED_COUNT})`,
      optLegacy: "Legacy (Pre-Remaster)",
      emptyMsg: "No traits match your filters.",
      footerTxt: "Pathfinder 2e Remaster • Complete index of 561 official Archives of Nethys traits • 100% offline"
    }
  };

  function t(k) {
    return (I18N[lang] && I18N[lang][k]) || I18N.fr[k] || k;
  }

  function catLabel(cat) {
    return lang === "fr" ? (CAT_LABELS_FR[cat] || cat) : cat;
  }

  // Build ordered list of categories with counts (counting any trait listed in that AoN category)
  const catCounts = {};
  ALL_TRAITS.forEach(tr => {
    (tr.cats || [tr.primaryCat]).forEach(c => {
      catCounts[c] = (catCounts[c] || 0) + 1;
    });
  });

  const QUICK_CATS = [
    "all",
    "Mechanics Traits",
    "Weapon Traits",
    "Armor Traits",
    "Shield Traits",
    "Equipment Traits",
    "Energy Traits",
    "Elemental Traits",
    "Hazard Traits",
    "Poison Traits",
    "Creature Type Traits",
    "Monster Traits",
    "Ancestry Traits",
    "Class Traits",
    "Class-Specific Traits"
  ];

  let activeCat = "all";
  let detailMode = "all";
  let viewMode = "grouped"; // "grouped" | "alpha"
  let visibleLimit = 120;

  const searchInput = document.getElementById("tgSearchInput");
  const categorySelect = document.getElementById("tgCategorySelect");
  const detailSelect = document.getElementById("tgDetailSelect");
  const quickCatsEl = document.getElementById("tgQuickCats");
  const alphaBarEl = document.getElementById("tgAlphaBar");
  const containerEl = document.getElementById("tgTraitsContainer");
  const emptyEl = document.getElementById("tgEmptyMsg");
  const countBadgeEl = document.getElementById("tgCountBadge");
  const viewToggleBtn = document.getElementById("tgViewToggleBtn");
  const langBtn = document.getElementById("toggleTgLangBtn");

  // Modal (powered by PF2ECore.bindModal)
  const modalCtrl = bindModal("tgQuickModal", ["tgCloseModalBtn", "tgCloseModalOkBtn"]);

  function renderUsedByLinks(refs, fr, compact = false) {
    if (!refs) return "";
    const cs = refs.creatures || [];
    const acts = refs.actions || [];
    if (!cs.length && !acts.length) return "";
    if (compact) {
      const chips = [
        ...acts.slice(0, 2).map(a => `<a href="../outils/ultimate_pathfinder_2e_encyclopedia_en.html#actions-map" class="px-1.5 py-0.5 rounded bg-[#0d1017] border border-sky-800/60 text-sky-300 hover:border-sky-400">${escapeHtml(a.name)}</a>`),
        ...cs.slice(0, 2).map(c => `<a href="./guide_bestiary_pf2e.html#bg-creature-${c.id}" class="px-1.5 py-0.5 rounded bg-[#0d1017] border border-red-800/60 text-red-300 hover:border-red-400">${escapeHtml(c.enName || c.name)} (Lv ${c.level})</a>`)
      ];
      const rem = acts.length + cs.length - chips.length;
      return `
        <div class="pt-1.5 border-t border-[#283044]/70 flex flex-wrap items-center gap-1 text-[10px]">
          <span class="text-[#94a3b8] font-semibold">${fr ? "Utilisé par :" : "Used by:"}</span>
          ${chips.join("")}
          ${rem > 0 ? `<button data-open-trait="${escapeHtml(refs._tid || "")}" class="text-[#eab308] hover:underline font-semibold">+${rem}</button>` : ""}
        </div>
      `;
    }
    return `
      <div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] text-xs space-y-2">
        <strong class="text-sky-300 block">${fr ? "Utilisé dans cette encyclopédie par :" : "Used in this compendium by:"}</strong>
        ${acts.length ? `
          <div class="flex flex-wrap gap-1.5 items-center">
            <span class="text-[11px] text-[#94a3b8]">${fr ? "Actions :" : "Actions:"}</span>
            ${acts.map(a => `<a href="../outils/ultimate_pathfinder_2e_encyclopedia_en.html#actions-map" class="px-2 py-0.5 rounded bg-[#161b26] border border-sky-800/60 text-sky-300 hover:border-sky-400 text-[11px]">${escapeHtml(a.name)} (${escapeHtml(a.cost)}) ↗</a>`).join("")}
          </div>
        ` : ""}
        ${cs.length ? `
          <div class="flex flex-wrap gap-1.5 items-center">
            <span class="text-[11px] text-[#94a3b8]">${fr ? "Bestiaire :" : "Bestiary:"}</span>
            ${cs.map(c => `<a href="./guide_bestiary_pf2e.html#bg-creature-${c.id}" class="px-2 py-0.5 rounded bg-[#161b26] border border-red-800/60 text-red-300 hover:border-red-400 text-[11px]">${escapeHtml(c.enName || c.name)} (Lv ${c.level}) ↗</a>`).join("")}
          </div>
        ` : ""}
      </div>
    `;
  }

  function openTraitModal(tr) {
    const fr = lang === "fr";
    const sum = fr && tr.descFr ? tr.descFr : tr.desc;
    const det = fr && tr.detailsFr ? tr.detailsFr : tr.details;
    const ex = fr && tr.exampleFr ? tr.exampleFr : tr.example;
    const catsTxt = (tr.cats || [tr.primaryCat]).map(catLabel).join(" • ");
    const refs = USED_BY[tr.id];
    modalCtrl.open(() => {
      document.getElementById("tgModalCategory").textContent = `${catsTxt}${tr.aonId ? ` • AoN #${tr.aonId}` : ""}`;
      document.getElementById("tgModalTitle").textContent = tr.name;
      document.getElementById("tgModalBody").innerHTML = `
        <p class="text-white">${escapeHtml(sum)}</p>
        ${det ? `<div class="p-3 rounded-xl bg-[#0d1017] border border-[#283044] text-xs text-[#e6e9f0]/90"><strong class="text-[#d4af37]">${fr ? "Mécanique :" : "Mechanics:"}</strong> ${escapeHtml(det)}</div>` : ""}
        ${ex ? `<div class="p-3 rounded-xl bg-emerald-950/25 border border-emerald-700/50 text-xs text-emerald-200"><strong class="text-emerald-400">${fr ? "Exemple :" : "Example:"}</strong> ${escapeHtml(ex)}</div>` : ""}
        ${renderUsedByLinks(refs, fr, false)}
      `;
      document.getElementById("tgModalAonLink").href = tr.url;
    });
  }

  function populateCategoryControls() {
    const fr = lang === "fr";
    const allCatsSorted = Object.keys(catCounts).sort((a, b) => catLabel(a).localeCompare(catLabel(b)));
    categorySelect.innerHTML = [
      `<option value="all">${fr ? `Toutes les catégories (${ALL_TRAITS.length})` : `All Categories (${ALL_TRAITS.length})`}</option>`,
      ...allCatsSorted.map(c => `<option value="${escapeHtml(c)}" ${activeCat === c ? "selected" : ""}>${escapeHtml(catLabel(c))} (${catCounts[c]})</option>`)
    ].join("");

    quickCatsEl.innerHTML = QUICK_CATS.filter(c => c === "all" || catCounts[c]).map(c => {
      const active = activeCat === c;
      const lbl = c === "all" ? (fr ? `Tous (${ALL_TRAITS.length})` : `All (${ALL_TRAITS.length})`) : `${catLabel(c)} (${catCounts[c]})`;
      return `<button data-tg-cat="${escapeHtml(c)}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${active ? "bg-[#d4af37] text-[#0d1017] border-[#eab308] font-bold" : "bg-[#0d1017] text-[#e6e9f0] border-[#283044] hover:border-[#d4af37]"}">${escapeHtml(lbl)}</button>`;
    }).join("");
  }

  function renderCard(tr) {
    const fr = lang === "fr";
    const sum = fr && tr.descFr ? tr.descFr : tr.desc;
    const det = fr && tr.detailsFr ? tr.detailsFr : tr.details;
    const ex = fr && tr.exampleFr ? tr.exampleFr : tr.example;
    const catsBadge = (tr.cats || [tr.primaryCat]).slice(0, 3).map(c =>
      `<span class="px-1.5 py-0.5 rounded bg-[#0d1017] border border-[#283044] text-[10px] text-[#94a3b8]">${escapeHtml(catLabel(c))}</span>`
    ).join("");

    const refs = USED_BY[tr.id] ? Object.assign({}, USED_BY[tr.id], { _tid: tr.id }) : null;

    return `
      <article id="tg-trait-${tr.id}" class="scroll-mt-24 bg-[#161b26] border ${tr.hasDetails ? "border-[#d4af37]/35" : "border-[#283044]"} rounded-xl p-4 flex flex-col justify-between gap-2.5 transition hover:border-[#d4af37]/70">
        <div class="space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <button data-open-trait="${escapeHtml(tr.id)}" class="px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider bg-red-950 text-yellow-200 border border-[#d4af37]/80 rounded hover:bg-red-900 transition text-left">${escapeHtml(tr.name)}</button>
              ${tr.legacy ? `<span class="px-1.5 py-0.5 rounded bg-amber-950/60 border border-amber-700/60 text-amber-300 text-[9px] font-bold uppercase">Legacy</span>` : ""}
              ${tr.hasDetails ? `<span class="px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/60 text-emerald-300 text-[9px] font-bold uppercase">${fr ? "Détaillé" : "Detailed"}</span>` : ""}
            </div>
            <a href="${tr.url}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-medium text-[#eab308] hover:underline shrink-0">${tr.aonId ? `AoN #${tr.aonId}` : "AoN"} ↗</a>
          </div>
          <div class="flex flex-wrap gap-1">${catsBadge}</div>
          <p class="text-xs text-white leading-relaxed">${escapeHtml(sum)}</p>
          ${det ? `<p class="text-[11px] text-[#e6e9f0]/85 leading-relaxed">${escapeHtml(det)}</p>` : ""}
          ${ex ? `<div class="p-2.5 rounded-lg bg-[#0d1017] border border-emerald-800/45 text-[11px] text-emerald-200/95 leading-relaxed"><strong class="text-emerald-400">${fr ? "Exemple :" : "Example:"}</strong> ${escapeHtml(ex)}</div>` : ""}
        </div>
        ${renderUsedByLinks(refs, fr, true)}
      </article>
    `;
  }

  function renderTraits() {
    const fr = lang === "fr";
    const q = searchInput.value.trim().toLowerCase();
    const isFiltered = Boolean(q || activeCat !== "all" || detailMode !== "all");

    const filtered = ALL_TRAITS.filter(tr => {
      const mCat = activeCat === "all" || (tr.cats || [tr.primaryCat]).includes(activeCat);
      const mDet = detailMode === "all" || (detailMode === "detailed" ? tr.hasDetails : tr.legacy);
      if (!mCat || !mDet) return false;
      if (!q) return true;
      const blob = [
        tr.name, String(tr.aonId || ""), ...(tr.cats || []),
        tr.desc, tr.descFr, tr.details, tr.detailsFr, tr.example, tr.exampleFr
      ].filter(Boolean).join(" ").toLowerCase();
      return blob.includes(q);
    });

    countBadgeEl.textContent = fr ? `${filtered.length} trait(s) affiché(s)` : `${filtered.length} trait(s) shown`;
    viewToggleBtn.textContent = viewMode === "grouped"
      ? (fr ? "Classement : Par catégorie" : "View: By Category")
      : (fr ? "Classement : Alphabétique A–Z" : "View: Alphabetical A–Z");

    emptyEl.classList.toggle("hidden", filtered.length > 0);
    alphaBarEl.classList.toggle("hidden", viewMode !== "alpha" || !filtered.length);
    alphaBarEl.classList.toggle("flex", viewMode === "alpha" && filtered.length > 0);

    if (!filtered.length) {
      containerEl.innerHTML = "";
      return;
    }

    if (viewMode === "grouped" && activeCat === "all") {
      // Group by primaryCat (or if search is off, show up to visibleLimit cards across categories unless expanded)
      const byCat = {};
      filtered.forEach(tr => { (byCat[tr.primaryCat] = byCat[tr.primaryCat] || []).push(tr); });
      const orderedCats = Object.keys(byCat).sort((a, b) => catLabel(a).localeCompare(catLabel(b)));

      const limit = isFiltered ? Infinity : visibleLimit;
      let shownCount = 0;
      const sections = [];

      for (const c of orderedCats) {
        if (shownCount >= limit) break;
        const items = byCat[c].slice().sort((a, b) => a.name.localeCompare(b.name));
        const take = items.slice(0, Math.max(0, limit - shownCount));
        shownCount += take.length;
        sections.push(`
          <div class="space-y-3">
            <div class="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#161b26] border-l-4 border-[#d4af37] border-y border-r border-[#283044]">
              <h3 class="font-serif text-base font-bold text-[#d4af37]">${escapeHtml(catLabel(c))}</h3>
              <span class="text-xs font-mono font-bold text-[#eab308]">${items.length}</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
              ${take.map(renderCard).join("")}
            </div>
          </div>
        `);
      }

      if (shownCount < filtered.length) {
        sections.push(`
          <div class="p-5 rounded-2xl bg-[#161b26] border border-[#d4af37]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div class="text-[#e6e9f0]/90">
              ${fr
                ? `Affichage de <strong class="text-[#eab308]">${shownCount} / ${filtered.length}</strong> traits pour une lecture fluide.`
                : `Showing <strong class="text-[#eab308]">${shownCount} / ${filtered.length}</strong> traits for fast rendering.`}
            </div>
            <div class="flex flex-wrap gap-2">
              <button id="tgLoadMoreBtn" class="px-3.5 py-2 rounded-lg bg-[#0d1017] border border-[#d4af37]/60 hover:border-[#eab308] text-[#eab308] font-bold transition">${fr ? "Charger +150 traits" : "Load +150 traits"}</button>
              <button id="tgShowAllBtn" class="px-3.5 py-2 rounded-lg bg-[#d4af37] hover:bg-[#eab308] text-[#0d1017] font-bold transition">${fr ? `Tout afficher (${filtered.length})` : `Show All (${filtered.length})`}</button>
            </div>
          </div>
        `);
      }
      containerEl.innerHTML = sections.join("");
    } else {
      const sorted = filtered.slice().sort((a, b) => a.name.localeCompare(b.name));
      const limit = isFiltered ? Infinity : visibleLimit;
      const shown = sorted.slice(0, limit);

      if (viewMode === "alpha") {
        const letters = [...new Set(shown.map(tr => tr.name[0].toUpperCase()))];
        alphaBarEl.innerHTML = letters.map(L => `<button data-alpha-jump="${L}" class="px-2 py-0.5 rounded bg-[#0d1017] border border-[#283044] hover:border-[#d4af37] text-[11px] font-mono text-[#eab308]">${L}</button>`).join("");
      }

      let html = `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">${shown.map(renderCard).join("")}</div>`;
      if (shown.length < sorted.length) {
        html += `
          <div class="p-5 rounded-2xl bg-[#161b26] border border-[#d4af37]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div class="text-[#e6e9f0]/90">
              ${fr
                ? `Affichage de <strong class="text-[#eab308]">${shown.length} / ${sorted.length}</strong> traits.`
                : `Showing <strong class="text-[#eab308]">${shown.length} / ${sorted.length}</strong> traits.`}
            </div>
            <div class="flex flex-wrap gap-2">
              <button id="tgLoadMoreBtn" class="px-3.5 py-2 rounded-lg bg-[#0d1017] border border-[#d4af37]/60 hover:border-[#eab308] text-[#eab308] font-bold transition">${fr ? "Charger +150 traits" : "Load +150 traits"}</button>
              <button id="tgShowAllBtn" class="px-3.5 py-2 rounded-lg bg-[#d4af37] hover:bg-[#eab308] text-[#0d1017] font-bold transition">${fr ? `Tout afficher (${sorted.length})` : `Show All (${sorted.length})`}</button>
            </div>
          </div>
        `;
      }
      containerEl.innerHTML = html;
    }

    document.getElementById("tgLoadMoreBtn")?.addEventListener("click", () => {
      visibleLimit += 150;
      renderTraits();
    });
    document.getElementById("tgShowAllBtn")?.addEventListener("click", () => {
      visibleLimit = Infinity;
      renderTraits();
    });
  }

  function applyLang() {
    langBtn.textContent = t("langLabel");
    searchInput.placeholder = t("searchPh");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (I18N[lang] && I18N[lang][k]) {
        if (el.tagName === "OPTION") el.textContent = I18N[lang][k];
        else el.innerHTML = I18N[lang][k];
      }
    });
    populateCategoryControls();
    renderTraits();
  }

  searchInput.addEventListener("input", renderTraits);
  categorySelect.addEventListener("change", () => {
    activeCat = categorySelect.value;
    populateCategoryControls();
    renderTraits();
  });
  detailSelect.addEventListener("change", () => {
    detailMode = detailSelect.value;
    renderTraits();
  });
  quickCatsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tg-cat]");
    if (!btn) return;
    activeCat = btn.dataset.tgCat;
    categorySelect.value = activeCat;
    populateCategoryControls();
    renderTraits();
  });
  alphaBarEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-alpha-jump]");
    if (!btn) return;
    const L = btn.dataset.alphaJump;
    const target = ALL_TRAITS.find(tr => tr.name[0].toUpperCase() === L);
    if (target) {
      const el = document.getElementById(`tg-trait-${target.id}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  containerEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-trait]");
    if (!btn) return;
    const tr = ALL_TRAITS.find(x => x.id === btn.dataset.openTrait);
    if (tr) openTraitModal(tr);
  });
  viewToggleBtn.addEventListener("click", () => {
    viewMode = viewMode === "grouped" ? "alpha" : "grouped";
    renderTraits();
  });
  langBtn.addEventListener("click", () => {
    lang = window.PF2ECore.setLang(lang === "fr" ? "en" : "fr", LANG_KEY);
    applyLang();
  });

  window.PF2ECore.onLangChange((newLang) => {
    if (newLang !== lang) {
      lang = newLang;
      applyLang();
    }
  });
  document.documentElement.lang = lang;
  document.documentElement.setAttribute("data-lang", lang);

  applyLang();
})();
