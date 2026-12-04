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

## Admin Dashboard

The private Admin Dashboard lives at **`/admin`** (redirects to `/admin/login`).

1. Create the administrator account (password is never stored in code):

   ```bash
   npm run admin:set-password -- "your-strong-password"
   ```

   Credentials are stored in `data/admin.json` (gitignored) with scrypt-hashed
   password and a session secret. The login email defaults to
   `jyrusacepampolina@gmail.com` (configurable via `ADMIN_EMAIL`).

2. Sign in with email + password. Sessions are HMAC-signed, httpOnly cookies
   (7 days). `/admin/*` is guarded by a Node.js-runtime proxy with full
   signature verification; every admin API route re-verifies independently.

On serverless hosts (Vercel), where `data/admin.json` cannot exist, the same
credentials are read from the `ADMIN_PASSWORD_HASH`, `ADMIN_SALT`, and
`ADMIN_SESSION_SECRET` environment variables instead (see Deployment).

Dashboard capabilities: overview + storage status, activity management
(add/edit/reorder/publish/feature, PDF + image uploads), media (portrait,
background music with title/artist), content editing (profile, about, goals,
interests, teacher, acknowledgments, dedication, learning-journey entries,
reflections), archive PDF upload, and JSON backup download / restore.
Content versioning prevents accidental overwriting of newer data (409 on
stale saves). Magic-link login becomes available once Supabase credentials
are configured (Stage 5).

## Data & Storage

- `data/content.json` — the structured portfolio database (versioned)
- `data/media/` — uploaded files: portrait, music, archive PDF, activity PDFs/images
- `data/admin.json` — hashed admin credentials (never commit)
- All of `data/` is gitignored. Back it up and download JSON backups from
  Settings → Backup & Restore.
- The storage root is configurable via `JP_DATA_DIR`. On serverless hosting
  (Vercel) the project filesystem is **read-only**, so set
  `JP_DATA_DIR=/tmp/data` there — and note that `/tmp` is **ephemeral**:
  uploads and content edits reset on every redeploy/instance. For durable
  cloud persistence, connect a free Supabase project (Stage 5 path).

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

5. Set the admin environment variables in Vercel (the deployed site cannot
   run the password script). Generate them locally, then add each line as an
   environment variable in Vercel Project Settings:

   ```bash
   PRINT_ENV=1 npm run admin:set-password -- "your-strong-password"
   # copy ADMIN_EMAIL, ADMIN_PASSWORD_HASH, ADMIN_SALT,
   # ADMIN_SESSION_SECRET into Vercel → Settings → Environment Variables
   ```

6. Also set `JP_DATA_DIR=/tmp/data` (the deployed filesystem is read-only;
   see Data & Storage above).

Notes: free-tier storage/bandwidth is **not** unlimited; large media (music,
PDF) counts against limits. On Vercel's free tier, dashboard edits/uploads
live in `/tmp` and **reset on redeploy** — download a JSON backup after each
editing session and re-upload media, or wire Supabase for durable storage.
The site uses `noindex` metadata and a `robots.txt` that blocks all crawlers.
An unlisted URL is **not** the same as password protection — the Admin
Dashboard provides the actual access control.

## Backup & Restore

- Structured content → database (Supabase) with manual JSON export (Stage 5).
- Media files → local `data/media/` directory and/or Supabase Storage.
- Backups are manual exports; browser storage is never treated as a backup.

## Remaining Tasks (awaiting user assets / access)

- [ ] Compiled portfolio PDF → extract activity inventory (with approval) → populate gallery
- [ ] Personal portrait photo → hero section (upload via Dashboard → Media)
- [ ] Background music file (MP3/WAV) + track title/artist (optional)
- [ ] Supabase project credentials → durable cloud storage + magic-link login (optional)
- [ ] GitHub write access for the session token → push the finished source
      (repo `jyrusacepampolina-prog/jyrus-portfolio` exists; pushes currently
      return 403 because the token is read-only)
