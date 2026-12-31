# Resilience

Load for overflow, localization, extreme data, maps, and network or error behavior.

## Locale and direction

- Locales: `en`, `ar`. Default `en`. Helpers: `lib/i18n.ts`.
- Public copy keys in `lib/copy.ts` must include both languages.
- `localize()` falls back to `en` when a field is missing.
- Dates: `en-GB` or `ar`. Money: USD via `en-US`, KES via `en-KE`, with `USD_TO_KES = 129`.
- Currency preference is client-only (`sahani.currency`), default USD, shared through `Providers`.

When changing public UI, verify `/en/...` and `/ar/...`. Arabic body copy is often longer; titles use wrapping (`break-words`, `text-balance`, `clamp`) on bookmarks, 404, and error pages.

## Reachable public states (verified)

| Surface | States that exist in code |
| ------- | ------------------------- |
| Locale routes | loading skeleton, error with Retry, 404 with Destinations/Stories exits |
| Search | idle, loading caption, results groups, empty "No matches on this coordinate.", error + Retry, `?q=` URL sync |
| Bookmarks | hydration skeleton, empty + Browse stories, populated, remove |
| Newsletter | idle, pending, success, validation/network error |
| Share | idle, native share, copied, copy failed; canceling native share does nothing |
| Atlas | Mapbox when `NEXT_PUBLIC_MAPBOX_TOKEN` is set (production direction). SVG map remains a no-token fallback in current code, not the production map. |
| Gallery | closed, open, previous/next, close |

Do not invent billing, account, or offline-app states. They are not in this product.

## Network and abort

- Search aborts in-flight requests and ignores `AbortError` (PR #1).
- Share ignores `AbortError` from `navigator.share` and only then falls back to clipboard (PR #4).
- Newsletter and login catch network failure and keep the form usable.
- Login pending disables both buttons.

## Maps

- Owner decision (2026-12-31): Mapbox is the production map. SVG is not the production direction.
- Without a Mapbox token, current code still renders the SVG `AtlasMap`. Treat that as a fallback in shipped code, not as the map to extend for production.
- With a token, `MapboxAtlas` mounts. Marker click currently does not open a destination card. Treat that as a coverage gap against the Mapbox direction.
- Mapbox load failure is swallowed; `AtlasSection` does not currently swap to another map after a Mapbox mount failure.

## Content extremes

- Destination hero uses `.display-line` and `slice(0, 12)` on the localized name — long names are truncated in the hero. Flag this when changing destination headers; do not spread the truncation without an owner decision.
- Home hero `.display-line` is nowrap and overflow hidden.
- Practical costs depend on currency; missing optional fields are omitted rather than shown empty.
- Images come from Unsplash (and YouTube thumbs). Broken remote images are not given a dedicated empty treatment.

## Persistence

- Bookmarks: `localStorage` `sahani.bookmarks`. Invalid JSON becomes an empty list.
- Newsletter dismiss/done: `sessionStorage` keys `sahani.newsletter.dismissed` and `sahani.newsletter.done`.
- CMS overlay: `data/.store.json` when present, otherwise `data/seed.ts`.

## Reduced motion

Respect `prefers-reduced-motion`. Verified handling exists in header, newsletter modal, gallery, share press, outlined buttons, bookmarks exit, and loading pulses. Auto-playing trip route highlight does not.

## What not to assume

- No service worker or offline reading mode.
- No reader accounts. Bookmarks are device-local.
- Dashboard has no locale loading/error/not-found files of its own.
