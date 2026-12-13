# CommitteeApp - Canonical Pre-Development Baseline v5.0

**Document ID:** FINAL-01
**Status:** Working reconstruction for review.
**Project:** CommitteeApp

> Condensed working document reconstructed in chat. The original source document
> is unavailable; this is not a verbatim transcription.

## 1. Product purpose

CommitteeApp is a private accountability application for one Hindu festival or
ritual committee of approximately 40 members.

Its six pillars are:

1. Financial accountability.
2. Project and festival lifecycle.
3. Pooja schedule and household responsibility.
4. Annadanam cost analysis.
5. Simple inventory.
6. Deterministic reporting and year-over-year comparison.

It is not ERP, payroll, procurement, tax or double-entry accounting software.

## 2. Golden principle

Simplicity must never reduce financial integrity. Every financial amount must be
attributable, traceable, auditable, mathematically consistent and recoverable
from immutable posted records. Financial history must never be silently changed
or deleted.

## 3. Technology baseline

| Layer | Decision |
| :-- | :-- |
| Frontend | React + TypeScript, Vite, web-first PWA |
| Hosting | Cloudflare Pages |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Authorization | RLS plus server-side authorization |
| Financial mutations | Controlled PostgreSQL functions/RPCs |
| Storage | Supabase Storage |
| Local browser data | IndexedDB cache and unfinished drafts only |
| Notifications | Inbox authoritative; Web Push best-effort |
| Source control and CI | GitHub and GitHub Actions |

Default timezone: Asia/Kolkata. Currency: INR with two minor units. Planned
recurring infrastructure target: Rs 0 within applicable free-tier limits, not a
guarantee of provider limits or future pricing.

## 4. V1 exclusions

V1 excludes payment gateways, UPI collection, bank import, automated
reconciliation, OCR, WhatsApp/SMS sending, statutory accounting, double-entry
accounting, multi-tenancy, public signup, public donations, public projects,
native mobile applications, ERP/payroll/procurement, AI classification and
offline authoritative financial posting.

Adding any excluded capability requires approved scope change control.

## 5. Financial authority

The authoritative mutation path is:

authenticated user -> access control -> controlled RPC -> server authorization
-> financial validation -> domain/effect engine -> atomic database transaction
-> POSTED transaction -> derived state.

The browser must never directly mutate authoritative financial state.

The server must not trust client-calculated balances, income, expenses, custody,
payables, surplus, deficit, approval state, reversal semantics or routing.

The engine distinguishes planned amounts, commitments, actual income, actual
expense, cash movement, liquidity, custody, outstanding payables and reversals.
Balances are derived, not mutable stored fields.

## 6. Online-first operation

Offline operation may retain cached reads, unfinished drafts and temporary form
state. It must not create authoritative financial transactions or affect
official reports. Local drafts must be labelled as not yet recorded.

## 7. Money and time

- Money uses signed PostgreSQL BIGINT minor units.
- JavaScript floating-point arithmetic is prohibited for money.
- Business dates use PostgreSQL DATE.
- Audit timestamps use TIMESTAMPTZ and UTC.
- User-facing date and time default to Asia/Kolkata.

## 8. Roles and capabilities

Global roles are MEMBER, ACCOUNTANT, ADMIN and AUDITOR. Users may hold multiple
global roles. PROJECT_MANAGER is a project-scoped assignment, not a global role.

Capabilities are calculated server-side and consumed by the frontend. The web
application must not reconstruct authorization from role strings.

## 9. Maker-checker

Every financial transaction requires an ADMIN checker different from the maker.
Self-approval is prohibited. Only POSTED transactions affect official state.

Approval is final immediately after confirmation. There is no delayed approval
or post-approval undo. Rejected entries remain visible. Financial errors use
reversals; factual attribution errors use approved correction overlays.

## 10. ADMIN resilience

The hard minimum is two active ADMIN users. The target before an active festival
is three. Fewer than three produces a warning. An operation that would leave
fewer than two active ADMIN users must be blocked.

The first ADMIN is provisioned only through the trusted bootstrap command:

`pnpm bootstrap:admin --username <name>`

The service-role secret must remain outside the repository and browser.

## 11. Batch approval

Only member donations, public donations and auction receipts may be approved in
batches. The maximum is 50 transactions. Every item is independently authorized,
posted and audited.

Expenses, transfers, custody, vendor refunds, write-offs, reversals, in-kind
items, corrections and opening balances cannot be batch-approved.

## 12. Evidence and attachments

Evidence is mandatory for expenses of Rs 2,000 or more and optional below that
threshold. Permitted file types are JPEG, PNG, WebP and PDF. SVG, HTML,
executables and unknown binaries are rejected.

Unreferenced staged objects older than 24 hours may be cleaned up. Attachment
files are evidence only; file deletion or purge must never change financial
history.

## 13. Projects and modules

Project states are PLANNING, ACTIVE, RECONCILIATION_REVIEW, COMPLETED and CLOSED.

Pooja, Annadanam and Inventory are optional modules selected at project creation.

Invariant 85 (owner-confirmed): in PLANNING, the only permitted financial activity is receiving inbound donations.
PLANNING projects may not spend, pay vendors, issue
custody, transfer out, close or return surplus.

Active projects require at least one active PROJECT_MANAGER.

## 14. General Reserve

Exactly one protected General Reserve project exists. It cannot be deleted,
closed, cloned or recreated as another project. Returned surplus to the General
Reserve is not income. It has derived liquidity and participates only in
authorized internal fund transfers.

## 15. Practice demo project

The seeded Practice project has `projects.is_demo = true`. Demo data is excluded
from official totals, reports, receipts, closure, health checks, notifications
and metrics. Demo reset must never affect real project data.

## 16. Domain rules

Pooja responsibility uses the household as the turn unit. Normal self-booking
should complete within four taps.

Annadanam supports food-session cost analysis. In-kind consumables produce equal
recognized income and expense with zero cash effect. Reusable sponsored assets
are inventory value only and are excluded from meal cost.

Inventory remains deliberately simple and is not ERP procurement or formal stock
valuation accounting.

## 17. Corrections and reversals

Financial errors require append-only reversals. Attribution corrections require
ADMIN approval and have zero financial effect.

Attribution corrections may change donor, category, description, food session
and notes. They may not change amount, recognized amount, project, type, payment
source, occurred_on, links, status, receipt number, in-kind value or valuation
basis.

## 18. Authentication and navigation

Accounts are ADMIN-provisioned and public signup is disabled. Normalized
usernames map to private synthetic authentication email addresses. Password
recovery is ADMIN-mediated. Supabase Auth is the only credential authority.

Mobile bottom tabs are Home, Projects, +, Inbox and Me. Me contains
settings and shortcuts only. Profiles open by tapping names or avatars; the
signed-in user's profile opens from the top bar.

## 19. Notifications

Inbox is authoritative and push delivery is best-effort. Push failure must never
block financial correctness. The mandatory catalogue contains 14 events,
including rejection, tomorrow's pooja reminder, swap requests, important
announcements and repeated backup failure.

## 20. Quality and recovery targets

- Donation entry median below 20 seconds.
- Approval median below 15 seconds.
- Household pooja booking within four taps.
- Zero self-approved POSTED transactions.
- Zero unattributed POSTED transactions.
- Zero critical accessibility violations.
- 87 of 87 invariants passing before release.
- Usability success of at least four of five participants per task.
- RPO 24 hours and target RTO 8 hours.
- Encrypted daily backups retained for 30 days.
- Restore drill required before release.

## 21. Counts

The database entity count is 43. Vendors already existed before v4.9 and are not
counted twice. The binding invariant count is 87.

`docs/invariants.md` will be introduced with its executable RED register in
PR-04. Unknown invariant wording must not be represented as an original quote.
