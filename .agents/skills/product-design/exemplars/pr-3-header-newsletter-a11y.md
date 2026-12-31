# Exemplar: PR #3 header and newsletter accessibility

- PR: https://github.com/MOHAMEDBAKULY/sahani-ke/pull/3
- Merged: 2026-12-19
- Title: Harden SiteHeader and newsletter modal accessibility
- Surfaces: compact header menu, newsletter modal and form

## Decision worth repeating

Harden the existing brutalist chrome instead of replacing it. Keep zero radius, EN/AR, and RTL, and make the compact menu and newsletter dialog operable by keyboard and assistive tech.

Repeat these choices:

- Localize the menu toggle (`navMenu` / `navCloseMenu`) instead of leaving English-only labels.
- Expose `aria-expanded` / `aria-controls` on the toggle, `aria-current="page"` on the active route and locale, and `aria-pressed` on USD/KES.
- Close the menu on Escape and outside pointer, then return focus to the toggle.
- Treat the newsletter as a real dialog: `role="dialog"`, `aria-modal`, labelled title, initial focus, focus trap, Escape/backdrop dismiss, focus return.
- Remember a manual dismiss in `sessionStorage` so the 12s auto-open does not immediately fight the reader.
- Disable email and submit while the subscribe request is pending.
- Announce success with `role="status"` and errors with `role="alert"`.
- Keep overlay motion short (220ms), origin-aware, and skipped under `prefers-reduced-motion`.
- Restore visible `:focus-visible` outlines rather than inventing a new focus style.

## Why it matters

On a phone, the header is the reader's map of the atlas. If Menu is unlabeled, cannot close, or drops focus, the primary navigation job fails. The newsletter is a second overlay on the same site; it needs the same dialog discipline.

## Known flaws (do not copy)

- Newsletter pending label is still `…`.
- API validation messages can still surface in English.
- Auto-open after 12s is now an accepted owner decision (2026-12-31): keep it on home, with the existing session dismiss/done flags.
- PR verification listed lint, TypeScript, and build; it did not record rendered checks at 1440 / 1024 / 768 / 390.

## Evidence

Merged PR body and current `SiteHeader.tsx`, `NewsletterForm.tsx`, `lib/copy.ts`, `app/globals.css`.
