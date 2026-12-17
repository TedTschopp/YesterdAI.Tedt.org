---
title: LMCache’s second cache node reduces repeated prompt work
summary: LMCache reports 30.4% higher throughput from a two-node cache and 36.3% with scheduling changes.
  The long-context benchmark counts prompt and output tokens, with meaningful output quality untested.
section: Enterprise Ops
topics:
- infrastructure
- agents
- evaluation
evidence_type: practitioner
reader_job: When might reusing prompt computations across two cache nodes improve an inference deployment?
takeaways:
- A two-node cache raised measured throughput 30.4%; additional prefill scheduling changes raised the
  total gain to 36.3%.
- The maintainers’ repeated-prefix workload measures serving performance, leaving meaningful answer quality
  and transfer to other workloads untested.
leader_action: Compare cache capacity, recomputation and client waiting on representative traces before
  expanding serving capacity.
individual_action: Keep scheduling changes separate from cache changes and identify whether each path
  uses released or experimental features.
eligibility:
  url: https://blog.lmcache.ai/en/2026/12/16/pd-disaggregation-with-lmcache/
  published_at: '2026-12-17T04:40:00+00:00'
  precision: second
  verification: jsonld
  evidence: Original Article JSON-LD datePublished and article:published_time both give December 17 at
    04:40 UTC. Visible December 16 and the URL path differ; precise publisher metadata controls eligibility.
    dateModified is separately 04:37:34 UTC, earlier than datePublished. Ranked discovery at 19:35:32
    UTC is after cutoff, but the evidenced original is before cutoff.
  event: original_publication
  verified_at: '2026-12-17T22:36:41.209432Z'
sources:
- url: https://blog.lmcache.ai/en/2026/12/16/pd-disaggregation-with-lmcache/
  title: PD Disaggregation with LMCache
  publisher: LMCache Blog
  published_at: '2026-12-17T04:40:00+00:00'
  kind: practitioner
rank: 2
article_id: art_3546459e5362e6dc
story_key: https://blog.lmcache.ai/en/2026/12/16/pd-disaggregation-with-lmcache
edition_date: '2026-12-17'
published_at: '2026-12-17T22:36:41.209432Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_c47799236ab89bfe
feed_url: https://blog.lmcache.ai/en/2026/12/16/pd-disaggregation-with-lmcache/
feed_title: LMCache improves PD disaggregation throughput by up to 36% with two-node KV cache and peer-to-peer
  write on long-context agent workloads [ * ] [ ◼ ]
feed_summary: LMCache demonstrated a 36% throughput increase in PD disaggregation by adding a second cache
  node and enabling peer-to-peer write, reducing mean time to first token from 18 to 5 seconds on a long-context
  agent workload. The setup involved replacing the NVIDIA Inference Xfer Library (NIXL) connector with
  LMCache as the communication path between prefiller and decoder nodes, and tuning prefill scheduling
  for long prompts. The benchmark used a 1P1D vLLM deployment running 40 concurrent sessions with prompts
  averaging 150,000 tokens, where 95% of prompt tokens repeated earlier prefixes. LMCache's two-node cache
  offloads KV cache from the prefiller to the decoder node over RDMA, preventing recomputation and improving
  throughput. The approach reduced recomputation of prompt tokens from 12.4% to 5.2%, and a route using
  both NIXL and LMCache achieved higher throughput than LMCache alone.
feed_published_at: '2026-12-17T19:35:32Z'
feed_snapshot: docs/runs/2026-12-17-feed-snapshot.json
rating: Important
technical_rating: Important
---

An inference server can spend much of its time calculating a prompt it has already seen. In [LMCache’s new serving benchmark](https://blog.lmcache.ai/en/2026/12/16/pd-disaggregation-with-lmcache/), keeping more of those earlier calculations raised throughput before the team changed the model or added another model worker.

The setup separates prefill, which processes an incoming prompt, from decoding, which produces the response. A key-value cache retains intermediate attention calculations so repeated prompt prefixes can reuse them. The baseline kept 800 GB of that cache in the prefiller server’s host memory. Long conversations pushed older entries out, forcing recomputation.

LMCache used spare host memory on the decoder server as another cache location. Its peer-to-peer write feature moved overflow there instead of discarding it. With NVIDIA’s NIXL library still handling the transfer between model workers, measured throughput rose from 92,086 to 120,096 tokens per second, a 30.4% increase. Mean client time to first token fell from 17.9 to 6.8 seconds.

Changing prefill scheduling then raised throughput to 125,509 tokens per second, 36.3% above baseline, and reduced that wait to five seconds. Keep the scheduling contribution separate from the second-cache contribution when comparing designs.

The workload makes these gains plausible and limits their reach. Forty concurrent coding-agent sessions averaged roughly 150,000 prompt tokens per request, with 95% repeating an earlier prefix. Throughput counts prompt and output tokens together. The model configuration preserved real computation and transfer sizes, but its output text was not meaningful. This was a serving test, leaving answer quality unevaluated.

These are the maintainers’ measurements, rather than official InferenceX results. Runs started with empty caches and measured an hour after warm-up. The baseline and two leading configurations used medians of two or three runs. The reported NIXL route uses released LMCache features. A separate LMCache-only route includes an experimental completion signal.

Before expanding capacity, replay representative sessions and measure evictions, recomputed tokens and client waiting. A workload with shorter prompts or less repetition may move the constraint elsewhere. The purchasing decision needs the work your servers repeatedly perform, with each source of saved computation visible.
