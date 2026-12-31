# Product judgment

Load when the work can change a user's task, default, scope, consequence, navigation, or reachable states.

## Product

Sahani.KE is a bilingual editorial travel atlas by Maryam Rashid. Seed and settings copy describe it as a digital atlas of East Africa and beyond: photographs, routes, and practical notes from Kenya, Tanzania, Rwanda, Egypt, South Africa, and Morocco. The map is the door.

Canonical names live in `references/glossary.md`. Do not rename the product, author, or Desk without owner approval.

## Who acts

| Actor | Job | Surfaces |
| ----- | --- | -------- |
| Reader | Explore destinations, stories, trips, and guides; search; save stories; subscribe to the weekly dispatch; switch EN/AR and USD/KES | `/{locale}/...` |
| Editor | Sign in to the Desk, review and edit stories, translations, media, newsletter, and settings | `/dashboard`, `/dashboard/login` |

Public routes are locale-prefixed (`en`, `ar`). `/` redirects to `/en`. Dashboard routes are not locale-prefixed.

## Objects

- **Destination** — place with practical notes, gallery, related stories and guides.
- **Story** — field note with category, destination, optional trip, gallery, optional audio/video.
- **Trip** — dated journey with a route and related stories.
- **Guide** — practical article tied to a destination.
- **Bookmark** — reader-saved story id in `localStorage` (`sahani.bookmarks`).
- **Dispatch** — weekly newsletter subscription.
- **Desk** — editorial admin for the same content.

Content statuses in types: `draft`, `scheduled`, `published`, `archived`. Public lists use published content (`lib/cms.ts`).

## Brief template

For material changes, write:

- User
- Job
- Current behavior
- Desired outcome
- Success signal
- Non-goals
- Object
- Scope
- Action
- Consequence
- Reversibility
- Permissions
- Open decisions

## Judgment rules

- Start from the reader's or editor's job. The atlas, story, or Desk task comes before decoration.
- Keep public reading and Desk editing as separate jobs. Do not leak Desk chrome into the public atlas, or public marketing language into Desk forms, without an owner decision.
- Prefer reuse of existing surfaces: header, footer, atlas, practical panel, gallery lightbox, newsletter, search, bookmarks, outlined button.
- A backend change that alters search results, subscribe success, login redirect, published visibility, or bookmark persistence is user-facing.
- If the job, default, or consequence is unsettled, stop in Shape and ask the owner. Do not hide the choice inside implementation.

## Accepted product decisions

Owner decisions dated 2026-12-31. Follow `decision-log.md`.

- The Desk stays English-only.
- Keep the 12-second newsletter auto-open on home.
- Mapbox is the production map. The SVG atlas is not the production direction.
- Keep the demo Desk login and the visible demo password hint.

## Open product questions

These are not settled standards. See `coverage-gaps.md`.

- Font naming (`--font-f37stout` vs loaded Bebas Neue).
- Which remaining coverage gap becomes a standard first.
- Whether newsletter confirmation email is required before a subscriber is treated as confirmed.
