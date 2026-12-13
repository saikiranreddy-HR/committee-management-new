# CommitteeApp - Accepted Amendments v4.6 to v4.9

**Status:** Working reconstruction for review.

> Condensed from the available chat record; the original amendments were not
> available for verbatim transcription.

## v4.6

- PROJECT_MANAGER is a per-project assignment.
- Pooja responsibility uses household turns.
- Members can self-book permitted household slots.
- Pooja, Annadanam and Inventory are optional per-project modules selected at
  project creation.

## v4.7

- The private committee transparency model permits member visibility of donor
  names and amounts subject to application access control.
- Profiles open through name/avatar taps rather than a bottom tab.
- One Inbox replaces separate Approvals/Pooja tabs.
- Bottom navigation remains Home, Projects, +, Inbox and Me.

## v4.8

- Every transaction needs an ADMIN checker and no auto-posting occurs.
- Vendor overruns can use a commitment amendment or overage expense as selected
  by ADMIN for the case.
- Uncollected auction/inbound pledges block closure until collected or written
  off by ADMIN with a reason.
- Donations are voluntary/ad hoc rather than subscriptions.
- Opening balances migrate through OPENING_BALANCE without prior-year detailed
  history.

## v4.9

All 14 GAP-02 recommendations were accepted. Available key decisions include:

- Invariant 85 (owner-confirmed): in PLANNING, the only permitted financial activity is receiving inbound donations.
- attribution_corrections handles permitted factual corrections with ADMIN
  approval and zero financial effect.
- Three active ADMIN users are the target; two remain the hard minimum.
- The Practice demo project uses is_demo=true and is excluded from official
  operations and metrics.
- The notification catalogue contains 14 mandatory events.
- notification_preferences and notification_outbox were added.
- Push is never required for financial correctness.

The original detailed wording of all 14 recommendations is not available here.
Do not invent missing text and attribute it to the original amendment.

## Entity-count correction

Vendors already existed. v4.9 adds attribution_corrections,
notification_preferences and notification_outbox. The final count is 43.
