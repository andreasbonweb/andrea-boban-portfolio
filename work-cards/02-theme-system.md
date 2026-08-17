# Work Card 02 — Theme System + CSS Variables

## Goal

Set up CSS custom properties for light and dark themes, and a root class toggle mechanism in App.jsx. This is the foundation for all styling.

## Inputs

- `design.md` — color palette, dark/light mode requirements

## Files likely touched

- `src/App.jsx`
- `src/App.css`
- `src/index.css` (create if not present)

## Instructions for the coding agent

1. Create or update `src/index.css` with CSS custom properties under `:root` (light mode defaults) and `[data-theme="dark"]` overrides.
   - Light mode: cream/off-white bg, dark text, cherry red accents
   - Dark mode: black/chocolate brown bg, light cream text, gold accents
   - Include: `--color-bg`, `--color-text`, `--color-primary` (cherry red), `--color-accent` (gold), `--color-card-bg`, `--color-border`, `--font-family`, `--max-width`, etc.
2. In `App.jsx`, add state for the theme toggle (`useState` with `"light"` or `"dark"`), set `data-theme` attribute on the root `<div>`.
3. Add a basic global reset (margin/padding reset, box-sizing border-box) in `index.css`.
4. Apply `background-color: var(--color-bg)` and `color: var(--color-text)` to the body or root container.

## What not to do

- Do not style individual components yet
- Do not add the toggle button UI yet (that comes in the Navbar card)
- Do not add localStorage persistence for the theme

## Done when

- Switching the theme state in code changes the page colors
- Light mode uses the cream/cherry-red palette
- Dark mode uses the black/chocolate brown palette

## Verification steps

- [x] Light mode colors are applied by default
- [x] Manually setting `data-theme="dark"` on the root changes colors to dark palette
- [x] No component-specific styles exist yet

## Localhost test before continuing

No meaningful browser preview yet — the app shell is still blank. Continue after the file structure and CSS variables are confirmed.

## Stop condition

If CSS custom properties do not apply correctly, fix the variable definitions before continuing.

## Status

Completed