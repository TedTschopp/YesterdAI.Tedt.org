---
title: OpenAI explains what its alignment tests leave unmeasured
summary: OpenAI describes fixed evaluations, deployment observations and adversarial auditing as complementary
  alignment evidence. A discovered failure still does not establish its frequency in production.
section: Big Moves
topics:
- evaluation
- governance
- agents
reader_job: What evidence should accompany an alignment score before an enterprise expands an agent’s
  authority?
takeaways:
- OpenAI’s new account combines repeatable evaluations, training and deployment observations, and adversarial
  auditing.
- 'Each method has limits: realistic monitoring can miss failures, and an auditor’s successful search
  does not measure a production failure rate.'
leader_action: Require the claimed behavior, test setting and remaining uncertainty beside an alignment
  score used in a release decision.
individual_action: Compare fixed cases, observed work and adversarial attempts separately, preserving
  what each result can and cannot establish.
evidence_type: vendor
rank: 2
sources:
- url: https://openai.com/index/how-we-measure-alignment
  title: How we measure alignment
  publisher: OpenAI
  published_at: '2026-12-03T12:00:00Z'
  kind: vendor
article_id: art_945434b71ed25cba
story_key: https://openai.com/index/how-we-measure-alignment
edition_date: '2026-12-04'
published_at: '2026-12-04T13:06:31.103749Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://openai.com/index/how-we-measure-alignment
  published_at: '2026-12-03T12:00:00Z'
  precision: second
  verification: publisher_api
  evidence: The official OpenAI News XML RSS item for this exact URL gives pubDate Thu, 03 Dec 2026 12:00:00
    GMT. The complete original visibly says December 3, 2026. November time elements on the page belong
    to recommended articles. Read all three approaches, external-validity and evaluation-awareness discussion,
    deployment-simulation limits and adversarial-auditing qualifications. The news is the new measurement
    account; previously disclosed incidents are not treated as new discoveries.
  timestamp_url: https://openai.com/news/rss.xml
  verified_at: '2026-12-04T13:06:31.103749Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_169fae3670b02836
feed_title: How we measure alignment [ ~ ] [ ◻ ]
feed_summary: We measure alignment through static evals, monitoring during training and deployment, and
  adversarial auditing. We explain what each approach can reveal and where it falls short.
feed_published_at: '2026-12-03T12:00:00Z'
feed_snapshot: docs/runs/2026-12-04-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

An agent’s passing score leaves a practical question unanswered: how much confidence should a team place in the next live task? [OpenAI’s new account of alignment measurement](https://openai.com/index/how-we-measure-alignment) explains why it combines several kinds of evidence before deciding how a model should be used.

The company describes three approaches. Fixed evaluations test known problems repeatedly. Observations during training and internal deployment reveal behavior in a wider range of work. Adversarial auditing gives agents substantial computing resources to search for failures that ordinary use may never expose.

Each answers a different question. A repeated test helps compare models and diagnose a regression. Internal monitoring observes real tasks, but changing users and workloads complicate comparisons. Rare failures can take a long time to appear, and a monitor can miss them. Safeguards that block an action also conceal what the model would have done without that intervention.

Adversarial auditing deliberately searches for difficult cases. Finding one shows a possible failure under the tested conditions; it does not establish how often customers will encounter it. OpenAI also warns that models can recognize artificial environments and change their behavior, making realism and transfer to deployment continuing research problems.

This is the supplier’s description of its measurement program, rather than an independent certification or a new production failure-rate estimate. Its internal research workflows may differ substantially from another organization’s service desk or finance process.

For a release review, write down the behavior being claimed and the evidence supporting it. Keep fixed-case results, observed workload and adversarial discoveries separately inspectable. Record which permissions, tools and blocking controls were present. A test of a read-only assistant leaves a different question open when the same model receives write access.

Then name the unresolved condition that would limit expansion or require a pause. The person authorizing a deployment needs a claim specific enough to challenge, with the remaining uncertainty visible beside the score.
