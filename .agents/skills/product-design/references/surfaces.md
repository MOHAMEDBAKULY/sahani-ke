# Surfaces

Load to identify the surface and which references to open next.

Public pages share `SiteHeader`, `SiteFooter`, and `NewsletterModal` unless noted. Locale comes from `/{locale}`.

## Public atlas

| Surface | Route / entry | Primary job | Also load |
| ------- | ------------- | ----------- | --------- |
| Home | `/{locale}` | Enter the atlas, scan featured places and notes, subscribe | `interface-quality.md`, `copy.md`, atlas notes below |
| Destinations index | `/{locale}/destinations` | Choose a place | `copy.md` |
| Destination detail | `/{locale}/destinations/[slug]` | Understand a place, practical notes, related stories/guides | `resilience.md` |
| Stories index | `/{locale}/stories` | Choose a field note | `copy.md` |
| Story detail | `/{locale}/stories/[slug]` | Read, bookmark, share, open gallery | `patterns.md`, exemplars for share |
| Trips index / detail | `/{locale}/trips`, `/{locale}/trips/[slug]` | Follow a journey and route | `resilience.md` |
| Guides index / detail | `/{locale}/guides`, `/{locale}/guides/[slug]` | Read practical notes | `copy.md` |
| Search | `/{locale}/search?q=` | Find stories, destinations, trips, guides | `resilience.md`, PR #1 exemplar |
| Bookmarks | `/{locale}/bookmarks` | Return to saved stories | `resilience.md`, PR #1 exemplar |
| 404 / error / loading | `app/[locale]/not-found.tsx`, `error.tsx`, `loading.tsx` | Recover or wait | `copy.md`, PR #2 exemplar |

Home regions, in order: dark hero with header, tagline/bio, atlas (`#atlas`), featured destinations, featured journey, latest field notes, collections, inline newsletter, footer, delayed newsletter modal.

## Chrome

| Surface | File | Notes |
| ------- | ---- | ----- |
| Header | `components/site/SiteHeader.tsx` | Wordmark Sahani.KE, nav, EN/AR, USD/KES, Menu below `lg`, Show atlas |
| Footer | `components/site/SiteFooter.tsx` | About Maryam, social, search, Desk link |
| Newsletter modal | `components/site/NewsletterForm.tsx` | Owner decision: keep the 12s home auto-open unless dismissed or subscribed this session |
| Atlas | `components/atlas/AtlasSection.tsx` | Country, content type, and category filters. Production map is Mapbox; SVG is not the production direction. |

Header/newsletter accessibility decisions: `exemplars/pr-3-header-newsletter-a11y.md`.

## Desk

| Surface | Route | Notes |
| ------- | ----- | ----- |
| Login | `/dashboard/login` | English-only. Keep password, demo continue, and visible demo password hint; `?next=` same-origin only |
| Overview | `/dashboard` | Counts and story statuses |
| Stories / editor | `/dashboard/stories`, `/dashboard/stories/[id]` | EN/AR title and excerpt, status, schedule |
| Trips, destinations, guides, media, newsletter | matching `/dashboard/...` | Editorial lists |
| Translations | `/dashboard/translations` | Side-by-side EN/AR story review |
| Settings | `/dashboard/settings` | Bio, social, SEO titles |
| Preview | `/dashboard/preview/stories/[slug]` | Draft preview |

Desk chrome stays English-only by owner decision (2026-12-31). Do not bilingualize it. Login hardening: `exemplars/pr-4-share-login-hardening.md`.

Unauthenticated dashboard requests redirect to `/dashboard/login?next=...` (`middleware.ts`).

## Routing cheatsheet

- Copy change → `copy.md` + `glossary.md`
- New public string → add `en` and `ar` in `lib/copy.ts`
- Overlay → `patterns.md` dialog/menu rules + reduced motion
- Share / login → PR #4 exemplar
- Header / newsletter → PR #3 exemplar
- Search / bookmarks → PR #1 exemplar
- Route states / lightbox → PR #2 exemplar
- Unknown standard → `coverage-gaps.md`
