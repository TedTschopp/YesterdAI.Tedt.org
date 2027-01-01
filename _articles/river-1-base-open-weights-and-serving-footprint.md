---
title: River-1-Base Offers Open Weights With a Large Serving Footprint
summary: River’s new base model activates a fraction of its parameters per token, but its published checkpoint
  and serving notes still describe substantial storage and memory needs. Adaptation, licensing and deployed-task
  quality remain part of the decision.
section: Vendors
topics:
- infrastructure
- evaluation
- economics-adoption
evidence_type: vendor
reader_job: Does River-1-Base’s sparse computation make its open weights practical for the service an
  enterprise wants to operate?
takeaways:
- River-1-Base has 2.66 trillion total parameters and 52.8 billion active per token; it is a base checkpoint
  that has not been tuned as a chat assistant.
- The model card lists a 5.32 TB download and a serving arrangement using roughly 1.88 TB of GPU memory
  plus 469.3 GB for host-side tables. Sparse computation does not erase that footprint.
leader_action: Compare the complete cost of adapting and serving the exact model build with the managed
  service or existing model it would replace.
individual_action: Pin the checkpoint, numerical settings and current license before assessing task quality,
  memory and response time together.
eligibility:
  url: https://huggingface.co/riverai-org/River-1-Base/commit/5cda25dec1406aad29c73dbe2c087a0ec05225ba
  published_at: '2026-12-31T12:30:05Z'
  precision: second
  verification: publisher_api
  evidence: The official Hugging Face commits API identifies 5cda25dec1406aad29c73dbe2c087a0ec05225ba
    as Initial release of River-1-Base at December 31 12:30:05 UTC. The blog supplies only a date and
    does not establish a timezone. Eligibility uses the release commit, not repository creation at 02:52:44
    UTC. Model card and license were read at pinned revision 89ec1a28776df17cd27a4289a83b4ff00e93e298,
    published 22:41:14 UTC. The current naming condition says River, superseding the intermediate River-1
    prefix. Vendor measurements remain attributed.
  timestamp_url: https://huggingface.co/api/models/riverai-org/River-1-Base/commits/main
  verified_at: '2027-01-01T13:04:10.292015Z'
  event: original_release
sources:
- url: https://river.ai/river-1-base
  title: 'Introducing River-1-Base: Open-Weight Pretraining Beyond Frontier Efficiency'
  publisher: River AI
  authors:
  - The River AI Team
  published_at: '2026-12-31T00:00:00Z'
  precision: day
  kind: vendor
  source_date: '2026-12-31'
  date_note: The announcement supplies only a date with no evidenced timezone. Midnight UTC is a supporting-source
    serialization placeholder, never eligibility. The separately cited original release commit supplies
    the verified clock.
- url: https://huggingface.co/riverai-org/River-1-Base/commit/5cda25dec1406aad29c73dbe2c087a0ec05225ba
  title: Initial release of River-1-Base
  publisher: River AI / Hugging Face
  published_at: '2026-12-31T12:30:05Z'
  kind: vendor
- url: https://huggingface.co/riverai-org/River-1-Base/blob/89ec1a28776df17cd27a4289a83b4ff00e93e298/README.md
  title: River-1 Base model card at 89ec1a2
  publisher: River AI / Hugging Face
  published_at: '2026-12-31T22:41:14Z'
  kind: vendor
  date_note: Pinned snapshot time; not a newly claimed release time.
- url: https://huggingface.co/riverai-org/River-1-Base/blob/89ec1a28776df17cd27a4289a83b4ff00e93e298/LICENSE
  title: River Open Model License Agreement at 89ec1a2
  publisher: River AI / Hugging Face
  published_at: '2026-12-31T22:41:14Z'
  kind: vendor
article_id: art_37ed4be5160f9311
story_key: https://river.ai/river-1-base
edition_date: '2027-01-01'
published_at: '2027-01-01T13:04:10.292015Z'
rank: 2
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_ffb06e5e15997833
feed_url: https://river.ai/river-1-base
feed_title: River AI releases River-1-Base, a 2.66T-parameter open-weight model with 52.8B active parameters
  per token and a 1M-token context [ * ] [ ◼ ]
feed_summary: River AI released River-1-Base, an open-weight foundation model with 2.66 trillion total
  parameters, 52.8 billion active per token and a native 1-million-token context. The company says the
  model was trained on 15.42 trillion tokens and outperformed models trained with two to 10 times more
  pretraining compute on its evaluations. River says a four-person team built and trained the model in
  about 60 days using 2,304 NVIDIA GB300 GPUs. The run used roughly 1.38 million GPU-hours, and the company
  estimates its cost at about $7.5 million. The complete weights are available on Hugging Face under a
  permissive license that requires derivative models to retain "River" in their names.
feed_published_at: '2026-12-31T18:35:42Z'
feed_snapshot: docs/runs/2027-01-01-feed-snapshot.json
rating: Important
technical_rating: Important
---

A model can use only some of its parameters per token and still require terabytes of memory. [River’s new River-1-Base release](https://river.ai/river-1-base) makes that trade concrete: 2.66 trillion total parameters, with 52.8 billion active for each token.

The model routes work through selected expert components instead of using every parameter on every step. That reduces active computation. It still leaves a large collection of weights to store and serve.

The [pinned model card](https://huggingface.co/riverai-org/River-1-Base/blob/89ec1a28776df17cd27a4289a83b4ff00e93e298/README.md) lists 254 weight shards totaling 5.32 TB. Its serving arrangement places conditional-memory tables in host memory and describes roughly 1.88 TB of packed GPU weights plus 469.3 GB of host-side tables. Running the service also requires its evolving context and other runtime state. The active-parameter count alone cannot size a deployment.

River-1-Base is a pretrained base checkpoint, without instruction or conversational tuning. River offers additional training through its commercial platform. An organization comparing it with a ready-to-use assistant must account for that adaptation and the surrounding tools.

The company reports strong code, mathematics and science results, along with weaker trivia and broad non-English recall. Its long-context comparison uses a 256,000-token limit, below the advertised million-token capacity. These are vendor evaluations, without independent replication here or a demonstrated result on an employer’s workload.

The [current license](https://huggingface.co/riverai-org/River-1-Base/blob/89ec1a28776df17cd27a4289a83b4ff00e93e298/LICENSE) also deserves a versioned record. It requires an externally released model created or improved using the covered material to include River in its name. Have the licensing owner review the complete pinned terms before planning distribution.

For a practical trial, choose the exact checkpoint and numerical settings, then price storage, serving capacity and adaptation together. Use reviewed examples from the work the model would perform. Measure accepted outputs, peak memory and complete-response time under realistic concurrent use.

The useful comparison is the service the team can operate after that work. The deployment decision should name both the model’s owner and the capacity that owner can sustain.
