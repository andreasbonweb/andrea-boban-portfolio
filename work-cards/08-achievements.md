# Work Card 08 — Achievements

## Goal

Build the Achievements section displaying achievement cards.

## Inputs

- `design.md` — card style, color rules, section rhythm

## Files likely touched

- `src/components/Achievements.jsx`
- `src/components/Achievements.css`
- `src/data/achievements.js`
- `src/App.jsx` (add Achievements section with id="achievements")

## Instructions for the coding agent

1. Create `src/data/achievements.js` with sample data. Structure:
   ```js
   export const achievements = [
     { id: 1, title: "Achievement Title", description: "What was achieved", year: "2024" },
     // add 3-4 sample entries
   ];
   ```
2. Create `Achievements` component: renders a grid or list of achievement cards with title, description, and year.
3. Achievement cards should have a distinct visual treatment — maybe a gold left border or a subtle crown/accent icon.
4. Use CSS variables for colors.
5. On mobile: cards stack full-width.

## What not to do

- Do not add fake stats, logos, or testimonials
- Do not use trophy/cup emojis unless Andrea wants them

## Done when

- Achievements display in a grid/list of cards
- Each card shows title, description, and year
- Cards have a distinct visual style from work cards

## Verification steps

- [ ] Achievement cards are visible
- [ ] Each card shows title, description, and year
- [ ] Cards use theme colors
- [ ] Design check: follows design.md — card style distinct from work cards, clean layout

## Localhost test before continuing

- Are achievements visible and readable?
- Do cards have proper spacing and colors?
- Resize to phone width — do cards stack properly?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

N/A

## Status

Not started