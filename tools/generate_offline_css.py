#!/usr/bin/env python3
"""
Deterministic Offline Tailwind CSS Generator for pf2e_compendium.
Scans *.html, assets/*.js, and data/characters_explained.js and emits assets/pf2e-offline.css
with Preflight reset + every utility class used (zero external CDN dependency).
"""
import glob
import json
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_CSS = os.path.join(BASE, "assets", "pf2e-offline.css")

PALETTE = {
    "black": "#000000",
    "white": "#ffffff",
    "slate": {50:"#f8fafc",100:"#f1f5f9",200:"#e2e8f0",300:"#cbd5e1",400:"#94a3b8",500:"#64748b",600:"#475569",700:"#334155",800:"#1e293b",900:"#0f172a",950:"#020617"},
    "red": {50:"#fef2f2",100:"#fee2e2",200:"#fecaca",300:"#fca5a5",400:"#f87171",500:"#ef4444",600:"#dc2626",700:"#b91c1c",800:"#991b1b",900:"#7f1d1d",950:"#450a0a"},
    "orange": {50:"#fff7ed",100:"#ffedd5",200:"#fed7aa",300:"#fdba74",400:"#fb923c",500:"#f97316",600:"#ea580c",700:"#c2410c",800:"#9a3412",900:"#7c2d12",950:"#431407"},
    "amber": {50:"#fffbeb",100:"#fef3c7",200:"#fde68a",300:"#fcd34d",400:"#fbbf24",500:"#f59e0b",600:"#d97706",700:"#b45309",800:"#92400e",900:"#78350f",950:"#451a03"},
    "yellow": {50:"#fefce8",100:"#fef9c3",200:"#fef08a",300:"#fde047",400:"#facc15",500:"#eab308",600:"#ca8a04",700:"#a16207",800:"#854d0e",900:"#713f12",950:"#422006"},
    "lime": {50:"#f7fee7",100:"#ecfccb",200:"#d9f99d",300:"#bef264",400:"#a3e635",500:"#84cc16",600:"#65a30d",700:"#4d7c0f",800:"#3f6212",900:"#365314",950:"#1a2e05"},
    "emerald": {50:"#ecfdf5",100:"#d1fae5",200:"#a7f3d0",300:"#6ee7b7",400:"#34d399",500:"#10b981",600:"#059669",700:"#047857",800:"#065f46",900:"#064e3b",950:"#022c22"},
    "cyan": {50:"#ecfeff",100:"#cffafe",200:"#a5f3fc",300:"#67e8f9",400:"#22d3ee",500:"#06b6d4",600:"#0891b2",700:"#0e7490",800:"#155e75",900:"#164e63",950:"#083344"},
    "teal": {50:"#f0fdfa",100:"#ccfbf1",200:"#99f6e4",300:"#5eead4",400:"#2dd4bf",500:"#14b8a6",600:"#0d9488",700:"#0f766e",800:"#115e59",900:"#134e4a",950:"#042f2e"},
    "sky": {50:"#f0f9ff",100:"#e0f2fe",200:"#bae6fd",300:"#7dd3fc",400:"#38bdf8",500:"#0ea5e9",600:"#0284c7",700:"#0369a1",800:"#075985",900:"#0c4a6e",950:"#082f49"},
    "indigo": {50:"#eef2ff",100:"#e0e7ff",200:"#c7d2fe",300:"#a5b4fc",400:"#818cf8",500:"#6366f1",600:"#4f46e5",700:"#4338ca",800:"#3730a3",900:"#312e81",950:"#1e1b4b"},
    "purple": {50:"#faf5ff",100:"#f3e8ff",200:"#e9d5ff",300:"#d8b4fe",400:"#c084fc",500:"#a855f7",600:"#9333ea",700:"#7e22ce",800:"#6b21a8",900:"#581c87",950:"#3b0764"},
    "pink": {50:"#fdf2f8",100:"#fce7f3",200:"#fbcfe8",300:"#f9a8d4",400:"#f472b6",500:"#ec4899",600:"#db2777",700:"#be185d",800:"#9d174d",900:"#831843",950:"#500724"},
    "rose": {50:"#fff1f2",100:"#ffe4e6",200:"#fecdd3",300:"#fda4af",400:"#fb7185",500:"#f43f5e",600:"#e11d48",700:"#be123c",800:"#9f1239",900:"#881337",950:"#4c0519"},
}

SPACING = {
    "0": "0px", "0.5": "0.125rem", "1": "0.25rem", "1.5": "0.375rem", "2": "0.5rem",
    "2.5": "0.625rem", "3": "0.75rem", "3.5": "0.875rem", "4": "1rem", "5": "1.25rem",
    "6": "1.5rem", "7": "1.75rem", "8": "2rem", "9": "2.25rem", "10": "2.5rem",
    "11": "2.75rem", "12": "3rem", "14": "3.5rem", "16": "4rem", "20": "5rem",
    "24": "6rem", "28": "7rem", "32": "8rem", "36": "9rem", "40": "10rem", "48": "12rem",
    "60": "15rem", "72": "18rem", "80": "20rem", "96": "24rem",
    "1/2": "50%", "full": "100%", "screen": "100vh", "fit": "fit-content",
    "auto": "auto", "px": "1px"
}

MAX_W = {
    "lg": "32rem", "xl": "36rem", "2xl": "42rem", "3xl": "48rem",
    "4xl": "56rem", "5xl": "64rem", "6xl": "72rem", "7xl": "80rem",
    "full": "100%"
}

TEXT_SIZES = {
    "xs": ("0.75rem", "1rem"),
    "sm": ("0.875rem", "1.25rem"),
    "base": ("1rem", "1.5rem"),
    "lg": ("1.125rem", "1.75rem"),
    "xl": ("1.25rem", "1.75rem"),
    "2xl": ("1.5rem", "2rem"),
    "3xl": ("1.875rem", "2.25rem"),
    "4xl": ("2.25rem", "2.5rem"),
    "5xl": ("3rem", "1"),
}

RADIUS = {
    "none": "0px", "sm": "0.125rem", "": "0.25rem", "md": "0.375rem",
    "lg": "0.5rem", "xl": "0.75rem", "2xl": "1rem", "3xl": "1.5rem", "full": "9999px"
}

BREAKPOINTS = {"sm": "640px", "md": "768px", "lg": "1024px", "xl": "1280px"}

CUSTOM_CLASSES = {
    "badge-cond", "badge-info", "badge-prof", "badge-skill", "badge-trait",
    "prof-t", "prof-e", "prof-m", "prof-l", "pf-act", "pedagogy-box", "gm-only",
    "nav-link", "class-details", "role-filter-btn", "lv3-role-btn", "multi-role-btn",
    "theme-btn", "role-btn", "cond-btn", "skill-btn", "trait-btn", "cantrip-trad-btn",
    "lv3-nav-btn", "multi-nav-btn", "quick-theme-nav", "enc-add", "group",
    "target-highlight", "no-print", "scroll-smooth"
}


def hex_to_rgba(hx, alpha_str=None):
    hx = hx.lstrip("#")
    r, g, b = int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16)
    if alpha_str is None:
        return f"#{hx}"
    a = int(alpha_str) / 100.0
    return f"rgba({r}, {g}, {b}, {a:g})"


HEX_THEME_VARS = {
    "0a0d13": "--c-bg-deep",
    "0d1017": "--c-bg",
    "11151f": "--c-surface-alt",
    "111520": "--c-surface-alt",
    "121620": "--c-surface-alt",
    "161b26": "--c-surface",
    "1a1f2e": "--c-surface-hover",
    "1e293b": "--c-border",
    "283044": "--c-border",
    "261215": "--c-hero-crimson",
    "1a1418": "--c-hero-crimson",
    "1b1418": "--c-hero-crimson",
    "121c19": "--c-hero-emerald",
    "1c1711": "--c-hero-amber",
    "e6e9f0": "--c-ink",
    "cbd5e1": "--c-ink",
    "94a3b8": "--c-mute",
    "d4af37": "--c-accent",
    "eab308": "--c-accent-strong",
}

SEMANTIC_COLORS = {
    "red", "orange", "amber", "yellow", "lime", "emerald",
    "teal", "cyan", "sky", "indigo", "purple", "pink", "rose", "slate"
}


def var_rgb(var_name, alpha_str=None):
    if alpha_str is None:
        return f"rgb(var({var_name}))"
    a = int(alpha_str) / 100.0
    return f"rgb(var({var_name}) / {a:g})"


def resolve_color(spec, kind="bg"):
    alpha = None
    if "/" in spec:
        spec, alpha = spec.split("/", 1)
    if spec.startswith("[#") and spec.endswith("]"):
        hx = spec[2:-1].lower()
        if hx == "0d1017" and kind == "text":
            return var_rgb("--c-on-accent", alpha)
        if hx == "283044" and kind == "bg":
            return var_rgb("--c-surface-hover", alpha)
        if hx in HEX_THEME_VARS:
            return var_rgb(HEX_THEME_VARS[hx], alpha)
        return hex_to_rgba(hx, alpha)
    if spec == "transparent":
        return "transparent"
    if spec == "white":
        if kind == "text":
            return var_rgb("--c-ink-strong", alpha)
        return hex_to_rgba(PALETTE["white"], alpha)
    if spec == "black":
        return hex_to_rgba(PALETTE["black"], alpha)
    if "-" in spec:
        name, shade = spec.rsplit("-", 1)
        if name in PALETTE and isinstance(PALETTE[name], dict) and shade.isdigit():
            sh = int(shade)
            if sh in PALETTE[name]:
                if name in SEMANTIC_COLORS:
                    if kind == "bg" and (sh in (900, 950) or (name in ("slate", "emerald") and sh == 800)):
                        return var_rgb(f"--c-tint-{name}", alpha)
                    if kind == "text" and sh in (100, 200, 300, 400):
                        return var_rgb(f"--c-fg-{name}", alpha)
                    if kind == "border" and sh in (400, 500, 600, 700, 800, 900):
                        return var_rgb(f"--c-bd-{name}", alpha)
                return hex_to_rgba(PALETTE[name][sh], alpha)
    return None


def resolve_arbitrary(val):
    if val.startswith("[") and val.endswith("]"):
        return val[1:-1].replace("_", " ")
    return None


def css_escape(cls):
    out = []
    for ch in cls:
        if ch in ":/[]#.%()+!":
            out.append("\\" + ch)
        else:
            out.append(ch)
    return "".join(out)


def compile_utility(util):
    # Returns (suffix_for_selector, declarations_str) or None
    if util in CUSTOM_CLASSES:
        if util == "scroll-smooth":
            return ("", "scroll-behavior: smooth;")
        return ("", "")  # defined in pf2e-theme.css or JS hook only

    # Space-y / Space-x
    m = re.match(r"^space-([xy])-([0-9.]+)$", util)
    if m:
        axis, val = m.group(1), SPACING.get(m.group(2))
        if val:
            prop = "margin-top" if axis == "y" else "margin-left"
            return (" > :not([hidden]) ~ :not([hidden])", f"{prop}: {val};")

    # Divide-y + Divide color
    if util == "divide-y":
        return (" > :not([hidden]) ~ :not([hidden])", "border-top-width: 1px;")
    if util.startswith("divide-"):
        col = resolve_color(util[7:], "border")
        if col:
            return (" > :not([hidden]) ~ :not([hidden])", f"border-color: {col};")

    # Gradients
    if util == "bg-gradient-to-r":
        return ("", "background-image: linear-gradient(to right, var(--tw-gradient-stops));")
    if util == "bg-gradient-to-b":
        return ("", "background-image: linear-gradient(to bottom, var(--tw-gradient-stops));")
    if util == "bg-gradient-to-br":
        return ("", "background-image: linear-gradient(to bottom right, var(--tw-gradient-stops));")
    if util.startswith("from-"):
        col = resolve_color(util[5:], "bg")
        if col:
            return ("", f"--tw-gradient-from: {col}; --tw-gradient-to: rgb(255 255 255 / 0); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);")
    if util.startswith("via-"):
        col = resolve_color(util[4:], "bg")
        if col:
            return ("", f"--tw-gradient-to: rgb(255 255 255 / 0); --tw-gradient-stops: var(--tw-gradient-from), {col}, var(--tw-gradient-to);")
    if util.startswith("to-"):
        col = resolve_color(util[3:], "bg")
        if col:
            return ("", f"--tw-gradient-to: {col};")

    # Static map
    STATIC = {
        "block": "display: block;",
        "inline-block": "display: inline-block;",
        "inline": "display: inline;",
        "flex": "display: flex;",
        "inline-flex": "display: inline-flex;",
        "grid": "display: grid;",
        "hidden": "display: none;",
        "flex-col": "flex-direction: column;",
        "flex-row": "flex-direction: row;",
        "flex-wrap": "flex-wrap: wrap;",
        "flex-1": "flex: 1 1 0%;",
        "shrink-0": "flex-shrink: 0;",
        "items-start": "align-items: flex-start;",
        "items-center": "align-items: center;",
        "items-end": "align-items: flex-end;",
        "items-stretch": "align-items: stretch;",
        "justify-center": "justify-content: center;",
        "justify-between": "justify-content: space-between;",
        "justify-end": "justify-content: flex-end;",
        "relative": "position: relative;",
        "absolute": "position: absolute;",
        "fixed": "position: fixed;",
        "sticky": "position: sticky;",
        "inset-0": "inset: 0px;",
        "overflow-hidden": "overflow: hidden;",
        "overflow-x-auto": "overflow-x: auto;",
        "overflow-y-auto": "overflow-y: auto;",
        "truncate": "overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",
        "w-full": "width: 100%;",
        "w-fit": "width: fit-content;",
        "h-screen": "height: 100vh;",
        "min-w-0": "min-width: 0px;",
        "min-h-screen": "min-height: 100vh;",
        "mx-auto": "margin-left: auto; margin-right: auto;",
        "font-sans": "font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;",
        "font-serif": "font-family: 'Cinzel', ui-serif, Georgia, serif;",
        "font-mono": "font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;",
        "font-normal": "font-weight: 400;",
        "font-medium": "font-weight: 500;",
        "font-semibold": "font-weight: 600;",
        "font-bold": "font-weight: 700;",
        "font-extrabold": "font-weight: 800;",
        "italic": "font-style: italic;",
        "uppercase": "text-transform: uppercase;",
        "underline": "text-decoration-line: underline;",
        "underline-offset-4": "text-underline-offset: 4px;",
        "antialiased": "-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;",
        "text-left": "text-align: left;",
        "text-center": "text-align: center;",
        "text-right": "text-align: right;",
        "leading-none": "line-height: 1;",
        "leading-tight": "line-height: 1.25;",
        "leading-snug": "line-height: 1.375;",
        "leading-relaxed": "line-height: 1.625;",
        "tracking-tight": "letter-spacing: -0.025em;",
        "tracking-wider": "letter-spacing: 0.05em;",
        "list-disc": "list-style-type: disc;",
        "list-decimal": "list-style-type: decimal;",
        "list-inside": "list-style-position: inside;",
        "border-collapse": "border-collapse: collapse;",
        "cursor-pointer": "cursor: pointer;",
        "select-none": "user-select: none;",
        "outline-none": "outline: 2px solid transparent; outline-offset: 2px;",
        "transition": "transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms;",
        "transition-transform": "transition-property: transform; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms;",
        "duration-200": "transition-duration: 200ms;",
        "ease-out": "transition-timing-function: cubic-bezier(0, 0, 0.2, 1);",
        "transform": "transform: translate(var(--tw-translate-x, 0), var(--tw-translate-y, 0)) rotate(var(--tw-rotate, 0));",
        "translate-x-0": "--tw-translate-x: 0px; transform: translate(var(--tw-translate-x, 0), var(--tw-translate-y, 0)) rotate(var(--tw-rotate, 0));",
        "-translate-x-full": "--tw-translate-x: -100%; transform: translate(var(--tw-translate-x, 0), var(--tw-translate-y, 0)) rotate(var(--tw-rotate, 0));",
        "-translate-y-1/2": "--tw-translate-y: -50%; transform: translate(var(--tw-translate-x, 0), var(--tw-translate-y, 0)) rotate(var(--tw-rotate, 0));",
        "rotate-180": "--tw-rotate: 180deg; transform: translate(var(--tw-translate-x, 0), var(--tw-translate-y, 0)) rotate(var(--tw-rotate, 0));",
        "backdrop-blur": "backdrop-filter: blur(8px);",
        "backdrop-blur-xs": "backdrop-filter: blur(4px);",
        "backdrop-blur-md": "backdrop-filter: blur(12px);",
        "shadow": "box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);",
        "shadow-md": "box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);",
        "shadow-lg": "box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);",
        "shadow-xl": "box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);",
        "shadow-2xl": "box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);",
        "shadow-inner": "box-shadow: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);",
        "opacity-75": "opacity: 0.75;",
    }
    if util in STATIC:
        return ("", STATIC[util])

    # Z-index
    if util.startswith("z-") and util[2:].isdigit():
        return ("", f"z-index: {util[2:]};")

    # Grid cols & col-span
    m = re.match(r"^grid-cols-(\d+)$", util)
    if m:
        return ("", f"grid-template-columns: repeat({m.group(1)}, minmax(0, 1fr));")
    m = re.match(r"^col-span-(\d+)$", util)
    if m:
        return ("", f"grid-column: span {m.group(1)} / span {m.group(1)};")

    # Gap
    m = re.match(r"^gap(?:-([xy]))?-([0-9.]+)$", util)
    if m and m.group(2) in SPACING:
        val = SPACING[m.group(2)]
        if m.group(1) == "x":
            return ("", f"column-gap: {val};")
        if m.group(1) == "y":
            return ("", f"row-gap: {val};")
        return ("", f"gap: {val};")

    # Padding & Margin
    m = re.match(r"^(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr)-([0-9.]+|auto|px)$", util)
    if m and m.group(2) in SPACING:
        k, v = m.group(1), SPACING[m.group(2)]
        prop_base = "padding" if k.startswith("p") else "margin"
        if len(k) == 1:
            return ("", f"{prop_base}: {v};")
        d = k[1]
        if d == "x":
            return ("", f"{prop_base}-left: {v}; {prop_base}-right: {v};")
        if d == "y":
            return ("", f"{prop_base}-top: {v}; {prop_base}-bottom: {v};")
        sides = {"t": "top", "b": "bottom", "l": "left", "r": "right"}
        return ("", f"{prop_base}-{sides[d]}: {v};")

    # Width / Height / Min / Max / Insets / Scroll margin
    m = re.match(r"^(w|h|min-w|min-h|max-w|max-h|top|bottom|left|right|scroll-mt)-(.+)$", util)
    if m:
        prop_map = {
            "w": "width", "h": "height", "min-w": "min-width", "min-h": "min-height",
            "max-w": "max-width", "max-h": "max-height", "top": "top", "bottom": "bottom",
            "left": "left", "right": "right", "scroll-mt": "scroll-margin-top"
        }
        kind, val_key = m.group(1), m.group(2)
        val = resolve_arbitrary(val_key)
        if not val:
            if kind == "max-w":
                val = MAX_W.get(val_key) or SPACING.get(val_key)
            else:
                val = SPACING.get(val_key)
        if val:
            return ("", f"{prop_map[kind]}: {val};")

    # Rounded
    if util == "rounded":
        return ("", f"border-radius: {RADIUS['']};")
    m = re.match(r"^rounded(?:-(t|b|l|r|tl|tr|bl|br))?(?:-(.+))?$", util)
    if m:
        side, sz = m.group(1), m.group(2) or ""
        if sz in RADIUS:
            rv = RADIUS[sz]
            if not side:
                return ("", f"border-radius: {rv};")
            side_map = {
                "t": f"border-top-left-radius: {rv}; border-top-right-radius: {rv};",
                "b": f"border-bottom-left-radius: {rv}; border-bottom-right-radius: {rv};",
                "l": f"border-top-left-radius: {rv}; border-bottom-left-radius: {rv};",
                "r": f"border-top-right-radius: {rv}; border-bottom-right-radius: {rv};",
            }
            if side in side_map:
                return ("", side_map[side])

    # Borders
    if util == "border":
        return ("", "border-width: 1px;")
    m = re.match(r"^border-(t|b|l|r|x|y)(?:-(\d+))?$", util)
    if m:
        d, w = m.group(1), (m.group(2) or "1") + "px"
        if d == "x":
            return ("", f"border-left-width: {w}; border-right-width: {w};")
        if d == "y":
            return ("", f"border-top-width: {w}; border-bottom-width: {w};")
        sides = {"t": "top", "b": "bottom", "l": "left", "r": "right"}
        return ("", f"border-{sides[d]}-width: {w};")
    if util.startswith("border-"):
        col = resolve_color(util[7:], "border")
        if col:
            return ("", f"border-color: {col};")

    # Text size & color
    if util.startswith("text-"):
        sz = util[5:]
        if sz in TEXT_SIZES:
            fs, lh = TEXT_SIZES[sz]
            return ("", f"font-size: {fs}; line-height: {lh};")
        arb = resolve_arbitrary(sz)
        if arb and (arb.endswith("px") or arb.endswith("rem")):
            return ("", f"font-size: {arb};")
        col = resolve_color(sz, "text")
        if col:
            return ("", f"color: {col};")

    # Text decoration color
    if util.startswith("decoration-"):
        col = resolve_color(util[11:], "border")
        if col:
            return ("", f"text-decoration-color: {col};")

    # Background color
    if util.startswith("bg-"):
        col = resolve_color(util[3:], "bg")
        if col:
            return ("", f"background-color: {col};")

    # Placeholder color
    if util.startswith("placeholder-"):
        col = resolve_color(util[12:], "text")
        if col:
            return ("::placeholder", f"color: {col};")

    # Accent color
    if util.startswith("accent-"):
        col = resolve_color(util[7:], "accent")
        if col:
            return ("", f"accent-color: {col};")

    return None


def extract_tokens():
    files = (
        glob.glob(f"{BASE}/*.html")
        + glob.glob(f"{BASE}/guides/*.html")
        + glob.glob(f"{BASE}/dictionnaires/*.html")
        + glob.glob(f"{BASE}/outils/*.html")
        + glob.glob(f"{BASE}/assets/*.js")
    )
    tokens = set()
    for fp in files:
        with open(fp, encoding="utf-8") as f:
            text = f.read()
        for m in re.findall(r"class=([\"\x27`])((?:(?!\1).)*)\1", text, re.S):
            body = re.sub(r"\$\{[^}]+\}", " ", m[1])
            for tok in body.split():
                tokens.add(tok)
        for m in re.findall(r"className\s*=\s*([\"\x27`])((?:(?!\1).)*)\1", text, re.S):
            body = re.sub(r"\$\{[^}]+\}", " ", m[1])
            for tok in body.split():
                tokens.add(tok)
        for m in re.findall(r"classList\.(?:add|toggle|remove)\(([^)]+)\)", text):
            for s in re.findall(r"[\"\x27]([^\"\x27]+)[\"\x27]", m):
                for tok in s.split():
                    tokens.add(tok)
        for s in re.findall(r"[\"\x27]((?:[a-z]+:)?(?:bg|text|border|px|py|p|m|mx|my|mt|mb|ml|mr|w|h|min|max|grid|col|flex|gap|space|divide|rounded|font|shadow|ring|opacity|transition|truncate|hidden|block|inline|sticky|fixed|relative|absolute|top|bottom|left|right|z|overflow|cursor|select|uppercase|italic|underline|shrink|items|justify|leading|tracking|antialiased)[a-zA-Z0-9_\[\]#/.:-]*(?:\s+(?:[a-z]+:)?[a-zA-Z0-9_\[\]#/.:-]+)*)[\"\x27]", text):
            for tok in s.split():
                if len(tok) > 1 and not tok.startswith("http"):
                    tokens.add(tok)

    with open(os.path.join(BASE, "data", "characters_explained.js"), encoding="utf-8") as f:
        raw = f.read().split("=", 2)[2].strip().rstrip(";")
    for c in json.loads(raw):
        for k in ("borderClass", "badgeClass"):
            for tok in c.get(k, "").split():
                tokens.add(tok)

    return sorted(t for t in tokens if re.match(r"^-?[a-zA-Z0-9_:#\[\]/.-]+$", t) and not t.startswith(("http", "pf2e", "data-")))


def main():
    tokens = extract_tokens()
    preflight = """/* Offline Tailwind Preflight & Compiled Utilities */
*, ::before, ::after { box-sizing: border-box; border-width: 0; border-style: solid; border-color: rgb(var(--c-border)); }
html { line-height: 1.5; -webkit-text-size-adjust: 100%; font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
body { margin: 0; line-height: inherit; }
h1, h2, h3, h4, h5, h6 { font-size: inherit; font-weight: inherit; margin: 0; }
p, blockquote, ul, ol, pre { margin: 0; }
ul, ol { list-style: none; padding: 0; }
a { color: inherit; text-decoration: inherit; }
button, input, select, textarea { font-family: inherit; font-size: 100%; color: inherit; margin: 0; padding: 0; }
button, select { text-transform: none; }
button { background-color: transparent; background-image: none; cursor: pointer; }
table { text-indent: 0; border-color: inherit; border-collapse: collapse; }
code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 0.92em; }
svg { display: block; vertical-align: middle; }
"""
    base_rules = []
    media_rules = {bp: [] for bp in BREAKPOINTS}
    missing = []

    for tok in tokens:
        variants = tok.split(":")
        util = variants[-1]
        prefixes = variants[:-1]

        res = compile_utility(util)
        if res is None:
            missing.append(tok)
            continue
        suffix, decl = res
        if not decl:
            continue

        bp = None
        pseudo = ""
        parent_sel = ""
        for p in prefixes:
            if p in BREAKPOINTS:
                bp = p
            elif p == "hover":
                pseudo += ":hover"
            elif p == "focus":
                pseudo += ":focus"
            elif p == "focus-within":
                pseudo += ":focus-within"
            elif p == "selection":
                pseudo += " ::selection"
            elif p == "group-open":
                parent_sel = ".group[open] "

        sel = f"{parent_sel}.{css_escape(tok)}{pseudo}{suffix}"
        rule = f"{sel} {{ {decl} }}"
        if bp:
            media_rules[bp].append("  " + rule)
        else:
            base_rules.append(rule)

    out_parts = [preflight, "\n/* Base & State Utilities */"] + base_rules
    for bp, min_w in BREAKPOINTS.items():
        if media_rules[bp]:
            out_parts.append(f"\n@media (min-width: {min_w}) {{")
            out_parts.extend(media_rules[bp])
            out_parts.append("}")

    with open(OUT_CSS, "w", encoding="utf-8") as f:
        f.write("\n".join(out_parts) + "\n")

    print(f"Generated {OUT_CSS} ({os.path.getsize(OUT_CSS)/1024:.1f} KB) covering {len(tokens)-len(missing)}/{len(tokens)} tokens.")
    if missing:
        print("Unmatched tokens:", missing)


if __name__ == "__main__":
    main()
