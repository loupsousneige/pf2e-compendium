# Journal des modifications & Architecture — Pathfinder 2e Compendium (Hors-ligne)

*Dernière mise à jour : 7 décembre 2026*

---

## 1. Chronologie des modifications récentes

### A. Navigation, Interface bilingue & Pédagogie (`ultimate_pathfinder_2e_encyclopedia_en.html`)
- **Ancres et défilement des chapitres** : correction de `highlightElement` dans `assets/pf2e-core.js` (`scrollIntoView({ behavior: "smooth", block: "start" })`) et ajout de `hashchange` + `TRACKED_SPY_IDS` complets dans `assets/pf2e-encyclopedia.js` afin d'arriver en haut de chaque chapitre lors des clics de navigation.
- **Section 2.9 — Gabarits de zones** (`#areas-of-effect`) : explication illustrée et règles exactes de placement pour *Burst*, *Cone*, *Emanation* et *Line* en vue tactile hors-ligne.
- **Traduction FR des chapitres 1 à 3** : ajout des attributs `data-fr` et bascule dynamique `UI : EN` ↔ `UI : FR`.
- **Bestiaire FR dans l'Encyclopédie** : chargement de `data/bestiary_guide_lore.js` (`BESTIARY_GUIDE_EXTRA`) et mise à jour de `renderCreatureCardInner()` / recherche dans `assets/pf2e-encyclopedia.js` pour afficher nom français, lore FR, tactiques MJ FR et contre-jeu FR lorsque l'interface est réglée sur `FR`.

### B. Outils du MJ débutant (`data/gm_toolbox.js`, `assets/pf2e-gm-tools.js`)
- **Générateur de rencontres aléatoires** par biome et plage de niveau.
- **Tracker de Combat & Conditions en direct** (`initCombatTracker` sur `#gmCombatTrackerMount`) :
  - Import du groupe PJ (Niv. 1 ou Niv. 3 depuis la barre de groupe) et des créatures du Constructeur XP (`pf2e_enc_list_v1`).
  - Gestion de l'initiative, calcul dynamique de la **CA effective** (`computeEffectiveAc` avec *Off-Guard*, *Shield*, *Cover*, *Prone*, *Frightened*, *Sickened*, *Clumsy*), suivi *Dying* / *Wounded* / dégâts persistants.
  - **Lanceur d'attaque / sauvegarde & dégâts intégré** : choix du mode (*Attack vs AC* ou *Basic Save vs DC*), sélection de cible, raccourcis MAP (`0`, `-4`, `-5`, `-8`, `-10`), parseur de dés (`NdS+K`) avec doublement critique / demi-dégâts, et bouton d'application directe sur les PV (`applyHpDelta`).
- **Tables de trésors, checklist des runes fondamentales et pense-bête de session**.

### C. Référentiel des Traits (223 traits clés + 561 traits officiels AoN)
- **Séparation stricte et source authentique** : l'archive HTML *Archives of Nethys* est archivée dans `sources/Traits - Archives of Nethys_ Pathfinder 2nd Edition Database.html` (source unique de vérité). Les 10 termes généraux qui ne sont pas des traits officiels AoN (`area`, `burst`, `cone`, `emanation`, `line`, `echoing`, `lingering`, `mishap`, `lich`, `liquid`) sont exclus de `TRAITS_DATA` et `ALL_TRAITS`.
- **Chapitre 11 enrichi (223 traits)** : promotion des 44 fiches détaillées de `EXTRA_NOTES` dans `data/compendium.js` (`TRAITS_DATA` passé de 179 à **223 traits** classés avec explications EN/FR, mécaniques détaillées et exemples).
- **Page dédiée intégrale (`guide_traits_pf2e.html` + `assets/pf2e-traits-guide.js` + `data/traits_all.js`)** :
  - Extraction des **561 traits officiels AoN** par `tools/build_all_traits.py` avec leurs catégories officielles AoN et liens directs `Traits.aspx?ID=`.
  - **326 fiches détaillées** (mécaniques avancées + exemples chiffrés EN/FR) couvrant également les traits *Weapon*, *Siege-Weapon*, *Armor*, *Shield*, *Equipment*, *Class-Specific*, *Mechanics*, *Planar*, *Settlement*, *Alignment* (Legacy), *School* (Legacy) et familles de monstres majeures.
  - **Liens inverses (« Utilisé par / Used by »)** : chargement de `data/creatures.js` et `data/rules.js` dans `guide_traits_pf2e.html` et affichage sur chaque carte et fenêtre modale des créatures du Bestiaire et actions de combat utilisant ce trait.

### D. Audit des 162 fiches PJ (`data/characters_explained.js`, `data/characters_multi.js`)
- Correction des incohérences détectées entre blocs statistiques et textes explicatifs sur les PV, CA, bonus d'attaque, rangs de sorts et vitesses (*Movement/Speed*), vérifiées via `node --check`.

### E. Factorisation JS, Synchronisation & Mode 100 % Hors-ligne
- **Factorisation dans `assets/pf2e-core.js` (`window.PF2ECore`)** :
  - `createGlossaryHelper(conditions, skills, traits)` : centralise `autoLinkHtml`, `renderTraitBadges`, `resolveTrait`, `condMap`, `skillMap`, `traitMap`.
  - `bindModal(modalId, closeBtnIds)` : gestion unifiée de l'ouverture/fermeture des modales (boutons, clic extérieur et touche `Escape`).
  - Utilisé par `assets/pf2e-encyclopedia.js`, `assets/pf2e-bestiary-guide.js`, `assets/pf2e-classes-guide.js` et `assets/pf2e-traits-guide.js`.
- **Synchronisation des rencontres (`pf2e_enc_list_v1`)** : `saveEncounter()` dans `assets/pf2e-bestiary-guide.js` synchronise le Constructeur XP du Bestiaire vers `pf2e_enc_list_v1` pour l'Encyclopédie et son Tracker de Combat.
- **Navigation croisée homogène** : ajout des liens manquants vers `guide_bestiary_pf2e.html` dans la barre latérale de `ultimate_pathfinder_2e_encyclopedia_en.html` et vers `guide_bestiary_pf2e.html` + `guide_traits_pf2e.html` dans `guide_recall_knowledge_cantrips_pf2e.html` (`assets/pf2e-rk-guide.js`).
- **Bundles 100 % hors-ligne (`dist/`)** : `tools/build_standalone.py` supprime les balises Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`), inline `assets/pf2e-offline.css` + `assets/pf2e-theme.css` + scripts/données, et réécrit les liens croisés vers `*_standalone.html`.

---

## 2. Cartographie complète des fichiers du dépôt

### Pages HTML modulaires (racine)
1. `ultimate_pathfinder_2e_encyclopedia_en.html` — Encyclopédie principale en 5 HUBs (Règles & Simulateur `+/- 10`, Outils MJ & Tracker de combat, 162 Fiches PJ, 40 Créatures du Bestiaire, Glossaire 25 Classes / 43 Conditions / 17 Compétences / 223 Traits clés / Sources).
2. `guide_bestiary_pf2e.html` — Atlas illustré SVG & tactique des 40 créatures (EN/FR) avec ajustement Weak/Normal/Elite et constructeur XP synchronisé.
3. `guide_classes_subclasses_pf2e.html` — Atlas illustré des 25 classes et 147 sous-classes, analyseur d'équipe à 4 PJ et conseils MJ EN/FR.
4. `guide_recall_knowledge_cantrips_pf2e.html` — Fiche pratique, calculateur *Cantrips* auto-intensifiés et simulateur de jet secret *Recall Knowledge*.
5. `guide_traits_pf2e.html` — Répertoire complet des 561 traits officiels Archives of Nethys (326 détaillés) avec recherche, filtres multi-catégories et liens inverses « Utilisé par ».

### Bundles autonomes (`dist/`)
- `dist/ultimate_pathfinder_2e_encyclopedia_standalone.html`
- `dist/guide_bestiary_standalone.html`
- `dist/guide_classes_subclasses_standalone.html`
- `dist/guide_recall_knowledge_cantrips_standalone.html`
- `dist/guide_traits_standalone.html`

### Scripts UI & Styles (`assets/`)
- `assets/pf2e-core.js` — Fonctions mathématiques PF2e (`LEVEL_DC`, `evaluateDegree`, `adjustCreatureForTemplate`, `evaluateCantrip`, `suggestRecallSkills`), `storage`, `highlightElement`, `printSingleArticle`, `escapeHtml`, `createGlossaryHelper`, `bindModal`.
- `assets/pf2e-encyclopedia.js` — Contrôleur de l'Encyclopédie principale.
- `assets/pf2e-gm-tools.js` — Générateur de rencontres, Tracker de Combat & dés intégré, table des trésors et checklist de session.
- `assets/pf2e-bestiary-guide.js` — Contrôleur du Bestiaire illustré.
- `assets/pf2e-classes-guide.js` — Contrôleur du Guide des 25 classes.
- `assets/pf2e-rk-guide.js` — Contrôleur *Recall Knowledge & Cantrips*.
- `assets/pf2e-traits-guide.js` — Contrôleur du Répertoire des 561 traits + index inversé `USED_BY`.
- `assets/pf2e-offline.css` — CSS Tailwind compilé hors-ligne par `tools/generate_offline_css.py`.
- `assets/pf2e-theme.css` — Thème visuel PF2e, badges (`.badge-trait`, `.badge-cond`, `.badge-skill`), `.gm-only`, `.pedagogy-box` et styles d'impression.

### Données (`data/`) & Sources (`sources/`)
- `data/compendium.js` — `CLASSES_DATA` (25 classes / 147 sous-classes), `CONDITIONS_DATA` (43), `SKILLS_DATA` (17), `TRAITS_DATA` (223 traits détaillés).
- `data/traits_all.js` — `ALL_TRAITS` (561 traits officiels AoN générés par `tools/build_all_traits.py`).
- `data/rules.js` — `COMBAT_ACTIONS` (20 manœuvres EN/FR), `CANTRIPS_QUICK_REF` (8 cantrips).
- `data/creatures.js` & `data/bestiary_guide_lore.js` — 40 créatures + traductions/tactiques MJ FR et illustrations SVG.
- `data/characters_explained.js`, `data/characters_lv3.js`, `data/characters_multi.js` — 162 fiches PJ jouables.
- `data/classes_guide_lore.js` — Lore, tactiques et conseils MJ FR/EN des 25 classes.
- `data/gm_toolbox.js` — Données des outils du MJ (rencontres aléatoires, trésors par niveau, jalons de runes, checklist).
- `sources/Traits - Archives of Nethys_ Pathfinder 2nd Edition Database.html` — Sauvegarde HTML brute d'Archives of Nethys utilisée comme source pour `build_all_traits.py`.

### Outils (`tools/`)
- `tools/check_and_build.py` — Script principal de régénération et d'audit complet.
- `tools/build_all_traits.py` — Génère `data/traits_all.js` (561 traits AoN, 326 détaillés).
- `tools/generate_offline_css.py` — Compile `assets/pf2e-offline.css` à partir de tous les fichiers HTML/JS.
- `tools/build_standalone.py` — Génère les 5 bundles autonomes dans `dist/` sans aucune dépendance externe.

---

## 3. Commande unique de vérification et compilation

```bash
python3 tools/check_and_build.py
```

Exécute successivement :
1. `python3 tools/build_all_traits.py` (`data/traits_all.js` — 561 traits AoN, 326 détaillés)
2. `python3 tools/generate_offline_css.py` (`assets/pf2e-offline.css`)
3. `python3 tools/build_standalone.py` (5 fichiers `dist/*_standalone.html` hors-ligne)
4. `node --check` sur tous les fichiers JS (`assets/*.js` et `data/*.js`, 17 fichiers)
5. Audit d'intégrité (223 traits dans `compendium.js`, 561 traits AoN sans fuite dans `traits_all.js`, liens locaux valides et zéro référence Google Fonts / CDN externe dans `dist/`).
