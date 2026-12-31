# Interface quality

Load for implementation, material visual change, Harden, or full Review.

Canonical tokens and base styles: `app/globals.css`. Fonts: `lib/fonts.ts`. There is no `tailwind.config` file; Tailwind v4 tokens are declared in `@theme` inside `app/globals.css`.

## Visual language (verified in CSS)

- Palette: highlighter-mint `#e2ffcc`, sage-stone `#84907f`, carbon-ink `#161b13`, forest-charcoal `#2d3329`, topo-gray `#dde2e4`, pure-black `#000000`.
- Page background topo-gray; body text forest-charcoal.
- Section tones: `.section-dark` (carbon / mint), `.section-light` (topo / forest), `.section-sage`.
- Radius: `0` on tags, cards, buttons, and most elements. `.circle` is the exception (`999px`).
- Shadows: globally `none`.
- Body: JetBrains Mono via `--font-mono`, 16px, line-height 1.2, tracking `-0.01em`, `text-transform: uppercase`.
- Display: Bebas Neue loaded into `--font-f37stout`; used by `.font-display` and `.display-line`.
- Inline editorial links: `.inline-link` uses Times, sentence case, underline.
- Arabic: `[lang="ar"]` / `[dir="rtl"]` body uses Noto Sans Arabic and drops the negative tracking.
- Captions: `.caption` at 10px, uppercase.
- Spacing tokens in `@theme`: 5, 12, 16, 24, 40, 67, 70, 190 px. Page gutters in components are commonly `px-6` / `md:px-12`. Section vertical rhythm often uses `py-[67px]` or `py-[70px]`.
- Focus: `outline: 2px solid currentColor; outline-offset: 2px` on links, buttons, and fields.

Do not introduce rounded cards, drop shadows, or a second accent palette without owner approval.

## Type roles

| Role | Evidence |
| ---- | -------- |
| Wordmark / display titles | `.font-display`, often 40–48px, line-height 0.9 |
| Home hero | `.display-line` with `clamp(48px, 18vw, 366px)` and nowrap overflow hidden |
| UI chrome | `.caption` or inherited uppercase mono |
| Long reading | `text-[16px] normal-case` on excerpts, bios, story body |
| Editorial inline links | `.inline-link` |

`PortableBody` forces `h2` to uppercase display and blockquotes to Times with a start border.

## Components to reuse

- `OutlinedButton` / `.outlined-btn` for primary actions.
- `SiteHeader`, `SiteFooter`, `NewsletterModal` on public pages.
- `PracticalPanel` for destination practical notes.
- `GalleryLightbox` for photograph sets.
- `IconBadge` for decorative circular marks (`aria-hidden`).

## Motion

Verified patterns:

- Overlay open/close: 220ms, `cubic-bezier(0.23, 1, 0.32, 1)`, opacity + transform. Used by `SiteHeader` menu, `NewsletterModal`, `GalleryLightbox`.
- Press: `active:scale-[0.97]` over 150ms on several controls.
- `.outlined-btn` disables transition and press scale under `prefers-reduced-motion: reduce`.
- Loading and bookmark skeletons use `motion-safe:animate-pulse`.

When adding motion, match this language and provide a reduced-motion path. `TripRouteMap` auto-advances every 1600ms and does not currently check reduced motion — do not copy that gap.

## Responsive verification

Check rendered UI at **1440, 1024, 768, and 390** px.

Known breakpoint evidence:

- Header desktop nav is `lg:flex`; below that the Menu toggle appears.
- Many page grids switch at `md`.
- Header brand scales `text-[28px] sm:text-[40px]`.

Do not treat 360 px polish from PR #3 as a replacement for the 390 px check.

## Accessibility baseline (verified patterns, not a full audit)

- Public dialogs (`NewsletterModal`, `GalleryLightbox`) use `role="dialog"`, `aria-modal`, labelled title, Escape, focus trap, and focus return.
- Header menu toggle exposes `aria-expanded` / `aria-controls`; active nav and locale links use `aria-current="page"`; currency buttons use `aria-pressed`.
- Search input uses `type="search"` and `aria-label` from `searchLabel`.
- Bookmark toggle uses `aria-pressed`. Remove names the story in `aria-label`.
- Status: newsletter success `role="status"`, errors `role="alert"`. Share copy result uses `aria-live="polite"`.

Known gaps (do not copy as standards): unlabeled Desk fields, English-only Desk chrome, `ScrollCue` aria-label `"Scroll"`, `VideoEmbed` title `"Video"`, atlas SVG label `"Africa atlas"`.

## RTL

Root layout sets `lang` and `dir` from `x-locale`. Prefer logical properties (`start`/`end`, `ms`/`me`, `ps`/`border-s`) as `GalleryLightbox`, `SiteFooter`, and `PracticalPanel` already do in places. Gallery arrow keys invert in `ar`. Overlay transform origins flip for Arabic in the header menu and newsletter modal.
