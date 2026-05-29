# NRS Partner Portal — Dashboard

Static deployment of the NRS partner-portal **Dashboard** page.

## Deploy to GitHub Pages
1. Create a new repository and push the contents of this folder to it (so `index.html` is at the repo root, or inside `/docs`).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, pick your branch and the folder containing `index.html` (root or `/docs`).
4. Save — your site will be live at `https://<user>.github.io/<repo>/` within a minute.

## Files
- `index.html` — entry point
- `categories.js` — product category data
- `primitives.jsx`, `mega-menu.jsx`, `mega-menu-horizontal.jsx`, `variants.jsx` — shared UI + nav
- `pages/page-shell.jsx` — top nav + sidebar shell
- `pages/page-dashboard.jsx` — the dashboard content
- `assets/nrs-logo.png` — NRS logo
- `fonts/Goldplay-*.otf` — brand typeface

## Notes
- React + Babel are loaded from a CDN and JSX is transpiled in the browser. This is fine for a hosted design preview; for a production build you'd precompile the JSX.
- Everything else is served from this folder — no build step required.
