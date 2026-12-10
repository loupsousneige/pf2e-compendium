#!/usr/bin/env python3
"""
Generator for 12 themed PF2e Remaster Level-3 Parties (4 to 5 players, 4 difficulty tiers)
= 56 standalone offline HTML character sheets in fiches/groupes/<group-slug>/
+ central interactive portal fiches/index.html (including the 6 Goblin sheets).

Features on every sheet:
- 100% self-contained single-file HTML (sendable standalone to any player)
- Dual Theme Parchemin & Encre (Clair) <-> Ardoise Moderne (Sombre), synced via localStorage["pf2e-theme"]
- Live HP bar, Temp HP, Wounded (0-3, NO Dying counter), Hero Points, AC, Speed, Quick Conditions
- Interactive tabs + dedicated locked "🔒 Boucle de tour" tab with opening confirmation
- Spell/Focus/Resource tracker, coin purse, session notes (persisted in localStorage)
- Clean A4 @media print stylesheet
"""
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pf2e_ref_fr import REF_DATA, REF_MODAL_CSS, build_ref_modal_js

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FICHES_DIR = os.path.join(BASE, "fiches")
GROUPS_DIR = os.path.join(FICHES_DIR, "groupes")

CLASS_FR = {
    "Alchemist": "Alchimiste", "Animist": "Animiste", "Barbarian": "Barbare",
    "Bard": "Barde", "Champion": "Champion", "Cleric": "Prêtre", "Druid": "Druide",
    "Exemplar": "Exemplar", "Fighter": "Guerrier", "Gunslinger": "Pistolero",
    "Inventor": "Inventeur", "Investigator": "Enquêteur", "Kineticist": "Kinétiste",
    "Magus": "Magus", "Monk": "Moine", "Oracle": "Oracle", "Psychic": "Psychique",
    "Ranger": "Rôdeur", "Rogue": "Roublard", "Sorcerer": "Ensorceleur",
    "Summoner": "Invocateur", "Swashbuckler": "Bretteur", "Thaumaturge": "Thaumaturge",
    "Witch": "Sorcière", "Wizard": "Magicien"
}

ROLE_FR = {
    "Striker": "Striker (Dégâts)",
    "Tank": "Tank / Défenseur",
    "Support": "Soutien / Soins",
    "Controller": "Contrôleur",
    "Utility": "Utilitaire / Compétences",
    "Hybrid": "Hybride Polyvalent"
}

SKILL_FR = {
    "Acrobatics": ("Acrobaties", "Équilibre, Roulade, Échapper"),
    "Arcana": ("Arcanes", "Se souvenir (Magie/Dragons), Identifier magie"),
    "Athletics": ("Athlétisme", "Empoigner, Croc-en-jambe, Pousser, Escalader"),
    "Crafting": ("Artisanat", "Réparer bouclier/objet, Fabriquer, Se souvenir"),
    "Deception": ("Duperie", "Feinter, Mentir, Créer une diversion"),
    "Diplomacy": ("Diplomatie", "Faire bonne impression, Solliciter, Infos"),
    "Intimidation": ("Intimidation", "Démoraliser (-1/-2 ennemi !), Contraindre"),
    "Medicine": ("Médecine", "Soigner les blessures (10 min), Médecine de combat"),
    "Nature": ("Nature", "Se souvenir (Bêtes/Plantes/Fées), Diriger animal"),
    "Occultism": ("Occultisme", "Se souvenir (Aberrations/Esprits), Identifier"),
    "Performance": ("Représentation", "Représenter, Compositions, Fasciner"),
    "Religion": ("Religion", "Se souvenir (Morts-vivants/Fiélons/Célestes)"),
    "Society": ("Société", "Se souvenir (Humanoïdes), Déchiffrer, Faux"),
    "Stealth": ("Discrétion", "Se cacher, Se faufiler (Sneak), Dissimuler"),
    "Survival": ("Survie", "Pister, S'orienter, Subsister"),
    "Thievery": ("Vol", "Crocheter, Désamorcer piège, Vol à la tire")
}

CLASS_ACCENTS = {
    "Alchemist": ("#10b981", "rgba(16,185,129,0.14)", "rgba(16,185,129,0.52)"),
    "Animist": ("#14b8a6", "rgba(20,184,166,0.14)", "rgba(20,184,166,0.52)"),
    "Barbarian": ("#dc2626", "rgba(220,38,38,0.14)", "rgba(220,38,38,0.52)"),
    "Bard": ("#9333ea", "rgba(147,51,234,0.14)", "rgba(147,51,234,0.52)"),
    "Champion": ("#d97706", "rgba(217,119,6,0.14)", "rgba(217,119,6,0.52)"),
    "Cleric": ("#ca8a04", "rgba(202,138,4,0.14)", "rgba(202,138,4,0.52)"),
    "Druid": ("#16a34a", "rgba(22,163,74,0.14)", "rgba(22,163,74,0.52)"),
    "Exemplar": ("#ea580c", "rgba(234,88,12,0.14)", "rgba(234,88,12,0.52)"),
    "Fighter": ("#b91c1c", "rgba(185,28,28,0.14)", "rgba(185,28,28,0.52)"),
    "Gunslinger": ("#475569", "rgba(71,85,105,0.16)", "rgba(100,116,139,0.55)"),
    "Inventor": ("#0284c7", "rgba(2,132,199,0.14)", "rgba(2,132,199,0.52)"),
    "Investigator": ("#4f46e5", "rgba(79,70,229,0.14)", "rgba(79,70,229,0.52)"),
    "Kineticist": ("#0891b2", "rgba(8,145,178,0.14)", "rgba(8,145,178,0.52)"),
    "Magus": ("#2563eb", "rgba(37,99,235,0.14)", "rgba(37,99,235,0.52)"),
    "Monk": ("#d97706", "rgba(217,119,6,0.14)", "rgba(217,119,6,0.52)"),
    "Oracle": ("#ea580c", "rgba(234,88,12,0.14)", "rgba(234,88,12,0.52)"),
    "Psychic": ("#7c3aed", "rgba(124,58,237,0.14)", "rgba(124,58,237,0.52)"),
    "Ranger": ("#059669", "rgba(5,150,105,0.14)", "rgba(5,150,105,0.52)"),
    "Rogue": ("#334155", "rgba(51,65,85,0.16)", "rgba(100,116,139,0.55)"),
    "Sorcerer": ("#e11d48", "rgba(225,29,72,0.14)", "rgba(225,29,72,0.52)"),
    "Summoner": ("#0d9488", "rgba(13,148,136,0.14)", "rgba(13,148,136,0.52)"),
    "Swashbuckler": ("#db2777", "rgba(219,39,119,0.14)", "rgba(219,39,119,0.52)"),
    "Thaumaturge": ("#7e22ce", "rgba(126,34,206,0.14)", "rgba(126,34,206,0.52)"),
    "Witch": ("#6d28d9", "rgba(109,40,217,0.14)", "rgba(109,40,217,0.52)"),
    "Wizard": ("#1d4ed8", "rgba(29,78,216,0.14)", "rgba(29,78,216,0.52)")
}

PARTIES = [
    # === FACILE ===
    {
        "num": 1,
        "slug": "groupe-01-classique",
        "title": "L'Équipe Classique Insubmersible",
        "difficulty": "facile",
        "diffLabel": "🟢 Facile",
        "sizeLabel": "4 ou 5 joueurs",
        "synergy": "Ultra-stable, boucles directes, gros dégâts et 4 Guérisons gratuites au rang max pour rattraper n'importe quelle erreur.",
        "members": [
            ("fighter-1", False),
            ("barbarian-1", False),
            ("cleric-1", False),
            ("ranger-3", False),
            ("bard-1", True),
        ]
    },
    {
        "num": 2,
        "slug": "groupe-02-mur-acier-foi",
        "title": "Le Mur d'Acier & Foi",
        "difficulty": "facile",
        "diffLabel": "🟢 Facile",
        "sizeLabel": "4 joueurs",
        "synergy": "Le Champion réduit les dégâts sur ses 2 alliés de mêlée en réaction ; Imposition des mains + Guérison rendent le groupe increvable.",
        "members": [
            ("champion-1", False),
            ("fighter-2", False),
            ("monk-2", False),
            ("sorcerer-2", False),
        ]
    },
    {
        "num": 3,
        "slug": "groupe-03-frontiere",
        "title": "Les Aventuriers de la Frontière",
        "difficulty": "facile",
        "diffLabel": "🟢 Facile",
        "sizeLabel": "5 joueurs",
        "synergy": "Double mêlée qui offre Pris par surprise (Off-Guard) au Roublard en permanence, avec double filet de sécurité en soins (Prêtre + Ensorceleur Primal).",
        "members": [
            ("barbarian-2", False),
            ("ranger-1", False),
            ("rogue-1", False),
            ("cleric-2", False),
            ("sorcerer-1", False),
        ]
    },

    # === INTERMÉDIAIRE ===
    {
        "num": 4,
        "slug": "groupe-04-compagnie-equilibree",
        "title": "La Compagnie Équilibrée",
        "difficulty": "intermediaire",
        "diffLabel": "🟡 Intermédiaire",
        "sizeLabel": "4 ou 5 joueurs",
        "synergy": "Enseigne la vraie force tactique de PF2e : tenaille (Off-Guard) + Hymne de courage + libération/protection en réaction + sorts arcaniques.",
        "members": [
            ("champion-2", False),
            ("rogue-2", False),
            ("bard-1", False),
            ("sorcerer-3", False),
            ("monk-1", True),
        ]
    },
    {
        "num": 5,
        "slug": "groupe-05-chasseurs-monstres",
        "title": "Les Chasseurs de Monstres",
        "difficulty": "intermediaire",
        "diffLabel": "🟡 Intermédiaire",
        "sizeLabel": "4 joueurs",
        "synergy": "Identifie immédiatement les faiblesses (Rôdeur Outwit + Barde Énigme), verrouille le terrain à la hallebarde et foudroie à distance.",
        "members": [
            ("ranger-2", False),
            ("fighter-3", False),
            ("druid-3", False),
            ("bard-3", False),
        ]
    },
    {
        "num": 6,
        "slug": "groupe-06-escouade-urbaine",
        "title": "L'Escouade Urbaine & Critiques",
        "difficulty": "intermediaire",
        "diffLabel": "🟡 Intermédiaire",
        "sizeLabel": "5 joueurs",
        "synergy": "Empile Croc-en-jambe, Off-Guard et Hymne de courage pour créer un écart de +3/+4 qui fait pleuvoir les critiques du Pistolero Sniper et du Bretteur.",
        "members": [
            ("swashbuckler-3", False),
            ("rogue-3", False),
            ("gunslinger-1", False),
            ("bard-2", False),
            ("cleric-1", False),
        ]
    },

    # === AVANCÉ ===
    {
        "num": 7,
        "slug": "groupe-07-lames-arcaniques",
        "title": "Les Lames Arcaniques",
        "difficulty": "avance",
        "diffLabel": "🟠 Avancé",
        "sizeLabel": "4 ou 5 joueurs",
        "synergy": "Exploite toutes les faiblesses ennemies (Thaumaturge + Magus), mais exige une gestion rigoureuse des recharges de Frappe de sort et du placement.",
        "members": [
            ("magus-2", False),
            ("thaumaturge-2", False),
            ("druid-2", False),
            ("bard-3", False),
            ("champion-1", True),
        ]
    },
    {
        "num": 8,
        "slug": "groupe-08-maitres-elements",
        "title": "Les Maîtres des Éléments",
        "difficulty": "avance",
        "diffLabel": "🟠 Avancé",
        "sizeLabel": "4 joueurs",
        "synergy": "Le Kinétiste (Bois & Terre) assure contrôle et boucliers à volonté pendant que le Bretteur, l'Oracle Cosmos et le Magicien rythment les tours.",
        "members": [
            ("kineticist-2", False),
            ("swashbuckler-1", False),
            ("oracle-2", False),
            ("wizard-1", False),
        ]
    },
    {
        "num": 9,
        "slug": "groupe-09-acier-poudre-malefices",
        "title": "Acier, Poudre & Maléfices",
        "difficulty": "avance",
        "diffLabel": "🟠 Avancé",
        "sizeLabel": "5 joueurs",
        "synergy": "Coordination fine entre Overdrive/Unstable, rechargements du Drifter, contrôle à l'allonge, Calice du Thaumaturge et Maléfices de la Sorcière.",
        "members": [
            ("inventor-3", False),
            ("gunslinger-3", False),
            ("fighter-3", False),
            ("thaumaturge-3", False),
            ("witch-3", False),
        ]
    },

    # === DIFFICILE / EXPERT ===
    {
        "num": 10,
        "slug": "groupe-10-cercle-strateges",
        "title": "Le Cercle des Stratèges",
        "difficulty": "difficile",
        "diffLabel": "🔴 Difficile",
        "sizeLabel": "4 ou 5 joueurs",
        "synergy": "L'Alchimiste et l'Oracle posent faiblesses et malus, la Sorcière Resentment prolonge les états sur les boss, et l'Enquêteur voit son d20 avant d'agir.",
        "members": [
            ("alchemist-2", False),
            ("investigator-1", False),
            ("witch-1", False),
            ("oracle-1", False),
            ("summoner-1", True),
        ]
    },
    {
        "num": 11,
        "slug": "groupe-11-occultistes-esprits",
        "title": "Les Occultistes & Esprits",
        "difficulty": "difficile",
        "diffLabel": "🔴 Difficile",
        "sizeLabel": "4 joueurs",
        "synergy": "Chaque PJ pilote un système unique (Apparitions quotidiennes, Unleash Psyche, Act Together à 2 corps, Esoterica) avec un plafond tactique massif.",
        "members": [
            ("animist-1", False),
            ("psychic-2", False),
            ("summoner-2", False),
            ("thaumaturge-1", False),
        ]
    },
    {
        "num": 12,
        "slug": "groupe-12-artificiers-preparateurs",
        "title": "L'Escouade d'Artificiers & Préparateurs",
        "difficulty": "difficile",
        "diffLabel": "🔴 Difficile",
        "sizeLabel": "5 joueurs",
        "synergy": "Préparation matinale chirurgicale : mutagènes, substitution de sorts, médecine légale, Ikons divins de l'Exemplar et malédiction de l'Oracle de Vie.",
        "members": [
            ("alchemist-3", False),
            ("wizard-2", False),
            ("investigator-2", False),
            ("exemplar-2", False),
            ("oracle-3", False),
        ]
    },
]

GOBLINS_META = [
    ("Berserker", "Barbare (Giant Instinct)", "fiche-berserker.html", "48 Points de vie • Classe d'armure 21"),
    ("Croqueacier", "Guerrier (Razortooth)", "fiche-croqueacier.html", "42 Points de vie • Classe d'armure 20"),
    ("Danceguerre", "Barde (Trickster)", "fiche-danceguerre.html", "37 Points de vie • Classe d'armure 19"),
    ("Forgelame", "Runesmith (Irongut)", "fiche-forgelame.html", "33 Points de vie • Classe d'armure 20/22"),
    ("Pyrochaman", "Oracle (Flames)", "fiche-pyrochaman.html", "33 Points de vie • Classe d'armure 17"),
    ("Traqueur", "Rôdeur (Outwit)", "fiche-traqueur.html", "39 Points de vie • Classe d'armure 20/22"),
]


def load_lv3_builds():
    code = (
        "global.window={PF2E_DATA:{}};"
        "require('./data/characters_lv3.js');"
        "const map={};"
        "window.PF2E_DATA.LV3_CLASSES.forEach(c=>c.builds.forEach(b=>{map[b.id]=b;}));"
        "process.stdout.write(JSON.stringify(map));"
    )
    res = subprocess.run(["node", "-e", code], cwd=BASE, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def slugify(text):
    s = text.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s


def strip_html(text):
    return re.sub(r"<[^>]+>", "", str(text or "")).strip()


def infer_resources(b):
    """Give each character helpful default daily/focus resource trackers."""
    cls = b["className"]
    if cls == "Cleric":
        return {"focus": 1, "r1": 3, "r2": 2, "extraLabel": "Font Divine (Heal/Harm Rang 2 gratuits)", "extraCount": 4}
    if cls in ("Bard", "Sorcerer", "Oracle"):
        return {"focus": 1, "r1": 3 if cls != "Oracle" else 4, "r2": 2 if cls != "Oracle" else 3}
    if cls in ("Wizard", "Druid", "Witch", "Animist"):
        return {"focus": 1, "r1": 3, "r2": 2}
    if cls == "Psychic":
        return {"focus": 2, "r1": 2, "r2": 2, "extraLabel": "Unleash Psyche (tours actifs)", "extraCount": 2}
    if cls in ("Magus", "Summoner"):
        return {"focus": 1, "r1": 2, "r2": 2}
    if cls == "Alchemist":
        return {"focus": 0, "r1": 0, "r2": 0, "extraLabel": "Versatile Vials (Fioles polyvalentes)", "extraCount": 6}
    if cls in ("Champion", "Monk", "Ranger"):
        return {"focus": 1, "r1": 0, "r2": 0}
    if cls == "Inventor":
        return {"focus": 0, "r1": 0, "r2": 0, "extraLabel": "Action Unstable utilisée", "extraCount": 1}
    return {"focus": 0, "r1": 0, "r2": 0}


SHEET_TEMPLATE = r"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<style>
:root{
  color-scheme:light;
  --bg:#f4eee3; --bg-deep:#ebe3d4; --card:#fdfbf6; --card-alt:#f8f3e9;
  --topbar-bg:rgba(235,227,212,.95);
  --border:#d4c7b2; --ink:#26211c; --ink-strong:#14100d; --ink-soft:#3f372e; --mute:#665c4e;
  --gold:#8c2323; --gold-bright:#a82a2a; --gold-soft:rgba(140,35,35,.10); --gold-border:rgba(140,35,35,.38);
  --accent:__ACCENT__; --accent-soft:__ACCENT_SOFT__; --accent-border:__ACCENT_BORDER__;
  --on-accent:#14100d;
  --ok:#047857; --warn:#b45309; --danger:#b91c1c; --info:#0369a1;
  --rk-t-fg:#92400e; --rk-t-bg:rgba(180,83,9,.10); --rk-t-bd:rgba(180,83,9,.35);
  --rk-e-fg:#075985; --rk-e-bg:rgba(3,105,161,.10); --rk-e-bd:rgba(3,105,161,.35);
  --rk-m-fg:#065f46; --rk-m-bg:rgba(4,120,87,.10); --rk-m-bd:rgba(4,120,87,.35);
  --note-bg:rgba(180,130,40,.11); --note-bd:rgba(160,115,35,.38); --note-fg:#5c3d0e;
  --shadow:0 4px 16px rgba(48,36,20,.08),0 1px 3px rgba(48,36,20,.06);
}
html[data-theme="dark"]{
  color-scheme:dark;
  --bg:#121418; --bg-deep:#0d0f13; --card:#1a1e25; --card-alt:#15181e;
  --topbar-bg:rgba(13,15,19,.95);
  --border:#303845; --ink:#e2e7ee; --ink-strong:#f8fafc; --ink-soft:#cbd5e1; --mute:#9aa3af;
  --gold:#d89a58; --gold-bright:#ebb270; --gold-soft:rgba(216,154,88,.15); --gold-border:rgba(216,154,88,.48);
  --on-accent:#f8fafc;
  --ok:#34d399; --warn:#fbbf24; --danger:#f87171; --info:#38bdf8;
  --rk-t-fg:#f6c874; --rk-t-bg:rgba(234,179,8,.14); --rk-t-bd:rgba(234,179,8,.4);
  --rk-e-fg:#7dd3fc; --rk-e-bg:rgba(56,189,248,.16); --rk-e-bd:rgba(56,189,248,.45);
  --rk-m-fg:#6ee7b7; --rk-m-bg:rgba(52,211,153,.16); --rk-m-bd:rgba(52,211,153,.45);
  --note-bg:rgba(216,154,88,.10); --note-bd:rgba(216,154,88,.35); --note-fg:#f5d09c;
  --shadow:0 16px 36px rgba(0,0,0,.32);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0; background:var(--bg); color:var(--ink);
  font:15px/1.55 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  -webkit-font-smoothing:antialiased;
  transition:background-color .2s ease, color .2s ease;
}
a{color:var(--info); text-decoration:none}
a:hover{text-decoration:underline}
code{
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.9em;
  background:var(--bg-deep); border:1px solid var(--border); padding:1px 5px; border-radius:4px;
}
.pf-act{
  display:inline-block; font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
  font-size:11.5px; font-weight:800; padding:1px 6px; border-radius:5px;
  color:var(--gold-bright); background:var(--gold-soft); border:1px solid var(--gold-border);
  white-space:nowrap;
}

.topbar{
  position:sticky; top:0; z-index:40;
  background:var(--topbar-bg); backdrop-filter:blur(8px);
  border-bottom:1px solid var(--border);
}
.topbar-in{
  max-width:1060px; margin:0 auto; padding:10px 16px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;
}
.team-nav{display:flex; flex-wrap:wrap; align-items:center; gap:6px}
.team-pill{
  font-size:12px; font-weight:600; padding:5px 9px; border-radius:8px;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; text-decoration:none;
}
.team-pill:hover{border-color:var(--gold); color:var(--gold-bright); text-decoration:none}
.team-pill.current{background:var(--accent-soft); border-color:var(--accent-border); color:var(--on-accent); font-weight:700}
.team-pill.hub{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright); font-weight:700}
.top-actions{display:flex; flex-wrap:wrap; gap:6px}

.btn{
  font:600 12px/1.2 inherit; padding:6px 11px; border-radius:8px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; display:inline-flex; align-items:center; gap:5px;
}
.btn:hover{border-color:var(--gold); color:var(--gold-bright)}
.btn-gold{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright)}
.btn-danger{background:rgba(185,28,28,.11); border-color:rgba(185,28,28,.45); color:var(--danger)}
.btn-xs{font-size:11px; padding:4px 8px; border-radius:6px}

input,textarea{
  font:inherit; color:var(--ink); background:var(--card-alt);
  border:1px solid var(--border); border-radius:8px; padding:5px 8px;
}
input:focus,textarea:focus{outline:none; border-color:var(--gold)}
input[type=number]{width:4.4em; font-variant-numeric:tabular-nums; text-align:center}
textarea{width:100%; min-height:92px; resize:vertical}

main{max-width:1060px; margin:0 auto; padding:20px 16px 64px}

.hero{
  background:linear-gradient(135deg, var(--card) 0%, var(--card-alt) 62%, var(--accent-soft) 100%);
  border:1px solid var(--gold-border); border-radius:16px;
  padding:20px 22px; box-shadow:var(--shadow); margin-bottom:16px;
}
.hero-top{display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:14px}
.badge-row{display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px}
.pill{
  display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:700;
  padding:3px 9px; border-radius:999px; letter-spacing:.03em; text-transform:uppercase;
  background:var(--bg-deep); border:1px solid var(--border); color:var(--mute);
}
.pill-accent{background:var(--accent-soft); border-color:var(--accent-border); color:var(--on-accent)}
.pill-gold{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright)}
h1{
  margin:0; font-family:Cinzel,Georgia,"Times New Roman",serif;
  font-size:clamp(1.6rem,3.3vw,2.2rem); font-weight:800; color:var(--ink-strong);
}
.hero-sub{margin:4px 0 0; color:var(--ink-soft); font-size:14px}
.hero-bio{margin:8px 0 0; color:var(--mute); font-size:13px; max-width:780px; line-height:1.55}

.dash{display:grid; grid-template-columns:repeat(12,1fr); gap:10px; margin-bottom:16px}
.stat-card{
  min-width:0; background:var(--card); border:1px solid var(--border); border-radius:12px;
  padding:11px 13px; display:flex; flex-direction:column; justify-content:space-between; gap:6px;
  box-shadow:var(--shadow);
}
.span-4{grid-column:span 4}
.span-2{grid-column:span 2}
@media (max-width:860px){.span-4,.span-2{grid-column:span 6}}
@media (max-width:520px){.span-4,.span-2{grid-column:span 12}}
.stat-lbl{font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; color:var(--mute)}
.stat-val{font-family:Cinzel,Georgia,serif; font-size:1.45rem; font-weight:800; color:var(--ink-strong); line-height:1.15}
.stat-sub{font-size:11.5px; color:var(--mute)}
.hp-bar-wrap{height:7px; background:var(--bg-deep); border-radius:999px; overflow:hidden; border:1px solid var(--border)}
.hp-bar{height:100%; background:var(--ok); transition:width .2s, background .2s}
.hp-controls{display:flex; flex-wrap:wrap; align-items:center; gap:5px}
.hp-input{font-size:1.2rem; font-weight:800; width:3.6em !important; font-family:Cinzel,Georgia,serif; padding:2px 6px}
.pips{display:flex; gap:6px; align-items:center}
.pip{
  width:24px; height:24px; border-radius:999px; border:2px solid var(--border);
  background:var(--bg-deep); cursor:pointer; display:inline-flex; align-items:center; justify-content:center;
  font-size:11px; font-weight:800; color:var(--mute); transition:.15s;
}
.pip.on{background:var(--gold-soft); border-color:var(--gold-bright); color:var(--gold-bright)}

.cond-strip{
  background:var(--card-alt); border:1px solid var(--border); border-radius:12px;
  padding:10px 14px; margin-bottom:18px; display:flex; flex-wrap:wrap; align-items:center; gap:6px;
}
.cond-chip{
  font-size:11.5px; font-weight:600; padding:4px 9px; border-radius:999px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--mute); transition:.15s;
}
.cond-chip:hover{border-color:var(--gold); color:var(--ink)}
.cond-chip.on{background:rgba(185,28,28,.16); border-color:var(--danger); color:var(--danger); font-weight:700}

.tabs{
  display:flex; flex-wrap:wrap; gap:6px; margin-bottom:18px;
  border-bottom:1px solid var(--border); padding-bottom:10px;
}
.tab-btn{
  font:700 13px/1.2 inherit; padding:8px 14px; border-radius:10px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--mute); transition:.15s;
}
.tab-btn:hover{border-color:var(--gold); color:var(--ink)}
.tab-btn.active{background:var(--gold-soft); border-color:var(--gold); color:var(--gold-bright)}
.tab-panel{display:none}
.tab-panel.active{display:block}
body.show-all .tab-panel{display:block; margin-bottom:26px}

.sec-title{
  font-family:Cinzel,Georgia,serif; font-size:1.15rem; font-weight:700; color:var(--gold);
  border-bottom:1px solid var(--border); padding-bottom:6px; margin:0 0 12px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;
}
.card{
  min-width:0; background:var(--card); border:1px solid var(--border); border-radius:14px;
  padding:15px 16px; margin-bottom:14px; box-shadow:var(--shadow);
}
.grid-2{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px}
.grid-3{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px}
.grid-6{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px}
.grid-6.is-abbr{grid-template-columns:repeat(6,minmax(0,1fr))}
@media (max-width:780px){.grid-2,.grid-3{grid-template-columns:1fr}}
@media (max-width:460px){.grid-6,.grid-6.is-abbr{grid-template-columns:repeat(2,minmax(0,1fr))}}
.cond-group{display:inline-flex; align-items:center; gap:3px; white-space:nowrap}

.mini-box{
  min-width:0; background:var(--card-alt); border:1px solid var(--border); border-radius:10px;
  padding:9px 8px; text-align:center; overflow-wrap:break-word;
}
.mini-box .k{font-size:11px; color:var(--mute); text-transform:uppercase; font-weight:700}
.mini-box .v{font-family:Cinzel,Georgia,serif; font-size:1.3rem; font-weight:800; color:var(--ink-strong); margin:2px 0}
.mini-box .s{font-size:11px; color:var(--mute)}

.rk{
  display:inline-block; font-size:10.5px; font-weight:800; padding:2px 7px; border-radius:6px;
  text-transform:uppercase; letter-spacing:.03em;
}
.rk-T{background:var(--rk-t-bg); color:var(--rk-t-fg); border:1px solid var(--rk-t-bd)}
.rk-E{background:var(--rk-e-bg); color:var(--rk-e-fg); border:1px solid var(--rk-e-bd)}
.rk-M{background:var(--rk-m-bg); color:var(--rk-m-fg); border:1px solid var(--rk-m-bd)}

.table-wrap{overflow-x:auto}
table{width:100%; border-collapse:collapse; font-size:13.5px}
th{
  text-align:left; font-size:11px; text-transform:uppercase; letter-spacing:.05em;
  color:var(--mute); padding:8px 10px; border-bottom:1px solid var(--border);
  background:var(--bg-deep);
}
td{padding:9px 10px; border-bottom:1px solid var(--border); vertical-align:top}
tr:last-child td{border-bottom:none}
.num{text-align:right; font-variant-numeric:tabular-nums; font-weight:700; white-space:nowrap}

.trait-tag{
  display:inline-block; font-size:10px; font-weight:700; text-transform:uppercase;
  padding:1px 6px; border-radius:4px; letter-spacing:.03em; margin:2px 3px 0 0;
  color:#fff8e7; background:#7f1d1d; border:1px solid #b48332;
}
.entry-card{
  background:var(--card-alt); border:1px solid var(--border); border-radius:11px;
  padding:11px 13px; display:flex; flex-direction:column; gap:5px;
}
.entry-head{display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px}
.entry-title{font-weight:700; color:var(--ink-strong); font-size:13.5px}
.entry-desc{font-size:12.5px; color:var(--ink-soft); line-height:1.5; margin:0}
.aon-link{font-size:11px; color:var(--mute); border:1px solid var(--border); padding:1px 6px; border-radius:5px}
.aon-link:hover{color:var(--gold-bright); border-color:var(--gold); text-decoration:none}

.note-banner{
  background:var(--note-bg); border:1px solid var(--note-bd);
  border-radius:10px; padding:10px 13px; font-size:12.5px; color:var(--note-fg); margin-top:10px;
}
.slot-row{display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:6px 0 10px}
.slot-chk{
  display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:600;
  background:var(--card-alt); border:1px solid var(--border); padding:4px 9px; border-radius:8px; cursor:pointer;
}
.slot-chk input{margin:0; accent-color:var(--gold)}
.money-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:10px}
.money-item{
  display:flex; align-items:center; gap:8px; background:var(--card-alt);
  border:1px solid var(--border); padding:7px 10px; border-radius:9px; font-size:13px; font-weight:700;
}
.filter-bar{display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:12px}
.filter-bar input[type=search]{flex:1; min-width:180px}

__REF_MODAL_CSS__
@media print{
  @page{margin:12mm; size:A4}
  body{background:#fff !important; color:#111 !important; font-size:10.5pt}
  .topbar,.tabs,.no-print,.hp-controls,.cond-strip,.filter-bar,.aon-link,.tactics-gate{display:none !important}
  main{max-width:100%; padding:0}
  .tab-panel{display:block !important; margin-bottom:14px !important}
  .hero,.card,.stat-card,.entry-card,.mini-box{
    background:#fff !important; color:#111 !important; border:1px solid #bbb !important;
    box-shadow:none !important; break-inside:avoid;
  }
  h1,.stat-val,.entry-title,.mini-box .v{color:#000 !important}
  .sec-title{color:#7f1d1d !important; border-bottom:1px solid #999 !important}
  .hero-sub,.hero-bio,.stat-lbl,.stat-sub,.entry-desc,td,th{color:#222 !important}
  th{background:#f3f3f3 !important}
  .rk,.pill,.pf-act{background:#f5f5f5 !important; color:#111 !important; border:1px solid #999 !important}
  input,textarea{background:#fff !important; color:#000 !important; border:1px solid #999 !important}
}
</style>
</head>
<body>
<div id="root"></div>
<script>
const B = __BUILD_JSON__;
const PARTY = __PARTY_JSON__;
const SKILL_FR = __SKILL_FR_JSON__;
const REF = __REF_JSON__;

(function(){
  "use strict";
__REF_MODAL_JS__
  const AB_FR = {Str:"Force",Dex:"Dextérité",Con:"Constitution",Int:"Intelligence",Wis:"Sagesse",Cha:"Charisme"};
  const RK_FR = {T:"Qualifié",E:"Expert",M:"Maître",L:"Légendaire"};
  const QUICK_CONDS = [
    "Pris par surprise", "Effrayé 1", "Effrayé 2",
    "À terre", "Maladroit 1", "Affaibli 1",
    "Empoigné", "Ralenti 1", "Dégâts persistants", "Invisible / Caché"
  ];

  const esc = s => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const speedMeters = str => {
    const m = String(str || "25 ft").match(/(\d+)/);
    return m ? String((Number(m[1]) * 3) / 10).replace(".", ",") + " m" : "";
  };

  const STORAGE_KEY = "pf2e-party-" + PARTY.slug + "-" + B.id;
  const THEME_KEY = "pf2e-theme";
  let S = {};
  try { S = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch(e) { S = {}; }
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); } catch(e) {} };
  const val = (k, def) => (k in S ? S[k] : def);
  const getTheme = () => {
    try { const t = localStorage.getItem(THEME_KEY); if (t === "dark" || t === "light") return t; } catch(e) {}
    return "light";
  };
  const applyTheme = mode => {
    const clean = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", clean);
    try { localStorage.setItem(THEME_KEY, clean); } catch(e) {}
    return clean;
  };
  applyTheme(getTheme());
  const LABELS_KEY = "pf2e-labels";
  const getLabelMode = () => {
    try { const m = localStorage.getItem(LABELS_KEY); if (m === "abbr" || m === "full") return m; } catch(e) {}
    return "full";
  };
  const setLabelMode = mode => {
    const clean = mode === "abbr" ? "abbr" : "full";
    try { localStorage.setItem(LABELS_KEY, clean); } catch(e) {}
    return clean;
  };
  const T = (full, short) => (getLabelMode() === "abbr" ? short : full);

  const hpMax = Number(B.hpNum) || 35;
  let activeTab = val("_tab", "combat");
  if (activeTab === "tactics") activeTab = "combat";
  let tacticsOpen = false;
  let showAll = false;
  let skillQuery = "";

  function renderCombatTab() {
    const atkRows = (B.attacks || []).map(a => `
      <tr>
        <td>
          <div style="font-weight:700;color:var(--ink-strong)">${esc(a.name)}</div>
          <div>${(a.traits || []).map(t => `<span class="trait-tag ref-clickable" data-ref="${esc(t)}" title="Cliquer pour la règle du trait">${esc(t)}</span>`).join("")}</div>
        </td>
        <td class="num" style="color:var(--rk-e-fg)">${esc(a.bonus)}</td>
        <td style="font-size:13px;color:var(--ink-soft)">${esc(a.dmg)}</td>
      </tr>`).join("");

    const saveOrder = [["Fort","Vigueur"],["Ref","Réflexes"],["Will","Volonté"]];
    return `
      <div class="card">
        <h2 class="sec-title"><span>⚔ Attaques &amp; Actions offensives</span><span class="stat-sub">${T("Bonus &amp; Malus d'attaques multiples inclus", "Bonus &amp; MAP inclus")}</span></h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Attaque / Sort &amp; Traits</th><th class="num">${T("Bonus / Degré de difficulté", "Bonus / DD")}</th><th>Dégâts &amp; Effets</th></tr></thead>
            <tbody>${atkRows}</tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="sec-title"><span>📊 Caractéristiques</span></h2>
          <div class="grid-6 ${getLabelMode() === "abbr" ? "is-abbr" : ""}">
            ${Object.keys(AB_FR).map(k => `
              <div class="mini-box ref-clickable" data-ref="${k.toLowerCase()}" title="Cliquer pour la règle de ${AB_FR[k]}">
                <div class="k">${T(AB_FR[k], AB_FR[k].slice(0,3))} ⓘ</div>
                <div class="v">${esc((B.attrs || {})[k] || "+0")}</div>
                <div class="s">${T("Modificateur", "Mod.")}</div>
              </div>`).join("")}
          </div>
          ${B.attrNote ? `<div class="stat-sub" style="margin-top:8px">${esc(B.attrNote)}</div>` : ""}
        </div>

        <div class="card">
          <h2 class="sec-title"><span>🛡 Jets de sauvegarde</span></h2>
          <div class="grid-3">
            ${saveOrder.map(([k, lbl]) => {
              const sv = (B.saves || {})[k] || {val:"+5", rank:"T"};
              const shortLbl = k === "Fort" ? "Vig" : (k === "Ref" ? "Réf" : "Vol");
              return `
                <div class="mini-box ref-clickable" data-ref="${k.toLowerCase()}" title="Cliquer pour la règle de ${lbl}">
                  <div class="k">${T(lbl, shortLbl)} ⓘ</div>
                  <div class="v">${esc(sv.val)}</div>
                  <div class="s"><span class="rk rk-${esc(sv.rank)}">${esc(RK_FR[sv.rank] || sv.rank)}</span></div>
                </div>`;
            }).join("")}
          </div>
          ${B.savesNote ? `<div class="stat-sub" style="margin-top:8px">${esc(B.savesNote)}</div>` : ""}
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="sec-title"><span>✅ Points forts</span></h2>
          <p class="entry-desc">${esc(B.strengths || "")}</p>
        </div>
        <div class="card">
          <h2 class="sec-title"><span>⚠ Points de vigilance</span></h2>
          <p class="entry-desc">${esc(B.weaknesses || "")}</p>
        </div>
      </div>`;
  }

  function renderSkillsTab() {
    const rows = (B.skills || []).filter(sk => {
      if (!skillQuery) return true;
      const fr = SKILL_FR[sk.name] ? SKILL_FR[sk.name][0] + " " + SKILL_FR[sk.name][1] : "";
      return (sk.name + " " + fr).toLowerCase().includes(skillQuery.toLowerCase());
    }).map(sk => {
      const frInfo = SKILL_FR[sk.name];
      const lbl = frInfo ? `${frInfo[0]} <span style="color:var(--mute);font-weight:500">(${esc(sk.name)})</span>` : esc(sk.name);
      const hint = frInfo ? frInfo[1] : "Compétence spécialisée / Connaissance";
      return `
        <tr>
          <td>
            <div style="font-weight:700;color:var(--ink-strong)"><span class="ref-link" data-ref="${esc(sk.name)}" title="Cliquer pour la règle de la compétence">${lbl} ⓘ</span></div>
            <div class="stat-sub">${esc(hint)}</div>
          </td>
          <td><span class="rk rk-${esc(sk.rank)}">${esc(RK_FR[sk.rank] || sk.rank)}</span>${sk.item ? ` <span class="stat-sub">(+${sk.item} objet)</span>` : ""}</td>
          <td class="num" style="color:${sk.rank === "E" || sk.rank === "M" ? "var(--rk-e-fg)" : "var(--rk-t-fg)"}">${esc(sk.mod)}</td>
        </tr>`;
    }).join("");

    return `
      <div class="card">
        <h2 class="sec-title"><span>🎯 Compétences clés</span></h2>
        <div class="filter-bar">
          <input type="search" id="skillSearch" placeholder="Filtrer une compétence ou action..." value="${esc(skillQuery)}">
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Compétence &amp; Usages</th><th>Maîtrise</th><th class="num">Bonus</th></tr></thead>
            <tbody>${rows || `<tr><td colspan="3" class="stat-sub">Aucune compétence trouvée.</td></tr>`}</tbody>
          </table>
        </div>
        ${B.exploration ? `<div class="note-banner">🗺 <strong>Exploration :</strong> ${esc(B.exploration)}</div>` : ""}
      </div>`;
  }

  function renderFeatsTab() {
    return `
      <div class="card">
        <h2 class="sec-title"><span>📜 Dons &amp; Capacités clés</span><span class="stat-sub">Liens Archives of Nethys</span></h2>
        <div class="grid-2">
          ${(B.feats || []).map(f => `
            <article class="entry-card">
              <div class="entry-head">
                <span class="entry-title">${esc(f.label)}</span>
                <a class="aon-link" href="${esc(f.url)}" target="_blank" rel="noopener">${T("Archives of Nethys", "AoN")} ↗</a>
              </div>
            </article>`).join("")}
        </div>
      </div>

      <div class="card">
        <h2 class="sec-title"><span>🎒 Équipement de départ (Niveau ${B.level})</span></h2>
        <p class="entry-desc" style="font-size:13.5px">${B.gear || ""}</p>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="sec-title"><span>📈 Évolution conseillée (Niveau 4 et plus)</span></h2>
          <p class="entry-desc">${esc(B.progression || "")}</p>
        </div>
        <div class="card">
          <h2 class="sec-title"><span>📚 Références officielles</span></h2>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${(B.sources || []).map(s => `<a class="btn btn-xs" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}
          </div>
          <div class="stat-sub" style="margin-top:8px">Source : ${esc(B.sourceBook || "PF2e Remaster")} • Tradition : ${esc(B.tradition || "Non-magique")}</div>
        </div>
      </div>`;
  }

  function renderResourcesTab() {
    const res = B.resources || {};
    let trackersHtml = "";
    const blocks = [];
    if (res.focus > 0) {
      blocks.push(`<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">Points de focalisation (${res.focus}) :</span>` +
        Array.from({length: res.focus}, (_, i) => {
          const k = "res_focus_" + i;
          return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> Point #${i+1}</label>`;
        }).join("") + `</div>`);
    }
    if (res.r1 > 0) {
      blocks.push(`<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">Sorts de Rang 1 (${res.r1} par jour) :</span>` +
        Array.from({length: res.r1}, (_, i) => {
          const k = "res_r1_" + i;
          return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> Emplacement #${i+1}</label>`;
        }).join("") + `</div>`);
    }
    if (res.r2 > 0) {
      blocks.push(`<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">Sorts de Rang 2 (${res.r2} par jour) :</span>` +
        Array.from({length: res.r2}, (_, i) => {
          const k = "res_r2_" + i;
          return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> Emplacement #${i+1}</label>`;
        }).join("") + `</div>`);
    }
    if (res.extraCount > 0) {
      blocks.push(`<div class="slot-row"><span class="stat-lbl" style="margin-right:4px">${esc(res.extraLabel)} :</span>` +
        Array.from({length: res.extraCount}, (_, i) => {
          const k = "res_ex_" + i;
          return `<label class="slot-chk"><input type="checkbox" data-k="${k}" ${val(k, false) ? "checked" : ""}> #${i+1}</label>`;
        }).join("") + `</div>`);
    }
    if (blocks.length) {
      trackersHtml = `<div class="card"><h2 class="sec-title"><span>✨ Suivi des emplacements &amp; ressources</span></h2>${blocks.join("")}</div>`;
    }

    return `
      ${trackersHtml}
      <div class="card">
        <h2 class="sec-title"><span>💰 Bourse</span><span class="stat-sub">Sauvegardée automatiquement</span></h2>
        <div class="money-grid">
          ${[["pp",0,"Pièces de platine (PP)","PP"],["po",15,"Pièces d'or (PO)","PO"],["pa",0,"Pièces d'argent (PA)","PA"],["pc",0,"Pièces de cuivre (PC)","PC"]].map(([k, d, fullLbl, shortLbl]) => `
            <label class="money-item">
              <input type="number" data-k="m_${k}" value="${esc(val("m_" + k, d))}" min="0">
              <span>${T(fullLbl, shortLbl)}</span>
            </label>`).join("")}
        </div>
      </div>

      <div class="card">
        <h2 class="sec-title"><span>📝 Conditions libres &amp; Notes de partie</span></h2>
        <div class="grid-2">
          <div>
            <label class="stat-lbl" style="display:block;margin-bottom:5px">Conditions / sorts actifs</label>
            <textarea data-k="cond" placeholder="Ex: Bénédiction (+1 att.), Hymne de courage...">${esc(val("cond", ""))}</textarea>
          </div>
          <div>
            <label class="stat-lbl" style="display:block;margin-bottom:5px">Notes de session, loot &amp; sorts préparés</label>
            <textarea data-k="notes" placeholder="Sorts du matin, indices, loot, PNJ...">${esc(val("notes", ""))}</textarea>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px" class="no-print">
          <span class="stat-sub">Modifications enregistrées localement dans ce navigateur.</span>
          <button type="button" class="btn btn-danger" id="resetBtn">↺ Réinitialiser la fiche</button>
        </div>
      </div>`;
  }

  function renderTacticsTab() {
    if (!tacticsOpen) {
      return `
        <div class="card tactics-gate" style="text-align:center;padding:28px 20px;border-color:var(--gold-border)">
          <div style="font-size:2rem;line-height:1;margin-bottom:10px">🔒</div>
          <h2 class="sec-title" style="justify-content:center;border:none;margin-bottom:6px"><span>Confirmation d'ouverture — Boucle de tour conseillée</span></h2>
          <p class="stat-sub" style="max-width:540px;margin:0 auto 18px;font-size:13px;color:var(--ink-soft)">
            Cet onglet contient la boucle de tour recommandée (3 actions) ainsi que les conseils tactiques pour jouer <strong>${esc(B.name)}</strong>.
            Veux-tu confirmer l'ouverture de cette aide ?
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
            <button type="button" class="btn btn-gold" id="unlockTacticsBtn">✓ Oui, afficher la boucle de tour</button>
            <button type="button" class="btn" id="cancelTacticsBtn">← Non, retour au Combat</button>
          </div>
        </div>`;
    }
    return `
      <div class="card">
        <h2 class="sec-title">
          <span>🧭 Boucle de tour conseillée (3 actions)</span>
          <button type="button" class="btn btn-xs no-print" id="lockTacticsBtn">🔒 Masquer à nouveau</button>
        </h2>
        <div class="note-banner" style="margin-top:0;margin-bottom:12px;font-size:13.5px">${B.turn || ""}</div>
        <div class="grid-2">
          <div class="entry-card">
            <div class="entry-title">🎯 Plan de jeu &amp; tactique</div>
            <p class="entry-desc">${esc(B.tactics || "")}</p>
          </div>
          <div class="entry-card">
            <div class="entry-title">⭐ Pourquoi ce personnage brille</div>
            <p class="entry-desc">${B.why || ""}</p>
          </div>
        </div>
      </div>`;
  }

  function render() {
    const curHp = Number(val("hp", hpMax));
    const thp = Number(val("thp", 0));
    const hero = Number(val("hero", 1));
    const wounded = Number(val("wounded", 0));
    const hpPct = Math.max(0, Math.min(100, Math.round((curHp / hpMax) * 100)));
    const hpColor = hpPct > 55 ? "var(--ok)" : (hpPct > 25 ? "var(--warn)" : "var(--danger)");
    const activeConds = val("quick_conds", []);

    const tabs = [
      { id: "combat", label: "⚔ Combat & Statistiques" },
      { id: "skills", label: "🎯 Compétences" },
      { id: "feats", label: "📜 Dons & Équipement" },
      { id: "notes", label: "🎒 Ressources & Notes" },
      { id: "tactics", label: tacticsOpen ? "🧭 Boucle de tour" : "🔒 Boucle de tour" }
    ];
    if (!tabs.some(t => t.id === activeTab)) activeTab = "combat";
    document.body.classList.toggle("show-all", showAll);

    document.getElementById("root").innerHTML = `
      <header class="topbar no-print">
        <div class="topbar-in">
          <nav class="team-nav" aria-label="Navigation du groupe">
            <a class="team-pill hub" href="../../index.html">← Tous les Groupes</a>
            <span class="stat-lbl" style="margin:0 4px">${esc(PARTY.diffLabel)} •</span>
            ${PARTY.members.map(m => `
              <a class="team-pill ${m.file === B.file ? "current" : ""}" href="./${m.file}" title="${esc(m.clsFr)}${m.optional ? " (5e joueur optionnel)" : ""}">
                ${esc(m.shortName)}${m.optional ? " (5e joueur)" : ""}
              </a>`).join("")}
          </nav>
          <div class="top-actions">
            <button type="button" class="btn" id="labelModeBtn" title="Basculer entre mots complets et abréviations">${getLabelMode() === "abbr" ? "🔤 Mots complets" : "🔤 Abréviations"}</button>
            <button type="button" class="btn" id="themeBtn">${getTheme() === "dark" ? "☀ Parchemin" : "🌙 Ardoise"}</button>
            <button type="button" class="btn ${showAll ? "btn-gold" : ""}" id="toggleAllBtn">${showAll ? "📑 Mode Onglets" : "📄 Tout afficher"}</button>
            <button type="button" class="btn btn-gold" id="printBtn">🖨 Imprimer</button>
          </div>
        </div>
      </header>

      <main>
        <section class="hero">
          <div class="hero-top">
            <div>
              <div class="badge-row">
                <span class="pill pill-accent">${esc(B.clsFr)} • Niveau ${B.level}</span>
                <span class="pill pill-gold">${esc(B.subclass)}</span>
                <span class="pill">${esc(B.roleFr)}</span>
                <span class="pill">${esc(PARTY.diffLabel)} • Groupe #${PARTY.num}</span>
                ${B.optional ? `<span class="pill pill-gold">5e joueur optionnel</span>` : ""}
              </div>
              <h1>${esc(B.name)}</h1>
              <p class="hero-sub">Ascendance : <strong>${esc(B.ancestry)}</strong> • Historique : <strong>${esc(B.bg)}</strong> • Groupe : <strong>${esc(PARTY.title)}</strong></p>
              <p class="hero-bio">${esc(B.bio || "")}</p>
            </div>
            <div style="text-align:right" class="stat-sub">
              <div><strong style="color:var(--ink-strong)">Pathfinder 2e Remaster</strong></div>
              <div>Fiche autonome 100 % hors ligne</div>
            </div>
          </div>
        </section>

        <section class="dash">
          <div class="stat-card span-4">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="stat-lbl">${T("Points de vie", "PV")}</span>
              <span class="stat-sub">${T("Maximum", "Max")} ${hpMax}${thp > 0 ? ` <strong style="color:var(--info)">(+${thp} ${T("temporaires", "temp")})</strong>` : ""}</span>
            </div>
            <div class="hp-controls">
              <input class="hp-input" type="number" data-k="hp" value="${curHp}" min="0" max="${hpMax}" aria-label="Points de vie actuels">
              <span class="stat-sub">/ ${hpMax}</span>
              <button type="button" class="btn btn-xs btn-danger" data-hpdelta="-5">-5</button>
              <button type="button" class="btn btn-xs btn-danger" data-hpdelta="-1">-1</button>
              <button type="button" class="btn btn-xs" data-hpdelta="1">+1</button>
              <button type="button" class="btn btn-xs" data-hpdelta="5">+5</button>
              <button type="button" class="btn btn-xs btn-gold" data-hpset="${hpMax}">Plein</button>
            </div>
            <div class="hp-bar-wrap"><div class="hp-bar" style="width:${hpPct}%;background:${hpColor}"></div></div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:11.5px;color:var(--mute)">
              <span>${T("Points de vie temporaires", "PV temp")} : <input type="number" data-k="thp" value="${thp}" min="0" style="width:3.6em;padding:2px 4px"></span>
              <span><span class="ref-link" data-ref="wounded" title="Règle de Blessé">Blessé ⓘ</span> :
                ${[0,1,2,3].map(n => `<button type="button" class="pip ${wounded === n ? "on" : ""}" style="width:20px;height:20px;font-size:10px" data-set="wounded" data-val="${n}">${n}</button>`).join("")}
              </span>
            </div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${T("Classe d'armure", "CA")}</span>
            <div class="stat-val">${esc(B.ac)}</div>
            <div class="stat-sub">${esc(B.acFormula || "")}</div>
          </div>

          <div class="stat-card span-2 ref-clickable" data-ref="perception" title="Cliquer pour la règle de Perception">
            <span class="stat-lbl">${T("Perception", "Perc.")} ⓘ</span>
            <div class="stat-val">${esc(B.perc)}</div>
            <div class="stat-sub">${esc(B.percFormula || "")}</div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">${T("Vitesse &amp; Difficulté", "Vitesse &amp; DD")}</span>
            <div class="stat-val">${esc(T(String(B.speed || "25 ft").replace("ft", "pieds"), String(B.speed || "25 ft")))}</div>
            <div class="stat-sub">${speedMeters(B.speed)} • ${esc(T(String(B.dc || "").replace("DC", "Difficulté"), String(B.dc || "").replace("DC", "DD")))}</div>
          </div>

          <div class="stat-card span-2">
            <span class="stat-lbl">Héroïsme</span>
            <div class="pips" style="margin:4px 0">
              ${[1,2,3].map(n => `<button type="button" class="pip ${hero >= n ? "on" : ""}" data-hero="${n}" title="${n} point(s) d'héroïsme">★</button>`).join("")}
            </div>
            <div class="stat-sub">${hero} / 3 disponible${hero > 1 ? "s" : ""}</div>
          </div>
        </section>

        <section class="cond-strip no-print" aria-label="Conditions rapides">
          <span class="stat-lbl" style="margin-right:4px">Conditions :</span>
          ${QUICK_CONDS.map(c => `<span class="cond-group"><button type="button" class="cond-chip ${activeConds.includes(c) ? "on" : ""}" data-cond="${esc(c)}">${esc(c)}</button><button type="button" class="btn btn-xs" style="padding:2px 5px;border-radius:999px" data-ref="${esc(c)}" title="Règle de la condition">?</button></span>`).join("")}
        </section>

        <nav class="tabs no-print" role="tablist">
          ${tabs.map(t => `<button type="button" class="tab-btn ${activeTab === t.id && !showAll ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`).join("")}
        </nav>

        <section class="tab-panel ${activeTab === "combat" ? "active" : ""}" data-panel="combat">${renderCombatTab()}</section>
        <section class="tab-panel ${activeTab === "skills" ? "active" : ""}" data-panel="skills">${renderSkillsTab()}</section>
        <section class="tab-panel ${activeTab === "feats" ? "active" : ""}" data-panel="feats">${renderFeatsTab()}</section>
        <section class="tab-panel ${activeTab === "notes" ? "active" : ""}" data-panel="notes">${renderResourcesTab()}</section>
        <section class="tab-panel ${activeTab === "tactics" ? "active" : ""}" data-panel="tactics">${renderTacticsTab()}</section>
      </main>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll("[data-tab]").forEach(b => {
      b.addEventListener("click", () => {
        showAll = false;
        activeTab = b.getAttribute("data-tab");
        if (activeTab !== "tactics") { S._tab = activeTab; save(); }
        render();
      });
    });

    const labelModeBtn = document.getElementById("labelModeBtn");
    if (labelModeBtn) labelModeBtn.addEventListener("click", () => {
      setLabelMode(getLabelMode() === "abbr" ? "full" : "abbr");
      render();
    });

    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) themeBtn.addEventListener("click", () => {
      applyTheme(getTheme() === "dark" ? "light" : "dark");
      render();
    });

    const toggleAllBtn = document.getElementById("toggleAllBtn");
    if (toggleAllBtn) toggleAllBtn.addEventListener("click", () => { showAll = !showAll; render(); });

    const unlockTacticsBtn = document.getElementById("unlockTacticsBtn");
    if (unlockTacticsBtn) unlockTacticsBtn.addEventListener("click", () => { tacticsOpen = true; render(); });

    const lockTacticsBtn = document.getElementById("lockTacticsBtn");
    if (lockTacticsBtn) lockTacticsBtn.addEventListener("click", () => { tacticsOpen = false; render(); });

    const cancelTacticsBtn = document.getElementById("cancelTacticsBtn");
    if (cancelTacticsBtn) cancelTacticsBtn.addEventListener("click", () => {
      showAll = false; activeTab = "combat"; S._tab = "combat"; save(); render();
    });

    const printBtn = document.getElementById("printBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    document.querySelectorAll("[data-hpdelta]").forEach(b => {
      b.addEventListener("click", () => {
        const cur = Number(val("hp", hpMax));
        S.hp = Math.max(0, Math.min(hpMax, cur + Number(b.getAttribute("data-hpdelta"))));
        save(); render();
      });
    });

    document.querySelectorAll("[data-hpset]").forEach(b => {
      b.addEventListener("click", () => { S.hp = Number(b.getAttribute("data-hpset")); save(); render(); });
    });

    document.querySelectorAll("[data-hero]").forEach(b => {
      b.addEventListener("click", () => {
        const n = Number(b.getAttribute("data-hero"));
        S.hero = (Number(val("hero", 1)) === n) ? n - 1 : n;
        save(); render();
      });
    });

    document.querySelectorAll("[data-set]").forEach(b => {
      b.addEventListener("click", () => { S[b.getAttribute("data-set")] = Number(b.getAttribute("data-val")); save(); render(); });
    });

    document.querySelectorAll("[data-cond]").forEach(b => {
      b.addEventListener("click", () => {
        const c = b.getAttribute("data-cond");
        const list = Array.isArray(val("quick_conds", [])) ? [...val("quick_conds", [])] : [];
        const idx = list.indexOf(c);
        if (idx >= 0) list.splice(idx, 1); else list.push(c);
        S.quick_conds = list; save(); render();
      });
    });

    const skSearch = document.getElementById("skillSearch");
    if (skSearch) {
      skSearch.addEventListener("input", e => {
        skillQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const el = document.getElementById("skillSearch");
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      });
    }

    document.querySelectorAll("[data-k]").forEach(el => {
      const evt = (el.type === "checkbox") ? "change" : "input";
      el.addEventListener(evt, e => {
        const k = e.target.getAttribute("data-k");
        S[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        save();
        if (k === "hp") {
          const cur = Number(val("hp", hpMax));
          const bar = document.querySelector(".hp-bar");
          if (bar) {
            const pct = Math.max(0, Math.min(100, Math.round((cur / hpMax) * 100)));
            bar.style.width = pct + "%";
            bar.style.background = pct > 55 ? "var(--ok)" : (pct > 25 ? "var(--warn)" : "var(--danger)");
          }
        }
      });
    });

    const resetBtn = document.getElementById("resetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Réinitialiser PV, ressources, conditions, bourse et notes de " + B.name + " ?")) {
          S = {};
          try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
          render();
        }
      });
    }
  }

  render();
})();
</script>
</body>
</html>
"""


INDEX_TEMPLATE = r"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Portail des Groupes &amp; Fiches Pathfinder 2e Remaster (Niveau 3)</title>
<style>
:root{
  color-scheme:light;
  --bg:#f4eee3; --bg-deep:#ebe3d4; --card:#fdfbf6; --card-alt:#f8f3e9;
  --topbar-bg:rgba(235,227,212,.95);
  --border:#d4c7b2; --ink:#26211c; --ink-strong:#14100d; --ink-soft:#3f372e; --mute:#665c4e;
  --gold:#8c2323; --gold-bright:#a82a2a; --gold-soft:rgba(140,35,35,.10); --gold-border:rgba(140,35,35,.38);
  --ok:#047857; --warn:#b45309; --orange:#c2410c; --danger:#b91c1c;
  --shadow:0 4px 16px rgba(48,36,20,.08),0 1px 3px rgba(48,36,20,.06);
}
html[data-theme="dark"]{
  color-scheme:dark;
  --bg:#121418; --bg-deep:#0d0f13; --card:#1a1e25; --card-alt:#15181e;
  --topbar-bg:rgba(13,15,19,.95);
  --border:#303845; --ink:#e2e7ee; --ink-strong:#f8fafc; --ink-soft:#cbd5e1; --mute:#9aa3af;
  --gold:#d89a58; --gold-bright:#ebb270; --gold-soft:rgba(216,154,88,.15); --gold-border:rgba(216,154,88,.48);
  --ok:#34d399; --warn:#fbbf24; --orange:#fb923c; --danger:#f87171;
  --shadow:0 16px 36px rgba(0,0,0,.32);
}
*{box-sizing:border-box}
body{
  margin:0; background:var(--bg); color:var(--ink);
  font:15px/1.55 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  transition:background-color .2s ease, color .2s ease;
}
.topbar{
  position:sticky; top:0; z-index:40; background:var(--topbar-bg);
  backdrop-filter:blur(8px); border-bottom:1px solid var(--border);
}
.topbar-in{
  max-width:1160px; margin:0 auto; padding:11px 16px;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;
}
.brand{font-family:Cinzel,Georgia,serif; font-weight:800; color:var(--gold); font-size:16px}
.btn{
  font:600 12px/1.2 inherit; padding:6px 12px; border-radius:8px; cursor:pointer;
  background:var(--card); border:1px solid var(--border); color:var(--ink);
  transition:.15s; text-decoration:none; display:inline-flex; align-items:center; gap:5px;
}
.btn:hover{border-color:var(--gold); color:var(--gold-bright)}
.btn.active{background:var(--gold-soft); border-color:var(--gold); color:var(--gold-bright); font-weight:700}

main{max-width:1160px; margin:0 auto; padding:22px 16px 64px}
.hero{
  background:linear-gradient(135deg, var(--card) 0%, var(--card-alt) 65%, var(--gold-soft) 100%);
  border:1px solid var(--gold-border); border-radius:16px; padding:22px 24px;
  box-shadow:var(--shadow); margin-bottom:20px;
}
h1{margin:0; font-family:Cinzel,Georgia,serif; font-size:clamp(1.6rem,3.4vw,2.25rem); color:var(--ink-strong)}
.hero p{margin:8px 0 0; color:var(--ink-soft); font-size:14px; max-width:820px}
.filters{display:flex; flex-wrap:wrap; gap:8px; margin-bottom:18px; align-items:center}
.grid{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px}
@media (max-width:860px){.grid{grid-template-columns:1fr}}

.party-card{
  background:var(--card); border:1px solid var(--border); border-radius:14px;
  padding:16px 18px; box-shadow:var(--shadow); display:flex; flex-direction:column; gap:12px;
}
.party-head{display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:8px}
.party-title{margin:0; font-family:Cinzel,Georgia,serif; font-size:1.12rem; color:var(--ink-strong)}
.pill{
  display:inline-flex; align-items:center; font-size:11px; font-weight:700;
  padding:3px 9px; border-radius:999px; background:var(--bg-deep); border:1px solid var(--border); color:var(--mute);
}
.pill-gold{background:var(--gold-soft); border-color:var(--gold-border); color:var(--gold-bright)}
.synergy{margin:0; font-size:13px; color:var(--ink-soft)}
.member-list{display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr)); gap:8px}
.member-link{
  display:flex; flex-direction:column; gap:2px; padding:9px 11px; border-radius:10px;
  background:var(--card-alt); border:1px solid var(--border); color:var(--ink);
  text-decoration:none; transition:.15s;
}
.member-link:hover{border-color:var(--gold); transform:translateY(-1px)}
.member-name{font-weight:700; font-size:13px; color:var(--ink-strong)}
.member-meta{font-size:11.5px; color:var(--mute)}
.member-opt{color:var(--gold-bright); font-weight:700}
</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-in">
    <div class="brand">⚔ Portail des Groupes &amp; Fiches Pathfinder 2e Remaster (Niveau 3)</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      <button type="button" class="btn" id="themeBtn"></button>
      <a class="btn" href="../ultimate_pathfinder_2e_encyclopedia_en.html">Encyclopédie ↗</a>
      <a class="btn" href="../guide_nouveau_mj_pf2e.html">Guide du Maître du Jeu ↗</a>
      <a class="btn" href="../guide_classes_subclasses_pf2e.html">25 Classes ↗</a>
    </div>
  </div>
</header>

<main>
  <section class="hero">
    <h1>12 Groupes Prêts à Jouer (4 à 5 joueurs) + Équipe Gobelins</h1>
    <p>
      <strong>62 fiches de personnage autonomes 100 % hors ligne</strong> (niveau 3 Remaster), classées en 4 niveaux de difficulté de prise en main.
      Chaque fiche inclut le suivi Points de vie / Héroïsme / Conditions, les ressources, la bourse, l'impression A4 propre et un onglet <strong>🔒 Boucle de tour</strong> protégé par confirmation.
    </p>
  </section>

  <div class="filters" id="filters"></div>
  <div class="grid" id="grid"></div>
</main>

<script>
const PARTIES = __PARTIES_JSON__;
const GOBLINS = __GOBLINS_JSON__;
(function(){
  "use strict";
  const THEME_KEY = "pf2e-theme";
  const getTheme = () => {
    try { const t = localStorage.getItem(THEME_KEY); if (t === "dark" || t === "light") return t; } catch(e) {}
    return "light";
  };
  const applyTheme = mode => {
    const clean = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", clean);
    try { localStorage.setItem(THEME_KEY, clean); } catch(e) {}
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = clean === "dark" ? "☀ Parchemin" : "🌙 Ardoise";
  };
  applyTheme(getTheme());
  const LABELS_KEY = "pf2e-labels";
  const getLabelMode = () => {
    try { const m = localStorage.getItem(LABELS_KEY); if (m === "abbr" || m === "full") return m; } catch(e) {}
    return "full";
  };
  const setLabelMode = mode => {
    const clean = mode === "abbr" ? "abbr" : "full";
    try { localStorage.setItem(LABELS_KEY, clean); } catch(e) {}
    return clean;
  };
  const T = (full, short) => (getLabelMode() === "abbr" ? short : full);
  document.getElementById("themeBtn").addEventListener("click", () => applyTheme(getTheme() === "dark" ? "light" : "dark"));

  let activeDiff = "all";
  const FILTER_DEFS = [
    ["all", "Tous (13 groupes • 62 fiches)"],
    ["facile", "🟢 Facile (3 groupes)"],
    ["intermediaire", "🟡 Intermédiaire (3 groupes)"],
    ["avance", "🟠 Avancé (3 groupes)"],
    ["difficile", "🔴 Difficile (3 groupes)"],
    ["gobelins", "🎲 Équipe Gobelins (6 fiches)"]
  ];

  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

  function render() {
    document.getElementById("filters").innerHTML = FILTER_DEFS.map(([k, lbl]) =>
      `<button type="button" class="btn ${activeDiff === k ? "active" : ""}" data-diff="${k}">${lbl}</button>`
    ).join("");
    document.querySelectorAll("[data-diff]").forEach(b => b.addEventListener("click", () => {
      activeDiff = b.getAttribute("data-diff");
      render();
    }));

    const cards = [];
    PARTIES.forEach(p => {
      if (activeDiff !== "all" && activeDiff !== p.difficulty) return;
      cards.push(`
        <article class="party-card">
          <div class="party-head">
            <h2 class="party-title">#${p.num} — ${esc(p.title)}</h2>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <span class="pill">${esc(p.diffLabel)}</span>
              <span class="pill pill-gold">${esc(p.sizeLabel)}</span>
            </div>
          </div>
          <p class="synergy">${esc(p.synergy)}</p>
          <div class="member-list">
            ${p.members.map(m => `
              <a class="member-link" href="./groupes/${p.slug}/${m.file}">
                <span class="member-name">${esc(m.name)}${m.optional ? ` <span class="member-opt">(5e joueur)</span>` : ""}</span>
                <span class="member-meta">${esc(m.clsFr)} • ${esc(String(m.hp).replace("HP", "Points de vie"))} • Classe d'armure ${esc(m.ac)}</span>
              </a>`).join("")}
          </div>
        </article>`);
    });

    if (activeDiff === "all" || activeDiff === "gobelins") {
      cards.push(`
        <article class="party-card">
          <div class="party-head">
            <h2 class="party-title">🎲 Équipe Gobelins Niveau 3 (Fiches personnalisées)</h2>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <span class="pill">🎲 6 Gobelins</span>
              <span class="pill pill-gold">4 à 6 PJ</span>
            </div>
          </div>
          <p class="synergy">Ton équipe de 6 Gobelins personnalisés avec toggles de classe interactifs (Rage, Proie Outwit, Cursebound, Hymne de courage, Répertoire Runesmith) et descriptions 100 % en français.</p>
          <div class="member-list">
            ${GOBLINS.map(g => `
              <a class="member-link" href="./${g[2]}">
                <span class="member-name">${esc(g[0])}</span>
                <span class="member-meta">${esc(g[1])} • ${esc(g[3])}</span>
              </a>`).join("")}
          </div>
        </article>`);
    }

    document.getElementById("grid").innerHTML = cards.join("");
  }

  render();
})();
</script>
</body>
</html>
"""


def build_all():
    builds = load_lv3_builds()
    os.makedirs(GROUPS_DIR, exist_ok=True)
    total_sheets = 0
    portal_parties = []

    for party in PARTIES:
        p_dir = os.path.join(GROUPS_DIR, party["slug"])
        os.makedirs(p_dir, exist_ok=True)

        # Build roster metadata first so every member gets nav pills to teammates
        roster = []
        for idx, (bid, is_opt) in enumerate(party["members"], start=1):
            if bid not in builds:
                raise KeyError(f"Unknown build id {bid}")
            b = builds[bid]
            cls_fr = CLASS_FR.get(b["className"], b["className"])
            short_name = b["name"].split(" ")[0]
            if short_name in ("Sister", "Lady", "Inspector", "Dr.", "Don", "Van"):
                short_name = " ".join(b["name"].split(" ")[:2])
            fname = f"{idx:02d}-{slugify(cls_fr)}-{slugify(b['name'].split('(')[0])}.html"
            roster.append({
                "id": bid,
                "name": b["name"],
                "shortName": short_name,
                "clsFr": cls_fr,
                "hp": b["hp"],
                "ac": b["ac"],
                "file": fname,
                "optional": is_opt,
            })

        party_meta = {
            "num": party["num"],
            "slug": party["slug"],
            "title": party["title"],
            "difficulty": party["difficulty"],
            "diffLabel": party["diffLabel"],
            "sizeLabel": party["sizeLabel"],
            "synergy": party["synergy"],
            "members": roster,
        }
        portal_parties.append(party_meta)

        for m_info in roster:
            b = dict(builds[m_info["id"]])
            b["clsFr"] = m_info["clsFr"]
            b["roleFr"] = ROLE_FR.get(b.get("role", ""), b.get("role", ""))
            b["file"] = m_info["file"]
            b["optional"] = m_info["optional"]
            b["resources"] = infer_resources(b)
            accent, accent_soft, accent_border = CLASS_ACCENTS.get(
                b["className"], ("#8c2323", "rgba(140,35,35,0.14)", "rgba(140,35,35,0.48)")
            )
            html = (
                SHEET_TEMPLATE
                .replace("__TITLE__", f"{b['name']} — {b['clsFr']} Niv. {b['level']} ({party['title']})")
                .replace("__ACCENT__", accent)
                .replace("__ACCENT_SOFT__", accent_soft)
                .replace("__ACCENT_BORDER__", accent_border)
                .replace("__BUILD_JSON__", json.dumps(b, ensure_ascii=False))
                .replace("__PARTY_JSON__", json.dumps(party_meta, ensure_ascii=False))
                .replace("__SKILL_FR_JSON__", json.dumps(SKILL_FR, ensure_ascii=False))
                .replace("__REF_JSON__", json.dumps(REF_DATA, ensure_ascii=False))
                .replace("__REF_MODAL_CSS__", REF_MODAL_CSS)
                .replace("__REF_MODAL_JS__", build_ref_modal_js("../../../"))
            )
            out_path = os.path.join(p_dir, m_info["file"])
            with open(out_path, "w", encoding="utf-8") as f:
                f.write(html)
            total_sheets += 1

        print(f"Group #{party['num']:02d} ({party['diffLabel']}) -> {len(roster)} fiches in fiches/groupes/{party['slug']}/")

    index_html = (
        INDEX_TEMPLATE
        .replace("__PARTIES_JSON__", json.dumps(portal_parties, ensure_ascii=False))
        .replace("__GOBLINS_JSON__", json.dumps(GOBLINS_META, ensure_ascii=False))
    )
    index_path = os.path.join(FICHES_DIR, "index.html")
    with open(index_path, "w", encoding="utf-8") as f:
        f.write(index_html)
    print(f"Built portal {index_path} ({os.path.getsize(index_path)/1024:.1f} KB) | Total party sheets: {total_sheets}")


if __name__ == "__main__":
    build_all()
