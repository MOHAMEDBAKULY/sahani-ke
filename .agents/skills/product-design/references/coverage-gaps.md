# Coverage gaps

Areas without an accepted standard. Do not invent a rule to fill these. Ask the owner when a change depends on one.

## Design source of truth

- No Figma file, token package, or component Storybook is in this repository.
- README still describes the create-next-app starter and Geist. It is not product documentation.
- Font naming is inconsistent: CSS `--font-f37stout` vs loaded Bebas Neue.

## Localization

- Desk UI, login errors, and dashboard layout labels are English-only.
- Story category names render in English on public pages.
- Newsletter API error/success `message` values are English; the Arabic form can display them.
- Header shows `AR`; `copy.language.ar` is `ع` and unused.
- `AtlasSection` category `<option>` labels use the English category identifiers.
- Footer social labels `Instagram` / `X` / `Pinterest` and the `Desk` link are hardcoded.

## Maps

- Production map choice (SVG vs Mapbox) is not documented as a product decision.
- Mapbox markers do not open the SVG selection card.
- Mapbox failure does not currently remount the SVG atlas.
- SVG empty state copy says destinations are listed below, but the empty branch returns only the caption.
- Atlas SVG accessible name is English-only (`Africa atlas`).

## Motion and media

- `TripRouteMap` auto-advances every 1600ms with no reduced-motion check and no pause control.
- `TiltedPhotos` uses static rotation; small-viewport collision is unverified here.
- Several list/hero images use empty `alt=""`.
- `VideoEmbed` title is the English word `Video`.
- Home hero image `alt=""`.

## Forms and pending states

- No single pending-label standard (`…` vs `Entering…` vs separate Searching caption).
- Newsletter pending disables the field and submit; label becomes `…`.
- Settings and story editor save have no pending disable in the current forms.
- Settings inputs use placeholders without visible labels.
- Login demo path and visible demo password hint are present; production auth policy is not documented beyond a caption.

## Newsletter

- 12-second auto-open on home is shipped behavior; whether it should remain is not an owner-written standard.
- Subscribe API marks subscribers `pending` only when `RESEND_API_KEY` is set; otherwise `confirmed`. Confirmation UX is not specified.
- Duplicate email still returns success.

## Desk

- No dashboard-specific loading, error, or not-found UI.
- No accepted bilingual Desk standard.
- Translation desk covers story title/excerpt only.
- Destructive actions (archive, delete) are not a documented pattern; archive exists as a story status.

## Responsive and verification

- This skill requires checks at 1440, 1024, 768, and 390 px. Those checks were not re-run as rendered visual QA for this documentation-only change.
- Header compact layout was previously polished around 360 px in PR #3; 390 px remains the required check.

## Content and CMS

- Sanity config exists (`sanity/config.ts`) but public pages read `loadStore()` from seed or `data/.store.json`. Whether Sanity is in the live path is unverified from UI code.
- Practical panel cost conversion assumes `USD_TO_KES = 129`.

## Evals and review loop

- No copy eval fixtures, holdout set, or weekly evidence-intake workflow exists yet.
- Merged PRs #1–#4 have Vercel bot comments only; no human review threads were available to encode.

## Production build note

- Last production deploy on Vercel was reported to fail fetching Google Fonts in `app/layout.tsx` / `lib/fonts.ts`. That failure is out of scope for this skill change. Local `npm run build` is the verification used here.
