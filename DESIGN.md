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
| A single italic accent phrase inside headlines (they use a serif italic) | One word/phrase per headline in **Instrument Sans Italic** — never a second family |
| Imagery is the colour; UI chrome is calm and near-monochrome | Maria's projects carry the colour; the UI stays warm-neutral |
| Pill-shaped buttons (fully rounded), one primary CTA repeated through the page | Pill buttons; one primary action — **"Start a project"** |
| Text-roll hover on buttons (label slides up, duplicate slides in) | Same micro-interaction, subtle |
| Custom "view" cursor over case-study cards (`cursor-none` on large screens) | Same, desktop + fine pointer only |
| Logo marquee, card stacks, case studies as a tabbed/rotating feature | Logo marquee (only with real logos), project grid, packaging spotlight |
| Wide container (1216px → 1608px on very large screens), 16/32px margins | Same system, tuned below |
| Light/dark sections alternate for rhythm | Same — paper sections with one or two dark "night" sections |
| Ease-out-quint motion (`cubic-bezier(.22,1,.36,1)`), 300–500ms | Same easing family and durations |

### What we must NOT take

- ❌ Superside's name, logo, wording, taglines, ™-style phrasing, illustrations, photos or case studies.
- ❌ Their palette identity (deep pine green `#0A211F` + lime `#D8FF85`). Maria gets her own warm palette (§2).
- ❌ Their typefaces (Inter Tight / Inter / Instrument Serif). Maria uses **Instrument Sans only**.
- ❌ Agency-scale patterns that don't fit one person: "20+ services" mega-menus, pricing tiers, "Book a demo", team-size claims, enterprise comparison tables, sign-in/app links.
- ✅ Tone shift: from *"agency at scale"* to *"a senior designer you work with directly."* Personal, confident, warm, uncluttered.

---

## 1. Typography

### 1.1 Family

**Instrument Sans** (Google Fonts, variable: `wght 400–700`, `wdth 75–100`, roman + italic).
Load via `next/font/google` with `display: "swap"`, subsets `latin`, and expose as CSS variable `--font-sans`.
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

- **Italic accent:** max **one** italic word/phrase per headline (`<em>` styled with Instrument Sans italic, optionally in the accent colour on display sizes only). Never italicise whole headlines.
- Headlines ≤ 2–3 lines on desktop. Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
- Body measure: 55–70 characters (`max-w-[62ch]`).
- Never use all-caps for anything longer than a label/eyebrow.
- Numerals in stats: `font-variant-numeric: tabular-nums`.
- No faux bold/italic — the variable font provides both.

---

## 2. Colour palette & tokens

Warm editorial neutrals + one confident accent. **The accent is provisional** — if Maria supplies brand colours, replace `accent` tokens only; everything else stays.

### 2.1 Palette

| Token | Hex | Role |
|---|---|---|
| `paper` | `#F6F3EE` | Default page background |
| `paper-50` | `#FBFAF7` | Raised surfaces (cards, form fields) |
| `paper-200` | `#ECE7DF` | Image placeholders, subtle panels |
| `line` | `#DCD6CB` | Hairlines, borders, dividers (decorative only) |
| `ink` | `#151413` | Primary text, primary button, dark icons |
| `ink-700` | `#3B3935` | Secondary text |
| `ink-500` | `#66625B` | Muted text, meta, captions |
| `night` | `#1C1B19` | Dark section background (spotlight, CTA band, footer) |
| `night-line` | `#34322E` | Borders on dark |
| `accent` | `#E4572E` | Provisional accent (warm vermilion): highlights, italic accent on display type, hover states, focus ring on dark |
| `accent-deep` | `#B8401F` | Accent used as **text on paper** at small sizes |
| `success` | `#2F7D4F` | Form success |
| `error` | `#B42318` | Form errors |

### 2.2 Verified contrast (WCAG 2.2)

| Pair | Ratio | Allowed use |
|---|---|---|
| `ink` on `paper` | 16.6 : 1 | Everything |
| `ink-700` on `paper` | 10.4 : 1 | Everything |
| `ink-500` on `paper` | 5.5 : 1 | Body/meta text (AA) |
| `ink-500` on `paper-200` | 4.9 : 1 | Meta text (AA) |
| `paper` on `night` | 15.6 : 1 | Everything |
| `accent` on `paper` | 3.3 : 1 | **Large text only (≥ 24px)** and non-text UI |
| `accent-deep` on `paper` | 5.0 : 1 | Small accent text/links |
| `ink` on `accent` | 5.0 : 1 | Text on accent backgrounds |
| `accent` on `night` | 4.7 : 1 | Text/links on dark |
| `line` on `paper` | 1.3 : 1 | Decorative only — never the only boundary of an input |

### 2.3 Semantic tokens (implement as CSS variables, mapped into Tailwind `@theme`)

```css
:root {
  --color-bg: var(--paper);          --color-surface: var(--paper-50);
  --color-fg: var(--ink);            --color-fg-muted: var(--ink-500);
  --color-border: var(--line);       --color-accent: var(--accent);
  --color-btn-primary-bg: var(--ink);   --color-btn-primary-fg: var(--paper);
}
[data-theme="night"] {               /* applied per section, not site-wide */
  --color-bg: var(--night);          --color-surface: #252421;
  --color-fg: var(--paper);          --color-fg-muted: #A9A398;
  --color-border: var(--night-line);
  --color-btn-primary-bg: var(--paper); --color-btn-primary-fg: var(--ink);
}
```

Sections switch theme with `data-theme="night"`; components only ever use semantic tokens, so they work in both.
No site-wide dark mode toggle in v1 (the portfolio is art-directed); respect this decision unless approved otherwise.

### 2.4 Colour rules

- UI stays neutral; **Maria's work provides the colour.**
- Accent appears at most ~5% of any viewport: italic accent word, small markers, hover underline, active filter.
- No gradients on UI. No coloured shadows. No glassmorphism.

---

## 3. Spacing, grid & layout

### 3.1 Spacing scale

Base unit **4px**. Allowed steps: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 200`.

| Token | Mobile | Tablet | Desktop | Use |
|---|---|---|---|---|
| `section-y` | 80px | 112px | 160px | Vertical padding of standard sections |
| `section-y-lg` | 96px | 144px | 200px | Hero / CTA band / spotlight |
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

**Structure (desktop):** `[Wordmark]` ··· `Work` `Services` `About` ··· `[Start a project →]` (primary pill).
**Structure (mobile):** `[Wordmark]` ··· `[Start a project]` (compact pill) `[☰]`.

- Position: `sticky top-0`, height per §3.2, background `paper` at 85% opacity + `backdrop-blur(12px)` **only after scroll > 8px**; transparent at top (with 1px `line` border appearing on scroll).
- **Hide on scroll down, reveal on scroll up** (translateY, 300ms, ease-out-quint). Never hide while the mobile menu is open or when focus is inside the header.
- Nav links: `label`-adjacent style — 15px, weight 500, `ink`; hover = underline drawn left→right (1px, accent) via `background-size` transition (as on reference: `bg-size-[0_1px]` → `100%_1px`).
- Active page: underline persistent + `aria-current="page"`.
- **Mobile menu:** full-screen `night` overlay; links at `h1` size, stagger-in 40ms each; email + socials at bottom; close button top-right; focus trap; `Esc` closes; body scroll locked.
- Wordmark: Maria's logo SVG if supplied — otherwise her name set in Instrument Sans 500, `-0.02em` (placeholder until confirmed).
- Skip link: "Skip to content" as first focusable element.

---

## 5. Buttons & links

### 5.1 Variants

| Variant | Style | Use |
|---|---|---|
| `primary` | `ink` bg, `paper` text, pill, 600 weight | "Start a project" — one per viewport ideally |
| `secondary` | transparent, 1.5px `ink` border, `ink` text, pill | "View work", "Explore services" |
| `ghost/link` | text + arrow `→`, underline on hover | "View all work →", "Read case study →" |
| `on-night` | primary/secondary with inverted tokens via `data-theme` | Dark sections |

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
- Focus-visible: 2px outline `ink` (on paper) / `accent` (on night), 3px offset, pill radius.
- Disabled: 40% opacity, no hover motion, `aria-disabled`.

---

## 6. Hero

### 6.1 Layout (homepage)

```
┌───────────────────────────────────────────────────────────────┐
│ label: CREATIVE · GRAPHIC · PACKAGING DESIGNER                │
│                                                               │
│ [Positioning headline — display-xl, 2–3 lines,                │
│  one <em>italic accent</em> phrase]                           │
│                                                               │
│ [One-sentence value statement — lead, max 52ch]               │
│ [Start a project →]  (View work)                              │
│                                                               │
│ ┌──────┐ ┌──────────┐ ┌──────┐ ┌──────────┐ ┌──────┐          │
│ │ img  │ │ img/video│ │ img  │ │ pack shot│ │ img  │  →drift  │
│ └──────┘ └──────────┘ └──────┘ └──────────┘ └──────┘          │
└───────────────────────────────────────────────────────────────┘
```

- Text block left-aligned on the 12-col grid, spanning cols 1–10. Generous top padding (`section-y-lg` minus header).
- **Image strip** (Superside's hero collage, scaled for one person): 5–7 real project images, mixed aspect ratios (4:5, 1:1, 3:2), equal height (`clamp(220px, 32vw, 460px)`), `radius-md`, 16–24px gaps. Full-bleed (breaks container).
- Strip motion: slow continuous horizontal drift (60s loop, CSS `transform`), pauses on hover and on focus; **static** with `prefers-reduced-motion`. Each image links to its case study.
- On mobile: strip becomes a native horizontal scroll (`scroll-snap-type: x mandatory`), no auto-drift.
- Above-the-fold images use `priority` / `fetchpriority="high"` for the first two only.
- The headline must be readable without images (no text over images in the hero).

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

### 8.1 Homepage "Selected work" — editorial asymmetric grid

```
desktop (12 cols)
┌────────────────────────── 7 ─┐ ┌──────────── 5 ─┐
│        Project A (16:10)     │ │ Project B (4:5) │
└──────────────────────────────┘ │                 │
 Client — Project · CATEGORY     └─────────────────┘
┌──────────── 5 ─┐ ┌────────────────────────── 7 ─┐
│ Project C (4:5) │ │        Project D (16:10)     │
└─────────────────┘ └──────────────────────────────┘
```

- 4–6 featured projects; rows alternate 7/5 → 5/7. Vertical offset of the narrow card (`mt-24`) for rhythm on ≥ `lg`.
- Tablet: 2 equal columns. Mobile: single column, all `4:5` or `1:1`.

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

- Filter chips (pills): `All · Logo · Brand Identity · Packaging` (only categories with projects are shown) — `aria-pressed`, filtered via URL search param (`?category=packaging`) so filters are shareable.
- Uniform grid: 3 cols desktop / 2 tablet / 1 mobile, `4:5` images, 32px gap.
- Layout animation on filter change (opacity/translate, 300ms); instant with reduced motion.

### 8.5 Case study template (`/work/[slug]`)

1. Eyebrow (category) → `h1` project name → `lead` one-line summary
2. Full-bleed cover image
3. Facts row (4 cols → 2 → 1): Client · Year · Services · Deliverables — show only fields that exist
4. Text blocks: Brief / Approach / Outcome (max 62ch, 2-col on desktop: label left `label`, text right)
5. Gallery: alternating full-width, 2-up, and 3-up rows; process imagery (sketches, dielines) welcome
6. Results/feedback — **only if verified**; otherwise section omitted
7. Related testimonial (if one exists for this client)
8. Next project (large card, full-width) → CTA band

---

## 9. Services section

Adapted from Superside's services area + Dzinr's clear service system — scaled down to three pillars that match Maria's positioning.

```
label: SERVICES
h2: [Section headline — to be written/approved]

┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ 01               │ │ 02               │ │ 03               │
│ Logo Design      │ │ Brand Identity   │ │ Packaging Design │
│ [description]    │ │ [description]    │ │ [description]    │
│ — [sub-service]  │ │ — [sub-service]  │ │ — [sub-service]  │
│ — [sub-service]  │ │ — [sub-service]  │ │ — [sub-service]  │
│ [Related work →] │ │ [Related work →] │ │ [Related work →] │
└──────────────────┘ └──────────────────┘ └──────────────────┘
```

- Cards: `surface` bg, `radius-lg`, 1px `border`, padding 32px (desktop) / 24px (mobile), equal height.
- Number in `label` style; title `h3`; sub-services as a list with hairline separators.
- Hover (desktop): border → `ink`, a small thumbnail from that category fades/rises in at the card's top-right (only if a real image exists).
- Mobile: stacked cards (not an accordion on the homepage — content must remain visible; accordion only on `/services` detail lists if long).
- Sub-services must come from Maria's confirmed list — until then render placeholders in dev only.

### 9.1 Packaging spotlight (signature section)

Dark (`data-theme="night"`) section dedicated to one real packaging project.

- Desktop ≥ `lg`: section pins for ~200vh; three frames cross-fade/slide: **Concept → Design/dieline → Final product**, with a progress indicator (`01 / 03`) and short caption per frame.
- Tablet/mobile and reduced motion: no pinning — three frames stacked vertically with captions.
- Ends with "Read the case study →".
- Only built if Maria supplies all three image stages for one project; otherwise the section is omitted.

### 9.2 Process

Four (or Maria's actual number of) steps in a row: `label` number, `h4` title, one-line description. Thin top border per column. Mobile: vertical list. Static — no animation beyond standard reveal.

---

## 10. Testimonials

Superside uses customer-story cards; for one designer, a single, large, calm quote works better.

```
label: KIND WORDS
“[Real quote — quote style, max ~40 words shown]”

(avatar 48px)  [Name]
               [Role], [Company]              (←)  02 / 05  (→)
```

- One quote visible at a time; manual prev/next buttons (`aria-label`s), counter, swipe on touch. **No autoplay.**
- Live region: `aria-live="polite"` on the quote container.
- Transition: cross-fade + 12px rise, 400ms; instant with reduced motion.
- If only 1–2 testimonials exist → static layout (no carousel controls); if 3+ on desktop, optional 2-up grid instead.
- Avatar optional (only with permission). Company logo optional.
- **Never** write, paraphrase or "improve" quotes. Exact text only, with permission confirmed.

---

## 11. Trust elements

- **Client logo marquee** (only real clients with permission): logos monochrome (`ink-500` → `ink` on hover), height 28–36px, gap 64px, 40s linear loop, duplicated track with `aria-hidden` on the duplicate, pause on hover/focus, static wrapped row with reduced motion. Label: "Selected clients" (or Maria's preferred wording).
- **About teaser:** portrait (4:5, `radius-md`) + short intro + link. Experience numbers shown only if verified.
- No fake counters, no star ratings unless sourced.

---

## 12. CTA design

### 12.1 Final CTA band (every page)

```
data-theme="night" (or accent variant)
label: HAVE A PROJECT IN MIND?
display-xl: [CTA headline with one <em>italic</em> word]
[Start a project →]   [hello@… email as link]
```

- Centered or left-aligned (pick one site-wide: **left-aligned** to match hero).
- `section-y-lg` padding. Headline reveal animation (§14).
- Email shown as text link with copy-to-clipboard button (toast: "Email copied").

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

---

## 13. Footer

`data-theme="night"`.

```
[Wordmark]                         Work · Services · About · Contact
[Short line — Maria's own words]   [LinkedIn] [Behance] [Instagram]…
[email]  [location/availability]
─────────────────────────────────────────────────────────────────
© [year] [Maria's legal/trading name]          Privacy
```

- 4-col desktop → 2-col tablet → stacked mobile.
- Social links: text labels (not icon-only) or icons with `aria-label`; open in same tab unless external, then `rel="noopener noreferrer"`.
- Optional oversized wordmark row (display-xl, `night-line` colour) — decorative, `aria-hidden`.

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

1. **Section reveal:** elements fade + rise 24px once when 15% in view. Headlines reveal line-by-line (masked `translateY(100%)` → 0), stagger 60ms.
2. **Button text-roll** (§5.3).
3. **Nav underline draw** (§4).
4. **Header hide/reveal** (§4).
5. **Image hover scale** (§7).
6. **Custom "View" cursor** on project cards (§8.3).
7. **Hero image drift** (§6.1) and **logo marquee** (§11).
8. **Packaging spotlight pin** (§9.1) — the only scroll-pinned section on the site.
9. **Page transitions:** 300ms fade (+ 8px rise on enter). No full-screen wipes.
10. **Smooth scrolling (Lenis):** optional, light (`lerp ≈ 0.1`); must not break anchor links, focus, or native scrolling on touch. Disabled with reduced motion.

Anything not on this list needs to be added here first, with a reason.

### 14.3 Rules

- Animate only `transform` and `opacity` (plus `background-size` for underlines). Never animate layout properties.
- Every animation must finish ≤ 700ms (loops excepted). No bouncing/elastic easing.
- Content must be visible and usable if JS fails — reveals start from visible state server-side or use `@media (scripting: enabled)` / a JS class gate.
- No parallax on text. No scroll-jacking beyond the single spotlight pin. No autoplaying sound.
- Motion must never delay access to content or CTAs.

---

## 15. Responsive behaviour

Mobile-first. Design at **375px**, then enhance at `md` 768 / `lg` 1024 / `xl` 1280 / `2xl` 1650. Test at 320, 375, 390, 768, 1024, 1280, 1440, 1920.

| Section | Mobile (< 768) | Tablet (768–1023) | Desktop (≥ 1024) |
|---|---|---|---|
| Header | Wordmark + compact CTA + menu button | Same as mobile | Full nav + CTA |
| Hero | Headline 48px, stacked buttons (full-width), swipeable image row | Headline ~72px, inline buttons | Headline up to 128px, drifting strip |
| Logos | 2-row static grid or slow marquee | Marquee | Marquee |
| Selected work | 1 column | 2 equal columns | Asymmetric 7/5 grid with offsets |
| Services | Stacked cards | 1 column wide cards or 2+1 | 3 columns |
| Packaging spotlight | 3 stacked frames | 3 stacked frames | Pinned 3-frame sequence |
| Process | Vertical list | 2 × 2 | 4 columns |
| Testimonials | Quote 26px, swipe | Quote ~34px | Quote 44px, controls right |
| About teaser | Portrait above text | Side by side | Side by side, 5/7 |
| CTA band | Headline 48px, stacked actions | — | Headline up to 128px |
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

| # | Section | Theme | Shown when |
|---|---|---|---|
| 01 | Hero + image strip | paper | Always |
| 02 | Client logo marquee | paper | Real logos + permission exist |
| 03 | Selected work (4–6) | paper | Always (min. 3 projects) |
| 04 | Services (3 pillars) | paper | Always |
| 05 | Packaging spotlight | night | Full 3-stage assets for one packaging project exist |
| 06 | Process | paper | Maria confirms her process |
| 07 | Testimonials | paper (surface) | ≥ 1 real, approved testimonial |
| 08 | About teaser | paper | Always |
| 09 | CTA band | night | Always |
| — | Footer | night | Always |

Sections without verified content are **omitted**, never filled with invented material.

---

## 18. Do / Don't checklist

**Do**
- Let the work be the colour and the hero.
- Keep one idea and one primary action per section.
- Use real, verified content only; omit what's missing.
- Use semantic tokens; switch themes with `data-theme`.

**Don't**
- Copy any Superside wording, imagery, layout composition 1:1, colours or fonts.
- Add a second typeface, gradients, glass effects or drop-shadow-heavy cards.
- Animate for decoration; add motion not listed in §14.2.
- Use stock imagery, fake logos, fake stats or invented quotes.

---

*Changelog*
- 2026-11-26 — Positioning updated to Maria's own copy: Brand Identity Designer; pillars Logo / Brand Identity / Packaging.
- 2026-11-25 — v1.0 created from inspection of superside.com (homepage HTML + production CSS tokens: type scale 12px→156px, pill surfaces, container 1216/1608px, margins 16/32px, header 56/78px, breakpoints 768/1024/1280/1650, ease `cubic-bezier(.22,1,.36,1)`, text-roll buttons, cursor-none cards). Palette and type replaced with Maria-specific system.
