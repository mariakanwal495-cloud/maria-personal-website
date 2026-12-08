# DESIGN.md — Maria's Portfolio Website

> The single source of truth for every visual decision on this site.
> If a design question is not answered here, decide in the spirit of this document and then **add the answer here**.
> Companion file: [CLAUDE.md](CLAUDE.md) (project rules, stack, content policy).

---

## 0. Reference & intent

**Reference:** https://www.superside.com/ (inspected 25 Nov 2026 — live HTML and its production stylesheet).
**Subject:** Maria — Brand Identity Designer (services: Logo Design · Brand Identity Design · Packaging Design).
**Goal of the design:** make Maria's work look world-class and make enquiring feel easy.

### What we take from Superside (principles, not identity)

| Superside principle (observed) | How it translates for Maria |
|---|---|
| One huge, quiet headline per section; regular weight, tight leading | Same — large Instrument Sans display type, one idea per section |
| A single italic accent phrase inside headlines (they use a serif italic) | One word/phrase per headline in a **serif italic** (`--font-serif`, currently Instrument Serif — see §1.1) |
| Imagery is the colour; UI chrome is calm and near-monochrome | Maria's projects carry the colour; the UI stays black and white |
| Pill-shaped buttons (fully rounded), one primary CTA repeated through the page | Pill buttons; one primary action — **"Start a project"** |
| Text-roll hover on buttons (label slides up, duplicate slides in) | Same micro-interaction, subtle |
| Custom "view" cursor over case-study cards (`cursor-none` on large screens) | Same, desktop + fine pointer only |
| Logo marquee, card stacks, case studies as a tabbed/rotating feature | Logo marquee (only with real logos), lead-project showcase, packaging spotlight (case study) |
| Dark hero with columns of work drifting beside the headline | Inset night hero panel, Maria's work drifting in columns (§6.1) |
| Long agency homepage (~18 screens) | **Not taken** — Maria's homepage is six sections, ~5–6 screens on desktop (§17) |
| Wide container (1216px → 1608px on very large screens), 16/32px margins | Same system, tuned below |
| Light/dark sections alternate for rhythm | Same — paper sections with one or two dark "night" sections |
| Ease-out-quint motion (`cubic-bezier(.22,1,.36,1)`), 300–500ms | Same easing family and durations |

### What we must NOT take

- ❌ Superside's name, logo, wording, taglines, ™-style phrasing, illustrations, photos or case studies.
- ❌ Their palette identity (deep pine green `#0A211F` + lime `#D8FF85`). Maria gets her own palette — black, white and royal blue (§2).
- ❌ Their typefaces Inter Tight / Inter. Maria's main face is **Instrument Sans**.
- ⚠ **Known conflict (open decision):** the headline accent face is **Instrument Serif**, which Superside also uses. The project owner approved it on 2026-11-26 as part of the homepage plan; it is wired through one token (`--font-serif`) so it can be swapped for another serif italic in one line if a clearer distinction from the reference is wanted.
- ❌ Agency-scale patterns that don't fit one person: "20+ services" mega-menus, pricing tiers, "Book a demo", team-size claims, enterprise comparison tables, sign-in/app links.
- ✅ Tone shift: from *"agency at scale"* to *"a senior designer you work with directly."* Personal, confident, warm, uncluttered.

---

## 1. Typography

### 1.1 Family

**Instrument Sans** (Google Fonts, variable: `wght 400–700`, `wdth 75–100`, roman + italic).
Load via `next/font/google` with `display: "swap"`, subsets `latin`, and expose as CSS variable `--font-sans`.

**Accent face — Instrument Serif Italic** (Google Fonts, 400 italic only), token `--font-serif`.
Used **only** for the single `<em>` accent phrase inside headlines (§1.4) and for decorative glyphs on temporary visuals. Never for body, UI or whole headlines.
No other typefaces. No icon fonts.

### 1.2 Weights

| Token | Weight | Use |
|---|---|---|
| `regular` | 400 | Body, display headlines (large type looks premium at regular weight — as on the reference) |
| `medium` | 500 | H3/H4, nav, labels, card titles |
| `semibold` | 600 | Buttons, small emphasis |
| `bold` | 700 | Rarely; numbers in stats only |

### 1.3 Type scale (fluid)

Desktop sizes are the reference; sizes interpolate with `clamp()` between 375px and 1440px viewports.

| Token | Mobile | Desktop | Line-height | Tracking | Weight | Use |
|---|---|---|---|---|---|---|
| `display-xl` | 48px | 128px | 0.95 | -0.04em | 400 | Hero headline, final CTA |
| `display` | 40px | 96px | 1.0 | -0.035em | 400 | Big section statements |
| `h1` | 36px | 72px | 1.05 | -0.03em | 400 | Page titles (inner pages) |
| `h2` | 32px | 56px | 1.1 | -0.025em | 400 | Section headings |
| `h3` | 24px | 32px | 1.2 | -0.015em | 500 | Card/service titles |
| `h4` | 20px | 24px | 1.3 | -0.01em | 500 | Sub-headings |
| `lead` | 18px | 22px | 1.5 | -0.005em | 400 | Intro paragraphs |
| `body` | 16px | 18px | 1.6 | 0 | 400 | Body copy |
| `small` | 14px | 15px | 1.5 | 0 | 400 | Meta, captions |
| `label` | 12px | 13px | 1.2 | +0.08em, UPPERCASE | 500 | Eyebrows, categories, section numbers |
| `quote` | 26px | 44px | 1.2 | -0.02em | 400 | Testimonial quotes |

Example clamp: `--text-display-xl: clamp(3rem, 1.24rem + 7.5vw, 8rem);`

### 1.4 Rules

- **Italic accent:** max **one** italic word/phrase per headline (`<em>` set in `--font-serif` italic 400, optionally coloured with the theme's accent text colour — `accent-deep` on paper, `accent-light` on night). Never italicise whole headlines.
- Headlines ≤ 2–3 lines on desktop. Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
- Body measure: 55–70 characters (`max-w-[62ch]`).
- Never use all-caps for anything longer than a label/eyebrow.
- Numerals in stats: `font-variant-numeric: tabular-nums`.
- No faux bold/italic — the variable font provides both.

---

## 2. Colour palette & tokens

> 🔒 **LOCKED — final palette (confirmed by the project owner, 2026-11-26).** Black, white and royal blue (reference: owner-supplied moodboard — vivid royal blue on black/white with bold sans + serif-italic type). Do not add, remove or retune colours without the owner's explicit approval (and a changelog line).

**Black and white are the primary colours** — they carry every surface, text, button and border. **Royal blue `#1E35FF` is a minimal accent**: a vivid royal blue, used only in small areas (§2.4) — it pops *because* there is so little of it. Shades below are tints of these three for hierarchy, not new colours.

### 2.1 Palette

| Token | Hex | Role |
|---|---|---|
| `paper` | `#FAFAFA` | **White** — default page background |
| `paper-50` | `#FFFFFF` | Pure white — raised surfaces (cards, form fields) |
| `paper-200` | `#EFEFEF` | Image placeholders, subtle panels |
| `line` | `#E4E4E4` | Hairlines, borders, dividers (decorative only) |
| `ink` | `#0A0A0A` | **Black** — primary text, primary button, dark icons |
| `ink-700` | `#3A3A3A` | Secondary text |
| `ink-500` | `#666666` | Muted text, meta, captions |
| `night` | `#0F0F0F` | **Black** section background (hero panel, services, CTA band, footer) |
| `night-surface` | `#1A1A1A` | Raised surfaces on black |
| `night-line` | `#2A2A2A` | Borders on black |
| `night-muted` | `#9A9A9A` | Muted text on black |
| `accent` | `#1E35FF` | **Royal blue** — the main "Start a project" button (hero + closing CTA), small marks: wordmark seal + full stop, "Now" tag, current timeline dot, active service bar, service glyph forms, scroll underline, text selection |
| `accent-deep` | `#1E35FF` | Royal blue as **text on white** (italic headline accent) — same value as `accent` |
| `accent-light` | `#8A96FF` | Royal blue as **text on black** (italic headline accent, focus ring on dark) |
| `success` | `#2F7D4F` | Form success (functional only) |
| `error` | `#B42318` | Form errors (functional only) |

### 2.2 Verified contrast (WCAG 2.2)

| Pair | Ratio | Allowed use |
|---|---|---|
| `ink` on `paper` | 19.0 : 1 | Everything |
| `ink-700` on `paper` | 10.9 : 1 | Everything |
| `ink-500` on `paper` | 5.5 : 1 | Body/meta text (AA) |
| `ink-500` on `paper-200` | 5.0 : 1 | Meta text (AA) |
| `paper` on `night` | 18.4 : 1 | Everything |
| `night-muted` on `night` | 6.8 : 1 | Muted text on black (AA) |
| `accent` on `paper` | 6.7 : 1 | Accent text and marks (AA) |
| `white` / `paper` on `accent` | 7.0 / 6.7 : 1 | Button text and labels on blue — **never `ink` on accent (2.8:1)** |
| `accent-light` on `night` | 7.2 : 1 | Accent text/focus on black |
| `accent` on `night` | 2.75 : 1 | Fills/marks only (button, dots) — **never blue text on black**; use `accent-light` |
| `line` on `paper` | 1.2 : 1 | Decorative only — never the only boundary of an input |

### 2.3 Semantic tokens (implement as CSS variables, mapped into Tailwind `@theme`)

```css
:root {
  --color-bg: var(--paper);          --color-surface: var(--paper-50);
  --color-fg: var(--ink);            --color-fg-muted: var(--ink-500);
  --color-border: var(--line);       --color-accent: var(--accent);
  --color-btn-primary-bg: var(--ink);   --color-btn-primary-fg: var(--paper);
}
[data-theme="night"] {               /* applied per section, not site-wide */
  --color-bg: var(--night);          --color-surface: var(--night-surface);
  --color-fg: var(--paper);          --color-fg-muted: var(--night-muted);
  --color-border: var(--night-line);
  --color-btn-primary-bg: var(--paper); --color-btn-primary-fg: var(--ink);
}
```

Sections switch theme with `data-theme="night"`; components only ever use semantic tokens, so they work in both.
No site-wide dark mode toggle in v1 (the portfolio is art-directed); respect this decision unless approved otherwise.

### 2.4 Colour rules

- UI is **black and white**; **Maria's work provides the colour.**
- **Royal blue is minimal — at most ~3% of any viewport.** Allowed: the main "Start a project" button in the hero and closing CTA (max one blue button per viewport), the italic accent phrase in headlines, the wordmark seal + full stop, the "Now" tag and current timeline dot, the active service bar, service glyph forms, the scroll-drawn underline, text selection, focus ring on black.
- **Never royal blue for:** other buttons (header CTA, secondary, card/service CTAs), the active nav item, large fills/panels/section backgrounds (no blue sections, even though the moodboard has one), cards, avatars, star ratings, icon discs, body text or long links. Those use black/white (`fg` / `canvas`).
- No gradients on UI. No coloured shadows. No glassmorphism.
  - Exception: a transparent→opaque **mask** may fade the edges of drifting image tracks (`drift-mask-x/y`). It is a mask on imagery, never a coloured gradient.

---

## 3. Spacing, grid & layout

### 3.1 Spacing scale

Base unit **4px**. Allowed steps: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 200`.

| Token | Mobile | Tablet | Desktop | Use |
|---|---|---|---|---|
| `section-y-sm` | 64px | 80px | 96px | Compact sections — closing CTA band, About teaser, testimonials |
| `section-y` | 80px | 112px | 160px | Vertical padding of standard sections |
| `section-y-lg` | 96px | 144px | 200px | Hero / spotlight |
| `stack-lg` | 40px | 48px | 64px | Heading → content |
| `stack-md` | 24px | 28px | 32px | Between blocks |
| `stack-sm` | 12px | 14px | 16px | Title → meta |

### 3.2 Container

Mirrors the reference's proven system, adapted:

| Breakpoint | Viewport | Side margin | Max content width | Columns | Gutter |
|---|---|---|---|---|---|
| base (mobile) | < 768px | 16px (20px ≥ 390px) | fluid | 4 | 16px |
| `md` (tablet) | ≥ 768px | 32px | fluid | 8 | 24px |
| `lg` (laptop) | ≥ 1024px | 32px | fluid | 12 | 24px |
| `xl` (desktop) | ≥ 1280px | 48px | **1216px** | 12 | 32px |
| `2xl` (large) | ≥ 1650px | 48px | **1440px** | 12 | 32px |

- Full-bleed media may break out of the container up to 1920px (`max-w-layout`).
- Header height: **64px mobile / 80px desktop** (`--header-height`).

### 3.3 Radius

| Token | Value | Use |
|---|---|---|
| `radius-pill` | 999px | Buttons, tags, filter chips, cursor |
| `radius-sm` | 6px | Inputs |
| `radius-md` | 12px | Project/media cards, images |
| `radius-lg` | 20px | Large panels (spotlight frame, testimonial card) |

### 3.4 Elevation

Flat by default. Only: `shadow-hover: 0 20px 40px -24px rgb(21 20 19 / 0.25)` on hovered cards (optional). Borders over shadows.

---

## 4. Header & navigation

**Structure (desktop):** `[(M) Maria.]` ······ `( Work⁰¹  Services⁰²  About⁰³ )` ······ `[Start a project →]`.
**Structure (mobile):** `[(M) Maria.]` ··· `[Start a project]` (compact pill) `[●☰]`.

- **Three free-standing parts (v3, 2026-11-26)** — no full-width bar: on `lg+` a `1fr auto 1fr` grid with the wordmark left, the **nav island** centred, the CTA right. Below `lg`: wordmark ··· compact CTA + a 44px `night` menu circle. The header row keeps `--header-h` (64 / 80px).
- **Nav island:** a compact `night` pill (4px inner padding, `night-line` hairline, `shadow-hover`) around the links only. Links 44px tall, 20px side padding, `fg-soft` → `fg` on hover, each followed by a small raised index ("01", 11px, 60% opacity, decorative). The current page is filled `fg` (white pill) with `canvas` (black) text (+ `aria-current`).
- **Gliding highlight:** a `night-line` pill behind the links follows the hovered / keyboard-focused link (translateX + width, 300ms ease-out-quint), fades in place on first hover and out on leave. Rests nowhere — the active link carries its own fill.
- **Scrolled state:** after 8px of scroll the wordmark gains its own `surface` 90% chip (+ `shadow-hover`) so it stays legible over any section; the island and CTA are already solid.
- Mobile menu links are prefixed with the same index in `accent-text`.

- Position: `sticky top-0`, height per §3.2 (the pill floats inside it — see above).
- **Hide on scroll down, reveal on scroll up** (translateY, 300ms, ease-out-quint). Never hide while the mobile menu is open or when focus is inside the header.
- Nav links: 15px, weight 500 (see nav island above). Footer links keep the drawn underline.
- **Mobile menu:** full-screen `night` overlay; links at `h1` size, stagger-in 40ms each; email + socials at bottom; close button top-right; focus trap; `Esc` closes; body scroll locked.
- Wordmark: Maria's logo SVG if supplied — otherwise a **typographic placeholder**: a 32px `accent` seal with her initial in the serif italic (`paper`), then her name in Instrument Sans 500, `-0.03em`, with an `accent` full stop ("Maria."). The seal tilts −12° on hover. Replace entirely when her logo arrives.
- Skip link: "Skip to content" as first focusable element.

---

## 5. Buttons & links

### 5.1 Variants

| Variant | Style | Use |
|---|---|---|
| `primary` | `ink` bg, `paper` text, pill, 600 weight | "Start a project" — one per viewport ideally |
| `secondary` | transparent, 1.5px `ink` border, `ink` text, pill | "View work", "Explore services" |
| `ghost/link` | text + arrow `→`, underline on hover | "View all work →", "Read case study →" |
| `on-night` | primary/secondary with inverted tokens via `data-theme` (white button, black text) | Dark sections |
| `accent` | `accent` bg, white text (7.0:1), pill; hover → theme `btn` (white on black / black on white) | The main "Start a project" in the **hero and closing CTA band only** — the only blue buttons (§2.4) |

### 5.2 Sizes

| Size | Height | Padding-x | Font |
|---|---|---|---|
| `sm` | 40px | 16px | 14px |
| `md` (default) | 48px | 24px | 15px |
| `lg` | 56px | 32px | 16px |

Minimum touch target 44 × 44px always.

### 5.3 Interaction (from reference, refined)

- **Text-roll hover:** label is rendered twice (second copy `aria-hidden`); on hover the first slides up `-100%` and the second slides in from `100%` — 400ms, ease-out-quint. Arrow icon nudges `translateX(4px)`.
- Primary hover: background shifts to `ink-700`. Secondary hover: fills `ink`, text `paper`.
- Active: `scale(0.98)`, 100ms.
- Focus-visible: 2px outline `ink` (on paper) / `accent-light` (on night), 3px offset, pill radius.
- Disabled: 40% opacity, no hover motion, `aria-disabled`.

---

## 6. Hero

### 6.1 Layout (homepage)

```
 ┌─ inset night panel (radius-lg, 8px / 12px from the viewport edge) ────────────┐
 │ label: MARIA — BRAND IDENTITY DESIGNER            ┌────┐ ┌────┐ ┌────┐        │
 │                                                   │img │ │img │ │img │  ↑ ↓   │
 │ [Positioning headline — display, 3–4 lines,       │    │ │    │ │    │ drift  │
 │  one serif-italic accent phrase in accent colour] └────┘ └────┘ └────┘        │
 │ [One-sentence value statement — lead, max 38ch]   ┌────┐ ┌────┐ ┌────┐        │
 │ [Start a project →] (blue)     (View work)         │img │ │img │ │img │   (❚❚) │
 └───────────────────────────────────────────────────────────────────────────────┘
```

- **Panel:** `data-theme="night"`, inset from the viewport by `--hero-inset` (8px mobile, 12px ≥ md), `radius-lg`, height `min(100svh − header − 16px, 960px)` on ≥ `lg` **only when the image wall is shown** (text-only hero hugs its content). Text inside stays aligned with the header wordmark.
- **Text column:** cols 1–7 (`lg`) / 1–6 (`xl`); headline at `display` size (the column is half-width), max 15ch; entrance = 24px rise + fade, 700ms, 80ms stagger (eyebrow → h1 → lead → buttons).
- **Main CTA** uses the `accent` (royal blue) button; secondary "View work" only when visible work exists.
- **Image wall (≥ `lg`):** right 44% (`xl`: 46%) of the panel, bleeding off its top/bottom edges; **2 columns at `lg`, 3 at `xl`**, alternating up/down drift (70s loop), tiles `radius-md` with mixed ratios 4:5 / 1:1 / 3:4, top/bottom edges masked. Images come from visible projects' `heroImages` (crops that survive a tall frame — no text-heavy slides); each column repeats images until it can loop seamlessly.
- **Image row (< `lg`):** one row below the text, 192px (mobile) / 256px (tablet) tall, drifting left (60s loop), side edges masked.
- Tiles are not links (no dozens of tab stops in the hero); the duplicate half of each track is `aria-hidden` with empty alt. The wall is a labelled group.
- Motion pauses on hover (fine pointers), on keyboard focus inside the panel, and via a **pause/play button** (bottom-right, `aria-pressed`) — WCAG 2.2.2. With reduced motion the tracks are static and the button is hidden.
- First image of the first two columns loads eagerly with high priority; the rest lazy.
- The headline is never placed over images.

### 6.2 Inner-page hero

`label` (eyebrow) → `h1` → optional `lead` → content. Left-aligned. `section-y` top padding.

---

## 7. Image presentation

- Every image is **Maria's real work** (or a clearly marked placeholder block — `paper-200` with a label, never stock photography).
- Aspect ratios allowed: `16:10`, `4:3`, `3:2`, `1:1`, `4:5`. Lock ratio with `aspect-ratio` to prevent layout shift.
- `object-fit: cover` for cards; `contain` on `paper-50` for packaging dielines / flat artwork where cropping would damage the work.
- Packaging: prefer real product photography; mockups allowed if Maria supplies them. Show front + context + detail where possible.
- Captions: `small`, `ink-500`, below the image.
- Image hover (when linked): inner image `scale(1.04)` over 700ms ease-out-quint; container clips (`overflow-hidden`, `radius-md`).
- Formats via `next/image` (AVIF/WebP), blur placeholders, correct `sizes`. Source assets ≥ 2400px on the long edge for covers.
- Video (optional): muted, looped, `playsinline`, poster image, no autoplay if `prefers-reduced-motion` or `save-data`.

---

## 8. Portfolio / project cards

### 8.1 Homepage "Selected work" — lead-project showcase

**v3 (2026-12-01, owner: "only the top 2–3, eye-catching"):** the section shows **at most three** featured projects (currently Wrapster, ZEST, NeuroEdge) as **alternating spreads** — cover 3:2 in 7 cols, text in 5 cols, sides swapping each row (stacked on mobile). Text column: key-colour dot · `01 / 03` · client (`label`), name at `h1` (stretched link over the whole spread), summary at `lead` (verified only), discipline pills, two detail images 4:3 (md+), "View case study →" (`aria-hidden`). Hover follows `WorkCard` (§8.4): frame floods with the key colour, image steps back to 0.92, arrow disc rises. "View" cursor over the cover. Supersedes the lead showcase + card grid below.

```
label: SELECTED WORK  ─────────────────────────────────────────────────
[h2 headline, one accent]                                (View all work)
┌──────────────────────────── 8 ─┐ ┌──────────── 4 ─┐
│      Cover (16:10)             │ │ Detail image 1  │
│                                │ ├─────────────────┤
│                                │ │ Detail image 2  │
└────────────────────────────────┘ └─────────────────┘
Project name (h2 size)                          View case study →
Client · Logo · Brand Identity (small, muted)
[further featured projects: 2-up cards, 4:3]
```

- Works from **one** project upwards: the lead (first featured) project is a bento of its cover + two `showcase` images (fallback: card image, then gallery). Further featured projects follow as a 2-column card grid (1 column on mobile).
- One link per showcase: the title, stretched over the whole block (`after:inset-0`), so there are no nested interactive elements. "View case study →" is a visual cue only (`aria-hidden`).
- Mobile/tablet: cover full width, the two details side by side (4:3) below.
- The v1 7/5 asymmetric grid is retired from the homepage; `/work` keeps its uniform grid (§8.4).

### 8.2 Card anatomy

```
┌───────────────────────────┐
│                           │  image only (radius-md, ratio locked)
│                           │  no text/tags overlaid on the work
└───────────────────────────┘
Project name  (h4, 500)                       2025 (small, muted)
Client · Packaging Design  (small, ink-500)
```

- Whole card is one link (`<a>` wrapping; title is the accessible name). No nested interactive elements.
- Metadata **only from verified content**; omit a field if unknown (no "Lorem", no fake years).

### 8.3 Card interaction

- Desktop + `(hover: hover) and (pointer: fine)`: custom **"View" cursor** — 88px `ink` circle with `paper` label "View", follows pointer with spring/lerp (≈0.15), scales in 300ms. System cursor hidden only inside the card. Disabled for touch and reduced motion.
- Image `scale(1.04)`; title underline draws in.
- Keyboard focus: visible outline on the card; the cursor effect is never the only affordance.

### 8.4 Work index (`/work`)

**v4 header (2026-12-01, owner: v3 header "too simple"):** split header on the canvas — left: `Portfolio` eyebrow, `Selected *work*` at `display-xl` (heading word rise on load, accent in serif italic blue), the approved footer one-liner at `lead`; right (≥ `lg` only, decorative): a **fanned stack of three real project cards** on their key colours (§8.6), dealt in with the hero entrance and spreading apart on hover (rotate/translate, 700ms — the About photo-stack pattern, §14.2), with the rotating seal badge. Closed by a hairline meta row: `Index — NN projects` and the disciplines with visible work, separated by accent ✦. Mobile: title, one-liner, meta row — the grid still starts near the fold. Filters and grid unchanged (v3).

**v3 (2026-11-27, owner: header and staggered cards took too much space):** compact canvas header — "Selected work" eyebrow, `Work` at `display` with the count `(NN)` as a `label`, hairline below; no night panel and no typographic project index. Filter chips, then a **uniform grid: 3 cols lg / 2 md / 1 mobile**, no stagger. `WorkCard` keeps its hover exactly (key-colour flood, image scale 0.92, rising arrow disc); title drops to `h4`. Supersedes the v2 header and stagger below.

**v2 (2026-11-27, owner: "make it eye-catching"):** inset night header (like the homepage hero) with "Selected work (NN)", `Work` at `display-xl`, and a **typographic project index** — every project name at `h2` with its number, separated by `/`, each a link that turns the project's key colour (§8.6) and nudges 4px on hover. Below: filter chips with counts, then a **staggered two-column grid** (right column offset 128 / 192px on md / lg; one column on mobile) of `WorkCard`s — 4:5 image in a frame that floods with the project's key colour on hover while the image scales to 0.92, plus a rising arrow disc; number · title (`h3`) · year, then client · disciplines. Supersedes the uniform 3-column grid below.

- Filter chips (pills): `All · Logo · Brand Identity · Packaging` (only categories with projects are shown) — `aria-pressed`, filtered via URL search param (`?category=packaging`) so filters are shareable.
- Uniform grid: 3 cols desktop / 2 tablet / 1 mobile, `4:5` images, 32px gap.
- Layout animation on filter change (opacity/translate, 300ms); instant with reduced motion.

### 8.5 Case study template (`/work/[slug]`)

**v4 hero (2026-12-01, owner: "odd and boring"):** brand-book title page inside the key-colour panel. Top bar over a hairline: "← All work" · "Case study · No. 03 / 09" (position in the work list). 12-col grid lg+: left (cols 1–8) name at `display-xl` with word rise on load, summary at `h4` (regular, 40ch), discipline tags (non-interactive pills, `current/40` hairline); right (cols 9–12) the project number at `display-xl` (25% opacity, decorative, lg+ only) above a hairline **spec sheet** — label / value rows: Client · Year · Role · Services · Deliverables, verified only. Stacks on mobile. Cover still rises out of the lower edge.

**v3 (2026-11-27, owner request):** step 5 "Next project" panel replaced by **Next work** — `h2` "Next work" + "View all work →" over a hairline, then the next three projects (wrapping) as `WorkCard`s (§8.4, same hover) in 3 cols md+ / stacked on mobile; card titles `h3`.

**v2 (2026-11-27):** 1) inset hero panel flooded with the project's key colour (§8.6): "← All work" · "Case study", name at `display-xl`, summary, facts row (verified only) — the cover image rises out of its lower edge (negative margin, `shadow-hover`). 2) **Highlights:** the project's `heroImages` stills in a swipeable scroll-snap row at one height (62 / 70svh, max 34 / 40rem), bleeding off the right edge. 3) Story: "The brief" at statement size (`h4` → `h3`), Approach / Outcome at `lead`; labels carry a dot in the key colour. 4) "The full identity" gallery with a piece count. 5) **Next project:** inset panel in the *next* project's colour — name at `display`, card image 4:3, arrow disc turns on hover. 6) CTA band. Steps below remain the content order.

1. Eyebrow (category) → `h1` project name → `lead` one-line summary
2. Full-bleed cover image
3. Facts row (4 cols → 2 → 1): Client · Year · Services · Deliverables — show only fields that exist
4. Text blocks: Brief / Approach / Outcome (max 62ch, 2-col on desktop: label left `label`, text right)
5. Gallery: alternating full-width, 2-up, and 3-up rows; process imagery (sketches, dielines) welcome
6. Results/feedback — **only if verified**; otherwise section omitted
7. Related testimonial (if one exists for this client)
8. Next project (large card, full-width) → CTA band

### 8.6 Project key colours

Each project may set `brand: { color, ink }` — one hex taken from **that project's own palette** in Maria's material (content, not a site token), and the ink (`light` = paper, `dark` = ink) chosen so text passes ≥ 4.5:1 on it. Used only on `/work`, case studies and the homepage "Selected work" spreads (§8.1 v3): hero/next-project panels, card arrow discs, label dots, index hovers. The site's own palette (§2) is unchanged everywhere else. Without a key colour, panels fall back to `night`.

---

## 9. Services section

Night section (paper when Selected work is hidden). **v4 (2026-11-26, rebuilt from scratch — owner feedback: v3 tabs + one tall card felt long and empty):** a compact header and **three service cards in one row** — short, scannable, interactive.

```
SERVICES (03)
[Headline, one serif-italic accent — h2 size]

┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ [glyph/work]01/03│ │ [glyph/work]02/03│ │ [glyph/work]03/03│
│ Logo Design (h4) │ │ Brand Identity…  │ │ Packaging Design │
│ First sentence   │ │ First sentence   │ │ First sentence   │
│ (pill)(pill)     │ │ (pill)(pill)(…)  │ │ (pill)(pill)     │
│ ─────────────────│ │ ─────────────────│ │ ─────────────────│
│ Start a project ↗│ │ Start a project ↗│ │ Start a project ↗│
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

- **Grid (≥ `lg`):** 3 equal columns, `gutter` gap, equal-height cards. **Below `lg`:** a swipeable snap row (cards 85% / 60% wide at `sm`), bleeding to the page edge, scrollbar hidden — the section stays one card tall on mobile.
- **Card:** `surface`, `border`, `radius-lg`. Top: 2:1 tile — real work from a visible project in that category if one exists (decorative, `alt=""`), else the **service glyph** (abstract line illustration; never imitates client work) — with a `01 / 03` pill. Body: title (`h4`), the **first sentence** of Maria's copy verbatim (`small`, `fg-soft`; full copy lives on `/services`), then **"what's included" pills** — `fg` fill, `canvas` text, 13px/500, slightly tilted (±1–3°, deterministic) like a tossed pile. Footer (hairline): "Start a project" (stretched link — the whole card links to `/contact?service=<id>`), optional "Related work" (raised above the stretched link), and a 40px arrow disc.
- Sub-service pills come from `subServices` (Logo and Packaging lists are split from Maria's own "This can include / includes…" sentences — her words, listed).
- **Interaction (pointer devices only, all transform/opacity/colour):** hovering a card dims its siblings to 55% opacity; the hovered card's pills straighten to 0° (40ms stagger), the tile scales 1.04 (700ms), the arrow disc fills `fg` and its arrow turns from ↗ to →, the border strengthens. Nothing is hover-only: the content and link are the same without hover. Focus shows the ring on the whole card.
- No blue fills in this section beyond the glyph marks (§2.4).

### 9.1 Packaging spotlight (signature section)

**Moved off the homepage (2026-11-26)** — it will live on the packaging case study / `/services` (Phases 4–5), keeping the homepage short.
Dark (`data-theme="night"`) section dedicated to one real packaging project.

- Desktop ≥ `lg`: section pins for ~200vh; three frames cross-fade/slide: **Concept → Design/dieline → Final product**, with a progress indicator (`01 / 03`) and short caption per frame.
- Tablet/mobile and reduced motion: no pinning — three frames stacked vertically with captions.
- Ends with "Read the case study →".
- Only built if Maria supplies all three image stages for one project; otherwise the section is omitted.

### 9.3 Services page (`/services`, 2026-12-01)

Inner-page header (§6.2): `Services (03)` eyebrow → h1 = the approved services headline (word rise on load) → optional intro → **service index** (three numbered rows linking to the sections below, row-fill hover).
Then **one section per service**, alternating paper / night / paper:
- ≥ `lg`: 5 / 7 split. Left column is sticky under the header: `01 — 01 / 03` eyebrow, title at `h1` size (word rise on scroll), "Start a project" (`/contact?service=<id>`) + "Related work →" when visible work exists.
- Right column: a 16:10 image of real work from that category (decorative, `scroll-settle`) → Maria's full copy verbatim (first paragraph `lead`) → "What's included" list (her items, list-row hover) → up to three related projects (4:5, image zoom on hover, underline draw).
- Below `lg`: stacked, nothing sticky.
After the services: Packaging spotlight (§9.1) and Process (§9.2), each hidden until real content exists → closing CTA band.

### 9.2 Process

**On `/services`, not the homepage (2026-11-26).** Four (or Maria's actual number of) steps in a row: `label` number, `h4` title, one-line description. Thin top border per column. Mobile: vertical list. Static — no animation beyond standard reveal.

---

## 10. Testimonials

**v3 (2026-11-26, owner: "boring, design from scratch"):** a people list beside a black quote card. Black/white only — no accent on avatars, stars, cards or discs (§2.4).

```
───────────────── (hairline)      ┌ night card, radius-lg ───────────────────┐
IN CLIENTS’ WORDS (04)            │ “ (serif glyph)          01 / 04  (←)(→) │
                                  │ ━━━━━━ ────── ────── ──────  (progress)  │
┌────────────────────────────┐    │                                          │
│(CN) Client name 1        → │    │ Exact quote, `h3` size, max 34ch         │
│     Role, Company          │    │                                          │
└────────────────────────────┘    │ ──────────────────────────────────────── │
 (CN) Client name 2 …             │ (CN) Name / Role, Co.     ★★★★★ on Upwork │
 (CN) Client name 3 …             └──────────────────────────────────────────┘
```

- Section `spacing="compact"`. Grid ≥ `lg`: heading + people list 4 cols · card 8 cols. Below `lg`: heading, then the card alone (prev/next inside it).
- **People list = WAI-ARIA tabs** (desktop): `radius-lg` rows, 40px avatar (photo with permission, else initials in a hairline circle), name 600 + role/company; active row filled `fg` with `canvas` text and a visible arrow; inactive `border` → `fg-muted` on hover. Arrows / Home / End move between people. Hidden with one quote.
- **Card:** `night`, padding 24 / 40 / 48px. Top row: an oversized serif-italic “ glyph (decorative, `fg-muted`) left; `01 / 04` counter (`aria-live="polite"`) + 44px prev/next pills right (hover fills `fg`). Under it, **progress segments** — one 2px hairline per quote, filled up to the current one (scaleX, 500ms).
- **Quote:** `h3` size, weight 400, max 34ch, no inline quote marks (the glyph carries them). Caption under a hairline: 48px avatar, name 600, role/company `fg-muted`; rating right.
- **Slides** share one grid cell (height = longest quote, no CLS); inactive `invisible`; change = opacity + 12px rise, 500ms. Without JS the first quote shows.
- **Stars only when sourced:** a `rating` (1–5) copied from a review platform **and** its `ratingSource` ("on Upwork"). A rating without a source blocks publishing. Never estimated.
- **Never** write, paraphrase or "improve" quotes. Exact text only, with permission confirmed.

## 11. Trust elements

- **Client logo marquee** (only real clients with permission): logos monochrome (`ink-500` → `ink` on hover), height 28–36px, gap 64px, 40s linear loop, duplicated track with `aria-hidden` on the duplicate, pause on hover/focus, static wrapped row with reduced motion. Label: "Selected clients" (or Maria's preferred wording).
- **About teaser — "brand-guidelines page" (v2, 2026-11-26):**
  - **No visible label or top hairline** (owner, 2026-11-27) — the `h2` "About me" is `sr-only`. Section uses `spacing="compact"`.
  - Portrait (4:5, cols 1–5) with a **rotating seal badge** overlapping its bottom-right corner: `fg` (black) disc, ring text = Maria's role + the service labels not already in it (verified words only), serif-italic ✦ centre, one turn per 24s, static with reduced motion. Decorative (`aria-hidden`).
  - Her intro, unchanged, split only typographically: the first sentence at `h2` size, the rest as `lead`.
  - **Profile card (`ProfileSpecs`, v2 2026-11-26):** a small bento in one `<dl>` — (1) **Discipline**: `night` tile, `radius-lg`, role in `h4`, a 36px `accent` ✦ disc (turns 90° on hover) and a faint corner ring; (2) **Services**: `surface` + `border` tile, count top-right, verbatim service titles as hairline rows with a 2-digit index (index → `accent-text` + title nudge 4px on hover); (3) full-width `paper-200` tile — **Drawn to** (exact bio excerpt, `profile.drawnTo`) with a decorative specimen: sans/serif-italic "Aa" chip + three overlapping swatches (ink · accent · white) that fan apart on hover. Stacks to one column below `sm`.
  - **Experience timeline (compact):** oldest → newest, evenly spaced (not to scale) — a hairline with a dot per role (current role: `accent` dot with a soft ring + "Now" tag), then dates (`small`, muted), company (`body`, 500) and role (`small`, muted). One row of five on ≥ `lg`; a swipeable snap row below.
  - Experience numbers (years, counts) shown only if verified.
- No fake counters, no star ratings unless sourced.

### 11.1 About page (`/about`, 2026-11-26)

A brand-guidelines document about Maria, in her own words. Numbered sections (`01`–`04` eyebrows) like a guidelines index.

| # | Section | Theme | Content / shown when |
|---|---|---|---|
| — | **Hero** | paper | "About" → h1 = the first sentence of her bio (`about.headline`, `h1` size, one accent) → the rest of that paragraph (`lead`) → Start a project (+ View work if work is visible, + Download CV if supplied). No profile card here (removed 2026-11-27). Right (cols 8–12): **portrait** |
| — | **On branding** | night | Her second paragraph (`about.statement`): first sentence at `display`, the rest at `h3` offset to cols 6–12. **Word ink-in** on scroll. No visible label (screen-reader `h2` only); compact top padding (`--section-y-sm`) |
| 01 | **Drawn to** | paper | Her third paragraph (`h4` → `h3` on `lg`) with the three phrases (`about.drawnTo`) underlined as it scrolls in, then three **specimen cards** (type · colour · detail) |
| — | **Selected work strip** | paper | Drifting row of visible work (same drift + pause button as the hero row); hidden without visible work |
| 02 | **Experience** | night | Sticky title + career span (derived from verified dates) + tools; vertical timeline of every role with verbatim descriptions; **progress line** fills on scroll |
| 03 | **What I do** | paper | Three service rows (number · title at `h3` · first sentence of her description) linking to `/services#<id>` |
| — | In clients’ words, closing CTA | as §10, §12.1 | Only with real testimonials / approved CTA copy |

- **Portrait:** Maria's single portrait (her choice — no further photos) as one "Fig. 01" print — `surface` frame, `radius-lg`, 8px padding, 4:5 image, label caption (`Fig. 01` + her name). Print tilted −2° over a hairline `border` frame tilted +4°; on fine-pointer hover the print straightens and the frame settles to +2° (transform only). Seal badge on the print's corner. Real photo with alt text only in production; a labelled temporary panel in development.
- **Specimens** are decorative drawings in the site's own tokens (sans vs. serif-italic "Aa", palette swatches, a construction grid around ✦) — never images presented as work. The serif here counts as a decorative glyph (§1.1).
- All About copy is an **exact excerpt** of her bio; the loaders fail the build if `about.*` or `profile.drawnTo` drift from it.

---

## 12. CTA design

### 12.1 Final CTA band (every page)

```
data-theme="night"
[label: HAVE A PROJECT IN MIND?]                 [Start a project →]
h1: [CTA headline with one <em>italic</em> word]  hello@… [copy]
MARIA.   ← sign-off wordmark, edge to edge
─────────────────────────────────────────────────────────────────
I CAN HELP WITH          (Logo Design ↗) (Brand Identity ↗) (Packaging ↗)
```

- Compact split layout, **left-aligned**: headline `h1` size (max 72px, `max-w-[18ch]`) in 7 cols; actions right-aligned in 5 cols, bottom-aligned with the headline. Stacks on mobile/tablet.
- **Sign-off wordmark** (2026-11-27, owner request; moved here from the footer) under the headline row: Maria's name + accent "." at `signoff` size (`clamp(5.5rem, 26vw, 24rem)`, line-height 0.85, tracking −0.06em — this element only), clipped at the container, decorative (`aria-hidden`). Hover (fine pointers): the letter rises 14% and turns `accent`, its neighbours rise 6% (500ms); rise skipped with reduced motion. Enters with `reveal`. Shown only when the band is (i.e. once the CTA headline is approved).
- Service shortcut pills under a hairline link to `/contact?service=<id>` (verified service titles only).
- `section-y-sm` top padding; on night the bottom padding is `stack-lg` and the night footer continues directly beneath, separated by a hairline — one closing block. Main CTA uses the `accent` (royal blue) button. Reveal animation (§14).
- Email shown as muted text link with copy-to-clipboard button (toast: "Email copied").

### 12.2 Inline CTAs

- After Selected work: "View all work →" (ghost).
- After Services: "Start a project" (secondary).
- Case study end: Next project + CTA band.
- Never more than **one primary** button visible per viewport.

### 12.3 Contact form (`/contact`)

Fields: Name*, Email*, Company, Service interest (checkbox pills: Logo / Brand Identity / Packaging / Not sure), Budget range (select — only if Maria wants it; ranges from her), Timeline, Message*.
- Labels always visible (no placeholder-as-label). Inputs 48px tall, `radius-sm`, 1.5px `ink-500` border (meets 3:1 non-text contrast), focus ring `ink`.
- Inline validation on blur, error text in `error` + icon + `aria-describedby`.
- Success state replaces form with confirmation message; failure shows retry + email fallback.

**v2 layout (2026-12-01, owner: "make it professional"):** 5 / 7 split on ≥ `lg`, stacked below.
- **Left — night panel** (`radius-lg`, sticky under the header on ≥ `lg`): `Contact` eyebrow, h1 `Start a *project*` at `display` (word rise on load, accent in serif italic), one-line intro at `lead`; at the bottom Maria's verified direct details as hairline rows (label · value · copy button for email / ↗ for links; hover: underline draws, arrow turns 45°).
- **Right — form card** (`surface`, `border`, `radius-lg`, 24 / 40px padding) in three numbered steps — `01 About you` (name, email, company), `02 The project` (service pills with a fixed check-circle indicator, timeline), `03 Tell me more` (message) — then a hairline row with the privacy note and the primary "Send enquiry →" button.
- **Inputs (supersede the boxed spec above):** underlined — no box, 1.5px `border-strong` rule (≥ 3:1), 48px tall, text at `lead`; hover darkens the rule, focus thickens it to 3px `fg`; errors turn it `error`. The message keeps a framed `radius-md` box. Required marks in accent text.

---

## 13. Footer

`data-theme="night"`, **compact and conventional** (owner request, 2026-11-26; height kept the same on 2026-11-27 — refinements happen inside it, no extra rows).

**v2 (2026-11-27, owner: "more fancy & eye-catching, add hover effects"):** the layout below stays, plus:
- The **sign-off wordmark** first sat under the legal bar; it now lives in the CTA band (§12.1).
- **Link columns** (Explore / Services / Elsewhere): on hover an `accent-text` arrow slides in from the left (opacity + 8px), the label nudges 20px right, and the column's other links dim to 45% opacity (fine pointers). External ↗ still turns → in `accent-text`.
- **Back to top:** 36px outline disc beside the label — fills `accent` on hover while the ↑ exits through the top and a second ↑ enters from below (500ms).

```
(M) Maria.                          EXPLORE      SERVICES                ELSEWHERE
[Short line — Maria's own words]    Work         Logo Design             Behance ↗
[email] (copy)          ← lead      Services     Brand Identity Design   Instagram ↗
(● availability)  14:05 · City      About        Packaging Design        LinkedIn ↗
                                    Contact
─────────────────────────────────────────────────────────────────────────────────
© [year] [name] · Brand Identity Designer                  Privacy   Back to top ↑
```

- Columns: brand 5 · Explore 2 (from col 7) · Services 2 · Elsewhere 2 on ≥ `lg`; brand full width then 2-up columns below.
- Brand column: email at `lead` with copy button; one status line — availability pill (32px, `accent` dot with soft ring, static) and local time (client clock from `contact.timezone`, `--:--` before mount) · location. Each item only when verified.
- All links `small` size with the drawn underline; hairline on top (separates it from a night CTA band) and above the legal bar.
- Social links: text labels with a ↗ arrow that turns → in `accent-text` on hover; external links `rel="noopener noreferrer"` with "(opens in a new tab)".

---

## 14. Motion & interaction guidelines

### 14.1 Tokens

| Token | Value |
|---|---|
| `ease-out` (default) | `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-quint — as used on the reference) |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `dur-fast` | 150ms (colour, opacity on small UI) |
| `dur-base` | 300ms (hover, nav, chips) |
| `dur-slow` | 500ms (reveals, button text-roll 400ms) |
| `dur-media` | 700ms (image scale) |
| `stagger` | 40–60ms |

### 14.2 Patterns (the complete allowed list)

1. **Section reveal:** elements fade + rise 24px as they enter the viewport. Implemented with CSS scroll-driven animations (`.reveal` → `animation-timeline: view()`, range `entry 0–60%`): zero JavaScript, fully visible where unsupported or with reduced motion. **Hero entrance** is time-based instead: 24px rise + fade, 700ms, 80ms stagger. Line-by-line masked headline reveals are not used yet.
2. **Button text-roll** (§5.3).
3. **Nav underline draw** (§4).
4. **Header hide/reveal** (§4).
5. **Image hover scale** (§7).
6. **Custom "View" cursor** on project cards (§8.3).
7. **Hero image drift** (§6.1 — vertical columns on desktop, horizontal row below `lg`, with a pause button) and **logo marquee** (§11).
   - Also allowed: **testimonial quote fade** (500ms opacity, §10), **seal badge rotation** (24s, §11), **wordmark seal tilt** (−12°, §4), **nav gliding highlight** (§4 — the one place `width` transitions, on a small absolutely-positioned pill that affects no surrounding layout).
   - Also allowed: **disclosure fade** — opened `<details>` content fades + rises 12px (400ms), ＋ icon rotates 45°; **service cards** — sibling dim (opacity), pill straighten (rotate, 40ms stagger), tile scale 1.04, arrow disc turn (§9).
   - About page (§11.1), all transform/opacity (underline: `background-size`), all CSS-only and static with reduced motion / without support:
     - **Photo stack deal-in** (hero entrance timing, back cards first, portrait last) and **spread** on hover (fine pointers; cards fan out by a few % and degrees, 700ms).
     - **Word ink-in** (`ink-in`): words of the On-branding statement go from 16% to full opacity as it scrolls through the viewport (scroll-linked; text is never hidden).
     - **Scroll-drawn underline** (`underline-scroll`) on the three Drawn-to phrases, staggered.
     - **Timeline progress line** (`progress-fill-y`): accent line scales Y from the top while the experience list passes the viewport centre.
     - **Specimen hovers:** "Aa" cross-fades sans → serif italic; swatches fan apart; grid circle scales and ✦ turns 90° (500–700ms). **Service-row hover:** title nudge 8px, arrow turns 45°.
   - Also allowed: **footer hovers** (§13 v2) — sign-off letter wave (translate + colour, 500ms), link-column arrow slide-in + sibling dim, back-to-top arrow swap in an accent disc.
   - Also allowed: **testimonial change** — slide opacity + 12px rise (500ms), progress segment fill (scaleX, 500ms), people-tab arrow slide-in (§10).
8. **Packaging spotlight pin** (§9.1) — the only scroll-pinned section on the site.
9. **Page transitions:** 300ms fade (+ 8px rise on enter). No full-screen wipes.
11. **Heading word rise** (`RevealWords`, 2026-12-01 — owner request): each word of a heading rises out of its own mask. Section headings: scroll-linked (`words-root` / `word-rise`, CSS view timeline, words staggered across the heading's entry). Page titles (h1): time-based on load (`word-enter`, 700ms, 50ms stagger, after an 80ms delay). Transform only; the mask clips only while motion is allowed; text is complete without support / JS / with reduced motion.
12. **Image settle on scroll** (`scroll-settle`): large feature images ease from scale 1.1 → 1 as they enter (inside an overflow-hidden frame). Images only — never text.
13. **Reading progress hairline** (`scroll-progress`): 2px accent line at the very top of the viewport, scaleX with page scroll. Decorative, `aria-hidden`; hidden where unsupported and with reduced motion. One of the small accent marks allowed by §2.4.
14. **Row-fill hover** (`row-fill`): an `fg` panel wipes up behind an index row (scaleY, 500ms) and its text inverts; arrow turns, title nudges 8px. Fine pointers; keyboard focus shows the same state. **List-row hover** on "What's included": item nudges 8px, number turns accent text, a hairline draws under the row (scaleX).
10. **Smooth scrolling (Lenis):** optional, light (`lerp ≈ 0.1`); must not break anchor links, focus, or native scrolling on touch. Disabled with reduced motion.

Anything not on this list needs to be added here first, with a reason.

### 14.3 Rules

- Animate only `transform` and `opacity` (plus `background-size` for underlines). Never animate layout properties.
- Every animation must finish ≤ 700ms (loops and scroll-linked reveals excepted). No bouncing/elastic easing.
- Content must be visible and usable if JS fails — reveals start from visible state server-side or use `@media (scripting: enabled)` / a JS class gate.
- No parallax on text. No scroll-jacking beyond the single spotlight pin. No autoplaying sound.
- Motion must never delay access to content or CTAs.

---

## 15. Responsive behaviour

Mobile-first. Design at **375px**, then enhance at `md` 768 / `lg` 1024 / `xl` 1280 / `2xl` 1650. Test at 320, 375, 390, 768, 1024, 1280, 1440, 1920.

| Section | Mobile (< 768) | Tablet (768–1023) | Desktop (≥ 1024) |
|---|---|---|---|
| Header | Wordmark + compact CTA + menu button | Same as mobile | Full nav + CTA |
| Hero | Inset night panel; headline 40px, stacked full-width buttons, drifting image row | Same, inline buttons, taller row | Split: text left, 2 (`lg`) / 3 (`xl`) drifting columns right |
| Logos | 2-row static grid or slow marquee | Marquee | Marquee |
| Selected work | Cover, then 2 details side by side | Same | Cover 8 cols + 2 stacked details 4 cols |
| Services | Snap row of cards (85%) | Snap row (60%) | 3 cards in a row + hover focus |
| Packaging spotlight *(case study / services page)* | 3 stacked frames | 3 stacked frames | Pinned 3-frame sequence |
| Process *(services page)* | Vertical list | 2 × 2 | 4 columns |
| Testimonials | Stacked: label, quote, controls | Stacked | Label 4 cols / quote 8 cols |
| About teaser | Portrait above text | Side by side, 5/7 | Side by side, 5 / 6 (offset) |
| CTA band | Headline 36px, stacked actions | Stacked | Headline up to 72px, split 7 / 5 |
| Footer | Stacked | 2 columns | 4 columns |

- No horizontal page scroll at any width (only intentional scroll containers).
- Touch targets ≥ 44px; hover-only effects must have no essential information.
- Use `(hover: hover) and (pointer: fine)` to gate hover/cursor effects.
- Use `dvh`/`svh` for any viewport-height sizing on mobile.

---

## 16. Accessibility & reduced motion

**Target: WCAG 2.2 AA.**

- Semantic landmarks: `header`, `nav`, `main#content`, `footer`; one `h1` per page; no skipped heading levels.
- Contrast per §2.2 — never place body text on images.
- Visible focus on every interactive element (`:focus-visible`, never `outline: none` without replacement).
- All functionality keyboard-operable: menus, carousel, filters, cursor-enhanced cards, spotlight.
- Meaningful `alt` text for every portfolio image, describing the work (supplied/approved per image); decorative images `alt=""`.
- Carousels/marquees: pause control or pause on hover/focus; nothing moves for more than 5s without a way to stop it (WCAG 2.2.2).
- Forms: visible labels, `autocomplete` attributes, error messages linked with `aria-describedby`, success/failure announced via live region.
- Links that open new tabs indicate it (icon + visually hidden text).
- Respect `prefers-reduced-motion: reduce`:
  - Disable: hero drift, marquee motion, Lenis, custom cursor, spotlight pinning, parallax, page-transition movement, line-by-line reveals.
  - Keep: instant state changes and ≤ 150ms opacity fades.
- Respect `prefers-reduced-data` / `Save-Data` for video (show poster only).
- Language set on `<html lang="en">` (adjust if Maria's site is multilingual).

---

## 17. Homepage section order (canonical)

Six sections — short, image-led, one primary action. (v1 had nine; revised 2026-11-26. Restored 2026-11-27 after the v3/v4 experiments were rejected.)

| # | Section | Theme | Shown when |
|---|---|---|---|
| 01 | Hero (inset panel + drifting work) | night | Always (image wall only with visible work) |
| — | Client logo row, directly under the hero | paper | Real logos + permission exist |
| 02 | Selected work — lead-project showcase (+ cards) | paper | ≥ 1 visible featured project |
| 03 | Services (3 numbered rows) | night (paper when Selected work is hidden, so it never touches the night hero) | Always |
| 04 | About + experience | paper | Always |
| 05 | Testimonials (pull-quote slider) | paper | ≥ 1 real, approved testimonial |
| 06 | Closing CTA band → footer (one night block) | night | Approved CTA headline |

Moved off the homepage: Process (→ `/services`), Packaging spotlight (→ packaging case study).
Sections without verified content are **omitted** in production, never filled with invented material. In the **development preview**, temporary `draft("…")` copy and labelled temporary visuals may fill gaps (CLAUDE.md §3.6); they never reach production.

## 18. Do / Don't checklist

**Do**
- Let the work be the colour and the hero.
- Keep one idea and one primary action per section.
- Use real, verified content only; omit what's missing.
- Use semantic tokens; switch themes with `data-theme`.

**Don't**
- Copy any Superside wording, imagery, layout composition 1:1, colours or fonts.
- Add a third typeface, use the serif beyond the headline accent, or add gradients, glass effects or drop-shadow-heavy cards.
- Animate for decoration; add motion not listed in §14.2.
- Use stock imagery, fake logos, fake stats or invented quotes.

---

*Changelog*
- 2026-12-08 — Work cards borderless (team feedback): the key-colour frame flood + image step-back (scale 0.92) on hover is removed from `/work` cards, "Next work" and the homepage "Selected work" spreads; hover is now a slight image zoom (1.04, existing `zoomOnHover`) while the key-colour arrow disc rises (§8.1, §8.4, §8.6).
- 2026-12-01 — Mobile pass (320 / 375 / 768 audited, no horizontal scroll): case study "Next work" becomes a swipe row with the next card peeking below md (§8.5); case-study top bar and gallery count stay on one line on phones; /services drops the duplicated service number and shows related work 3-up at all widths (§9.3); eyebrow + arrow-link headers centre-aligned.
- 2026-12-01 — **Contact page v2** (owner: "make it professional"): night details panel + numbered form card, underlined inputs (§12.3).
- 2026-12-01 — **Work index header v4** (owner: "too simple"): split title + fanned project-card stack with seal, meta row (§8.4).
- 2026-12-01 — Case study hero v4 (owner request): spec-sheet layout with project number, discipline tags and h4 summary (§8.5).
- 2026-12-01 — **Homepage Selected work v3** (owner: "top 2–3 projects, eye-catching"): three featured projects as alternating spreads with key-colour hover; key colours now also allowed there (§8.1, §8.6).
- 2026-12-01 — Owner request: **scroll effects, heading text animation, hover effects, `/services`**. §14.2 adds #11 heading word rise (all section headings, hero/About/Services titles on load), #12 image settle on scroll, #13 reading progress hairline, #14 row-fill + list-row hovers. New §9.3 services page. CSS only, no new dependencies.
- 2026-12-01 — `/about` (owner request): hero photo stack replaced by a single portrait print (Maria uses one photo only); "On branding" loses its visible "01 On branding" label and gets compact top padding; following sections renumbered 01–03 (§11.1).
- 2026-11-27 — **Footer v2** (owner request): edge-to-edge sign-off wordmark with letter-wave hover and a new `signoff` type token (this element only) — then moved from the footer into the CTA band under the headline (§12.1); link-column hovers with sibling dim, back-to-top disc (§13, §14.2).
- 2026-11-27 — **Case study "Next work"** (owner request): three next-project cards replace the single colour panel (§8.5).
- 2026-11-27 — **Work index v3** (owner request): compact light header replaces the night panel + project-name index; cards in a uniform 3 / 2 / 1 grid without stagger; card hover unchanged (§8.4).
- 2026-11-27 — **Work pages v2** (owner: "eye-catching, stop the scroll"): `/work` night header with typographic project index + staggered colour-flood cards (§8.4); case study in the project's key colour with overlapping cover, highlights row, statement brief and next-project panel (§8.5); project key colours introduced (§8.6).
- 2026-11-27 — **Reverted to homepage v2** at the owner's request: v3 (statement, kinetic band, word reveals) and v4 (living brand book) removed from §6.1, §8.1, §14.2 and §17; GSAP + Lenis uninstalled. Earlier changelog lines for v3/v4 are history only.
- 2026-11-27 — **Homepage v4 "Living brand book"** (owner rejected v3 as generic and chose this direction; blue stays minimal; GSAP + ScrollTrigger + Lenis approved): book cover with monogram construction study (§6.1), Contents, numbered chapters with running heads + chapter indicator (§17, §17.1), stacked work spreads (§8.1), held "Point of view", Specimens chapter (type tester, colour plates, detail), colophon. Motion in §14.2 #13; kinetic band (#12) retired.
- 2026-11-27 — **Homepage v3** (owner: page too short): adds "On branding" statement (paper), kinetic type band and "Drawn to" specimens (§17); masked word reveal on hero/section/CTA headlines and kinetic band added to §14.2 (#11, #12). All CSS-only, no new dependencies.
- 2026-11-27 — `/about` hero (owner request): `ProfileSpecs` card removed; photo stack top-aligned with the headline instead of centred on the text column (§11.1). Homepage About: "More about me" link removed.
- 2026-11-26 — **Testimonials v3**: people list (tabs) + black quote card with serif glyph, progress segments and avatar byline (§10). Profile card ✦ disc changed from accent to a hairline disc to follow §2.4 (no accent icon discs).
- 2026-11-27 — About teaser: visible "About me" label + top hairline removed (sr-only h2). The tighter padding / bottom-alignment tried on 2026-11-26 was reverted at the owner's request (§11).
- 2026-11-26 — **Profile card**: the flat 3-column spec sheet on the homepage About and `/about` hero becomes the `ProfileSpecs` bento (§11).
- 2026-11-26 — **Services v4** (owner feedback: too tall, long empty card): rebuilt as three compact cards in one row with tossed "what's included" pills, hover focus, mobile snap row; tabs removed (§9, §14.2, §15).
- 2026-11-26 — Palette tuned to the owner's moodboard: royal blue **`#1E35FF`** (vivid, replaces `#4169E1`), `accent-light` `#8A96FF`; blue allowed on the hero + closing-CTA "Start a project" button only, otherwise small marks (§2, §5.1, §6.1, §12.1). Palette remains locked.
- 2026-11-27 — Footer refined at the same height: email at `lead`, availability pill + local time · location, ↗ social links (§13); `contact.timezone` added.
- 2026-11-26 — Testimonials: card marquee replaced by an editorial pull-quote slider (one quote, prev/next, counter); compact section spacing; label "In clients’ words" (§10, §14.2, §15, §17).
- 2026-11-26 — 🔒 **Final palette locked** (owner): black `#0A0A0A` / white `#FAFAFA` primary, **royal blue `#4169E1`** as a minimal accent (replaces brand green `#0A7758`). Neutrals moved from warm to true greys; contrast table recomputed; blue removed from buttons, active nav, seal badge, avatars, stars and check discs (§2, §4, §5.1, §6.1, §9, §10, §11, §12.1).
- 2026-11-26 — **About page** (§11.1): numbered brand-guidelines layout — statement hero with a 1–3 photo stack + seal, night "On branding" statement with word ink-in, "Drawn to" with scroll-drawn underlines and specimen cards, drifting work strip, night experience timeline with progress line, "What I do" service rows; new motion entries (§14.2).
- 2026-11-26 — **Services v3** (owner feedback: rows too large, not personal enough): numbered service index (tabs) + detail card with glyph/real work, verbatim copy, checklist and per-service CTA; h2-size titles removed (§9); motion entries updated (§14.2).
- 2026-11-26 — **Closing CTA v2** (owner feedback: band too tall, headline too big — "start page of a book"): compact split layout, headline `display-xl` → `h1`, new `section-y-sm` token (64/80/96), service shortcut pills (§3.1, §12.1, §15).
- 2026-11-26 — Owner feedback round 2: **accent → brand green `#0A7758`** (+ `accent-deep`, `accent-light`; paper text on accent; contrast table §2.2); accent colour-block theme removed; testimonials → sourced-star card marquee (§10); experience → compact horizontal timeline (§11); footer → compact four-column footer (§13).
- 2026-11-26 — **Header v3** (owner feedback: the full-width pill read as a long "tray"): wordmark, centred night nav island with gliding highlight + link indices, and CTA now stand apart (§4); motion entry added (§14.2).
- 2026-11-26 — **Brand-studio pass** (owner feedback: footer/nav/About/Testimonials too generic): floating pill header with segmented nav + monogram wordmark placeholder (§4); About as a brand-guidelines page — seal badge, statement intro, spec sheet, experience index (§11); Testimonials on the one accent colour block (§2.4, §10); footer as a sign-off — service marquee, statement email, edge-to-edge wordmark, back to top (§13); new motion entries (§14.2).
- 2026-11-26 — **Homepage v2** (approved plan; Superside-level polish, shorter page): six-section order (§17); inset night hero with drifting image columns + pause control (§6.1); lead-project showcase replaces the 7/5 grid on the homepage (§8.1); services as numbered night rows with `<details>` (§9); About adds verified experience (§11); CTA band flows into the footer, oversized wordmark on (§12.1, §13); **Instrument Serif italic** for the headline accent via `--font-serif` (§1.1 — overlap with the reference noted in §0); `accent` button variant on night (§5.1); CSS scroll-driven reveals, hero entrance, disclosure fade (§14.2); edge masks on drifting imagery (§2.4).
- 2026-11-26 — Positioning updated to Maria's own copy: Brand Identity Designer; pillars Logo / Brand Identity / Packaging.
- 2026-11-25 — v1.0 created from inspection of superside.com (homepage HTML + production CSS tokens: type scale 12px→156px, pill surfaces, container 1216/1608px, margins 16/32px, header 56/78px, breakpoints 768/1024/1280/1650, ease `cubic-bezier(.22,1,.36,1)`, text-roll buttons, cursor-none cards). Palette and type replaced with Maria-specific system.
