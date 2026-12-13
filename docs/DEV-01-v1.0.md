# CommitteeApp - Development Plan v1.0

**Document ID:** DEV-01
**Status:** Working reconstruction for review.

> Condensed working document reconstructed in chat; not a verbatim transcription
> of the unavailable original.

## Repository

The pnpm monorepo contains apps/web, packages/contracts,
packages/design-system, packages/test-fixtures, supabase, scripts and docs.

## Branching

Work uses small PR-sized branches. Main is protected by pull requests and the
required `verify` check. Direct pushes to main are not part of normal work.

## Phase 0

1. PR-01: repository skeleton, tooling, guards and CI.
2. PR-02: reconstructed documentation baseline.
3. PR-04: invariant register and RED test scaffolding.
4. PR-05: bootstrap ADMIN.
5. PR-06: core schema and entity manifest.
6. PR-07: RLS baseline.
7. PR-08: settings, General Reserve and Practice demo seed.
8. PR-09: backup and restore harness.

PR-03 was folded into PR-01.

## Phase 1

Build the RPC foundation, user provisioning and roles, deactivation and
handover, projects, categories, budgets, managers, lifecycle, demo reset,
official project views, capabilities and authentication shell.

## Phase 2

Build transaction effect views, derived financial state and the complete
DONATION_MEMBER vertical slice before adding other transaction types one at a
time. Include approval, rejection, receipt sequencing and reversal foundations.

## Phase 3

Build sign-in, password change, the five tabs (Home, Projects, +, Inbox and Me), donation entry
and approval workflows using server-provided capabilities.

## Later phases

Phase 4 adds closure, corrections, reports and audit usability. Phase 5 adds
pooja, Annadanam and inventory. Phase 6 adds notification completion, retention,
operational drills, accessibility, usability and release hardening.

## Coding rules

- Strict TypeScript.
- No floating-point money calculations.
- No direct browser financial writes.
- No role-string authorization logic in web UI.
- No browser-exposed service-role secret.
- No mutable stored balances.
- No silent deletion of financial history.
