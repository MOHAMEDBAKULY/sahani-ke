# Decision log

New product-design standards need the repository owner's approval and an entry here.

Format:

```
## YYYY-MM-DD — {title}
Status: proposed | accepted | rejected
Approver:
Scope:
Decision:
Rationale:
Evidence:
Exceptions:
```

---

## 2026-12-31 — Adopt product-design skill structure

Status: proposed
Approver: pending repository owner
Scope: repository agent guidance only; no app behavior change
Decision: Add `.agents/skills/product-design/` and a root `AGENTS.md` trigger so coding agents load product and UI judgment for user-facing work, and skip backend-only, telemetry-only, and test-only work.
Rationale: Vercel's product-design pattern, adapted from the owner's generic skill, keeps accepted decisions next to the code.
Evidence: https://vercel.com/blog/teaching-agents-product-design-at-vercel; owner `product-design` skill; Sahani.KE source and merged PRs #1–#4.
Exceptions: Does not approve new product behavior, lint rules, or fixes for known coverage gaps.
Open decisions: owner acceptance of this skill as canonical guidance; which coverage gaps to resolve first.

## 2026-12-31 — Record shipped PR decisions as exemplars, not new product policy

Status: proposed
Approver: pending repository owner
Scope: exemplars for PRs #1–#4
Decision: Document merged PR decisions worth repeating. Known flaws stay in coverage gaps.
Rationale: Exemplars teach why a change shipped. They are evidence, not a license to copy every remaining defect.
Evidence: GitHub PRs https://github.com/MOHAMEDBAKULY/sahani-ke/pull/1 through `/4`.
Exceptions: None.

## 2026-12-31 — Desk stays English-only

Status: accepted
Approver: repository owner
Scope: Desk chrome, login, and dashboard UI (`/dashboard`, `/dashboard/login`)
Decision: The Desk stays English-only. Do not bilingualize Desk labels, errors, or layout chrome.
Rationale: Owner decision on PR #5. Public atlas routes remain EN/AR; the editorial Desk is a separate English surface.
Evidence: Owner answers on https://github.com/MOHAMEDBAKULY/sahani-ke/pull/5; current Desk UI in `app/dashboard/` and `components/dashboard/`.
Exceptions: Story and settings content fields remain bilingual (`en`/`ar`) because they edit public atlas content. Public strings still belong in `lib/copy.ts` with both locales.
Bad example: Adding Arabic Desk nav labels or translating `Invalid desk password.` as part of an unrelated Desk change.
Good example: Keep Desk chrome in English; keep public `/ar` pages on `t()` keys.

## 2026-12-31 — Keep the 12-second newsletter auto-open on home

Status: accepted
Approver: repository owner
Scope: `NewsletterModal` on `/{locale}` home
Decision: Keep the 12-second newsletter auto-open on home.
Rationale: Owner decision on PR #5. The delay, session dismiss/done flags, and persistent "Join the dispatch" trigger stay the intended home behavior.
Evidence: Owner answers on https://github.com/MOHAMEDBAKULY/sahani-ke/pull/5; `components/site/NewsletterForm.tsx`.
Exceptions: Do not auto-open off home. Do not reopen in the same session after dismiss or successful subscribe (`sahani.newsletter.dismissed`, `sahani.newsletter.done`).
Bad example: Removing the timer, or auto-opening on story pages.
Good example: Home waits 12 seconds, then opens the existing accessible dialog unless the session already dismissed or subscribed.

## 2026-12-31 — Mapbox is the production map

Status: accepted
Approver: repository owner
Scope: public atlas maps (`AtlasSection`, destination maps, production deploys)
Decision: Mapbox is the production map. The SVG atlas is not the production direction.
Rationale: Owner decision on PR #5. New map work should target Mapbox, not extend the SVG atlas as the live product map.
Evidence: Owner answers on https://github.com/MOHAMEDBAKULY/sahani-ke/pull/5; `components/atlas/AtlasSection.tsx`, `MapboxAtlas.tsx`.
Exceptions: Current code still renders the SVG atlas when `NEXT_PUBLIC_MAPBOX_TOKEN` is unset. That fallback is implementation evidence, not a production standard. Do not treat SVG as the map to polish for production.
Bad example: Investing in SVG pin cards as the production map experience.
Good example: Production map work uses Mapbox; missing token, marker interaction, and load-failure behavior are implementation gaps against that direction.

## 2026-12-31 — Keep demo Desk login and the visible demo password hint

Status: accepted
Approver: repository owner
Scope: `/dashboard/login` (`LoginForm`)
Decision: Keep the demo Desk login (`Continue as Maryam Rashid`) and the visible demo password hint.
Rationale: Owner decision on PR #5. Demo access is accepted Desk login behavior, not a leftover to remove in a hardening pass.
Evidence: Owner answers on https://github.com/MOHAMEDBAKULY/sahani-ke/pull/5; `components/dashboard/LoginForm.tsx`.
Exceptions: Same-origin `?next=` checks from PR #4 still apply. Do not weaken redirect safety while keeping demo login.
Bad example: Removing the demo button or hiding the hint because it looks unfinished.
Good example: Keep password login, demo continue, and the visible hint; keep pending, error, and `next` hardening.
