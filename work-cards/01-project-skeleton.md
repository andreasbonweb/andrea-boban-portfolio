# Work Card 01 — Project Scaffold

## Goal
Scaffold the Vite + React project, create the expected folder structure for route-based category pages, add placeholder components/pages/data files, and confirm `npm run dev` starts with a blank (placeholder) app shell.

## Inputs
- `project-brief.md` — content-led portfolio with category “second pages”
- `architecture.md` — route-based structure (`HomePage` + `CategoryPage`) and expected components
- `design.md` — white premium minimal rules (used for the later work cards)
- `build-blueprint.md` — implementation constraints and guardrails

## Files likely touched
- `index.html`
- `package.json`
- `vite.config.js`
- `src/main.jsx`
- `src/App.jsx`
- New/placeholder folders and files:
  - `src/routes/`
  - `src/pages/`
  - `src/components/`
  - `src/data/`

## Instructions for the coding agent
1. In the project root, run:
   - `npm create vite@latest . -- --template react`
   - Accept defaults and keep it within the existing folder.
2. Remove any default Vite boilerplate that is not needed (default counter UI, logo section, etc.).
3. Create these folders (if they don’t exist):
   - `src/components`
   - `src/routes`
   - `src/pages`
   - `src/data`
4. Create placeholder React files matching `architecture.md` expectations:
   - Pages:
     - `src/pages/HomePage.jsx` (exports a component returning `<main>` with its name)
     - `src/pages/CategoryPage.jsx` (exports a component returning `<main>` with its name)
   - Routes module:
     - `src/routes/routes.jsx` (export placeholder route definitions or a minimal helper)
   - Components (placeholders):
     - `src/components/Navbar.jsx`
     - `src/components/Hero.jsx`
     - `src/components/About.jsx`
     - `src/components/WorksHighlights.jsx`
     - `src/components/WorksGallery.jsx`
     - `src/components/WorkCard.jsx`
     - `src/components/Timeline.jsx`
     - `src/components/Achievements.jsx`
     - `src/components/Rates.jsx`
     - `src/components/Contact.jsx`
     - `src/components/Footer.jsx`
   - For each component, also create the matching CSS file expected by `architecture.md` (may be empty placeholders for now):
     - `Navbar.css`, `Hero.css`, `About.css`, `WorksHighlights.css`, `WorksGallery.css`, `WorkCard.css`, `Timeline.css`, `Achievements.css`, `Rates.css`, `Contact.css`, `Footer.css`
5. Create placeholder data files in `src/data/`:
   - `works.js` (export an empty array)
   - `experience.js` (export an empty array)
   - `achievements.js` (export an empty array)
6. Update `index.html` title to `Andrea Boban — Portfolio`.
7. Ensure `src/App.jsx` compiles by rendering placeholder pages/components. No real routing/filtering logic yet.

## What not to do
- Do not implement real routing/filtering behavior yet (belongs in later work cards).
- Do not add packages beyond what Vite + React provides by default.
- Do not add styling logic beyond empty/placeholder CSS files.
- Do not deploy.
- Do not initialize Git.

## Done when
- `npm run dev` starts successfully with no runtime errors.
- The browser shows a placeholder app shell (content can be blank placeholders).
- Placeholder files exist for all pages/components/data required by `architecture.md`.

## Verification steps
- [x] `npm run dev` starts without errors.
- [x] Browser loads and shows a blank/placeholder page without crashes.
- [x] `src/pages/HomePage.jsx` exists.
- [x] `src/pages/CategoryPage.jsx` exists.
- [x] `src/routes/routes.jsx` exists.
- [x] All placeholder components exist under `src/components/`.
- [x] `src/data/works.js`, `src/data/experience.js`, `src/data/achievements.js` exist.
- [x] Design check: placeholder structure follows design.md mood rules (no lorem ipsum, no fake claims; responsive-friendly structure planned).

## Localhost test before continuing
No meaningful browser preview yet. Continue after the command/file checks pass.

- Run `npm run dev` and confirm the dev server opens without JS/module errors.
- Open the browser and confirm the HTML title is `Andrea Boban — Portfolio`.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or what you see.

## Stop condition
If scaffolding fails or the app cannot render without errors, fix before continuing.

## Status
Not started
