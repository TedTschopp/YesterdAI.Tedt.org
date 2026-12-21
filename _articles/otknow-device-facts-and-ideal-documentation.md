---
title: OTKnow tests device knowledge with the right manual already supplied
summary: An OTKnow preprint finds large gains when models receive the exact supporting passage for device
  questions. The experiment bypasses retrieval and does not test operating live equipment.
section: Enterprise Ops
topics:
- evaluation
- infrastructure
- security
evidence_type: preprint
reader_job: What does a device-knowledge benchmark establish before an organization pilots a local AI
  assistant for operational technology?
takeaways:
- Eleven models answered 486 device-fact questions; supplying the correct passage raised overall accuracy
  to 86%–97% across models.
- The experiment bypassed document retrieval and used no live equipment, leaving both retrieval quality
  and safe action execution untested.
leader_action: Evaluate document selection and answer extraction separately before considering any authority
  to operate equipment.
individual_action: Match each answer to the exact device, manual revision and supporting passage, including
  cases with missing or mismatched documents.
eligibility:
  url: https://arxiv.org/abs/2612.15217
  published_at: '2026-12-10T01:00:00Z'
  precision: second
  verification: visible
  evidence: Official cs.LG new listing for Thursday, December 10 identifies this paper as new submission
    [105]. The official announcement schedule places that mailing at Wednesday December 9 20:00 Eastern,
    December 10 01:00 UTC. Original v1 submission history separately gives December 9 16:05:04 UTC; submission
    is not public release. Full version 1 paper read.
  event: first_public_arxiv_release
  submitted_at: '2026-12-09T16:05:04Z'
  verified_at: '2026-12-10T15:38:58.058952Z'
sources:
- url: https://arxiv.org/abs/2612.15217
  title: 'OTKnow: Measuring closed-book factual knowledge of operational technology devices in LLMs'
  publisher: Gary Hahn and colleagues / arXiv
  published_at: '2026-12-10T01:00:00Z'
  submitted_at: '2026-12-09T16:05:04Z'
  kind: preprint
  version: v1
  timestamp_evidence: Dated official new listing plus arXiv announcement schedule; submission time preserved
    separately.
rank: 2
article_id: art_d49ffb7040ccc920
story_key: https://arxiv.org/abs/2612.15217
edition_date: '2026-12-10'
published_at: '2026-12-10T15:38:58.058952Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_f8870d59947274c5
feed_url: https://arxiv.org/abs/2612.15217
feed_title: OTKnow benchmark measures closed-book factual knowledge of operational technology devices
  in 11 LLMs, showing small open-weight models can match frontier models with correct context [ ~ ] [
  ◻ ]
feed_summary: The OTKnow benchmark evaluates the baseline knowledge of large language models (LLMs) about
  operational technology (OT) devices using 486 questions from vendor and regulatory sources across domains
  like protective relays, PLCs, nuclear safety instrumentation, and drones. Eleven models across three
  tiers were tested under closed-book and oracle-RAG conditions, with closed-book accuracy ranging from
  44-57% except for PLCs at 85%, and oracle-RAG accuracy reaching 86-97% overall. This indicates that
  smaller open-weight models can perform competitively when provided with the correct supporting context,
  supporting their use in sensitive, air-gapped OT environments where local deployment is preferred. The
  oracle-RAG results do not assess retrieval implementation accuracy.
feed_published_at: '2026-12-10T05:00:00Z'
feed_snapshot: docs/runs/2026-12-10-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

A device manual can change an AI model’s answer, provided someone has already found the right passage. The [new OTKnow preprint](https://arxiv.org/abs/2612.15217) measures that distinction across questions about equipment used in physical systems.

Gary Hahn and colleagues assembled 486 questions from vendor and regulatory documentation. The corpus covers protective relays and meters, programmable logic controllers, nuclear safety instrumentation and drones. Eleven models received the full evaluation, with three runs per condition.

Without supporting documents, the best model in each domain answered about 44%–57% correctly, except for programmable controllers, where the best result reached 85%. Supplying the exact answer-containing passage raised overall accuracy across models to 86%–97%. Smaller open-weight models became competitive with larger models on this particular task.

The experiment calls this ideal-document condition oracle-RAG. In ordinary retrieval-augmented generation, software must locate useful material before the model reads it. Here, the researchers supplied that material directly. The result measures what models can do with a correct passage, leaving the search for that passage unevaluated.

The [paper’s limitations](https://arxiv.org/html/2612.15217v1#S6) matter for an operator. The question sets differ in composition, there is no human-expert baseline, and conservative automatic grading can reject otherwise correct wording. Provider refusals also affect one model’s scores. The study involved no live equipment and did not evaluate multistep operation or configuration.

A local documentation-assistant trial needs two separate checks. Can the system find the manual for the exact device and revision? Can it extract the required fact and show the supporting passage? Include missing manuals, similar model names and conflicting revisions, with a clear route for the assistant to stop and ask.

Keep that trial read-only while its evidence is assessed. A correct answer about a register or setting still leaves authorization, sequencing and physical consequences unresolved. The person responsible for the equipment needs those questions answered before useful documentation assistance becomes permission to act.
