# CommitteeApp - Reconstructed Architecture v4.5.1 Notes

**Status:** Historical architecture reconstruction, superseded where FINAL-01
v5.0 or accepted amendments are more specific.

> The original v4.5.1 file was unavailable. This is a condensed reconstruction
> from chat, not the original source and not a verbatim transcription.

## Accepted commitments

1. CommitteeApp is a private accountability, project, pooja, Annadanam,
   inventory and reporting tool.
2. It is not enterprise ERP, statutory accounting or payroll software.
3. Cash movement and economic recognition are separate dimensions.
4. The engine separates plans, commitments, income, expense, cash, liquidity,
   custody, payables and reversals.
5. Balances are derived rather than manually maintained.
6. PostgreSQL is the financial authority.
7. RLS controls access; it is not a substitute for financial validation.
8. Financial mutations use controlled RPCs and atomic database transactions.
9. Offline state is non-authoritative.
10. Financial and audit history is protected from cascading deletion.
11. Public signup is disabled and Supabase Auth owns credentials.
12. General Reserve is a protected singleton project.
13. Project cloning copies configuration only.
14. Closure finalizes a project; it does not delete history.
15. Attachment metadata survives permitted physical-file purge.
16. Audit events are append-only.
17. Demo data is excluded from official records.

Executable migrations and the entity manifest will define implemented schema in
later PRs. This reconstruction must not be used to invent missing table or
invariant wording.
