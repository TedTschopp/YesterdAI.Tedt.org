---
title: Amazon releases Ergo with open weights and a licensing condition
summary: Amazon’s Ergo adds downloadable weights and Bedrock pricing. Its license distinguishes internal
  use from model services, while self-hosting carries a substantial operating task.
section: Big Moves
topics:
- infrastructure
- economics-adoption
rank: 1
reader_job: What should an enterprise compare before choosing hosted or self-operated Ergo?
takeaways:
- Amazon lists Ergo on Bedrock at $1 per million input tokens and $3 per million output tokens; faster
  Turbo mode remains a limited preview with pricing pending.
- Open weights come with a conditional license for some model-service operators. Download size and active
  parameters do not establish the resources needed to serve it.
leader_action: Compare the full operating cost and applicable license terms for the intended deployment
  before choosing a hosting route.
individual_action: Run a bounded coding task with the same completion checks and record model charges,
  elapsed time, retries and human repair.
evidence_type: vendor
sources:
- url: https://www.aboutamazon.com/amazon-ergo
  title: 'Introducing Amazon Ergo: A fast, cost-effective open-weights model'
  publisher: Amazon Frontier Model Research
  published_at: '2026-12-01T17:45:05.191Z'
  kind: vendor
supplemental_evidence:
- url: https://huggingface.co/Amazon-FMR/Ergo/blob/368c86648a928e769539f3f720a42aa85450d1eb/README.md
  revision: 368c86648a928e769539f3f720a42aa85450d1eb
  snapshot_modified_at: '2026-12-02T07:22:36Z'
  original_release_date: '2026-12-01'
  original_date_precision: day
- url: https://huggingface.co/Amazon-FMR/Ergo/blob/368c86648a928e769539f3f720a42aa85450d1eb/LICENSE.md
  revision: 368c86648a928e769539f3f720a42aa85450d1eb
  snapshot_modified_at: '2026-12-02T07:22:36Z'
  policy_date: '2026-12-01'
  original_date_precision: day
article_id: art_0cc8ad6c16bce674
story_key: https://www.aboutamazon.com/amazon-ergo
edition_date: '2026-12-02'
published_at: '2026-12-02T13:07:12.585504Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://www.aboutamazon.com/amazon-ergo
  published_at: '2026-12-01T17:45:05.191Z'
  precision: second
  verification: jsonld
  evidence: Amazon’s original Article JSON-LD datePublished, article:published_time and the main visible
    time datetime agree at 2026-12-01T17:45:05.191Z. dateModified matches. Read the complete launch, model
    card and license. The Hugging Face snapshot 368c86648a928e769539f3f720a42aa85450d1eb is last modified
    2026-12-02T07:22:36Z, before cutoff; it is supplemental evidence, not a renewed launch date.
  event: original_publication
  verified_at: '2026-12-02T13:07:12.585504Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_e2c471066facab92
feed_title: Amazon releases Ergo, an open-weights AI model optimized for speed and cost efficiency with
  competitive benchmark performance [ ~ ] [ ◼ ]
feed_summary: Amazon has introduced Ergo, a new open-weights AI model designed to deliver fast and cost-effective
  performance across various benchmarks. Ergo demonstrates competitive results in tasks such as code generation,
  physics simulations, and interactive web applications, often outperforming other open-weights models
  in speed and cost metrics. The model has been tested on diverse challenges including chess move generation,
  black hole light bending simulations, Fourier series drawing, and physics lab simulations, all built
  with minimal human input. Ergo's design emphasizes self-contained, efficient implementations suitable
  for real-world applications, highlighting its potential for broad adoption in AI-driven tasks.
feed_published_at: '2026-12-01T17:52:30Z'
feed_snapshot: docs/runs/2026-12-02-feed-snapshot.json
rating: Optional
technical_rating: Important
---

Amazon has released [Ergo for coding and agent workflows](https://www.aboutamazon.com/amazon-ergo), with downloadable weights and a hosted Amazon Bedrock service. The purchasing question is what changes when the same model moves from a metered service into infrastructure the organization operates.

Amazon lists Bedrock pricing at $1 per million input tokens and $3 per million output tokens, with cached inputs at $0.03. It reports more than 400 output tokens per second. Faster Turbo mode remains in limited preview, with pricing still to come. These are the supplier’s prices and performance claims, rather than a measurement of completed work in another organization.

The [released model card](https://huggingface.co/Amazon-FMR/Ergo/blob/368c86648a928e769539f3f720a42aa85450d1eb/README.md) describes 1.1 trillion parameters, with 55 billion active for each token. Its smallest listed download is 626 GB. That download size is not a complete estimate of serving memory, and active parameters alone do not describe the hardware needed to hold and run the model.

The [license](https://huggingface.co/Amazon-FMR/Ergo/blob/368c86648a928e769539f3f720a42aa85450d1eb/LICENSE.md) also deserves a separate read. A model-as-a-service operator whose own and affiliated companies’ aggregate gross revenue exceeds $20 million in any consecutive 12 months needs a separate written agreement with Amazon before offering Ergo through that business. The clause excludes internal use and product features outside such a model-service business. Downloadable weights therefore carry conditions that depend on the intended use.

For a deployment comparison, choose a bounded coding task and preserve the same completion checks across hosting routes. Record model charges, elapsed time, failed attempts and the work a person must repair. For a self-operated route, add capacity, maintenance and the controls around files and credentials.

A lower token price can help. The useful comparison is the cost of acceptable finished work, with someone responsible for the service when it fails.
