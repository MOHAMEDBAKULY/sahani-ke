# Glossary

Canonical names verified in this repository. If a name is missing here, do not invent a synonym in UI.

| Name | Meaning | Source |
| ---- | ------- | ------ |
| Sahani.KE | Product / wordmark | `SiteHeader`, `settings.wordmark`, metadata template `%s — Sahani.KE` |
| Maryam Rashid | Author / editor persona | seed settings `name`, hero byline, login demo CTA |
| Atlas | The map-led public product; also the home `#atlas` section | `navAtlas` "Show atlas", `AtlasSection` |
| Field notes / Stories | Editorial articles | `latestStories` "Latest field notes", nav "Stories" |
| Destinations | Places | nav + routes |
| Trips | Dated journeys | nav + routes |
| Guides | Practical articles | nav + routes |
| Bookmarks | Reader-saved stories | nav; stored locally |
| Weekly dispatch | Newsletter | `newsletterTitle` |
| Desk | Editorial admin | footer "Desk", login title "Editorial desk", dashboard wordmark "Desk" |
| Practical notes | Destination facts panel | `practical` |
| Collections | Home groupings: Safari circuit, Indian Ocean, Capitals after rain | `COLLECTIONS` in `data/seed.ts` |
| EN / AR | Public locales | header switch; `Locale` type |
| USD / KES | Display currencies | header toggles |

## Story categories (English identifiers in types)

- Luxury Safari
- Coastal Retreat
- Cultural Discovery
- Urban Editorial
- Culinary Journey

These category strings are shown untranslated in current public UI. That is observed, not an accepted localization standard.

## Countries in seed

Kenya, Tanzania, Rwanda, Egypt, South Africa, Morocco — with Arabic names in seed data.

## Do not use

- "Geist" as the product typeface. README still mentions Geist from the Next.js starter; `lib/fonts.ts` loads Bebas Neue, JetBrains Mono, and Noto Sans Arabic.
- "F37 Stout" as the loaded family. The CSS variable is `--font-f37stout`, but the file loads Bebas Neue.
- Vercel, Geist, or dashboard vocabulary from other products.
