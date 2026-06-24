# PDFViewer Design System

The design language for **PDFViewer** — a clean, friendly mobile app for reading,
searching and annotating PDF documents. The system is utility-first but warm:
calm emerald accent, neutral Swiss-grotesque type, soft elevation, and the
document itself always the hero of the screen.

> **Origin:** designed from scratch (no prior brand, codebase, or Figma was
> supplied). Product type, personality, palette, type and surfaces were chosen
> with the user — see *Caveats* at the bottom for the open items.

---

## Sources

- **Codebase / Figma:** none provided — this system was authored from a brief
  ("PDFViewer", a clean & friendly consumer mobile PDF app).
- All assets here (logo, illustrations, tokens) are original to this project.

---

## Content Fundamentals

How PDFViewer writes copy.

- **Voice:** plain, calm, human. We help people read — we don't show off. Short
  sentences. No jargon, no hype.
- **Person:** address the user as **you**; the product is "PDFViewer" or just
  implied (never "we" in UI copy). e.g. *"Search in document"*, *"You're all
  caught up."*
- **Casing:** **Sentence case everywhere** — buttons, titles, menus, settings.
  Never Title Case UI. ("Open document", not "Open Document".) The only
  all-caps is the tiny overline label (`--ls-caps` tracking).
- **Verbs first on actions:** *Open*, *Share*, *Highlight*, *Delete*, *Import*.
  Buttons are an action, not a noun.
- **Numbers & metadata** are factual and terse, set in mono: *"348 pages ·
  2.4 MB · 2m ago"*, *"12 / 348"*.
- **Tone in empty / error states:** friendly and reassuring, never cute.
  *"No documents yet — import a PDF to get started."* /
  *"Couldn't open this file. It may be password-protected."*
- **Emoji:** not used in product UI. (Marketing may use them sparingly; the app
  does not.)
- **Punctuation:** no exclamation marks in functional copy. Ellipses only for
  truncation and in-progress states (*"Rendering…"*).

Vibe in one line: **a quiet, dependable reading companion.**

---

## Visual Foundations

- **Color:** a single calm **emerald** accent (`--brand` = `#059669`) on a
  **cool true-gray** neutral ramp. Emerald is used sparingly — primary actions,
  active tool states, selection, links. It never floods a screen. Neutrals do
  the heavy lifting; color is a signal, not décor.
- **Backgrounds:** flat, never gradient. Three plain tiers — `--surface-app`
  (app chrome), `--surface-card` (white cards), `--surface-page` (the soft gray
  canvas *behind* a PDF page, so the white page pops). No textures, no patterns,
  no hero photography. The product's imagery is the user's own documents.
- **Type:** **Hanken Grotesk** (neutral grotesque) for everything; **JetBrains
  Mono** for numerals/metadata (page counts, file sizes, coordinates). Display
  weight is 800 with tight tracking; body is 400/500. Sentence case.
- **Spacing:** strict 4px grid (`--space-*`). Generous touch targets — controls
  are 32 / 40 / 48px, never below the 44px hit minimum on primary actions.
- **Corners:** soft, consistent. Controls/inputs `--radius-md` (10px), cards
  `--radius-lg` (14px), pills/avatars `--radius-full`. The PDF page itself is
  near-square (2px) so it reads as paper.
- **Elevation:** low-contrast and soft. Resting cards use a 1px
  `--border-subtle` + a whisper of `--shadow-xs`; they lift to `--shadow-md` on
  hover. Menus/sheets use `--shadow-lg`. The page has its own dedicated
  `--page-shadow` (a touch deeper, to float it off the canvas). Avoid heavy
  drop shadows.
- **Borders:** hairline 1px. `--border-subtle` for dividers/cards,
  `--border-default` for inputs, `--border-strong` on hover.
- **Focus:** a 3px emerald ring (`--ring`, ~35% alpha) — visible but soft.
- **Hover:** primary fills darken one step (600→700); ghost/secondary gain a
  `--surface-sunken` wash or a stronger border. No color *lightening* on hover.
- **Press:** a subtle scale-down — buttons `scale(0.97)`, icon buttons
  `scale(0.92)`. No ripples.
- **Selected / active tools:** emerald tint background (`--brand-subtle`) with
  emerald icon — used for toggled tools (highlight, bookmark, search).
- **Motion:** quick and confident, **no bounce**. 140ms for control feedback,
  220ms for entrances, eased with a gentle `--ease-out`. Reduced-motion zeroes
  durations.
- **Transparency / blur:** used only for overlays — `--surface-overlay` scrim
  behind sheets/dialogs. No glassmorphism in everyday chrome.
- **Cards:** white surface, 1px subtle border, 14px radius, soft shadow,
  generous padding. Interactive cards (document tiles) lift 2px on hover.
- **Dark mode:** first-class. Emerald brightens to 500/400 for contrast; near-
  black surfaces (`--surface-page` ≈ `#060809`) keep the page readable at night.
  Borders become low-alpha white. Toggle with `data-theme="dark"` on `:root`.
- **Imagery vibe:** the only "imagery" is rendered document pages — crisp,
  high-contrast, paper-white. No stock photos, no decorative illustration in-app.

---

## Iconography

- **System:** [**Lucide**](https://lucide.dev) — chosen for its clean, even
  1.5–2px stroke and rounded joints, which match the friendly-but-utilitarian
  tone. Loaded from CDN:
  `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`.
  > ⚠️ **Substitution flag:** no brand icon set existed, so Lucide is a chosen
  > default. If PDFViewer adopts a bespoke icon set later, swap it here.
- **Usage:** render `<i data-lucide="search"></i>` then call
  `lucide.createIcons()`. Size to 16–20px in toolbars; inherit `currentColor`.
- **Common glyphs:** `search`, `highlighter`, `bookmark`, `share-2`,
  `arrow-left`, `more-vertical`, `layout-grid`, `chevron-right`, `star`, `plus`,
  `file-text`, `trash-2`.
- **Color:** icons use `--icon-default` (neutral) at rest, `--brand` when active.
- **No emoji** as icons. **No unicode-glyph** icons. Stroke icons only — no
  filled icon styles except the bookmark/star toggled state (fill = on).
- **Logo:** `assets/logo-mark.svg` (emerald tile + folded-corner page) and
  `assets/wordmark.svg` / `assets/wordmark-dark.svg`. The mark is the only place
  the "page" motif is drawn; everywhere else, real pages do the work.

---

## Index / Manifest

**Root**
- `styles.css` — global entry point (consumers link this). `@import`s only.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skills wrapper.

**`tokens/`** — `fonts.css`, `colors.css` (light + `[data-theme="dark"]`),
`typography.css`, `spacing.css`, `effects.css` (radii/borders/shadows),
`motion.css`.

**`components/`** — reusable primitives (namespace `PDFViewerDesignSystem_a39cce`):
- `actions/` — **Button**, **IconButton**
- `forms/` — **Input**, **Checkbox**, **Switch**
- `display/` — **Card**, **Badge**, **Avatar**
- `feedback/` — **ProgressBar**

Each directory ships a `.jsx`, `.d.ts`, `.prompt.md`, and a `@dsCard` demo HTML.

**`ui_kits/reader/`** — interactive mobile **PDF Reader** recreation
(`index.html` + `LibraryScreen.jsx`, `ReaderScreen.jsx`, `SignFlow.jsx`,
`shared.jsx`). Includes the full **signing flow** (⋮ → Firmar): upload a
signature photo with automatic canvas background-removal, or draw it; then
place/resize it on the page and save to a folder or send. The canvas routines
are written to port directly to Kotlin/Android `Bitmap`.

**`guidelines/`** — foundation specimen cards (Type, Colors, Spacing, Brand).

**`assets/`** — `logo-mark.svg`, `wordmark.svg`, `wordmark-dark.svg`.

---

## Caveats / open items

- **Fonts load from Google Fonts CDN** (Hanken Grotesk + JetBrains Mono) via an
  `@import` in `tokens/fonts.css` — so the compiler reports 0 self-hosted
  `@font-face` fonts. For fully offline/production use, drop `.woff2` binaries
  in `assets/fonts/` and replace the `@import` with `@font-face` rules.
- **Lucide** is a chosen icon default, not a brand-owned set (flagged above).
- Built from a one-line brief with no existing brand — the palette, type and the
  single Reader surface reflect the choices we confirmed up front.
