# AGENTS.md

Single-page link hub for **DevLevelUpper** (`https://www.devlevelupper.com` / `@DevLevelUpper`).

## Stack & Key Files

- **Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript 7, Tailwind CSS v4 (`@tailwindcss/postcss`), `next-themes`, `geist`, `@vercel/analytics`, `next-plausible`.
- `lib/config.ts` — Single source of truth for channel info, featured videos, socials, playlists/repos, and affiliate gear.
- `app/page.tsx` — Terminal Bento single-page layout.
- `app/layout.tsx` & `app/globals.css` — Root metadata, Geist fonts, theme variables, analytics.
- `components/BrandIcons.tsx`, `components/Footer.tsx`, `components/LevelUpArrowField.tsx` — Brand SVGs, footer/theme toggle, and interactive mouse-aware yellow arrow background (`LevelUpArrow.tsx` / `public/assets/levelup-arrow.svg`).
- `app/opengraph-image.tsx` — Dynamic `1200×630` Open Graph social preview card (`next/og`).
- `app/api/healthcheck/route.ts` — Health endpoint (`{"success":true}`).

## Commands

```bash
pnpm dev            # Local dev server (Turbopack)
pnpm build          # Production build
pnpm typecheck      # tsc --noEmit
pnpm lint:prettier  # Check formatting
pnpm prettier       # Format TS/TSX files
```

## Pull Requests (Required)

- **Always include screenshots in every PR** that touches UI, layout, or styling — include **before and after** screenshots (and dark/light or mobile if relevant) embedded directly in the PR description using hosted image URLs that render on GitHub (e.g., GitHub attachment or public Gist raw URL).
- Verify `pnpm typecheck`, `pnpm lint:prettier`, and `pnpm build` pass before opening or updating a PR.
- Keep commits clean and never commit secrets or `.env` files — this repository is **public**.
- Hosting: Vercel auto-deploys `main` to production and opens preview deployments per PR (Node `26.x`).
