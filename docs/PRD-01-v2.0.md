# CommitteeApp - Product Requirements Document v2.0

**Document ID:** PRD-01
**Status:** Working reconstruction for review.

> Condensed working document reconstructed in chat; not a verbatim transcription
> of the unavailable original.

## Users

| User | Primary needs |
| :-- | :-- |
| MEMBER | View permitted committee information, record allowed entries and book household pooja responsibility |
| ACCOUNTANT | Enter financial records, commitments and evidence accurately |
| ADMIN | Provision users, approve/reject entries, manage projects and resolve authorized corrections |
| AUDITOR | Read-only access to records, audit history and reports |
| PROJECT_MANAGER | Manage assigned project operations without implicit global ADMIN powers |

## Core journeys

1. Bootstrap the first ADMIN and provision a second ADMIN.
2. Enter a member donation.
3. Approve or reject an entry.
4. Enter and approve an expense with required evidence.
5. Book a household pooja slot.
6. Review a project dashboard and reconciliation state.
7. Review deterministic reports and the audit trail.

## Functional requirements

### FIN-01 Financial authority

All authoritative financial mutations use controlled RPCs. Direct browser writes
to financial tables are prohibited.

### FIN-02 Maker-checker

Every transaction requires an ADMIN checker who is not the maker.

### FIN-03 Posted-only state

Only POSTED transactions affect official totals, liquidity, custody, reports and
closure.

### FIN-04 Reversals

Financial mistakes are corrected by append-only reversals, not by rewriting
posted financial effects.

### FIN-05 Attribution corrections

Approved factual attribution corrections use financially neutral overlay rows.

### FIN-06 Evidence

Expense evidence is mandatory at Rs 2,000 and above.

### FIN-07 Batch approval

Eligible donation and auction receipt batches contain at most 50 items and retain
independent authorization and audit.

### PROJ-01 Lifecycle

Projects move through PLANNING, ACTIVE, RECONCILIATION_REVIEW, COMPLETED and
CLOSED.

Invariant 85 (owner-confirmed): in PLANNING, the only permitted financial activity is receiving inbound donations.

### PROJ-02 Managers

ACTIVE, RECONCILIATION_REVIEW and COMPLETED projects require at least one active
project manager.

### PROJ-03 Module selection

Pooja, Annadanam and Inventory are selected at project creation. A module may be
disabled only while empty and cannot subsequently be enabled for that project.

### PROJ-04 Cloning

Cloning copies configuration only. It never copies financial history, managers,
participants, balances, audit records, movements or attachments.

### PROJ-05 Closure

Closure requires complete commitments, custody, deficit review, funding
reconciliation and surplus handling.

### USER-01 Account provisioning

Only ADMIN users provision accounts. Public signup is disabled.

### USER-02 Deactivation

Deactivation prevents future access and actions while preserving historical
attribution.

### USER-03 ADMIN resilience

The application enforces two active ADMIN users and warns below the target of
three.

### POOJA-01 Household responsibility

Pooja responsibility is assigned at household level and normal self-booking
requires no more than four taps.

### ANN-01 Food sessions

Annadanam records sessions, people served, linked costs and cost-per-person
metrics.

### INV-01 Simple inventory

Inventory covers expected items, issue/return/consume activity and reusable
assets without becoming ERP stock accounting.

### NOTIF-01 Inbox authority

Inbox records are authoritative; push is best-effort.

### REPORT-01 Deterministic reports

Reports derive from POSTED transactions and immutable audit data, excluding
demo projects.

## Non-functional acceptance

| Requirement | Target |
| :-- | :-- |
| Donation entry median | Below 20 seconds |
| Approval median | Below 15 seconds |
| Household pooja booking | Four taps or fewer |
| Critical accessibility violations | Zero |
| Self-approved POSTED transactions | Zero |
| Unattributed POSTED transactions | Zero |
| Invariants passing before release | 87/87 |
| Recovery point objective | 24 hours |
| Target recovery time objective | 8 hours |

V1 acceptance also requires clean database rebuild, a passing restore drill,
demo isolation, all core journeys and no direct browser financial writes.
