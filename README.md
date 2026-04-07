# DevTools Hub

> Fast, privacy-first browser tools for developers. No sign-up. No tracking.

## Features

- **URL Shortener** — Short links with click tracking (requires Supabase)
- **PDF Tools** — Merge and optimize PDFs with [pdf-lib](https://pdf-lib.js.org/)
- **Image Converter** — PNG / JPEG / WebP → WebP, AVIF, PNG, or JPEG via Canvas
- **Markdown Preview** — Live preview with GitHub-flavored Markdown
- **JSON Formatter** — Validate, pretty-print, minify, syntax highlight
- **Color Palette** — Complementary, analogous, and triadic palettes from one color
- **QR Code Generator** — Downloadable PNG with size and color controls

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Supabase (shortener only) · Vercel-ready

## Running locally

```bash
pnpm install
cp .env.local.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### URL Shortener + Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Run the SQL in [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`.
4. Set `NEXT_PUBLIC_APP_URL` to your dev or production origin (used in short links).

Short URLs look like `{NEXT_PUBLIC_APP_URL}/go/{slug}`.

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `pnpm dev`     | Development server       |
| `pnpm build`   | Production build         |
| `pnpm start`   | Start production server  |
| `pnpm lint`    | ESLint                   |
| `pnpm format`  | Prettier write           |

## Deploy

Deploy on [Vercel](https://vercel.com): set the same environment variables in the project settings.
