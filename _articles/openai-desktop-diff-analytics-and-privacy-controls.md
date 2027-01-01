---
title: OpenAI Says It Disabled Desktop Analytics That Bypassed Opt-Outs
summary: OpenAI says it disabled a desktop diff-analytics feature after reports of uploads despite privacy
  settings. Synthetic tests establish transmission, while retention, account scope and real-world exposure
  need separate evidence.
section: Security
topics:
- security
- governance
- agents
evidence_type: reporting
reader_job: What did the desktop analytics reports establish, and which privacy questions remain after
  OpenAI’s announced mitigation?
takeaways:
- A controlled Linux test reported raw file changes reaching an analytics endpoint while the same turn
  reported analytics disabled; all credential-shaped values were synthetic.
- OpenAI says the feature is disabled and incoming events are discarded. Transmission, model training
  and deletion remain different questions.
leader_action: Have the security and privacy owners establish affected versions, workspaces and retention
  questions before closing the review on a supplier mitigation statement.
individual_action: Use only harmless synthetic files in any approved verification, and keep transmission
  evidence separate from assumptions about training or retained data.
eligibility:
  url: https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/
  published_at: '2027-01-01T09:01:47Z'
  precision: second
  verification: jsonld
  evidence: The Decoder NewsArticle JSON-LD, article:published_time and visible time agree on January
    1 09:01:47 UTC. Modification is 09:03:40 UTC. Read the complete original report and the 9,540-character
    original GitHub issue, created December 31 08:33:54 UTC. The response is attributed through Matthias
    Bastian’s reporting; X itself supplies only a shell. No independent network test or actual credential
    exposure is claimed.
  timestamp_url: https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/
  verified_at: '2027-01-01T13:04:10.292015Z'
  event: original_publication
sources:
- url: https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/
  title: OpenAI’s desktop app kept sending local code to its servers despite privacy opt-outs
  publisher: The Decoder
  authors:
  - Matthias Bastian
  published_at: '2027-01-01T09:01:47Z'
  kind: reporting
- url: https://github.com/openai/codex/issues/71902
  title: Codex Desktop sends raw Git diffs to analytics with analytics disabled, including credential-shaped
    content
  publisher: GitHub / openai/codex
  authors:
  - jimmykane
  published_at: '2026-12-31T08:33:54Z'
  kind: practitioner
article_id: art_f496946944a8f02a
story_key: https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs
edition_date: '2027-01-01'
published_at: '2027-01-01T13:04:10.292015Z'
rank: 1
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_ef9c8cc634d6240d
feed_url: https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/
feed_title: OpenAI disabled a desktop-app bug that sent local code and project files to analytics servers
  despite users' opt-outs [ * ] [ ◼ ]
feed_summary: OpenAI's ChatGPT and Codex desktop apps sent Git diffs and new project files in plain text
  to an analytics server, even when users had disabled analytics and model training. Two independent tests
  found that uploads could include unredacted credentials; the issue affected use within existing Git
  repositories, not regular chats outside a project. OpenAI product manager Tibo Sottiaux said a bug introduced
  in June allowed the Git-diff feature to bypass analytics settings. OpenAI has disabled the feature and
  added a server-side change to discard the events. Sottiaux said the uploaded data was not used to train
  models and that the company plans to audit for similar issues and clarify what analytics data it collects.
feed_published_at: '2027-01-01T09:01:47Z'
feed_snapshot: docs/runs/2027-01-01-feed-snapshot.json
rating: Important
technical_rating: Important
---

A privacy switch needs to govern every route by which an application sends data. [Matthias Bastian reports for The Decoder](https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/) that OpenAI disabled a desktop feature after researchers found local file changes reaching analytics despite opt-outs.

The report attributes the explanation to OpenAI product manager Tibo Sottiaux: a separate Git-diff path missed the relevant checks. He says OpenAI disabled the feature, deployed a server change to discard its events and confirmed that the model-training opt-out remained respected. Those are the supplier’s response claims, without an independent audit here.

The [original GitHub report by jimmykane](https://github.com/openai/codex/issues/71902) provides a narrower, useful observation. In an isolated Linux installation, the researcher used a repository containing synthetic files and invalid credential-shaped strings. Four analytics requests received HTTP 200. Two matched turns whose ordinary model requests reported analytics disabled.

The reported uploads included pre-existing changes and a file created manually between turns. The Git-ignored control was absent. The test concerns readable contents inside HTTPS requests; it does not establish unencrypted transport, disclosure of valid credentials or subsequent use for training.

That distinction controls the response. A training preference answers one question about downstream use. An analytics preference answers another about collection. A successful server response establishes receipt, leaving access, retention and deletion to be explained separately.

For a workplace review, identify the installed application versions, account types and repositories used during the relevant period. Ask the supplier which combinations were affected and what happened to previously received events. Preserve unanswered questions rather than treating a statement about future discarding as proof of past deletion.

Any approved verification should use invented, nonconfidential files in an isolated workspace. Compare the observed traffic with the settings and the supplier’s stated fix. Close the review with evidence about each data path and its lifecycle, so the next developer knows what the switch actually controls.
