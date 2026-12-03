# Piling Larang sa Filipino — Academic Portfolio

Cinematic, dark-luxury academic portfolio for **Jyrus Ace P. Pampolina**
(Grade 12 — Patient, Bicol Regional Science High School, S.Y. 2026–2027).

> "A Collection of Works, Learning, and Expression"
> *Isang Koleksiyon ng mga Gawa, Pagkatuto, at Pagpapahayag.*

## Tech Stack

- **Next.js 16** (App Router, TypeScript) + **Tailwind CSS 4**
- **Framer Motion** — animations, page transitions
- **Supabase** — auth, database, file storage (Stage 5; free tier)
- **Vercel** — hosting (free tier)
- No paid dependencies.

## Quick Start (local)

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run lint
```

## Environment Variables

```bash
cp .env.example .env.local   # then fill in Supabase credentials (Stage 5)
```

Never commit `.env.local`. No secrets are stored in frontend code.

## Content Policy (important)

The site is built to display **only real, documented academic content**:

- Activities, dates, categories, competencies, and reflections are imported
  **exclusively** from the compiled portfolio PDF (to be supplied).
- Nothing is invented. Missing information is left editable in the Admin
  Dashboard instead of being fabricated.
- The original PDF is preserved as a downloadable archive.

## Project Structure

```
src/
  app/                 # App Router pages & API routes
    api/media/music/   # background-music stream (fallback: 404 if unset)
  components/          # UI + experience components
    sections/          # homepage sections (Hero, About, Activities, …)
  lib/site.ts          # all site identity constants
data/
  media/               # local media storage (music.mp3, music.json, PDFs)
```

## Deployment (Vercel, free tier)

1. Push this repository to GitHub.
2. Import it at https://vercel.com/new — the `jyruspampolina.vercel.app`
   domain is requested at import time (subject to availability).
3. Add environment variables from `.env.example` in Project Settings.
4. Deploy.

Notes: free-tier storage/bandwidth is **not** unlimited; large media (music,
PDF) counts against limits. The site uses `noindex` metadata and a
`robots.txt` that blocks all crawlers. An unlisted URL is **not** the same as
password protection — the Admin Dashboard provides the actual access control.

## Backup & Restore

- Structured content → database (Supabase) with manual JSON export (Stage 5).
- Media files → local `data/media/` directory and/or Supabase Storage.
- Backups are manual exports; browser storage is never treated as a backup.

## Remaining Tasks (awaiting user assets)

- [ ] Compiled portfolio PDF → extract activity inventory (with approval) → build gallery
- [ ] Personal portrait photo → hero section
- [ ] Background music file (MP3/WAV) + track title/artist (optional)
- [ ] Supabase project credentials → Stage 5 admin dashboard
- [ ] GitHub repository for deployment
