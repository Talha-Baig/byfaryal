## Goal

Make every uploaded logo and product image a real binary file inside the project (`src/assets/`) so it ships with the GitHub export and works on any host (Hostinger, Vercel, etc.) — no dependency on Lovable's `/__l5e/assets-v1/...` CDN URLs.

## Why this is needed

Every image in `src/assets/` today is a `.asset.json` pointer, e.g.:

```
src/assets/logo.png.asset.json
src/assets/lipgloss-bottle.jpg.asset.json
src/assets/brushes.jpg.asset.json
src/assets/compact-powder.jpg.asset.json
src/assets/lashes-black.jpg.asset.json
src/assets/lashes-brown.jpg.asset.json
src/assets/lipgloss-box.jpg.asset.json
src/assets/lipgloss-pair.jpg.asset.json
src/assets/liquid-lipstick.jpg.asset.json
src/assets/monogram.png.asset.json
```

The actual binary lives on Lovable's CDN at `https://<host>/__l5e/assets-v1/{uuid}/{filename}`. When the code is exported to GitHub and deployed to Hostinger, that `/__l5e/...` path does not exist on your server, so images 404.

## What I'll do

1. **Download every asset** referenced by the `.asset.json` files from the Lovable CDN back into `src/assets/` as real files:
   - `logo.png`, `monogram.png`
   - `lipgloss-bottle.jpg`, `lipgloss-box.jpg`, `lipgloss-pair.jpg`, `liquid-lipstick.jpg`
   - `brushes.jpg`, `compact-powder.jpg`
   - `lashes-black.jpg`, `lashes-brown.jpg`
   
   Same filenames, same bytes — no re-generation, no placeholders, no stock swaps.

2. **Rewrite every import** to use Vite's bundler instead of the JSON pointer:
   - `src/components/Header.tsx` — `import logo from "@/assets/logo.png"`, then `<img src={logo} …>`
   - `src/lib/products.ts` — same pattern for all 8 product images (drop `.url`, use the import directly)
   - Grep the rest of the codebase (`Footer.tsx`, routes, etc.) for any other `.asset.json` reference and convert it the same way.

3. **Delete the `.asset.json` pointer files** once nothing references them, so the repo only contains the real binaries.

4. **Verify** by running the production build (`bun run build`). Vite fingerprints and emits every imported image into `dist/assets/`, so the GitHub export is fully self-contained — Hostinger (or any static host) serves them from its own `/assets/…` URL, with no `/__l5e/` dependency.

## Out of scope

- No visual/design changes.
- No changes to product data, copy, or layout.
- Existing React app behavior stays identical; only the image delivery mechanism changes.
