# Copy

Load for user-facing language and accessible names.

Canonical public strings: `lib/copy.ts` via `t(key, locale)`. Content fields are `Localized` `{ en, ar }` and rendered with `localize()`.

## Voice (from shipped copy)

Public English is short, concrete, and atlas-flavored. Examples from `lib/copy.ts` and seed settings:

- "A digital atlas of East Africa and beyond"
- "One letter a week. No itinerary spam. Just the next coordinate, photograph, and note from the road."
- "No matches on this coordinate."
- "This coordinate is not in the atlas."
- "This page could not load. Retry when you are ready."
- "Explore the map, enter the journey, save the story."

Arabic strings are translations of the same keys, not a separate voice system. Several Arabic lines use feminine second-person forms in seed content; UI chrome in `lib/copy.ts` is generally imperative or nominal ("اشترك", "بحث").

Do not switch the product to generic SaaS language ("Get started", "Oops", "Something went wrong") when an atlas-coordinate phrase already exists.

## Rules

### rule/copy-keys-bilingual

- Scope: public UI strings.
- Rule: new public chrome, empty, error, and action labels go in `lib/copy.ts` with both `en` and `ar`.
- Why: locale routes render through `t()`.
- Exceptions: Desk UI stays English-only by owner decision (2026-12-31). Do not bilingualize Desk chrome. Public strings still need `en` and `ar`.
- Source: `lib/copy.ts`, `app/[locale]/*`.

### rule/copy-reuse-keys

- Scope: public actions and states.
- Rule: reuse existing keys (`share`, `copied`, `copyFailed`, `searchRetry`, `close`, `bookmark`, `bookmarked`) before inventing synonyms.
- Source: `lib/copy.ts`.

### rule/copy-newsletter-api-language

- Scope: newsletter subscribe.
- Rule: the client prefers `t("newsletterSuccess")` / `t("newsletterError")` for its own success and catch paths. The API currently returns English `message` strings (`Please enter a valid email.`, `Too many requests.`, `Subscribed successfully.`). The form shows `data.message` on unsuccessful responses.
- Why: Arabic readers can see English API text on validation failure.
- Status: observed behavior, not an accepted bilingual API standard. See `coverage-gaps.md`.

### rule/copy-accessible-names

- Scope: controls.
- Rule: icon-only or ambiguous controls need an accessible name. Gallery previous/next, search, menu, and bookmark remove already do this in `en`/`ar`.
- Exceptions / gaps: `ScrollCue` uses `aria-label="Scroll"`; `VideoEmbed` uses `title="Video"`; atlas SVG uses `aria-label="Africa atlas"`.

### rule/copy-pending-labels

- Scope: submitting controls.
- Rule: keep the user oriented while a request is in flight. Current implementations vary: newsletter submit becomes `…`; login submit becomes `Entering…`; search shows a separate `Searching` caption.
- Status: no single accepted pending-label standard. Do not spread `…` or English pending words onto new public controls without owner approval.

## Case and typography interaction

`body` is uppercase. Long reading copy opts into `normal-case`. Do not put paragraph-length newsletter or story text in uppercase unless matching an existing caption treatment.

Header language switch shows `EN` and `AR`. The unused `language` copy key is `EN` / `ع`. Do not swap the header to `ع` without an owner decision.

## Desk copy

Desk labels stay hardcoded English (`Overview`, `Save`, `Sign out`, `Invalid desk password.`, `Continue as Maryam Rashid`, demo password hint). That is an accepted owner decision, not an open localization gap.

Do not add Arabic Desk chrome. Do not use Desk English as a license to add untranslated **public** strings. Content fields the Desk edits (story title/excerpt, bio, SEO titles) remain bilingual because they publish to the atlas.
