# Work Card 05 — About Section

## Goal

Build the About section with a short bio/background.

## Inputs

- `design.md` — section rhythm, card style, color rules, mobile rules

## Files likely touched

- `src/components/About.jsx`
- `src/components/About.css`
- `src/App.jsx` (add About section with id="about")

## Instructions for the coding agent

1. Create an `About` component that displays a short biography.
2. Content should be hardcoded placeholder text for now (Andrea will replace with real bio later).
3. Use CSS variables for colors, spacing, and typography.
4. Keep it clean and minimal — a heading ("About Me") and a paragraph or two of text.
5. On mobile, text should be readable with comfortable line height and padding.

## What not to do

- Do not add images, avatars, or stats
- Do not make it overly long

## Done when

- About section displays with heading and bio text
- Section styling matches the theme (alternating bg from hero if hero is dark)

## Verification steps

- [ ] About section has a heading and text content
- [ ] Section uses theme colors correctly
- [ ] Design check: follows design.md — clean spacing, readable text, no clutter

## Localhost test before continuing

- Is the About section visible when scrolling?
- Is the text readable on both light and dark modes?
- Resize to phone width — does text stay readable with comfortable padding?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

N/A — text content can be improved later.

## Status

Not started