# CommitteeApp - Incident Runbook

**Status:** Working reconstruction for review.

> Condensed working document reconstructed in chat; not a verbatim transcription
> of an unavailable original.

## General response

1. Classify the incident.
2. Stop further damage.
3. Preserve evidence.
4. Notify active ADMIN users.
5. Record actions taken.
6. Restore service or data where appropriate.
7. Add a regression test or operational check.

## Financial inconsistency

Pause the affected financial mutation path if a defect is suspected. Snapshot the
database, identify affected records and compare derived state with POSTED
transaction effects. Never hand-edit balances. Use reversal workflows after root
cause confirmation and add an invariant/regression test.

## ADMIN lockout

If another active ADMIN remains, that ADMIN restores access. If the incident
leaves fewer than two active ADMIN users, use the documented emergency bootstrap
process, record the reason and restore the target of three before active festival
work.

## Backup failure

Record and retry the first failure. Repeated failures require Inbox notification,
a manual verified export and scheduled-job repair. Run a restore drill when
integrity is uncertain.

## Suspected secret leak

Rotate the secret, revoke exposed keys/sessions where possible, inspect access
and audit records, rerun secret checks and add missing guard coverage.

## Attachment loss

Check whether metadata and the financial record remain intact. Mark the physical
file missing or purged as applicable. Do not alter amount or approval state.
Replacement evidence does not rewrite the financial transaction.

## Provider outage

Identify the affected service and communicate read/write impact. Do not switch to
offline financial posting. Review operational assumptions after recovery.

## Wrong posted entry

Use reversal and re-entry for financial errors, or attribution correction for
permitted factual errors. Never hide the mistake by updating a POSTED row.
