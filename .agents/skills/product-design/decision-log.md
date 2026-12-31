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
