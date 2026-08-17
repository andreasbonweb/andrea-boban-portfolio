# Work Card 01 — Project Scaffold

## Goal

Scaffold the Vite + React project, create the folder structure and placeholder files, and confirm the dev server starts.

## Inputs

- `architecture.md` — file expectations, component map
- `build-blueprint.md` — file and folder expectations

## Files likely touched

- `index.html`
- `package.json`
- `vite.config.js`
- `src/main.jsx`
- `src/App.jsx`
- All component files (empty placeholders)
- All data files (empty placeholders)

## Instructions for the coding agent

1. Run `npm create vite@latest . -- --template react` in the project root (accept defaults, overwrite any existing placeholder files).
2. Delete any default Vite boilerplate that is not needed (default App content, Vite logo, etc.).
3. Create the empty folder structure: `src/components/` and `src/data/`.
4. Create placeholder files for every component listed in `architecture.md` component map. Each component file should export a simple functional component that returns a `<section>` or `<div>` with its name as a comment or heading.
5. Create placeholder data files in `src/data/` — `works.js`, `experience.js`, `achievements.js` — each exporting an empty array.
6. Update `index.html` title to "Andrea Boban — Portfolio".
7. Confirm `npm run dev` starts without errors.

## What not to do

- Do not implement any component logic, styling, or real content yet
- Do not install any packages beyond what Vite + React provides by default
- Do not initialize Git
- Do not deploy

## Done when

- `npm run dev` starts without errors
- The browser shows a blank app shell (no Vite default boilerplate)
- Placeholder files exist for all components and data

## Verification steps

- [x] `npm run dev` starts without errors
- [x] Browser opens to a blank page with the correct HTML title
- [x] All component placeholder files exist in `src/components/`
- [x] All data placeholder files exist in `src/data/`

## Localhost test before continuing

No meaningful browser preview yet. Continue after the command/file checks pass.

## Stop condition

If `npm create vite` fails or `npm run dev` has errors, fix the issue before continuing.

## Status

Completed