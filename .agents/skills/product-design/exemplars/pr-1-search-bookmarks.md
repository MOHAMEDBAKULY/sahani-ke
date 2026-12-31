# Exemplar: PR #1 search and bookmarks

- PR: https://github.com/MOHAMEDBAKULY/sahani-ke/pull/1
- Merged: 2026-11-29
- Title: Sturdier search and bookmarks
- Surfaces: `/{locale}/search`, `/{locale}/bookmarks`

## Decision worth repeating

Keep the visual language and fix the states the reader can actually reach: in-flight search, failed search, URL query, bookmark hydration, empty saved list, and remove.

Repeat these choices:

- Abort the previous search request; ignore `AbortError`.
- Show a quiet Searching caption, then results, empty, or error + Retry.
- Keep `?q=` in the URL with `router.replace` and no scroll jump; initialize from the URL.
- Use `type="search"` and a localized `aria-label`.
- Do not flash the bookmarks empty state before `localStorage` is ready; show a skeleton.
- Empty bookmarks offer a hint and Browse stories.
- Remove names the story, uses a short exit motion, and skips that motion under reduced motion.
- Add new strings in both `en` and `ar`.

## Why it matters

Search and bookmarks are return paths. A stale response, a missing Retry, or an empty flash makes the atlas feel broken even when the catalog is fine.

## Known flaws (do not copy)

- Search still auto-focuses the field on load.
- Bookmarks hydration skeleton is a reasonable pattern; copying pulse without `motion-safe` would ignore reduced motion.

## Evidence

Merged PR body and current `SearchClient.tsx`, `BookmarksList.tsx`, `lib/bookmarks.ts`.
