# Ahad Alnemari — personal website

Bilingual (English / Arabic) static website built with Next.js 15, TypeScript and Tailwind CSS 4.
It exports to plain HTML (`out/`), so it can be hosted for free on Vercel, Netlify or Cloudflare Pages.

## What works now

| Feature | Status |
| --- | --- |
| Home, About, Work (+ a page per project), Articles (list + article template), Connect, Privacy | Working |
| English (LTR) and Arabic (RTL) with a language switch that is remembered | Working |
| AHAD Ecosystem pillar map (list layout on phones) | Working |
| Work filter by pillar; article search and pillar filter | Working |
| Article template: contents, reading time, references, related articles/work, sharing | Working (shows once the first article is published) |
| SEO: titles, descriptions, hreflang, Open Graph, structured data, sitemap.xml, robots.txt | Working (set `siteUrl` once the domain is live) |
| Contact form | **Needs a free Formspree form ID** in `content/profile.ts` (until then it tells visitors to use email/LinkedIn) |
| Portrait and project photos | **Placeholders** until images are added |
| Email and LinkedIn links | **Hidden** until filled in `content/profile.ts` |

## Where content lives

- `content/profile.ts` — name, intro, about text, foundations, timeline, email, LinkedIn, Formspree ID, site URL, portrait.
- `content/pillars.ts` — the eight pillars, their level, focus areas and future assets.
- `content/projects.ts` — projects. Add case-study sections (`context`, `challenge`, `role`, `approach`, `activities`, `outcomes`, `lessons`) as they are written; empty ones are not shown. `status` stays empty until confirmed.
- `content/articles/` — one Markdown file per article and language: `slug.en.md`, `slug.ar.md`. Copy `_TEMPLATE.en.md`. Only `published: true` files appear.
- `public/images/` — photos. Reference them as `/images/file.jpg`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: Add New → Project → import the repository → Deploy (defaults are correct).
3. Every push to GitHub redeploys automatically.
4. Domain: Vercel → Project → Settings → Domains → add the domain and follow the DNS instructions. Then set `siteUrl` in `content/profile.ts`.
