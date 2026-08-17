# Work Card 09 — Rates & Availability

## Goal

Build the Rates section displaying pricing and availability information.

## Inputs

- `design.md` — section rhythm, card style, color rules

## Files likely touched

- `src/components/Rates.jsx`
- `src/components/Rates.css`
- `src/App.jsx` (add Rates section with id="rates")

## Instructions for the coding agent

1. Create `Rates` component: displays rates for singing and graphic design services, and availability info.
2. Layout: two columns or stacked cards — one for singing rates, one for design rates. Include availability text (e.g. "Available for part-time / gigs").
3. Hardcode placeholder content for now (Andrea will fill in real rates later).
4. Use CSS variables for colors and spacing.
5. On mobile: columns stack vertically.

## What not to do

- Do not add a booking/payment system
- Do not add price calculators or forms
- Do not invent real numbers — use placeholder text like "[Rate details here]"

## Done when

- Rates section shows singing and design pricing placeholders
- Availability info is displayed
- Layout is clean and matches the design

## Verification steps

- [ ] Singing and design rates are displayed
- [ ] Availability info is visible
- [ ] Design check: follows design.md — clean cards, readable rates, theme colors

## Localhost test before continuing

- Are both rate categories displayed with proper spacing?
- Is availability info readable?
- Resize to phone width — do columns stack vertically?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

N/A

## Status

Not started