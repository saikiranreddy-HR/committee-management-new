# CommitteeApp - Operations Plan v1.0

**Document ID:** OPS-01
**Status:** Working reconstruction for review.

> Condensed working document reconstructed in chat; not a verbatim transcription
> of the unavailable original.

## Objectives

The application must remain recoverable, auditable and economical for one small
private committee. Targets are RPO 24 hours, target RTO 8 hours, daily encrypted
backups retained for 30 days, separate monthly retention and a restore drill
before release.

The Rs 0 recurring-cost goal depends on current provider free-tier limits and
must be reassessed before production rather than encoded as a permanent fact.

## Backup model

Backups originate from Supabase PostgreSQL exports, are encrypted before external
storage, record metadata and raise alerts after repeated failures. They must
contain enough state to recover financial records and audit history.

## Restore drill

A drill must prove that the backup decrypts, restores and preserves the correct
entity count, exactly one General Reserve and the marked demo project. Invariant
checks must run on the restored database and a sample report must match the
source.

## Incidents

| Class | Example | Initial response |
| :-- | :-- | :-- |
| Authentication | ADMIN lockout | Use provisioned ADMIN or emergency recovery |
| Data integrity | Unexpected balance | Freeze affected mutations and preserve evidence |
| Backup | Repeated failure | Notify ADMIN users and run a manual backup |
| Availability | Provider outage | Communicate read/write impact |
| Security | Suspected secret leak | Rotate secrets and inspect access/audit records |
| User error | Wrong posted entry | Use reversal or attribution correction |

## Secrets

Secrets are never committed. Service-role credentials are used only in trusted
server-side scripts/functions and never in browser code. `.env.example` contains
variable names only.

Because the development repository is public, backups, real member information,
financial records and actual secret values must never be committed.

## Retention

Financial records, audit records and attachment metadata are retained according
to data-retention.md. Physical evidence-file purge must never alter financial
history.
