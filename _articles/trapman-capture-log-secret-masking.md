---
title: Trapman Expands Secret Masking in Its Optional Capture Logs
summary: Trapman 1.0.2 expands masking of keys, password lists and email names in optional request captures.
  Its maintainer still treats the logs as personal data and leaves deletion to the operator.
section: Security
topics:
- security
- governance
evidence_type: practitioner
reader_job: What changes in Trapman’s optional capture logs, and what data-handling responsibilities remain
  with the operator?
takeaways:
- Version 1.0.2 extends masking to more secrets in free text; its documentation warns that unusual placements
  can still be missed.
- Optional full captures retain request detail and have no automatic deletion, so access and retention
  still need an owner.
leader_action: Approve a defined capture purpose, restricted access and deletion schedule before retaining
  detailed decoy-service traffic.
individual_action: Use synthetic examples to inspect the stored output and verify that the approved deletion
  process removes it.
sources:
- url: https://github.com/colombo-77/trapman/commit/141a576c8158a551d500cc900c873f84158e9dca
  title: 'Trapman 1.0.2: full capture also hides keys, password lists and email names in free text'
  publisher: colombo-77 / Trapman
  authors:
  - colombo-77
  co_authors:
  - Claude Opus 5.6
  published_at: '2026-12-30T10:07:26Z'
  kind: practitioner
  timestamp_type: substantive_update
- url: https://github.com/colombo-77/trapman/blob/141a576c8158a551d500cc900c873f84158e9dca/README.md
  title: Trapman 1.0.2 README — full capture and data-handling limits
  publisher: colombo-77 / Trapman
  published_at: '2026-12-30T10:07:26Z'
  kind: practitioner
  timestamp_type: substantive_update
  date_note: Timestamp identifies the pinned version revision, not the original project launch.
- url: https://github.com/colombo-77/trapman/blob/141a576c8158a551d500cc900c873f84158e9dca/src/capture.js
  title: Trapman 1.0.2 capture implementation
  publisher: colombo-77 / Trapman
  published_at: '2026-12-30T10:07:26Z'
  kind: practitioner
  timestamp_type: substantive_update
article_id: art_ed9098a7bc84453f
story_key: https://github.com/colombo-77/trapman
edition_date: '2026-12-30'
published_at: '2026-12-30T13:03:06.944167Z'
rank: 3
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://github.com/colombo-77/trapman/commit/141a576c8158a551d500cc900c873f84158e9dca
  published_at: '2026-12-30T10:07:26Z'
  precision: second
  verification: publisher_api
  evidence: GitHub commit API author and committer clocks agree at 2026-12-30T10:07:26Z for 141a576c8158a551d500cc900c873f84158e9dca.
    Pinned package.json changes 1.0.1 to 1.0.2. Inspected README changes, capture.js masking path and
    the added capture test descriptions without running third-party code. This is an implementation and
    documentation change, not a new measured claim about delaying attackers. Commit attribution names
    colombo-77 with Claude Opus 5.6 as co-author; publication authorship remains Yesterday in AI.
  timestamp_url: https://api.github.com/repos/colombo-77/trapman/commits/141a576c8158a551d500cc900c873f84158e9dca
  verified_at: '2026-12-30T13:03:06.944167Z'
  event: substantive_update
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_75a70344e4c64f91
feed_url: https://github.com/colombo-77/trapman
feed_title: Trapman creates an endless honeypot maze to waste AI attack agents' time and tokens [ ~ ]
  [ ◻ ]
feed_summary: Trapman is an open-source, deterministic honeynet designed to keep AI attack agents such
  as ARTEX busy. It simulates an invented freight company, where clues and working tokens lead visitors
  through an expanding network of services, but there is no shell or real system behind the maze. The
  project includes 13 simulated service types and an inventory of 48,384 hosts across 24 sites. It runs
  on Node.js 20 or newer, has no dependencies or outgoing connections, and uses invented people and organizations;
  its deliberately incomplete clues and sealed data provide no real prize.
feed_published_at: '2026-12-29T11:30:35Z'
feed_snapshot: docs/runs/2026-12-30-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

A decoy service can collect real secrets. [Trapman’s 1.0.2 update](https://github.com/colombo-77/trapman/commit/141a576c8158a551d500cc900c873f84158e9dca) expands the masking applied when its optional full-request capture is enabled, addressing information visitors may bring from elsewhere.

Trapman presents an invented company’s services to keep automated intruders following clues. That purpose does not make incoming traffic fictional. A request can contain someone else’s password, token or personal details.

The [revised documentation](https://github.com/colombo-77/trapman/blob/141a576c8158a551d500cc900c873f84158e9dca/README.md#full-capture) adds keys, private keys, password lists and email-address names to the values masked in free text. Repeated values receive consistent replacement marks so an operator can still recognize reuse.

The limits remain consequential. Recognition depends on field names and formats, and the maintainer explicitly warns that secrets in unusual places can be missed. The documentation therefore treats the resulting files as personal data. They are restricted to the service user, and the software does not automatically delete them.

Full capture is optional. It retains headers, query details and up to the first 8 KB of a request body, plus size and other connection information. Ordinary event logging records less. The version change concerns capture handling; it supplies no independent measurement of how effectively the decoy delays an attacking agent.

For an operator evaluating the tool, begin with the question the additional capture must answer. Keep the smaller event record when that is sufficient. If detailed capture is approved, give it a named owner, a retention period and a restricted review location.

Use harmless synthetic values to check the stored output before collecting real traffic. Include the formats expected in the environment, then verify the approved deletion process as well as the masking. Keep any uncertain records restricted during review.

A security observation becomes a new data-handling obligation when it is saved. The useful result is evidence the team can investigate within an access and retention process it can actually maintain.
