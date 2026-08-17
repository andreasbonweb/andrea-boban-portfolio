# Work Card 07 — Experience Timeline

## Goal

Build the Experience Timeline section with a vertical timeline showing career/event gig history.

## Inputs

- `architecture.md` — component map for Timeline
- `design.md` — component style (timeline), color rules

## Files likely touched

- `src/components/Timeline.jsx`
- `src/components/Timeline.css`
- `src/data/experience.js`
- `src/App.jsx` (add Timeline section with id="experience")

## Instructions for the coding agent

1. Create `src/data/experience.js` with sample data. Structure:
   ```js
   export const experience = [
     { id: 1, year: "2024", title: "Event / Role", description: "What happened" },
     // add 3-4 sample entries
   ];
   ```
2. Create `Timeline` component: renders a vertical timeline line with nodes/dots at each entry and the year, title, and description beside or below each node.
3. Use CSS variables: the timeline line and dots should use cherry red or gold.
4. On mobile: timeline stays single-column, text is readable.

## What not to do

- Do not make the timeline horizontal or side-scrolling
- Do not add scroll animations

## Done when

- Timeline displays with vertical line and entry nodes
- Each entry shows year, title, and description
- Timeline uses accent colors (red/gold) for the line and dots

## Verification steps

- [ ] Timeline is visible with a vertical line
- [ ] Each entry shows year, title, and description
- [ ] Timeline line and dots use cherry red or gold
- [ ] Design check: follows design.md — clean vertical timeline with accent colors

## Localhost test before continuing

- Is the timeline visible and readable?
- Are the years, titles, and descriptions displayed?
- Resize to phone width — does the timeline work on mobile without breaking?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

N/A

## Status

Not started