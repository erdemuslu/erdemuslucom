---
name: Erdem Uslu — Gece Atölyesi
description: Night-night voxel diorama design system for erdemuslu.com's portfolio and AI Workflow page.
colors:
  night-indigo: "#141a31"
  indigo-ink: "#0b1023"
  night-deep: "#070a18"
  panel-indigo: "#121a33"
  glass-mint: "#8fe6c4"
  glass-mint-bright: "#b8f2de"
  fire-amber: "#f2c45f"
  mist-white: "#eef2f7"
  slate-muted: "#aebdd0"
  slate-faint: "#8c9fb6"
  border-blue: "rgba(154, 192, 224, 0.16)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Avenir Next, Segoe UI, sans-serif"
    fontSize: "clamp(3.4rem, 8.2vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Bricolage Grotesque, Avenir Next, Segoe UI, sans-serif"
    fontSize: "clamp(2.3rem, 4.8vw, 3.9rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, Avenir Next, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "clamp(0.95rem, 1.25vw, 1.04rem)"
    fontWeight: 400
    lineHeight: 1.78
    letterSpacing: "0em"
  action:
    fontFamily: "Bricolage Grotesque, Avenir Next, Segoe UI, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0em"
  label:
    fontFamily: "Azeret Mono, SFMono-Regular, Consolas, monospace"
    fontSize: "0.65rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  utility: "10px"
  tab: "12px"
  panel: "16px"
  pill: "999px"
spacing:
  gutter: "clamp(18px, 4vw, 36px)"
  section-start: "clamp(4.5rem, 9vw, 8rem)"
  panel-pad: "clamp(1.35rem, 3.2vw, 2.6rem)"
  stack-tight: "0.75rem"
  stack: "1.5rem"
  stack-wide: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.fire-amber}"
    textColor: "#1c140b"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.25rem"
  button-primary-hover:
    backgroundColor: "#ffd1a2"
    textColor: "#1c140b"
    rounded: "{rounded.pill}"
  button-ghost:
    backgroundColor: "rgba(15, 23, 46, 0.62)"
    textColor: "{colors.mist-white}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.25rem"
  glass-panel:
    backgroundColor: "{colors.panel-indigo}"
    textColor: "{colors.mist-white}"
    rounded: "{rounded.panel}"
  chip-toolkit:
    backgroundColor: "rgba(190, 235, 214, 0.05)"
    textColor: "{colors.slate-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.32rem 0.62rem"
  input-search:
    backgroundColor: "rgba(18, 27, 54, 0.78)"
    textColor: "{colors.mist-white}"
    typography: "{typography.body}"
    rounded: "{rounded.tab}"
    padding: "0.5rem 2rem"
---

# Design System: Erdem Uslu — Gece Atölyesi

## Overview

**Creative North Star: "Gece Atölyesi"**

erdemuslu.com sits on a navy night field: a small isometric voxel island floating in the dark, holding a blue-hour clearing. A golden-yellow maple, an indigo maple and a tall navy-blue pine rise behind a campfire; to the left stands an easel with a tiny pixel-painted night landscape, to the right a middle-aged maker sits on a wooden stool sketching on a pad, a cream-and-golden cat curled by the flames, a warm lantern and a stack of books anchoring the foreground. Every surface is built from axis-aligned voxels, with real cast shadows, warm point lights and crisp per-block colour variation.

The interface floats over the night field in deep indigo glass panels. The career record stays editorial and quiet, while the diorama supplies warmth, craft and a subtle loop of life: flickering fire, rising embers, drifting leaves and fireflies, the maker breathing and drawing, and the cat breathing. The site is silent — no music, radio toggle or autoplay.

**Key Characteristics:**
- Deep night-indigo ground with a soft indigo glow and a vignette that keeps the left copy legible; no background grid or pattern.
- Hand-authored voxel diorama: floating blue-meadow island, golden-yellow maple, indigo maple, navy-blue voxel pine, campfire, easel with pixel-art canvas, seated maker, cat, lantern, books and flowers.
- Orthographic isometric camera, soft directional shadows and additive halos on fire and lantern.
- Subtle seamless loop: fire and ember flicker, drifting leaves, fireflies, breathing, head turn, sketching hand and camera drift.
- Bricolage Grotesque for display and interface, Literata for reading prose, Azeret Mono for field data.

## Colors

A committed navy-indigo night field makes the voxel palette glow: golden-yellow maple, indigo maple, navy-blue pine, blue meadow tones and golden firelight.

### Primary
- **Glass Mint** (`glass-mint`): Links, focus rings, brand monogram, labels and active badges; never a large fill.
- **Glass Mint Bright** (`glass-mint-bright`): Hover state for mint links and text on darker glass.

### Secondary
- **Fire Amber** (`fire-amber`): Primary buttons, the "Şimdi" chip, campfire and lantern light, the moon and warm accents; the only warm fill carrying dark text.
- **Diorama Palette**: golden maple `#f3ca50` / `#ffec9f`, indigo maple `#5c55b8` / `#a09ae8`, navy-blue pine `#315ba8` / `#84a8eb`, blue meadow `#386478` / `#26495f`, cat cream `#ead2ad`, golden fire `#ffd45e`, night field `#7c8ce4`.

### Neutral
- **Night Indigo** (`night-indigo`): The plain night backdrop behind the whole site; no visible grid or repeating pattern.
- **Indigo Ink** (`indigo-ink`): Page ground and section backing.
- **Night Deep** (`night-deep`): Scrollbar track, footer depth and contact gradient end.
- **Panel Indigo** (`panel-indigo`): Base for glass panels beneath the translucent navy gradient.
- **Mist White** (`mist-white`): Headings and primary text.
- **Slate Muted** (`slate-muted`): Secondary copy, lists, icons and toolkit chips.
- **Slate Faint** (`slate-faint`): Field labels, dates and meta text.
- **Border Blue** (`border-blue`): 1px glass rims and list dividers.

### Named Rules
**The Night Indigo Rule.** The world is navy-indigo with an indigo night field. Never swap in cream paper, pure black or neon-black developer palettes.

**The Warm Action Rule.** Amber-gold marks action and warmth: primary CTA, current role, the campfire, lantern and the golden maple. Mint stays for orientation, links and focus.

## Typography

**Display Font:** Bricolage Grotesque (with Avenir Next, Segoe UI, sans-serif)
**Body Font:** Literata (with Georgia, Times New Roman, serif)
**Label/Mono Font:** Azeret Mono (with SFMono-Regular, Consolas, monospace)

**Character:** Bricolage gives headings a compact, contemporary, slightly playful editorial voice; Literata slows the reading pace for leads and long copy; Azeret Mono reads like field notes and panel labels without turning body text into code.

### Hierarchy
- **Display** (600, `clamp(3.4rem, 8.2vw, 6rem)`, 0.9, -0.032em): The name on the landing hero and the contact closing heading (`clamp(3rem, 7.4vw, 5.6rem)`).
- **Headline** (600, `clamp(2.3rem, 4.8vw, 3.9rem)`, 0.98, -0.03em): Section titles such as "Yıllar içinde." and the AI Workflow page title.
- **Title** (500–600, 1rem–1.12rem, 1.25–1.3, -0.01em): Note-row titles, record roles and panel subheads.
- **Body** (400, `clamp(0.95rem, 1.25vw, 1.04rem)`, 1.78): Experience bullets, notes intro, leads and workflow descriptions; max measure roughly 58–75ch.
- **Label** (500, 0.63–0.68rem, 1.4, 0.08em, uppercase): Panel labels, timestamps, dates and meta readouts.

### Named Rules
**The Field-Note Pairing Rule.** Bricolage Grotesque owns interface and headings, Literata owns reading prose and leads, Azeret Mono owns measurement, time, indices and system state. Never set a long paragraph in Azeret Mono or a section title in Literata.

## Layout

Content sits in a `1200px` max-width `.page-shell` with fluid gutters (`clamp(18px, 4vw, 36px)`). The landing hero is a `100svh` stage: copy and two actions on the left, the isometric voxel island on the right at roughly `72%` horizontal / `50%` vertical anchor. Every content section starts after `clamp(4.5rem, 9vw, 8rem)` of air and carries `scroll-margin-top: 84px` for the fixed glass nav.

- **Hero:** left-aligned name, role, lead and two actions with no bottom HUD, status line, clock or scroll cue. Below `820px` the orthographic frustum reframes to a `10`-unit width centred at `52% / 35%`, so the diorama sits above the lower-aligned copy under a navy gradient.
- **Experience ("Yıllar içinde."):** a single indigo glass ledger; each row is a `minmax(190px, 250px)` meta column plus a description column, stacking to one column below `760px`.
- **Notes:** asymmetric intro `0.8fr` + archive `1.35fr`; stacks below `900px`.
- **AI Workflow feature:** split glass panel `1.15fr` + `0.85fr`; stacks below `900px`.
- **Contact:** two-column close (`1.35fr` + `0.65fr`) over a darkening navy gradient; stacks below `860px`. The heading is a single waving-hand hello glyph (`clamp(4.4rem, 9vw, 6rem)`) with a 4.6-second loop that waves for under two seconds and rests in between.
- **Section header halo:** a soft navy radial halo behind heading and lead keeps type legible over the backdrop and diorama without adding a visible card.
- **AI Workflow subpage:** same shell and `1200px` cap; quiet fixed night backdrop with the diorama dimmed behind a heavier navy wash, breadcrumb above the existing catalog header, panels reuse the indigo glass surface.

The fixed navigation is a `56px` row inside a translucent `16px` glass hull with `14px` top offset. Links are Deneyim / Notlar / İletişim / AI Workflow plus the language switch; below `900px` links move into an expandable panel and the hamburger appears.

### Named Rules
**The Quiet Stage Rule.** The hero carries only the name, role, lead and two actions. No bottom HUD, clock, world label, scroll cue or eyebrow sits over the scene.

## Elevation & Depth

Depth splits between physical diorama and interface glass. The voxel scene uses an orthographic three-quarter camera, soft shadow maps from a cool directional key light, a cool fill and warm point lights at fire and lantern, plus additive glow sprites; the floating island exposes layered dirt and stone chunks beneath its grass lip. Interface surfaces sit above the night field as glass hulls: a `1px` blue border, a translucent navy gradient, a long soft ambient shadow and a single `inset 0 1px 0` top light. No hard offset shadows and no zero-offset coloured halos are used.

### Shadow Vocabulary
- **Glass hull** (`0 30px 80px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(224, 255, 241, 0.08)`): Large section panels over the night field.
- **Nav hull** (`0 18px 54px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(226, 255, 242, 0.09)`): Fixed top navigation.
- **Primary action warm glow** (`0 8px 30px rgba(240, 183, 127, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.45)`): Amber primary buttons at rest.
- **Panel lift** (`0 14px 40px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(230, 255, 243, 0.08)`): Small elevated glass controls when needed.

### Named Rules
**The One Highlight Rule.** Glass surfaces get one top inset highlight and one ambient shadow. Elevation is never faked with bevel embossing, stacked borders or hard offset blocks.

## Shapes

Two geometric families meet: axis-aligned voxel cubes in the scene and softly rounded glass rectangles in the interface. Panels use `16px` corners, compact controls and inputs `12px`, utility buttons `10px`, and pills `999px` for actions, chips and badges. The diorama keeps to a single voxel grid (one voxel = `0.5` world units at the root) with tapering canopy clusters, stepped pine tiers, cubic flowers, round-ish lantern and mug silhouettes approximated in blocks — never smooth spheres, curved HTML shapes or CSS clip-path illustrations.

## Components

### Buttons
- **Shape:** Fully rounded pill (`999px`).
- **Primary:** Amber fill, dark warm ink text, `0.9rem 1.25rem` padding, Bricolage 600 at `0.9rem`; lifts 2px on hover and brightens to `#ffd1a2`.
- **Ghost:** Translucent indigo fill with a blue border and `backdrop-filter: blur(14px)`; hover brightens the hull and border.
- **Text link:** Mint text with a 15px icon; hover brightens the text, draws an underline and widens the icon gap.
- **Focus:** Global `2px solid` glass-mint outline with `3px` offset; navigation items use `-2px` inset so the focus ring is not clipped.

### Chips (if used)
- **Style:** Toolkit chips use a `999px` radius, `1px` blue border, translucent mint-tinted fill, mono label at `0.68rem` and slate-muted text. The "Şimdi" chip swaps to amber text, an amber-tinted fill and a pulsing 5px dot.

### Cards / Containers
- **Corner Style:** `16px` indigo glass panels; no nested cards inside panels.
- **Background:** Linear navy gradient with blur(22px) saturation 1.25.
- **Border:** 1px `Border Blue`; active states may tint the border with mint.
- **Internal Padding:** `clamp(1.35rem, 3.2vw, 2.6rem)` for large reading panels, tighter for ledgers.

### Inputs / Fields
- **Style:** Search and filter fields on the AI Workflow page sit inside translucent indigo fills with a 1px blue border and `12px` radius.
- **Focus:** Glass-mint outline via the shared focus-visible ring; placeholders use slate-faint.
- **Empty / Loading:** Empty search results render a bordered glass panel with centered muted copy; catalog loading is handled by the server-rendered snapshot.

### Navigation
- **Style:** Fixed `56px` glass hull. Brand left (EU monogram avatar that swaps to the portrait on hover); center links in Bricolage 500 at `0.82rem`; right language switch and hamburger.
- **States:** Default slate-muted; hover lightens with a translucent wash; current AI Workflow page gets a mint-tinted pill and `aria-current="page"`.
- **Mobile:** Links move into a dropdown inside the hull; Escape closes it; the language switch stays visible.

### Signature: Night Atelier Voxel Diorama
- **Scene:** A raw Three.js voxel diorama on an orthographic isometric camera over a CSS night field. A hand-built `16 × 16` floating island carries meadow grass, flowers, grass tufts, mushrooms, stepping stones and a layered dirt/stone underside. Three main trees give species variety — a golden-yellow maple with a multi-lobe canopy, a tall tiered navy-blue pine and a smaller indigo maple — plus indigo berry bushes.
- **Props and figure:** A stone-ringed campfire with flickering voxel flames, embers and additive glow; an easel holding a `6 × 5` pixel-painted night landscape with paint pots on the tray; a middle-aged maker with grey hair, beard and glasses, indigo cardigan, cream scarf and sketchbook, seated on a wooden stool; a curled cream-and-golden cat; a glowing golden lantern; and a stack of indigo and gold books with a mug. No cabin or house is present.
- **Loop & performance:** All static cubes merge into one vertex-coloured draw call; animated parts are small separate groups. The loop runs fire flicker and embers, drifting leaves, fireflies, lantern pulse, the maker's breath, head turn and sketching hand, the cat's breath and a subtle camera drift/pointer parallax. `prefers-reduced-motion` freezes time-based motion and camera drift. Shadows are `2048px` on desktop and `1024px` on compact screens.

## Do's and Don'ts

### Do:
- **Do** keep the night field visible across the site, with the left and bottom vignette only where hero copy needs contrast.
- **Do** keep the voxel diorama rich but coherent in a yellow–navy–indigo palette: one floating island, three trees of distinct species, one campfire, one easel, one seated maker, one cat and a handful of foreground props.
- **Do** author all scene forms on the voxel grid with per-block colour jitter and warm/cool light separation.
- **Do** preserve the three-voice type split: Bricolage for interface, Literata for reading, Azeret Mono for time/index/state.
- **Do** keep every control keyboard reachable, honor `prefers-reduced-motion`, and leave the WebGL fallback night field readable.
- **Do** give the AI Workflow page the same indigo glass panels, night ground and display title while keeping its catalog and tabs fully functional.

### Don't:
- **Don't** add an uppercase eyebrow or kicker above any section heading.
- **Don't** use gradient text, hard offset shadows, neon accent stripes or generic icon-card grids.
- **Don't** bring back a cabin or house, or replace the voxel diorama with flat SVG illustrations or smooth primitive blobs.
- **Don't** set body copy in Azeret Mono or introduce a light cream theme.
- **Don't** add audio, music players, sound toggles or autoplay; the site is silent.
- **Don't** turn the brief's inspiration themes into named tabs, labels, literal hobby icons or discipline names.
- **Don't** fabricate metrics, testimonials, clients or awards.
