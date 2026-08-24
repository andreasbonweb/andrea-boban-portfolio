# Design Direction

## Design Inspiration URL
Fallback used: Apple-like premium minimal style (white).

## What We Borrow
- Spacing-first layout with strong visual rhythm
- Clean, minimal structure with calm whitespace
- Clear typography hierarchy for headings, body text, and labels
- Premium card style for work items (thumbnail + title + short supporting text)

## What We Do Not Copy
- No copying of any specific brand identity (logos, proprietary icons, names)
- No copying exact UI text/layout from the inspiration
- Avoid over-decoration, inconsistent spacing, and busy backgrounds

## Visual Mood
- Premium + bold minimal
- Mostly white surfaces with controlled accent colors

## Layout Rules
- Mobile-first: first screen must be readable without horizontal scrolling
- Consistent section padding and max content width for all pages
- Use strong typographic hierarchy: one primary heading style per section
- Category navigation must be obvious and quick to find on both Home and category pages
- Work cards follow one grid style per breakpoint

## Color / Contrast Rules
- Primary: white background
- Text: high-contrast dark color for readability on white
- Accent color(s): reserved for interactive elements (links, buttons) and small highlights only
- Ensure WCAG-friendly contrast for all text and buttons

## Typography Feel
- Sans-serif, modern, and legible
- Limit font weights to a small set (e.g., regular, medium, bold)
- Avoid tiny body text; target comfortable reading sizes on mobile

## Component Style
- Navbar: sticky, minimal, clear route links
- Buttons/CTAs: one clear primary action style, secondary links visually quieter
- Cards (work items): thumbnail/image region + title + optional short description; consistent height alignment
- Timeline: simple vertical line/markers with readable text blocks
- Footer: minimal, low visual noise

## Mobile Rules
- Use a single column layout on mobile
- Increase tap targets (links/buttons) to avoid slop
- Keep card titles readable at small widths; truncate only if needed

## Accessibility Basics
- Visible focus states for keyboard navigation
- Color contrast for text and interactive elements
- Semantic HTML for headings and navigation

## Anti-Slop Rules
- No fake logos, testimonials, or real-world claims
- No lorem ipsum in final proof; all text must be real or clearly placeholder-labeled
- One clear primary action per screen (avoid multiple competing CTAs)
- Consistent spacing and card sizes across the UI
- Ensure the layout looks correct at common viewport widths (mobile, tablet, desktop)

## Design Verification Checklist
- Home first screen is premium, bold, and readable on mobile
- Category pages show filtered work items with the same card design system
- Navbar and category navigation work on mobile and desktop
- Cards and typography look consistent (spacing rhythm, alignment, truncation)
- All links/buttons have visible affordance and good contrast
- No decorative clutter; whitespace is intentional
