# CommitteeApp - TDD Specification v1.2

**Document ID:** TDD-01
**Status:** Working reconstruction for review.

> Condensed working document reconstructed in chat; not a verbatim transcription
> of the unavailable original.

## Test-first cycle

Every behavioral change follows:

1. Write a failing test.
2. Run it and retain RED evidence.
3. Implement the smallest GREEN change.
4. Run it and retain GREEN evidence.
5. Refactor without changing behavior.
6. Review and commit through a pull request.

Scaffolding with no behavior can be exempt. Guards and other executable logic
are behavior and require tests.

## Test layers

| Layer | Purpose |
| :-- | :-- |
| pgTAP | Constraints, RPC behavior and database invariants |
| RLS | Access-control proof |
| Concurrency | Race-condition proof |
| Unit | Pure TypeScript, guards and parsers |
| Component | React behavior |
| E2E | Critical user journeys |
| Restore drill | Operational recovery proof |

## Financial implementation order

A transaction type must have submit, approval, rejection, applicable reversal,
RLS denial, maker-checker, idempotency, audit, state/report effect and
concurrency tests before the next transaction type begins.

## No skipped tests

Skipped, focused, todo or fixme tests are prohibited in committed test code.

## Invariant register

Each row needs an invariant ID, name, source, risk/attack path, enforcement
surface, test IDs and status. A row becomes GREEN only when its named tests pass
in CI.

If original invariant wording is unavailable, reconstructed rows must be marked
for owner review rather than presented as verbatim requirements.

## Pull-request evidence

Behavioral PRs identify the requirement and source section, RED and GREEN runs,
denial-path coverage and any invariant updates.

A PR is done only when relevant checks pass, no guard violations exist, no tests
are skipped or focused and no secret or direct financial write path is exposed.
