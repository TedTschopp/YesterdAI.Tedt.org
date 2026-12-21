---
title: OpenAI and Anthropic advance their cryptography migration plans
summary: The labs target the first half of 2027 for their own migration and say their newly described
  findings do not affect NIST’s post-quantum standards or pose an immediate public threat.
section: Security
topics:
- security
- infrastructure
- governance
evidence_type: vendor
rank: 1
reader_job: What does the labs’ new cryptography statement establish, and which migration decisions can
  an enterprise make from it?
takeaways:
- The labs say their findings do not affect NIST’s post-quantum standards and are not an immediate public
  threat.
- Their accelerated first-half-of-2027 migration target concerns their own systems; the statement does
  not publish the methods needed to assess the findings independently.
leader_action: Name the owners and supplier dependencies for a bounded cryptography migration, with a
  tested upgrade and recovery path.
individual_action: Record the algorithms and update mechanisms used by one service before accepting a
  supplier’s migration claim.
article_id: art_4f74d0be62886077
story_key: https://openai.com/index/joint-statement-recent-advances-cryptography
edition_date: '2026-12-06'
published_at: '2026-12-06T17:37:56.302466Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
sources:
- url: https://openai.com/index/joint-statement-recent-advances-cryptography
  title: Joint statement from OpenAI and Anthropic on recent advances in cryptography
  publisher: OpenAI and Anthropic
  published_at: '2026-12-05T09:00:00Z'
  kind: vendor
eligibility:
  url: https://openai.com/index/joint-statement-recent-advances-cryptography
  published_at: '2026-12-05T09:00:00Z'
  precision: second
  verification: publisher_api
  evidence: The official OpenAI News XML RSS item for this exact URL gives Sat, 05 Dec 2026 09:00:00 GMT,
    independently matching the saved pre-cutoff ranked discovery record. The complete original visibly
    says December 5. Anthropic’s parallel copy has datePublished 2026-12-05T00:00:00.000Z, one hour before
    this window; that timestamp and its later modification are preserved in the source audit and are not
    substituted for the precise OpenAI publication time. This article covers the new OpenAI-hosted joint
    statement and company migration commitment, not the undisclosed discoveries or the December 2 government
    announcement as new events.
  timestamp_url: https://openai.com/news/rss.xml
  verified_at: '2026-12-06T17:37:56.302466Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_f323650dffcbf843
feed_title: Joint statement from OpenAI and Anthropic on recent advances in cryptography [ * ] [ ◼ ]
feed_summary: OpenAI and Anthropic report weaknesses in some cryptography used online and support faster
  adoption of NIST's post-quantum standards, which are unaffected.
feed_published_at: '2026-12-05T09:00:00Z'
feed_snapshot: docs/runs/2026-12-06-precutoff-discovery.json
rating: Important
technical_rating: Important
---

OpenAI and Anthropic have pulled forward their own cryptography migration targets to the first half of 2027, with critical systems moving earlier. Their [December 5 joint statement](https://openai.com/index/joint-statement-recent-advances-cryptography) also narrows what readers should conclude from the companies’ unpublished findings.

The labs say researchers testing unreleased models separately found mathematical weaknesses in some cryptography used online. They say those weaknesses have always existed, are not an immediate public threat and do not affect the National Institute of Standards and Technology’s post-quantum standards. The findings are also unrelated to Anthropic’s recent lattice-cryptography papers.

Both companies say they informed the U.S. government, restricted access to the findings and increased safeguards around their models. They are withholding their methods and exact discovery timelines. That leaves outsiders without the technical material needed to independently assess which attacks are possible under which conditions.

The new public statement and accelerated company timetable are the developments here. The underlying discoveries occurred earlier. A target for these suppliers’ own systems does not establish a universal deadline or show that every enterprise can complete the same transition on their schedule.

For a service owner, the useful starting point is a dependency list. Which parts establish an encrypted connection? Which verify a software update or a device’s firmware? Who can change each one, and what equipment would need replacement? A migration promise becomes more concrete when those questions have named owners.

Choose a bounded service and ask its suppliers for the supported algorithms, required versions and evidence that the parts work together. Test an upgrade and its recovery procedure before expanding the change. Keep the current protection working while the replacement is checked.

The labs’ reassurance and their faster timetable belong beside each other. One limits the claim about immediate danger; the other gives customers a reason to ask for a migration plan they can inspect.
