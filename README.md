# Maria — Portfolio Website

Personal portfolio for Maria, Brand Identity Designer: Logo Design, Brand Identity Design and Packaging Design.

- **Design rules:** [DESIGN.md](DESIGN.md)
- **Project rules and content policy:** [CLAUDE.md](CLAUDE.md)

## Stack

Next.js 16 (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS v4 · Instrument Sans via `next/font`

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server at http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run check` | Type-check, lint and Prettier check |
| `npm run format` | Format all files |

The design-system preview lives at `/styleguide` and only works in development.

## Content

Only verified information about Maria is used. Content lives in `content/` as typed TypeScript files,
validated with zod (`lib/content/schema.ts`). Invalid content fails the build with a message naming the file and field.

- Missing values use `todo("what is needed")`. They show as dashed placeholders in development and are left out in production.
- An entry appears in production only when it has `status: "published"` and passes its publish checks
  (permissions confirmed, required fields real). The checks are in `lib/content/publish.ts`.
- To add a project, copy `content/projects/_template.ts` and register it in `content/projects/index.ts`.
- To see what's still missing, open `/styleguide/content` in development.
- To preview exactly what production will show: `CONTENT_SHOW_DRAFTS=false npm run dev`.
