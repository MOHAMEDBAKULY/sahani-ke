# Rules

Stable IDs for Sahani.KE product-design rules. Judgment stays here. Lint candidates are listed separately.

Each accepted rule needs owner approval before it is treated as a new standard. Rules below are either verified shipped behavior or explicit skill operating rules from this change.

## rule/load-skill-for-ui

- Scope: repository agents
- Rule: load this skill for work that changes what a user sees, understands, chooses, or does. Skip backend-only, telemetry-only, and test-only work.
- Source: root `AGENTS.md`

## rule/public-copy-bilingual

- Scope: public UI
- Rule: public chrome and state strings live in `lib/copy.ts` with `en` and `ar`.
- Source: `lib/copy.ts`

## rule/zero-radius-no-shadow

- Scope: visual chrome
- Rule: keep radius 0 except `.circle`; keep shadows off.
- Source: `app/globals.css`

## rule/reuse-outlined-action

- Scope: primary actions
- Rule: use `OutlinedButton` / `.outlined-btn` unless the control is navigation or an inline editorial link.
- Source: `components/ui/OutlinedButton.tsx`, `patterns.md`

## rule/dialog-focus

- Scope: newsletter modal, gallery lightbox, and any new dialog
- Rule: label the dialog, trap focus, close on Escape, return focus to the trigger, respect reduced motion.
- Source: PR #2, PR #3, `GalleryLightbox`, `NewsletterModal`

## rule/header-menu-a11y

- Scope: compact header
- Rule: localized Menu/Close labels, `aria-expanded`/`aria-controls`, Escape and outside dismiss, focus return, `aria-current` on the active page.
- Source: PR #3

## rule/share-cancel-is-not-copy

- Scope: `ShareToolbar`
- Rule: canceling the native share sheet must not copy the link. Clipboard is the fallback when share is missing or fails for another reason. Announce copied/failed.
- Source: PR #4

## rule/login-next-same-origin

- Scope: Desk login
- Rule: post-login `next` must be a same-origin path; reject `//` and backslash tricks; otherwise `/dashboard`.
- Source: PR #4, `LoginForm`

## rule/reduced-motion

- Scope: any new motion
- Rule: honor `prefers-reduced-motion`. Overlay motion in header, newsletter, and gallery already does.
- Source: `interface-quality.md`

## rule/verify-viewports

- Scope: user-facing UI changes
- Rule: verify rendered UI at 1440, 1024, 768, and 390 px. Public surfaces also need `en` and `ar`.
- Source: owner skill adaptation for this repo

## rule/desk-english-only

- Scope: Desk chrome, login, dashboard labels and errors
- Rule: keep the Desk English-only. Do not bilingualize Desk UI. Public atlas strings still need `en` and `ar`.
- Source: owner decision 2026-12-31, `decision-log.md`

## rule/newsletter-home-auto-open

- Scope: home newsletter modal
- Rule: keep the 12-second auto-open on home. Honor session dismiss and done flags. Do not auto-open on other routes.
- Source: owner decision 2026-12-31, `decision-log.md`

## rule/mapbox-production-map

- Scope: public atlas maps
- Rule: Mapbox is the production map. Do not treat the SVG atlas as the production direction.
- Source: owner decision 2026-12-31, `decision-log.md`

## rule/desk-demo-login

- Scope: `/dashboard/login`
- Rule: keep demo Desk login and the visible demo password hint. Keep same-origin `next` checks.
- Source: owner decision 2026-12-31, `decision-log.md`

## rule/no-invented-standards

- Scope: this skill
- Rule: unverified claims go to `coverage-gaps.md`. New standards need owner approval and a `decision-log.md` entry.
- Source: skill `AGENTS.md`

---

## Lint candidates (not implemented)

These are **not** active lint rules. They are candidates only. None were added in this change because each still has false-positive risk or needs an owner decision.

| Candidate | Why it might lint | Why it is not a rule yet |
| --------- | ----------------- | ------------------------ |
| Public JSX string literals that are not `t()` / `localize()` | Objective-ish | Desk is English-only; brand names; category identifiers; high false-positive risk |
| `box-shadow` or non-zero `border-radius` outside `.circle` | Matches CSS policy | Global CSS already forces both; a lint would duplicate runtime CSS |
| Icon button without accessible name | Common a11y check | `eslint-config-next` already covers some cases; remaining names need product language |
| `next/font/google` usage | Would have caught nothing about fetch failure | Font loading is an environment/network issue, not a product-design lint |
| Require `prefers-reduced-motion` near `setInterval` / animation | Motion policy | Hard to detect reliably; `TripRouteMap` would fail today — owner should decide whether to change the map first |

If a candidate later becomes objective, low false-positive, and has a concrete fix, add the lint in a separate change after owner approval.
