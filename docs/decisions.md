# CommitteeApp - Architecture Decision Record

> Condensed decisions reconstructed from the chat record; not a verbatim copy of
> an unavailable original register.

## D-001 PWA-first

Use one web-first PWA codebase rather than native applications for V1.

## D-002 PostgreSQL financial authority

Server-side database RPCs and transactions are authoritative; browser state is
not trusted for financial correctness.

## D-003 Online-first

Authoritative financial operations require connectivity. Offline drafts and
cache are non-authoritative.

## D-004 No double-entry ledger

Use the project transaction/effect model, not statutory double-entry accounting.

## D-005 Supabase Auth only

Supabase Auth owns credentials. Application tables hold profiles and roles, not a
second password store.

## D-006 Username authentication mapping

Usernames map to private synthetic authentication emails to simplify member
sign-in while remaining compatible with Supabase Auth.

## D-007 Universal ADMIN checker

Every transaction requires an ADMIN checker different from the maker.

## D-008 Immediate final approval

There is no delayed approval or post-approval undo. Corrections use controlled
reversal/correction workflows.

## D-009 Reversals for financial errors

Financial effects are not silently rewritten; corrections are append-only.

## D-010 Attribution correction overlays

Approved factual corrections preserve posted financial effects and have zero
financial effect themselves.

## D-011 Demo isolation

The Practice project is marked is_demo=true and excluded from official state.

## D-012 Entity count correction

Vendors already existed before v4.9. The correct post-amendment entity count is
43, not 44.

## D-013 PR-sized TDD development

Implementation proceeds in reviewable test-first pull requests.
