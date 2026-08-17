# Work Card 11 — Responsive Polish

## Goal

Test and polish the site at all viewport widths. Fix mobile layout issues, ensure navbar hamburger works, and confirm everything is readable on phone width.

## Inputs

- `design.md` — mobile rules, accessibility basics
- All existing components

## Files likely touched

- Any CSS file that needs breakpoint adjustments
- `src/components/Navbar.jsx` / `Navbar.css` (hamburger menu refinement)

## Instructions for the coding agent

1. Open the browser dev tools and test at 375px, 768px, and 1024px widths.
2. Fix any layout issues:
   - Overflow text or elements
   - Broken grid or flex layouts
   - Navbar hamburger menu behavior
   - Contact buttons stacking correctly
   - Timeline retaining readability
   - Work cards and achievement cards full-width
3. Ensure tap targets are at least 44x44px on mobile.
4. Ensure contrast ratio passes for all text on both light and dark modes.
5. Add a visible focus outline style for keyboard navigation.

## What not to do

- Do not add animations or scroll effects
- Do not change the design direction — only fix broken layout

## Done when

- Site looks good and is fully readable at 375px, 768px, and 1024px
- No elements overflow or clip
- Navbar hamburger works correctly
- All interactive elements are tappable on mobile

## Verification steps

- [ ] Site is readable at 375px width
- [ ] Site is readable at 768px width
- [ ] Site is readable at 1024px width
- [ ] No horizontal scroll or overflow at any width
- [ ] Hamburger menu works on phone width
- [ ] All tap targets are at least 44x44px
- [ ] Design check: follows design.md mobile rules — vertical stacking, no overflow, readable text

## Localhost test before continuing

- Resize the browser to phone width — does everything look good?
- Try the hamburger menu — does it open and close?
- Scroll through every section — is there any broken layout or overflow?
- Switch to dark mode — does it still look good?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If the site is unusable at any common viewport width, fix before continuing.

## Status

Not started