# Maria — Portfolio Website

Personal portfolio for Maria: Creative Designer, Graphic Designer and Packaging Designer.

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

Only verified information about Maria is used. Missing content is written as
`TODO(content): …`. It shows as a dashed placeholder in development and is left out of production builds.
Find outstanding items with:

```bash
grep -rn "TODO(content)" content app components
```
