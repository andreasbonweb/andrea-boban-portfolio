# Work Card 06 — Works Gallery with Category Tabs

## Goal

Build the Works Gallery section with category tabs (Singing, Design, Writing, Others) and work cards that display sample items.

## Inputs

- `architecture.md` — component map for WorksGallery, CategoryTabs, WorkCard
- `design.md` — component style (tabs, cards), color rules, mobile rules

## Files likely touched

- `src/components/WorksGallery.jsx`
- `src/components/WorksGallery.css`
- `src/components/CategoryTabs.jsx`
- `src/components/CategoryTabs.css`
- `src/components/WorkCard.jsx`
- `src/components/WorkCard.css`
- `src/data/works.js`
- `src/App.jsx` (add WorksGallery section with id="works")

## Instructions for the coding agent

1. Create `src/data/works.js` with a sample data object. Structure:
   ```js
   export const works = [
     { id: 1, category: "singing", title: "Song Title", description: "Event or project description", imageUrl: "" },
     // add 1-2 sample items per category
   ];
   ```
2. Create `CategoryTabs` component: renders a row of tab buttons for each category. Active tab has the cherry-red underline/fill style.
3. Create `WorkCard` component: renders a card with a placeholder thumbnail area, title, and short description.
4. Create `WorksGallery` component: renders CategoryTabs at the top and a grid of WorkCards filtered by the active tab.
5. Use CSS variables for all colors. Cards should have subtle shadow (light mode) or subtle border (dark mode).
6. On mobile: tabs become horizontally scrollable chips, cards go full-width.

## What not to do

- Do not add real images — use placeholder colored boxes or empty image placeholders
- Do not add a modal/lightbox for work details
- Do not add lazy loading yet

## Done when

- Tabs switch between categories
- Work cards display for the selected category
- Cards look styled per the design direction
- Mobile layout works

## Verification steps

- [ ] Category tabs are visible and clickable
- [ ] Clicking a tab shows only items from that category
- [ ] Active tab has distinct visual style (cherry red underline/fill)
- [ ] Work cards display title and description
- [ ] Design check: tabs and cards follow design.md — clean cards, gold/red accents, rounded corners

## Localhost test before continuing

- Click each tab — does the gallery update to show only that category's items?
- Are the cards visually styled with proper spacing and colors?
- Resize to phone width — do tabs scroll horizontally? Do cards go full-width and remain readable?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If tabs do not filter correctly or cards break layout, fix before continuing.

## Status

Not started