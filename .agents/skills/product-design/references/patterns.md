# Patterns

Repeated interaction patterns verified in shipped code. Prefer these over new chrome.

## Outlined action

Primary actions use `.outlined-btn` or `OutlinedButton`: transparent fill, 1px currentColor border, 10px uppercase mono, 12×16 padding. Hover/focus-visible fills with a 12% currentColor mix. Disabled opacity 0.55.

`OutlinedButton` renders a `Link` when `href` is set, otherwise a `button`.

## Inline editorial link

Story and destination prose links use `.inline-link` (Times, underline, sentence case). Caption-style underlined links also appear in lists (`className="caption underline"`).

## Header menu (below `lg`)

- Toggle label switches between `navMenu` and `navCloseMenu`.
- `aria-expanded` and `aria-controls`.
- Escape and outside pointer close the menu; focus returns to the toggle.
- Path change closes the menu.
- Motion 220ms unless reduced motion.

Source: PR #3, `SiteHeader`.

## Modal dialog

Used by newsletter and gallery:

- `role="dialog"` `aria-modal="true"` labelled by a title id
- initial focus on Close
- Tab cycle inside the dialog
- Escape closes
- backdrop click closes
- focus returns to the trigger
- body scroll lock in the gallery
- reduced motion skips the 220ms wait

Do not nest dialogs. There is no shipped nested-modal pattern.

## Newsletter timing

On home only, if the session has not dismissed or completed subscribe, the modal opens after 12 seconds. Manual close writes `sahani.newsletter.dismissed`. Success writes `sahani.newsletter.done`. A persistent "Join the dispatch" trigger remains available.

Whether a 12-second auto-open is the long-term standard is an owner question; it is current behavior.

## Search

- Debounce 180ms
- Abort previous request
- Sync `?q=` with `router.replace(..., { scroll: false })`
- Loading caption, error + Retry, empty coordinate message
- Results grouped as Stories, Destinations, Trips, Guides

## Bookmarks

- `Bookmark` / `Saved` toggle with `aria-pressed`
- List waits for client hydration before empty or populated
- Empty state includes hint + Browse stories
- Remove names the story; exit motion 200ms unless reduced motion

## Share

1. If `navigator.share` exists, call it with title + current URL.
2. If the user cancels (`AbortError`), stop.
3. Otherwise copy the URL.
4. Success: button label `Link copied` and polite live announcement.
5. Failure: `Could not copy link`.
6. Status resets after 2s; timer cleared on repeat and unmount.

Source: PR #4.

## Login redirect

After success, `?next=` is used only when it is a same-origin path starting with `/` and not `//` or containing `\`. Otherwise `/dashboard`.

Source: PR #4. Middleware sets `next` to the attempted dashboard path.

## Currency

Header `USD` / `KES` buttons with `aria-pressed`. Practical panel stay/food amounts follow the selection.

## Filters

Atlas filters are native `<select>` elements with visible caption labels: Country, Content type, Category.

## Map pin

SVG pins are keyboard-activatable (`Enter` / Space) and named with the localized destination. Selection opens a card with destination CTA and Close.

## Locale and currency switching

Locale switch keeps the current path via `switchLocalePath`. Currency switch does not change the URL.
