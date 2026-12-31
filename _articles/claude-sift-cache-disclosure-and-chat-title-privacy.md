---
title: Researcher Reports Claude Chat Titles in Sift Cache Evidence
summary: A new repository describes Claude Desktop cache records linking conversation titles to account
  and device identifiers. The disclosure concerns older artifacts and leaves current behavior and account
  scope unverified.
section: Security
topics:
- security
- governance
evidence_type: practitioner
reader_job: What does the new Sift cache disclosure claim, and which privacy questions remain separate
  from Claude’s earlier device test?
takeaways:
- DavidBellamy reports a conversation title alongside account and device identifiers in a cached Sift
  beacon; the README says message bodies were absent.
- The described artifacts date to September and November. They do not establish current transmission or
  the scope of affected accounts.
leader_action: Ask the privacy owner to obtain a supplier explanation of title collection, recipients,
  affected products and retention before extending an exposure conclusion.
individual_action: Keep conversation titles free of confidential details and use synthetic titles for
  any approved telemetry review.
sources:
- url: https://github.com/DavidBellamy/claude-sift-beacon-evidence
  title: 'Raw Claude Desktop Cache Evidence: Sift Science'
  publisher: DavidBellamy
  authors:
  - DavidBellamy
  published_at: '2026-12-31T04:38:23Z'
  kind: practitioner
  date_note: Initial repository push; commit authored at 04:36:50Z. Artifact dates remain September 11
    and November 24.
- url: https://github.com/DavidBellamy/claude-sift-beacon-evidence/blob/d22d896800f39986a912138c5848a84500e1e9fe/README.md
  title: Initial README describing the Claude Desktop Sift cache records
  publisher: DavidBellamy
  authors:
  - DavidBellamy
  published_at: '2026-12-31T04:38:23Z'
  kind: practitioner
update_of: art_5f7be6b405c87c77
substantive_update: A newly published December 31 repository describes a separate Sift integration using
  September/November cache artifacts. This adds a new attributed disclosure after the December 29 cutoff;
  it neither reissues the Umber Finch removal report nor establishes that the two mechanisms are the same.
article_id: art_d6da1f75ced86206
story_key: https://github.com/DavidBellamy/claude-sift-beacon-evidence
edition_date: '2026-12-31'
published_at: '2026-12-31T13:10:26.321005Z'
rank: 1
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://github.com/DavidBellamy/claude-sift-beacon-evidence
  published_at: '2026-12-31T04:38:23Z'
  precision: second
  verification: publisher_api
  evidence: GitHub repository API created_at is 2026-12-31T04:38:19Z and its sole initial pushed_at is
    04:38:23Z. The only root commit d22d896800f39986a912138c5848a84500e1e9fe has author/committer clocks
    04:36:50Z and no parents. Eligibility uses the initial repository push, separately from commit authorship
    and the older artifact clocks. Pinned README read in full. No raw cache identifiers, health-query
    wording or executable verification commands are reproduced; no independent traffic capture is claimed.
  timestamp_url: https://api.github.com/repos/DavidBellamy/claude-sift-beacon-evidence
  verified_at: '2026-12-31T13:10:26.321005Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_692f30ab27719437
feed_url: https://github.com/DavidBellamy/claude-sift-beacon-evidence
feed_title: Researcher publishes Claude Desktop cache files showing Sift received private chat titles,
  account IDs, and device fingerprints [ * ] [ ◼ ]
feed_summary: A researcher published raw macOS cache files that they say show Claude Desktop sending Sift
  Science private conversation titles alongside a Claude account UUID, chat URL, and device and browser
  fingerprint data. The files indicate the beacon used the first-party-looking domain s-cdn.anthropic.com,
  which the researcher says resolves to a Sift-associated domain. Anthropic lists Sift as a subprocessor
  for fraud and abuse detection. The researcher says message contents were not included in the beacon,
  though the example contained a personal health query, and provides steps for other macOS users to inspect
  their local Claude Desktop cache.
feed_published_at: '2026-12-31T08:50:46Z'
feed_snapshot: docs/runs/2026-12-31-feed-snapshot.json
rating: Important
technical_rating: Important
---

A conversation title can reveal sensitive information before anyone reads the conversation. In a [new public repository](https://github.com/DavidBellamy/claude-sift-beacon-evidence), researcher DavidBellamy reports Claude Desktop cache records that associate private chat titles with account and device identifiers in a Sift fraud-detection beacon.

The [initial README](https://github.com/DavidBellamy/claude-sift-beacon-evidence/blob/d22d896800f39986a912138c5848a84500e1e9fe/README.md) describes a cached response dated September 11 and a script artifact dated November 24. It says the beacon contains a title, a conversation address, account identifiers and roughly 75 browser or hardware parameters. The author explicitly says message body text was absent from that beacon.

The new development is publication of those records. Their older dates matter: they do not show that the same transmission continues today. The repository also does not establish how many users were affected, which subscription plans were involved or whether enterprise accounts followed the same path. These are the researcher's findings from local artifacts, without an independent network-capture validation here.

Keep this disclosure separate from [Claude's earlier device-test removal](/articles/claude-device-test-removal-and-personal-work-accounts/). That report concerned the December Umber Finch test. A shared privacy concern does not establish that Sift's integration and that test are the same mechanism.

For a privacy owner, ask the supplier to identify which fields each telemetry recipient receives, which products and account types are covered, and how those records are retained. Include conversation titles explicitly. A statement about excluding message bodies leaves title handling unresolved.

If an authorized review is needed, use an invented, nonconfidential title and preserve only the evidence necessary to answer that question. Restrict access to the result and remove account identifiers before sharing it.

The immediate lesson is practical: a short label can carry the very information the organization meant to keep inside the conversation.
