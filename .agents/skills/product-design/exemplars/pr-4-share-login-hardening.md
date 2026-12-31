# Exemplar: PR #4 ShareToolbar and LoginForm hardening

- PR: https://github.com/MOHAMEDBAKULY/sahani-ke/pull/4
- Merged: 2026-12-29
- Title: Harden ShareToolbar clipboard flow and LoginForm open redirect
- Surfaces: story share control, Desk login

## Decision worth repeating

Treat cancel, failure, and redirect as first-class user outcomes. A share cancel is not a copy. A clipboard failure needs a visible and announced recovery. A login `next` value is untrusted input.

Repeat these choices:

- If `navigator.share` rejects with `AbortError`, stop. Do not fall through to clipboard.
- Use clipboard only when native share is missing or fails for another reason.
- Wrap `clipboard.writeText` and show `copyFailed` in EN/AR when copy cannot complete.
- Announce copied/failed through `aria-live="polite"`.
- Reset the share label after 2s; clear the timer on repeat clicks and unmount.
- Give the Desk password a visually hidden label, `autoComplete="current-password"`, and `required`.
- Disable login actions while pending so a double click cannot submit twice.
- Catch login network failure and surface it with `role="alert"`.
- Allow `?next=` only for same-origin paths starting with `/`; reject `//` and `\`; otherwise send the editor to `/dashboard`.

## Why it matters

Share sits on the story reading path. Copying after the reader cancelled the share sheet is a surprising side effect. Login sits in front of the Desk; an open redirect would send an authenticated editor off-site.

## Known flaws (do not copy)

- Login UI, including pending `Entering…` and error strings, stays English-only by owner decision (2026-12-31).
- Demo continue and the visible demo password hint are accepted Desk login behavior (owner decision 2026-12-31). Do not remove them in a harden pass.
- Share press motion is present; this PR did not re-verify 1440 / 1024 / 768 / 390 in the written record.

## Evidence

Merged PR body and current `ShareToolbar.tsx`, `LoginForm.tsx`, `lib/copy.ts` (`copied`, `copyFailed`).
