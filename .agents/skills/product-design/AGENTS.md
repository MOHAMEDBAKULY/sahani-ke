# Product design skill — load order, validation, governance

This folder is the product-design skill for Sahani.KE. Coding agents that touch user-facing work load it from the repository root `AGENTS.md`.

## Load order

1. Repository root `AGENTS.md`.
2. This file (`.agents/skills/product-design/AGENTS.md`).
3. `SKILL.md` — resolve request mode first.
4. Routed references under `references/`, in this order when they apply:
   - `product-judgment.md` for material product or flow decisions
   - `surfaces.md` to identify the surface and which other files to open
   - `interface-quality.md` for layout, type, color, motion, and accessibility
   - `copy.md` and `glossary.md` for language and canonical names
   - `patterns.md` for repeated interaction patterns
   - `resilience.md` for overflow, EN/AR, maps, network, and extreme data
   - `references/rules.md` for stable rule IDs
   - `coverage-gaps.md` when a decision is not yet a standard
5. Matching files in `exemplars/` when the surface or pattern appears there.
6. `decision-log.md` when a candidate standard, exception, or owner decision is in play.

Do not duplicate canonical sources. Component behavior lives in the code. Tokens live in `app/globals.css`. Public strings live in `lib/copy.ts`. Locale helpers live in `lib/i18n.ts`.

## Validation

Before treating guidance as current:

- Confirm the cited file, PR, or token still exists in this repository.
- Treat shipped code as evidence of what exists, not automatic proof that it is correct.
- If a claim cannot be verified from the repo, a merged PR, or an owner decision, record it in `coverage-gaps.md` or as an open question. Do not invent a standard.
- Report which surfaces and references were loaded when the work is Review, or when asked.

## Governance

- New standards, policy choices, and unresolved product decisions stay with the repository owner (Mohamed Bakuly).
- Adding or changing a rule requires current-source verification, owner approval, and an entry in `decision-log.md`.
- Record scope, rationale, evidence, exceptions, and a bad/good example.
- Prefer the narrowest destination: canonical source, routed reference, exemplar, lint/eval check, or coverage gap.
- Keep deterministic checks mechanical. Keep judgment in prose with its evidence and degree of freedom.
- Never promote one screenshot, one shipped file, or one reviewer comment into a universal rule by itself.
- A lint rule is appropriate only when the failure is objective, low false-positive, and has a concrete fix. Otherwise list it as a candidate in `references/rules.md`.
- Exemplars document decisions worth repeating. Known flaws in shipped code stay labeled as flaws, not as patterns to copy.
