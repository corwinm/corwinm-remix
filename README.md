# Corwin W. Marsh

Source for my personal site.

This repo is intentionally minimal and mostly maintained for me, but you're welcome to look around.

## Commands

I use `vite+` via `vp` commands here:

```bash
vp install
vp dev
vp build
```

If you're not using `vite+`, use the equivalent `pnpm` scripts instead.

## Browser smoke tests

Install Chromium once and repeat after upgrading Playwright.

```bash
pnpm exec playwright install --only-shell chromium
```

Build before each run so Playwright tests the latest server bundle from the Vercel preset.

```bash
pnpm build
pnpm test:e2e
```

Playwright starts and stops a local production server on port 4173.
