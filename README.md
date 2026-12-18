# Kimbi Darlington — Portfolio

A dark, responsive one-page portfolio built with Next.js (App Router), React and TypeScript, styled with plain CSS. No Tailwind, no UI or icon libraries.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

| File | What it holds |
| --- | --- |
| `src/content.ts` | **All the text**: name, links, projects, system designs, about, skills (terminal), tools. Edit this to update the site. |
| `src/components/Terminal.tsx` | The interactive macOS-style terminal: its fake filesystem and commands |
| `src/app/page.tsx` | Page layout and sections |
| `src/app/globals.css` | Base styles and most sections. Colors and fonts are the variables at the top. |
| `src/app/terminal.css`, `work.css`, `systems.css` | Styles for the terminal, Selected work and System design sections |
| `src/components/Work.tsx` | Showcase panels (laptop/phone mockups) and the project list |
| `src/components/SystemDesign.tsx` | The tabbed, animated architecture diagrams |
| `src/components/Icons.tsx` | Small inline SVG icons |
| `public/cursors/` | The macOS arrow / I-beam cursors used inside the terminal |
| `public/work/` | Project screenshots (WebP) |

To link a project, give it a `url` in `src/content.ts`.

To feature a project as a big panel, give it a `showcase`:

- `kind: 'devices'` — a laptop showing a long page screenshot (it scrolls slowly) plus an optional phone screenshot. Take the laptop shot as a full-page screenshot at 1440px wide.
- `kind: 'image'` — an image that already has its own device frames (transparent background works best).

Projects without a `showcase` appear in the list underneath.

## Before publishing

Search `src/content.ts` for `TODO`:

- Rank SMS description and status
- Skill levels shown by `skills` in the terminal (first guesses)
- The tech named in each System design (check it matches what you've used)
- Clippy's public URL, once it's live
- Check every project description, status and the "06+ years" figure are current

## Deploy

Push to a Git repo and import it into Vercel, or run `npm run build && npm start` on any Node host.
