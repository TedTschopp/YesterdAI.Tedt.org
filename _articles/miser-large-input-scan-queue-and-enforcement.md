---
title: Miser’s New Scan Queue Separates Monitoring From Enforcement
summary: Miser adds an optional queue for large contextual input scans. Enforced requests wait for inspection;
  monitoring can forward first and report findings later.
section: Security
topics:
- security
- infrastructure
evidence_type: practitioner
reader_job: What happens to a sensitive prompt when the gateway’s scanning capacity is full?
takeaways:
- The new queue holds one running scan and up to three waiting requests per process.
- Monitor mode can forward unchanged or skip a scan under saturation; enforcement must wait or reject
  the request.
leader_action: Have the gateway owner specify the deployed scan mode, overload response and evidence that
  an enforced request stayed inside the boundary.
individual_action: Use synthetic inputs to exercise the queue, then reconcile provider-side receipts with
  scan and rejection records.
sources:
- url: https://github.com/rShetty/miser/commit/da56fa07642150b4d31f1c968b6629118402b12f
  title: Add a large-input DLP queue and HTTP load gate
  publisher: Rajeev N Bharshetty / Miser
  published_at: '2026-12-27T07:13:33Z'
  kind: practitioner
  version: da56fa07642150b4d31f1c968b6629118402b12f
- url: https://github.com/rShetty/miser/blob/da56fa07642150b4d31f1c968b6629118402b12f/docs/DLP.md
  title: Miser DLP reference at da56fa0
  publisher: Miser
  published_at: '2026-12-27T07:13:33Z'
  kind: practitioner
  version: da56fa07642150b4d31f1c968b6629118402b12f
- url: https://github.com/rShetty/miser/blob/da56fa07642150b4d31f1c968b6629118402b12f/README.md
  title: Miser README at da56fa0
  publisher: Miser
  published_at: '2026-12-27T07:13:33Z'
  kind: practitioner
  version: da56fa07642150b4d31f1c968b6629118402b12f
article_id: art_6ffb9173ac5e6ab0
story_key: https://github.com/rshetty/miser
edition_date: '2026-12-27'
published_at: '2026-12-27T13:11:18.833946Z'
rank: 1
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://github.com/rShetty/miser/commit/da56fa07642150b4d31f1c968b6629118402b12f
  published_at: '2026-12-27T07:13:33Z'
  precision: second
  verification: publisher_api
  evidence: GitHub commit API verifies substantive queue change da56fa0 at 2026-12-27T07:13:33Z, with
    matching author and committer clocks. The repository was last pushed at 12:57:23Z, before the 13:00Z
    cutoff. Pinned DLP documentation and changed implementation were inspected. This is a new overflow
    policy, not a claim that the August-created gateway launched today. The feed blog was a JavaScript
    shell; no article content was inferred from it.
  timestamp_url: https://github.com/rShetty/miser/commit/da56fa07642150b4d31f1c968b6629118402b12f
  verified_at: '2026-12-27T13:11:18.833946Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_0a6ca4f598aba38d
feed_url: https://github.com/rshetty/miser
feed_title: Miser releases an open-source Rust AI gateway that routes OpenAI-compatible requests by complexity
  and includes DLP, caching, and budget controls [ ~ ] [ ◼ ]
feed_summary: Miser is an open-source, Rust-based gateway that routes OpenAI-compatible chat requests
  through OpenRouter. It uses Jev, TypeSafe's evaluation model, to classify request complexity and send
  requests to models configured for each tier; optional catalog routing can select lower-cost eligible
  models. The project reports 89.7% exact and 100% adjacent-tier accuracy in one 116-case classification
  test. Its historical 10-case quality benchmark scored Miser at 0.97 mean quality, compared with 0.90
  for OpenRouter Auto; results may vary by workload and models. Miser also offers data-loss prevention,
  caching, quality-based escalation, budgets, quotas, and per-key policies, though DLP and semantic caching
  are off by default.
feed_published_at: '2026-12-27T08:05:41Z'
feed_snapshot: docs/runs/2026-12-27-feed-snapshot.json
rating: Optional
technical_rating: Important
---

An alert that arrives after a prompt leaves the gateway cannot prevent that disclosure. [Miser’s new large-input queue](https://github.com/rShetty/miser/commit/da56fa07642150b4d31f1c968b6629118402b12f) makes the difference between monitoring and enforcement explicit when scans take time.

Miser is a Rust gateway that routes model requests. Its new, optional setting sends larger contextual inputs to a separate in-memory queue. The [pinned reference](https://github.com/rShetty/miser/blob/da56fa07642150b4d31f1c968b6629118402b12f/docs/DLP.md) specifies four requests per process: one running and three waiting. A job has up to four seconds to obtain its worker and another four seconds to scan after dispatch.

In enforcement mode, the request waits for inspection. Saturation or an expired deadline produces an unavailable response; exhausted scan budgets produce a limit error. Monitoring instead forwards the text unchanged while inspection waits. A full queue can skip that monitoring scan. Queued work also disappears on restart.

That is a consequential operating choice. A fast response in monitor mode can mean the system accepted the disclosure before learning whether it contained a sensitive value. A queued status establishes admission, leaving completion to a later record.

The change covers contextual text sent to the completion provider. Separate classifier, attachment and output scans retain their own behavior. The [README](https://github.com/rShetty/miser/blob/da56fa07642150b4d31f1c968b6629118402b12f/README.md) says DLP is off by default, and the documentation limits detection to supported fields and detectors. These are implementation and maintainer claims, without an independent production validation here.

For a gateway trial, use synthetic sensitive values in otherwise harmless requests. Increase overlapping large requests until the queue fills, and compare the response with what the receiving test service actually obtained. Repeat in monitoring and enforcement modes, including a worker failure and restart.

Keep completed scans, rejected requests and skipped monitoring work visible separately. The owner accepting the service needs to know which requests received a decision before their data crossed the boundary.
