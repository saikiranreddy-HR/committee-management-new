# CommitteeApp - Data Retention Policy

**Status:** Working reconstruction for review.

> Condensed working document reconstructed in chat; not a verbatim transcription
> of an unavailable original.

## Permanent records

Projects, attribution/profile records, transactions, commitments, audit events,
attribution corrections, receipt numbers, closure records and attachment
metadata are permanent for the committee lifecycle during normal operation.

## Deactivated users

Deactivation is not deletion. Historical transactions, approvals, audit rows,
pooja records and project activity retain their original attribution.

## Attachments

Attachment metadata is permanent. Physical files may be purged only under the
approved retention rule. Purge is idempotent, retry-safe and unable to alter
financial records.

Unreferenced staged upload objects older than 24 hours may be cleaned up, but
referenced evidence must not be removed by that cleanup.

## Demo data

Authorized demo reset may purge and reseed demo-scoped rows because demo data is
excluded from official records. It must never affect real data.

## Backups

Daily encrypted backups are retained for 30 days and monthly backups separately
under the operational plan. Backup deletion must not change production data.

## Corrections

Use financial reversals for financial errors, attribution corrections for
permitted factual errors and profile updates for future display. Do not rewrite
posted history for convenience.
