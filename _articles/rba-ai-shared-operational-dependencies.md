---
title: The RBA connects AI resilience to shared dependencies
summary: Clare Noone’s RBA speech connects AI adoption with shared providers and correlated behavior.
  Recovery tests need to follow dependencies across company boundaries.
section: Enterprise Ops
topics:
- infrastructure
- governance
reader_job: How should an AI service’s recovery test account for shared providers and failures outside
  the company?
takeaways:
- The RBA warns that AI adoption can amplify model concentration and correlated behavior, alongside wider
  operational dependencies.
- A fallback needs a tested path through its underlying providers, credentials and data before it can
  support recovery.
leader_action: Ask which dependencies remain shared between the primary AI service and its proposed fallback.
individual_action: Exercise the fallback while a shared dependency is unavailable, recording what work
  can still finish.
rank: 1
article_id: art_9dc3ec5984b24a79
story_key: https://www.rba.gov.au/speeches/2026/sp-so-2026-11-30.html
edition_date: '2026-11-30'
published_at: '2026-11-30T13:04:25.210141Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
evidence_type: research
sources:
- url: https://www.rba.gov.au/speeches/2026/sp-so-2026-11-30.html
  title: Operational Risk and Financial Stability
  publisher: Reserve Bank of Australia
  published_at: '2026-11-30T02:20:00Z'
  kind: research
eligibility:
  url: https://www.rba.gov.au/speeches/2026/sp-so-2026-11-30.html
  published_at: '2026-11-30T02:20:00Z'
  precision: second
  verification: visible
  evidence: The original speech contains time datetime=2026-11-30T13:20+11:00. The RBA news index links
    this exact speech under 30 November 2026, 1.20 pm AEDT, with the same datetime. This is 02:20 UTC.
    Read the complete speech; distinguish AI-specific risks from the wider operational-risk argument and
    existing resilience programs.
  event: original_publication
  verified_at: '2026-11-30T13:04:25.210141Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_e78635890bde4e6f
feed_title: Australia's financial system faces rising risks from AI, central banker says - Reuters [ *
  ] [ ◻ ]
feed_summary: Australia's financial system faces rising risks from AI, central banker says Reuters
feed_published_at: '2026-11-30T02:22:00Z'
feed_snapshot: docs/runs/2026-11-30-feed-snapshot.json
rating: Important
technical_rating: Informational
---

An AI fallback is useful only if it can survive the failure that stopped the primary service. A [new Reserve Bank of Australia speech](https://www.rba.gov.au/speeches/2026/sp-so-2026-11-30.html) makes the wider dependency problem concrete: companies can appear separate while relying on the same technology providers.

Clare Noone, the RBA’s deputy head of financial stability, warns that AI adoption can amplify model concentration, correlated behavior and accountability problems. She also identifies agents acting beyond their intended controls as a security exposure. Her argument recognizes that AI can improve cyber defense as well as enable attacks.

The speech connects these concerns to a broader financial-system problem. An outage can interrupt payments, damage confidence or prevent institutions from using assets intended to absorb financial stress. Shared providers and hard-to-see chains of subcontractors can spread the disruption. This is a resilience argument, rather than a new rule or a measured estimate of AI-caused losses.

For an AI service owner, the practical implication is to trace the recovery path beneath the product names. A second application may still need the same cloud, identity service, network or source data. Changing the model alone may leave the failed dependency in place.

Choose a business task and exercise its fallback with the primary service unavailable. Then remove a dependency the two routes share. Record which work can finish, what evidence remains accessible and who can authorize a slower manual process. Include the people who would actually carry that work during an outage.

That test can reveal where another provider helps and where a simpler procedure is more useful. A list of alternatives becomes a recovery plan when the team can show how essential work continues through the failure it is supposed to handle.
