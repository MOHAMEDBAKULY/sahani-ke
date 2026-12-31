# Coverage gaps

Areas without an accepted standard. Do not invent a rule to fill these. Ask the owner when a change depends on one.

Accepted owner decisions (2026-12-31) are **not** gaps: Desk stays English-only; keep the 12-second home newsletter auto-open; Mapbox is the production map; keep demo Desk login and the visible demo password hint. See `decision-log.md`.

Still open: font naming (`--font-f37stout` vs Bebas Neue), and which remaining coverage gap becomes a standard first.

## Design source of truth

- No Figma file, token package, or component Storybook is in this repository.
- README still describes the create-next-app starter and Geist. It is not product documentation.
- Font naming is inconsistent: CSS `--font-f37stout` vs loaded Bebas Neue.

## Localization

- Story category names render in English on public pages.
- Newsletter API error/success `message` values are English; the Arabic form can display them.
- Header shows `AR`; `copy.language.ar` is `ع` and unused.
- `AtlasSection` category `<option>` labels use the English category identifiers.
- Footer social labels `Instagram` / `X` / `Pinterest` and the `Desk` link are hardcoded.

## Maps

- Mapbox is the accepted production map. Remaining implementation gaps: markers do not open a destination card; load failure is swallowed; production still needs `NEXT_PUBLIC_MAPBOX_TOKEN`.
- SVG atlas remains in code as a no-token fallback. It is not the production direction. SVG empty-state copy and the English-only `Africa atlas` label are leftover SVG issues, not a reason to keep investing in SVG.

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

## Newsletter

- Subscribe API marks subscribers `pending` only when `RESEND_API_KEY` is set; otherwise `confirmed`. Confirmation UX is not specified.
- Duplicate email still returns success.

## Desk

- No dashboard-specific loading, error, or not-found UI.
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
