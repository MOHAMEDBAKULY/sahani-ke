<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Sahani.KE agent instructions

## Product design

When work changes what a user sees, understands, chooses, or does, load `.agents/skills/product-design/` before proposing or editing UI.

Load when:

- shaping, implementing, reviewing, rewriting, or hardening user-facing pages and components
- changing copy, accessible names, interaction, accessibility, responsive behavior, or reachable states
- changing backend behavior that alters a user-visible outcome (errors, redirects, search, newsletter, auth, published content)

Skip when the work is:

- backend-only with no user-visible effect
- telemetry-only
- test-only with no shipped UI impact

Follow the skill-local `AGENTS.md` for load order, validation, and governance. New product-design standards need the repository owner's approval and a `decision-log.md` entry.
