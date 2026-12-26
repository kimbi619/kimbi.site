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
- The tech named in each System design (check it matches what you've used)
- Clippy's public URL, once it's live
- Check every project description, status and the "06+ years" figure are current

## SEO

Everything is generated from `src/content.ts`, so it stays in sync with the page:

| URL | What it is | Source |
| --- | --- | --- |
| `/sitemap.xml` | Sitemap, including image entries | `src/app/sitemap.ts` |
| `/robots.txt` | Allows all crawlers, points to the sitemap | `src/app/robots.ts` |
| `/opengraph-image`, `/twitter-image` | The preview card shown when the link is shared | `src/app/opengraph-image.tsx` |
| `/manifest.webmanifest` | Name, colours and icons for "Add to home screen" | `src/app/manifest.ts` |
| `/llms.txt` | Plain text summary for AI assistants | `src/app/llms.txt/route.ts` |
| page `<head>` | Title, description, canonical URL, Open Graph, X card, robots rules | `metadata` in `src/app/layout.tsx` |
| page JSON-LD | Person, ProfilePage and WebSite structured data | `src/components/StructuredData.tsx` |

Icons (`favicon.ico`, `icon.png`, `apple-icon.png` in `src/app`, plus `public/icon-*.png`) are the KD mark.

Projects with `stage: 'todo'` are left out of the structured data and `llms.txt` until their details are filled in.

### Environment variables (Vercel → Settings → Environment Variables)

| Name | Needed? | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Only if the domain is not `https://kimbi.site` | Used for the canonical URL, sitemap and share links |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Verification code from Google Search Console |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Optional | Verification code from Bing Webmaster Tools |

After deploying, submit `https://<your-domain>/sitemap.xml` in Google Search Console, and check the page with the [Rich Results Test](https://search.google.com/test/rich-results).

## Deploy

Push to a Git repo and import it into Vercel, or run `npm run build && npm start` on any Node host.
