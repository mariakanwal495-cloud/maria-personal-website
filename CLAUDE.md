# CLAUDE.md — Maria's Portfolio Website

Permanent instructions for any AI agent or developer working in this project. Read fully before making changes.

---

## 1. Project

**Who:** Maria — **Brand Identity Designer.** Services: **Logo Design · Brand Identity Design · Packaging Design** (from Maria's own website copy; confirmed 2026-11-26, replacing the original brief's "Creative · Graphic · Packaging Designer").
**What:** A premium, portfolio-led personal website.
**Primary goal:** attract potential clients and convert them into **enquiries** (contact form submissions, emails, booking calls).
**Secondary goals:** demonstrate craft through case studies, build trust through real testimonials and experience.

Every page and section must answer: *does this help a potential client trust Maria and get in touch?* If not, it doesn't ship.

**Primary CTA everywhere:** "Start a project" → `/contact`. Secondary: "View work" → `/work`.

---

## 2. Source of truth

| Topic | File |
|---|---|
| All visual decisions (type, colour, spacing, components, motion, responsive, a11y) | **[DESIGN.md](DESIGN.md)** — mandatory |
| Project rules, stack, content policy, architecture | this file |
| Maria's verified content | `content/` (once created) |

- **DESIGN.md must be followed for all visual decisions.** Do not introduce colours, font sizes, spacing values, radii, easings or animations that aren't defined there.
- If something new is genuinely needed, **update DESIGN.md first** (with a changelog line), then implement.
- If DESIGN.md and this file ever conflict: this file wins on process/content rules; DESIGN.md wins on visuals. Flag the conflict to the user.

Design reference: https://www.superside.com/ — used for **principles only** (scale, restraint, rhythm, motion quality). Never copy Superside's branding, copy, imagery, colours, fonts or identity.

---

## 3. Content policy — non-negotiable

1. **Only use verified information provided for Maria** (by the user or in `content/`).
2. **Never invent** clients, client logos, testimonials, quotes, names, job titles, companies, years of experience, project results, metrics, awards, press mentions, prices, or biographical details.
3. Never paraphrase or "polish" testimonials. Quote exactly, with permission confirmed.
4. **Missing content → placeholder**, using this exact convention:
   - In content files: use the `todo()` helper — `title: todo("project name")` → `"TODO(content): project name"`. Hand-written variants (`"TODO: …"`, `"TBC"`, lorem ipsum) are rejected by validation.
   - In UI: the `<Placeholder>` component, which renders a clearly-marked dashed box/label **in development only**.
   - In production builds, a section whose required content is missing is **omitted** (not rendered with placeholder text). See DESIGN.md §17.
5. Images: real project images only. No stock photos, AI-generated "work", or fake mockups presented as client work. Missing images → `paper-200` placeholder block with label (dev only), or — where a layout must be judged with a filled slot — a `<TempVisual>`: a clearly labelled "Temporary" panel (never a fake photo) that renders nothing in production.
6. Draft marketing copy (headlines, value statements, CTA lines, service intros) may be written only when the user asks, and must contain **no factual claims**. In content files it is written with `draft("…")` → `"DRAFT(copy): …"`:
   - development preview: shown as plain text; `/styleguide/content` lists every draft (the floating "Dev preview" badge was removed 2026-12-01 at the owner's request);
   - production: resolved to a TODO in the loaders → the element is omitted (never shipped).
   Every draft must be replaced with Maria's approved wording before launch. Testimonials, clients, results and biography can never be drafts.
7. Before finishing any task, check the outstanding placeholders (dev page `/styleguide/content`, or grep for `todo(`) and report them to the user.
8. Entries are only shown in production when `status: "published"` AND their publish checks pass (permissions confirmed, required fields real). See `lib/content/publish.ts`.

---

## 4. Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16.4** (App Router, Cache Components + Partial Prefetching on) | Server Components by default. Read `node_modules/next/dist/docs/` before using unfamiliar APIs (see AGENTS.md). Route-reading client hooks (`usePathname`…) go in a small leaf inside `<Suspense>`; current-time reads must be cached (`"use cache"`) or deferred |
| Language | **TypeScript** (`strict: true`) | No `any` without a comment explaining why |
| Styling | **Tailwind CSS v4** | Tokens from DESIGN.md defined in `@theme` in `app/globals.css` |
| Font | **Instrument Sans** via `next/font/google` (+ **Instrument Serif italic** for the headline accent only) | Main font: variable, roman + italic. Accent face via `--font-serif` (DESIGN.md §1.1; approved 2026-11-26, swappable in one line) |
| Images | `next/image` | AVIF/WebP, `sizes` always set, blur placeholders |
| Content | Typed TS files in `content/`, validated with zod | Structured fields (not MDX) so the case-study layout stays consistent; a later move to a CMS (e.g. Sanity) only replaces the loaders |
| Forms | Next.js Server Action + email provider (e.g. Resend) | Provider chosen with user approval; keys in env vars only |
| Validation | `zod` (form + content schemas) | |
| Motion | CSS first; `motion` (Framer Motion) for component/page transitions; GSAP + ScrollTrigger **only** for the packaging spotlight pin; Lenis optional | Add each library only when the feature that needs it is built |
| Lint/format | ESLint (Next config) + Prettier (+ Tailwind class sorting plugin) | |

### Dependency rules
- **Avoid unnecessary dependencies.** Before adding a package, check whether CSS, the platform, or an existing dependency covers it. State the reason when adding one.
- **Do not install packages without the user's approval** during the foundation phase; after setup, keep additions minimal and mention each one in your summary.
- No UI kits (MUI, Chakra, etc.), no icon fonts, no jQuery, no carousel libraries (the testimonial slider is ~50 lines).
- Icons: inline SVG components (or `lucide-react` if approved) — tree-shaken, `aria-hidden` when decorative.

---

## 5. Project structure

```
app/
  layout.tsx              # <html>, font, header, footer, skip link, metadata defaults
  page.tsx                # Homepage — composes sections in DESIGN.md §17 order
  work/page.tsx           # Work index with filters (?category=)
  work/[slug]/page.tsx    # Case study template (generateStaticParams)
  services/page.tsx
  about/page.tsx
  contact/page.tsx        # + actions.ts (server action)
  privacy/page.tsx
  not-found.tsx
  sitemap.ts  robots.ts  opengraph-image.tsx
  globals.css             # Tailwind import + @theme tokens + base styles
components/
  ui/                     # Primitives: Button, Link, Container, Section, Heading, Text,
                          #   Eyebrow, Tag, Chip, Placeholder, VisuallyHidden, Icon
  layout/                 # Header (floating pill), MobileMenu, Footer (sign-off), Wordmark,
                          #   SkipLink, PageTransition
  sections/               # Homepage: Hero, LogoMarquee, FeaturedWork, Services, AboutTeaser,
                          #   Testimonials, CtaBand, SectionHeader
                          #   (+ PackagingSpotlight, Process — for case study / services pages)
  work/                   # ProjectCard, ProjectGrid, WorkFilters, CaseStudyHero,
                          #   FactsRow, Gallery, NextProjects
  about/                  # /about sections: AboutHero, Portrait, Manifesto, DrawnTo, Specimens,
                          #   WorkStrip, ExperienceTimeline, ServiceIndex (DESIGN.md §11.1)
  motion/                 # ViewCursor, DriftPauseButton, InkInWords, RevealWords (heading word rise)
                          # Section reveals are the CSS `reveal` utility (no component)
  services/               # /services: ServicesHero (title + service index), ServiceDetail (DESIGN.md §9.3)
  forms/                  # ContactForm, Field, CheckboxPills
content/
  site.ts                 # Site info: name, positioning, contact, hero/CTA copy, profile, nav
  projects/
    index.ts              # Registry — import every project file here
    <slug>.ts             # One file per project (copy _template.ts)
    _template.ts          # Documented template (not loaded)
    placeholders.ts       # Draft placeholder projects (dev only) — delete as real ones arrive
  testimonials.ts         # Exact quotes + permission
  services.ts             # 3 pillars, process steps, pricing stance
  experience.ts           # Roles, education, recognition, tools
  clients.ts              # Logos + permission
lib/
  content/
    index.ts              # Public API — components import from "@/lib/content" only
    schema.ts             # zod schemas + Input/Output types (shape validation)
    publish.ts            # Publishability rules (what may appear in production)
    loaders.ts            # getSite, getProjects, getFeaturedProjects, getProject, getTestimonials…
    format.ts             # splitAccent, clientLabel, formatDateRange…
    todo.ts               # todo(), isTodo, verified, verifiedList, showDrafts
    validate.ts           # parse helpers + ContentError (fails the build on bad content)
    report.ts             # Content status report for /styleguide/content
  seo.ts                  # Metadata helpers, JSON-LD builders (Phase 8)
  utils.ts                # cn(), formatters
  hooks/                  # usePrefersReducedMotion, useMediaQuery, useScrollDirection
public/
  images/projects/<slug>/ # Source images (named descriptively)
  images/clients/         # SVG logos
```

---

## 6. Component architecture

- **Server Components by default.** Add `"use client"` only for interactivity (menu, filters, carousel, cursor, form, motion wrappers) and keep those components small — pass server-rendered children into them.
- **Composition over configuration.** Sections are assembled from `ui/` primitives; no section re-implements a button, heading or container.
- **Primitives own the design tokens.** Only `ui/` components contain raw typographic/spacing decisions; sections use props/variants (`<Heading level="h2" size="display">`, `<Button variant="primary" size="lg">`).
- Variants via a small helper (`cva`-style map or plain object) — no ad-hoc class strings duplicated across files.
- **Data in, UI out.** Sections receive typed data via the loaders in `@/lib/content`; never import from `content/` in components, and no hard-coded copy inside components (except UI micro-copy like "View all work").
- Content files import only `@/lib/content/schema` (types) and `@/lib/content/todo` — never `@/lib/content` (import cycle).
- Client components must not import `@/lib/content` loaders (that would ship all content to the browser); pass data down as props.
- Headlines in content use one `*accent*` phrase; render them with `<AccentText text={…} />`.
- `CONTENT_SHOW_DRAFTS=false npm run dev` previews exactly what production will show.
- Every section component handles its **empty state** by returning `null` in production (and `<Placeholder>` in development).
- Theme switching via `data-theme="night"` on `<Section>`; components only use semantic tokens.
- Motion must render content visibly without JS and honour reduced motion internally — callers never check it themselves. Section reveals use the CSS `reveal` utility (scroll-driven, no JS); drift uses `drift-up/down/left` inside a `[data-drift-root]` with a `<DriftPauseButton>`.
- Props are typed explicitly; export prop types. File names `PascalCase.tsx` for components, `camelCase.ts` for utilities.

### Required reusable components (minimum)
`Container`, `Section`, `Heading`, `Text`, `Eyebrow`, `Button` (with text-roll), `ArrowLink`, `Chip`, `Placeholder`, `Header`, `MobileMenu`, `Footer`, `ProjectCard`, `ProjectGrid`, `TestimonialSlider`, `LogoMarquee`, `CtaBand`, `reveal` (CSS utility), `ViewCursor`, `ContactForm`.

---

## 7. Development standards

### Mobile-first
- Write base styles for **375px**, then layer `md:` → `lg:` → `xl:` → `2xl:` per DESIGN.md §3.2 / §15.
- Check every change at 375, 768, 1024, 1440 minimum. No horizontal scroll at 320px.
- Hover effects gated with `(hover: hover) and (pointer: fine)`; nothing essential is hover-only.

### Code quality
- TypeScript strict, zero type errors, zero ESLint errors before calling work done.
- Small, single-purpose components (aim < 150 lines). Extract once something is used twice.
- No dead code, commented-out blocks or `console.log` in committed code.
- Meaningful names; comments explain *why*, not *what*.
- Run `npm run lint` and `npm run build` (and `tsc --noEmit`) after changes; report results honestly.

### Accessibility (WCAG 2.2 AA — see DESIGN.md §16)
- Semantic HTML first; ARIA only when HTML can't express it.
- One `h1` per page, logical heading order, landmarks, skip link.
- Visible `:focus-visible` on everything; full keyboard support for menu, filters, slider, form.
- Alt text for every portfolio image (descriptive, from Maria/user where possible — never invented facts about the project).
- Colour pairs only from DESIGN.md §2.2.
- Respect `prefers-reduced-motion` everywhere (DESIGN.md §14, §16).

### Performance (targets on mobile, Lighthouse)
- Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100.
- LCP < 2.5s, CLS < 0.05, INP < 200ms.
- `priority` only on the first 1–2 above-the-fold images. All images have `sizes` and locked aspect ratios.
- Ship minimal client JS: lazy-load heavy motion (GSAP) only on the route/section that uses it (`next/dynamic`).
- Static generation for all pages (`generateStaticParams` for case studies).
- Fonts via `next/font` only (no external font requests).

### SEO
- Per-page `metadata` (title template `"%s — Maria [surname]"` once surname is confirmed; description, canonical, Open Graph, Twitter).
- Dynamic OG images per case study (`opengraph-image.tsx`).
- `sitemap.ts`, `robots.ts`, custom 404.
- JSON-LD: `Person` (+ `ProfessionalService` if appropriate) on home/about, `CreativeWork` on case studies, `BreadcrumbList` on inner pages — using verified data only.
- Descriptive slugs (`/work/<client>-<project>`), descriptive image file names.

### Security & privacy
- Secrets only in `.env.local` (never committed); provide `.env.example`.
- Contact form: server-side validation (zod), honeypot field, basic rate limiting, no PII logging.
- Privacy page must reflect what the form actually collects.

---

## 8. Animation policy

- **Avoid excessive animations.** Only the patterns listed in DESIGN.md §14.2 are allowed.
- Animate `transform`/`opacity` only; durations ≤ 700ms; ease from DESIGN.md tokens.
- No scroll-jacking except the single packaging spotlight pin.
- Every motion feature has a reduced-motion fallback and must not delay access to content or CTAs.

---

## 9. Workflow rules

- **Do not deploy, connect GitHub, create remotes, push, or configure hosting (Vercel or otherwise) without explicit approval from the user.**
- Git: this project has its **own repository** (initialised in this folder, branch `main`). Never run git commands against the parent home-directory repository. Commit only when the user asks; never add a remote or push without approval.
- Do not install packages or scaffold the app until the user approves the setup step.
- Do not modify DESIGN.md or CLAUDE.md silently — propose changes, then edit with a changelog line.
- Work in phases (see §10); finish and verify one phase before starting the next.
- At the end of each task, report: what changed, files touched, checks run (with real results), and outstanding `TODO(content)` items.
- When unsure about content, **ask** — don't guess.

---

## 10. Build phases

| Phase | Scope | Status |
|---|---|---|
| 0 | Documentation (DESIGN.md, CLAUDE.md) | ✅ Done |
| 1 | Scaffold Next.js + TS + Tailwind, tokens in `@theme`, font, `ui/` primitives, Header, Footer, CtaBand | ✅ Done (2026-11-25) |
| 2 | Content model (`content/`, zod schemas, loaders, placeholder handling) | ✅ Done (2026-11-26) |
| 3 | Homepage sections (DESIGN.md §17) | ✅ Done (2026-11-26) |
| 3b | Homepage v2 polish — six sections, inset hero with drifting work, showcase, services rows, About + experience, CTA → footer, homepage motion (reveals, drift + pause, View cursor, disclosure) | ✅ Done (2026-11-26) — development preview with temporary `draft()` copy; production hides drafts |
| 4 | `/work` index + case study template | ✅ Done (2026-11-27) — filters via `?category=`; case studies show only verified facts/story |
| 5 | `/services`, `/about`, `/contact` (+ working form), `/privacy`, 404 | `/about` ✅ (2026-11-26); `/services` ✅ (2026-12-01); rest — |
| 6 | Motion pass for the remaining pages (DESIGN.md §14.2 list only; homepage motion done in 3b) | — |
| 7 | QA: responsive, a11y audit, Lighthouse, content verification | — |
| 8 | Launch prep (SEO, OG, sitemap). Deployment **only with approval** | — |

---

## 11. Content still required from Maria

Original source material lives in `source-material/` (git-ignored, never served). Never edit it; web copies go in `public/images/`.

**Supplied (2026-11-26):** positioning (Brand Identity Designer), About text, 3 services (verbatim), 5 work-experience entries, 1 project ("Drafted": 13 images + animated logo).
**Supplied (2026-11-27):** 8 more projects — Moraé, MugLife, Wrapster, Forge, ZEST, NeuroEdge, Brickory, Xevon (originals in `source-material/work/`, web copies in `public/images/projects/<slug>/`). All drafts until Maria confirms ownership, role and permission per project.

Still missing — tracked in `content/` as `TODO(content)` (see `/styleguide/content`):

- **Brand:** Maria's own logo/wordmark (SVG), favicon. Palette **locked** 2026-11-26: black / white + royal blue `#1E35FF` (minimal accent) — see DESIGN.md §2.
- **Site copy:** hero headline + value statement, "Selected work" headline, services headline, footer line, CTA eyebrow + headline — all currently **temporary `draft()` copy** (dev preview only, listed on `/styleguide/content`); plus full name, legal/trading name.
- **Drafted project:** client vs. self-initiated (+ permission), year, Maria's role, summary, approach, outcome; confirm categories.
- **All 9 projects:** client vs. self-initiated (+ client name), display permission, year (NeuroEdge shows 2025), Maria's role, one-line summary, approach, outcome; confirm categories and the spelling “Moraé”. Packaging spotlight still needs concept → design → final images for one packaging project (Moraé, MugLife, Wrapster or ZEST).
- **Process:** her real steps (if she has a defined process).
- **Pricing stance:** prices / "from" / on request / none.
- **Testimonials:** exact quote, name, role, company, photo (optional), publish permission; star rating only if copied from a review platform (+ the platform name). Four labelled placeholder cards stand in during development.
- **Clients:** logo SVGs + permission to display.
- **About:** portrait supplied (Maria uses this one photo only); tools/software, education/awards (optional), CV PDF (optional). Confirm the SOCH start date ("October 2026" as supplied).
- **Contact/legal:** enquiry email, form recipient address, social links, booking link (optional), budget ranges (optional), domain.

---

*Changelog*
- 2026-12-01 — Floating "Dev preview · N temporary texts" badge removed (owner request); drafts are still listed on `/styleguide/content`.
- 2026-12-01 — `/services` built (`components/services/`); `RevealWords` heading animation, scroll-settle images, reading-progress line and row hovers added (DESIGN.md §9.3, §14.2 #11–14); `getServiceImages()` loader shared by the homepage and `/services`.
- 2026-12-01 — `/about` hero uses Maria's single portrait: `PhotoStack` → `Portrait`, `profile.photos` removed (§5, §11).
- 2026-11-27 — §5: `NextProject` → `NextProjects` (case study "Next work" now shows three cards; DESIGN.md §8.5).
- 2026-11-27 — Homepage reverted to v2 at the owner's request; the v4 brand book (`components/home/`) and `gsap` + `lenis` removed.
- 2026-11-26 — Final palette locked: black / white + royal blue `#1E35FF` (tuned to owner moodboard) as a minimal accent (DESIGN.md §2).
- 2026-11-26 — `/about` page built (DESIGN.md §11.1): `components/about/`, `InkInWords`; content adds `profile.photos` and `about.{headline, statement, drawnTo}` (exact bio excerpts, enforced by the loaders); shared `getWorkImages()` + `sealText()` helpers.
- 2026-11-26 — Round 2: accent `#0A7758`; testimonials card marquee with sourced ratings (`rating`, `ratingSource`); compact footer; experience timeline.
- 2026-11-26 — Brand-studio pass: header, About, Testimonials and footer redesigned (see DESIGN.md changelog); `profile.drawnTo` (exact bio excerpt) added; `SealBadge` primitive.
- 2026-11-26 — Homepage v2 (phase 3b): `draft()` temporary copy + `<TempVisual>` rules (§3.5–3.6), Instrument Serif accent face (§4), structure/components updated (§5–6), phase table (§10), content list (§11).
