# Pathfinder 2e Remaster — Compendium, Constructeur & Fiches

Compendium bilingue (**FR / EN**), **100 % hors-ligne** (compatible `file://`, mobile/tablette et GitHub Pages) avec thème **Parchemin / Ardoise**, basé sur les règles officielles **Pathfinder 2e Remaster** vérifiées sur [Archives of Nethys](https://2e.aonprd.com/).

## Architecture du projet

```text
pf2e_compendium/
├── index.html                  # Portail principal (recherche rapide + 4 parcours + Espace MJ verrouillé)
├── outils/                     # Outils interactifs majeurs
│   ├── constructeur_personnage_pf2e.html       # Constructeur Niv. 1–20 style Pathbuilder (formules détaillées)
│   ├── bibliotheque_oneshots_pf2e.html         # Bibliothèque de One-Shots + Carnet Perso MJ (anti-spoil)
│   └── ultimate_pathfinder_2e_encyclopedia_en.html
├── dictionnaires/              # Référentiels filtrables AoN
│   ├── dictionnaire_ascendances_pf2e.html      # 54 Ascendances + 18 Héritages Polyvalents + 336 Héritages
│   ├── dictionnaire_historiques_pf2e.html      # 166 Historiques officiels (10 livres de règles)
│   └── dictionnaire_mj_pf2e.html               # Lexique MJ FR/EN
├── guides/                     # Guides de règles, tactiques et MJ
│   ├── guide_complet_mj_pf2e.html
│   ├── guide_mj_jets_pf2e.html
│   ├── guide_nouveau_mj_pf2e.html
│   ├── guide_classes_subclasses_pf2e.html
│   ├── guide_bestiary_pf2e.html
│   ├── guide_traits_pf2e.html
│   ├── guide_recall_knowledge_cantrips_pf2e.html
│   ├── guide_demons_daemons_diables_pf2e.html
│   ├── guide_des_pf2e.html
│   ├── guide_stats_pf2e.html
│   └── guide_strikers_pf2e.html
├── fiches/                     # 62 fiches pré-tirées Niveau 3 + 6 Gobelins + Fiche Type Annotée
├── oneshots/                   # Packs One-Shots complets
│   └── noble_disparu/          # « Le Second Prince Disparu » (Scénario, 23 fiches, PNJ, Boss, Thyméens)
├── assets/                     # JS & CSS partagés (pf2e-core.js, pf2e-builder.js, pf2e-offline.css, pf2e-theme.css)
├── data/                       # Jeux de données compacts vérifiés AoN (traits, ascendances, historiques, classes...)
├── dist/                       # Bundles autonomes 100 % offline (1 seul fichier HTML par page)
├── sources/                    # Archives sources brutes AoN
└── tools/                      # Scripts de build, manifeste unique (pages_manifest.json) & vérificateur
```

## Build & Vérification

Toute modification de page, CSS, JS ou donnée se vérifie et se recompile en une seule commande :

```bash
python3 tools/check_and_build.py
```

Ce script :
1. Régénère `data/traits_all.js` (561 traits AoN).
2. Recompile `assets/pf2e-offline.css` en scannant `index.html`, `guides/`, `dictionnaires/`, `outils/` et `assets/`.
3. Reconstruit tous les bundles 100 % offline dans `dist/` à partir de `tools/pages_manifest.json`.
4. Vérifie la syntaxe de tous les fichiers JS avec `node --check`.
5. Audite **tous les liens locaux relatifs** sur l'ensemble des dossiers et garantit zéro dépendance externe dans `dist/`.
