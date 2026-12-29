---
title: Agent Cache Study Measures Faster Restarts, Leaving Task Success Untested
summary: A new replay study finds cheaper ways to restore agent caches with limited changes in next actions.
  It measures individual calls, leaving complete-task reliability to a further test.
section: Enterprise Ops
topics:
- infrastructure
- agents
- evaluation
evidence_type: preprint
reader_job: What does the new KV-cache replay study establish about memory savings, and what must a serving
  team test before adopting them?
takeaways:
- The study separates keeping existing cache entries from recomputing the same remaining text.
- Its replay results concern next actions; they do not establish that an agent still completes the entire
  job.
leader_action: Require a complete-task acceptance check alongside memory and restart-latency measurements
  before approving a cache policy.
individual_action: Preserve the newest tool response and test a task that later needs an exact detail
  from an older response.
sources:
- url: https://arxiv.org/abs/2612.44916
  title: 'Same Text, Different Cache: Characterizing KV Cache Interventions in LLM Agents — v1 submission
    history'
  publisher: arXiv
  authors:
  - Arya Raeesi
  - Isak Olav Sjøberg
  - Einar Nævdal
  published_at: '2026-12-28T14:28:35Z'
  kind: preprint
- url: https://arxiv.org/html/2612.44916v1
  title: 'Same Text, Different Cache: Characterizing KV Cache Interventions in LLM Agents — complete v1
    paper'
  publisher: arXiv
  authors:
  - Arya Raeesi
  - Isak Olav Sjøberg
  - Einar Nævdal
  published_at: '2026-12-28T14:28:35Z'
  kind: preprint
article_id: art_b76ae20b5b799ec6
story_key: https://arxiv.org/abs/2612.44916
edition_date: '2026-12-29'
published_at: '2026-12-29T13:05:59.247562Z'
rank: 2
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://arxiv.org/abs/2612.44916
  published_at: '2026-12-28T14:28:35Z'
  precision: second
  verification: visible
  evidence: Original arXiv submission history explicitly gives v1 Mon, 28 Dec 2026 14:28:35 UTC. Read
    full HTML methods, experiments, tables and limitations. This is a new single-call replay protocol
    and cache characterization, not a new release of an older serving tuner. Authors are Arya Raeesi,
    Isak Olav Sjøberg and Einar Nævdal; no independent replication or completed-task-success result is
    claimed.
  timestamp_url: https://arxiv.org/abs/2612.44916
  verified_at: '2026-12-29T13:05:59.247562Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_275202f508707b2e
feed_url: https://arxiv.org/abs/2612.44916
feed_title: 'Same Text, Different Cache: Characterizing KV Cache Interventions in LLM Agents [ ~ ] [ ◼
  ]'
feed_summary: 'arXiv:2612.44916v1 Announce Type: cross Abstract: The context of a large language model
  (LLM) agent grows with every tool response. A serving system can free memory by removing the responses
  the agent has acted on from the key-value (KV) cache. The cache entries of the agent''s own messages
  stay, and they still depend on what was removed. We introduce a method that replays single LLM calls
  with different cache contents and measures how the agent''s next action changes, and apply it to three
  open-weight LLMs on a coding and a search benchmark. Removing up to 81.4% of the context from the cache
  changes the agent''s next action at least 83.7% less than removing all earlier messages and responses.
  When the cache is later evicted, recomputing it from only the remaining context gives the first token
  up to 12.7 times sooner than recomputing it from the full context. Compared with the full recomputation,
  the cheaper one changes the agent''s next action at least 84.9% less than removing all earlier messages
  and responses. These results suggest that a serving system can remove these tool responses from the
  cache, keep the agent''s messages, and recompute an evicted cache from the remaining context. We propose
  the method as a protocol that future work on cache management for LLM agents can use to free GPU memory
  safely.'
feed_published_at: '2026-12-29T05:00:00Z'
feed_snapshot: docs/runs/2026-12-29-feed-snapshot.json
rating: Optional
technical_rating: Important
---

An agent can discard an old tool response and still produce a similar next action. A [new cache study](https://arxiv.org/html/2612.44916v1) asks what a serving system can save by doing so, while drawing a clear boundary around what that similarity establishes.

The key–value cache stores intermediate model computations for earlier text. Arya Raeesi and colleagues compare removing older tool-response entries while retaining the rest with rebuilding the cache from the remaining text. The visible messages can match while their stored computations differ.

Their protocol replays individual calls from three open models, with 21–30.5 billion parameters, on coding and search tasks in one serving system. In one gpt-oss search configuration, rebuilding from the shorter context reduced the median wait for the first token from 14.06 seconds to 1.11 seconds. That is a particular restart measurement, rather than a speedup for the whole task.

The [methods and limitations](https://arxiv.org/html/2612.44916v1#S5) matter. The study uses 25 tasks per benchmark, and compares the words in sampled next actions. It does not measure completed-task success. Qwen3 contributes only five measured search steps, too few for the authors to draw conclusions about that case.

A constructed detail-recall test supplies another caution. After an older response containing a required code was removed, retaining later cache entries did not let the models recover that unwritten code. An agent’s message about having found something cannot be assumed to preserve the thing itself.

For a serving trial, keep memory released, restart delay and accepted final results in separate columns. Replay the same workload under the proposed policy, then let each task finish. Include a case that must reuse an exact earlier value, with harmless synthetic data.

Repeat after several removals and a full cache eviction. Small changes in individual calls may accumulate across a longer job. Approve the saving when the service owner can see both the resources recovered and the work that still completes correctly.
