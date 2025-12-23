Project snapshot
- Framework: React + Vite (ESM). See `package.json` (vite, react, react-dom).
- Router: React Router v7 patterns in `src/App.jsx` (uses <Routes> + element props).
- Styling: global CSS in `src/index.css` and component styles in `src/App.css`. Tailwind is present in devDependencies but project currently uses plain CSS files.

Quick dev commands
- Start dev server: npm run dev  (runs `vite`)
- Build: npm run build  (runs `vite build`)
- Preview production build locally: npm run preview
- Lint: npm run lint

Where to look for common tasks
- App shell & routes: `src/App.jsx` — primary nav, imported pages, and footer. Example footer:
  <footer className="footer">© {new Date().getFullYear()} Learn3 — built my Timi — <a href="https://x.com/timiverse?s=21" target="_blank" rel="noopener noreferrer">follow me on X</a></footer>

- Page components: `src/pages/*.jsx` (Landing.jsx, NFTHub.jsx, ChainLab.jsx, SmartZone.jsx, DeFiDock.jsx). Each is a self-contained React component (default export) — open the file and return the JSX to change page content.

- Assets: `src/assets/` contains images (logo import happens in `src/App.jsx`). Update paths and imports for static assets.

Project conventions & patterns
- Use default-exported functional components. The routing table in `src/App.jsx` mounts pages directly as elements.
- Keep layout changes in `src/App.css` (header, nav, footer). The background or orbital decorations are placed inside the app root in `src/App.jsx`.
- Minimal global state: there are no centralized stores (Redux/MobX) in this repo — pages are independent.

Integration points & files to be careful with
- `vite.config.js` — Vite plugin/react settings; change here when modifying bundling or aliases.
- `eslint.config.js` — follow existing lint rules; use npm run lint to check.

Examples of common edits
- Add a nav link: edit `<nav className="links">` in `src/App.jsx` and add a corresponding `<Route>` with the page component in the same file.
- Update footer text or add a social link: edit `src/App.jsx` near the existing footer line shown above. Prefer adding an <a> with rel="noopener noreferrer" and target="_blank" for external links.

Notes for AI agents
- Prefer small, local edits: this is a frontend-only Vite app — avoid adding backend services unless asked.
- Keep API/side-effect assumptions minimal — no network or API client code exists in the repo.
- When touching styling, run the dev server to visually verify layout changes (npm run dev).

If you change public-facing files (index.html, assets), list the exact files touched in the commit message and run the dev server to confirm.

If anything here is unclear, ask the maintainer which phrasing they prefer for the footer (the project currently uses "built my Timi").
