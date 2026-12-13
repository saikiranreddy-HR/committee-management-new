# CommitteeApp - Phase 0 Implementation Kit

**Status:** Active development plan

> Reconstructed sequence for the current repository. The original kit is not
> available verbatim.

| PR | Title | Output |
| :-- | :-- | :-- |
| PR-01 | Repository skeleton | Monorepo, tooling, guards and CI |
| PR-02 | Documentation baseline | Reconstructed documents in docs/ |
| PR-04 | Invariant register RED | Register and reviewed RED scaffolding |
| PR-05 | Bootstrap ADMIN | Trusted bootstrap command and tests |
| PR-06 | Core schema | 43-entity migrations and populated manifest |
| PR-07 | RLS baseline | Policies and denial tests |
| PR-08 | Seed baseline | Settings, General Reserve and Practice demo |
| PR-09 | Backup/restore | Backup and restore drill harness |

PR-03 was folded into PR-01.

Phase 0 exits only when a clean install works, CI is green, 43 entities reconcile
with the manifest, the invariant register has 87 reviewed rows, bootstrap works,
public signup is disabled, seed data works, restore passes and no browser secret
exists.

Because the original register is unavailable, PR-04 requires either the original
invariant list or owner review of a reconstruction before GREEN status can be
claimed against original requirements.
