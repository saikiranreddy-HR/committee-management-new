# CommitteeApp

Private financial accountability, project, pooja, Annadanam, inventory and
reporting PWA for one ~40-member Hindu festival/ritual committee.

The canonical source of truth is docs/FINAL-01-canonical-baseline-v5.0.md
(added in PR-02). Do not implement behaviour that is not covered by a document
in docs/ and a test that failed before the code existed.

## Non-negotiables

- Online-first. PostgreSQL is the only financial authority.
- Every financial mutation goes through a controlled RPC and needs an ADMIN
  checker who is not the maker. Self-approval is never allowed.
- Money is BIGINT minor units. No floating point. No INTEGER money columns.
- 43 entities, 87 invariants, 6 pillars. Scope changes need change control.
- The service-role key never reaches the browser.

## Quick start

    npm install -g pnpm@9.12.0
    pnpm install
    pnpm verify

## Database (from PR-06 onward)

    pnpm db:start
    pnpm db:test

## Layout

    apps/web                React + TypeScript (Vite) PWA
    packages/contracts      zod schemas, generated DB types, Capabilities
    packages/design-system  tokens only
    packages/test-fixtures  factories
    supabase/               migrations, RPCs, pgTAP tests, seed
    scripts/                guards, bootstrap, backup, restore drill
    docs/                   canonical specifications, invariant register

## Phase order

See docs/DEV-01-v1.0.md. Phase 0 builds the harness. No financial screen is
built until the DONATION_MEMBER vertical slice passes db, rls, concurrency,
component and e2e tests.
