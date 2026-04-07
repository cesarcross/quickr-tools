# Quickr Tools

> Fast, private tools you can use for free. No account. No tracking.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com/)

## Features

**Links & QR:** URL Shortener (optional online save), QR Code Generator  

**PDF:** Merger & Compress, Extract PDF Page  

**Images:** Image Converter, Remove Background, Color Palette, Gradient Generator  

**Writing & data:** JSON Formatter, Markdown Preview, Regex Tester  

**Money:** Tip Calculator, Compound Interest (with chart)  

**Text:** Word Counter  

The home page has **category filters** (with animation) and a **light / dark** theme.

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Framer Motion · next-themes · Recharts · Supabase (shortener only) · @imgly/background-removal · Vercel-ready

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

### Screenshots

_Add screenshots of the home page and 1–2 tools here after deploy._

## Scripts

| Command       | Description             |
| ------------- | ----------------------- |
| `pnpm dev`    | Development server      |
| `pnpm build`  | Production build        |
| `pnpm start`  | Start production server |
| `pnpm lint`   | ESLint                  |
| `pnpm format` | Prettier write          |

## Deploy

Deploy on [Vercel](https://vercel.com): set the same environment variables in the project settings.
