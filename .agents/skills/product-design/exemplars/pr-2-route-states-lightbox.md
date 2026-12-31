# Exemplar: PR #2 locale route states and gallery lightbox

- PR: https://github.com/MOHAMEDBAKULY/sahani-ke/pull/2
- Merged: 2026-12-10
- Title: Add locale route states and gallery lightbox polish
- Surfaces: locale loading, error, 404, `GalleryLightbox`

## Decision worth repeating

Public locale routes need waiting, failure, and missing-content states that still look like Sahani.KE and still offer a next step. Photograph viewing is a dialog, not a naked overlay.

Repeat these choices:

- Provide `app/[locale]/loading.tsx`, `error.tsx`, and `not-found.tsx`.
- Localize loading, error, and 404 copy; 404 offers Destinations and Stories exits.
- Error retry uses the existing Retry label.
- Lightbox: Escape, arrow keys (inverted in Arabic), focus trap and return, body scroll lock, counter, clamped captions, short ease-out motion, reduced-motion fallback.

## Why it matters

A missing slug or a failed page should not dump the reader onto an unstyled default. A gallery without keyboard support fails the photograph job.

## Known flaws (do not copy)

- Error retry reuses `searchRetry`, which is acceptable reuse but not a dedicated error-retry key.
- Some gallery images still use empty alt text when no caption exists.
- Destination hero truncation (`slice(0, 12)`) was left unchanged.

## Evidence

Merged PR body and current locale state files plus `GalleryLightbox.tsx`.
