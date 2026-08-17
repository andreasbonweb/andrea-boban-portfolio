# Work Card 12 — Final Proof & Deploy

## Goal

Run the proof ladder, deploy to Vercel, and verify the live site.

## Inputs

- `build-blueprint.md` — proof ladder, guardrails

## Files likely touched

- `build-status.md` (update after deploy)
- No source files should change unless last-minute fixes are needed

## Instructions for the coding agent

1. Run through the full proof ladder from `build-blueprint.md`.
2. Initialize Git if not already done: `git init`, `git add -A`, `git commit -m "Initial commit — portfolio v1"`
3. Create a public GitHub repository and push.
4. Deploy to Vercel via the Vercel CLI or GitHub import.
5. After deployment, visit the live URL and confirm all sections render correctly.
6. Update `build-status.md` with the live URL.

## What not to do

- Do not add any new features at this stage
- Do not add custom domains or SSL configuration
- Do not commit secrets or API keys (there should be none)

## Done when

- Live Vercel URL works
- All sections render on the live site
- Light/dark mode works on live site
- Contact links work on live site
- Responsive on mobile on live site

## Verification steps

- [ ] All sections present on live URL
- [ ] Navbar links work on live URL
- [ ] Light/dark toggle works on live URL
- [ ] Works gallery tabs work on live URL
- [ ] Contact links work on live URL
- [ ] Responsive on mobile on live URL
- [ ] No fake logos, testimonials, or lorem ipsum on live URL

## Localhost test before continuing

No localhost test — this card is about deploying and testing live.

After deploy, visit the live URL and confirm everything works.

If the deploy fails, reply `fix` and paste the error.

## Stop condition

If deploy fails, check Vercel logs and fix the build error before re-deploying.

## Status

Not started