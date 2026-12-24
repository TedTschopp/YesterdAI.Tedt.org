---
title: Shortlisting Claims Leaves Much of the Verification Bill Intact
summary: A preprint finds that checking three selected sentences misses more errors while barely reducing
  verifier compute. Shared evidence and the cost of selection change the comparison.
section: Enterprise Ops
topics:
- evaluation
- agents
- economics-adoption
reader_job: When does selecting only a few claims actually reduce the cost of verifying a report?
takeaways:
- On 343 fully annotated sources, the MiniCheck shortlist caught 58 errors; checking every sentence together
  caught 83.
- The shortlist reduced the verifier’s token-based compute measure by only 2.2% before selection costs
  because reading the shared evidence dominated.
leader_action: Compare the full cost and missed errors of shortlisting with checking the complete report
  against the same evidence.
individual_action: Include evidence ingestion, claim selection and false alarms in a replay using fully
  reviewed reports.
evidence_type: preprint
sources:
- url: https://arxiv.org/abs/2612.37895
  title: 'Efficient Assertion Judgment Needs More than a Good Detector: A Measurement Audit of Budget-Constrained
    Agentic Verification'
  publisher: Mujing Li
  authors: &id001
  - Mujing Li
  published_at: '2026-12-24T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-22T20:28:46Z'
  version: v1
- url: https://arxiv.org/html/2612.37895v1
  title: 'Efficient Assertion Judgment Needs More than a Good Detector: A Measurement Audit of Budget-Constrained
    Agentic Verification (full text)'
  publisher: Mujing Li
  authors: *id001
  published_at: '2026-12-24T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-22T20:28:46Z'
  version: v1
rank: 1
article_id: art_33feba626016353e
story_key: https://arxiv.org/abs/2612.37895
edition_date: '2026-12-24'
published_at: '2026-12-24T13:09:14.436088Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.37895
  published_at: '2026-12-24T01:00:00Z'
  precision: second
  verification: visible
  evidence: The original cs.CL new-submission listing headed Thursday, 24 December 2026 contains this
    v1 in New submissions as entry [5], not Cross submissions or Replacements. The official availability
    schedule announces the Wednesday batch at 20:00 Eastern, December 24 at 01:00 UTC. The abstract retains
    submission 2026-12-22T20:28:46Z. Moderation may delay announcement beyond submission; the observed
    new-submission listing and public-release schedule control eligibility, not the submission clock or
    ranked feed time.
  timestamp_url: https://arxiv.org/list/cs.CL/new
  verified_at: '2026-12-24T13:09:14.436088Z'
  event: first_public_announcement
  submitted_at: '2026-12-22T20:28:46Z'
  schedule_url: https://info.arxiv.org/help/availability.html
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_50138f59c5955603
feed_url: https://arxiv.org/abs/2612.37895
feed_title: Study finds evidence selection and execution costs shape the accuracy of budget-constrained
  LLM agent verification [ ~ ] [ ◼ ]
feed_summary: A new study examines when sentence selectors improve verification of claims made by LLM
  agents, finding that outcomes depend on the target labels, per-report selection budgets, verification
  setup and model cache reuse. Changing the target label can reverse selector rankings, and under a top-three
  budget, none of 15 selectors without access to evidence outperformed a length-based baseline; evidence-aware
  MiniCheck did so consistently on 343 fully annotated sources. On those sources, MiniCheck selected 19
  more errors than the length baseline, but the verifier detected only eight more. At the study's default
  penalties, verifying every sentence in a batch produced lower loss than either shortlist. Uncached single-sentence
  checks found more errors than batch verification but used 5.2 times as much compute; cache benefits
  varied by model, with a tested hybrid Qwen3.5-4B recomputing 516-517 tokens on 71 of 72 follow-up calls.
feed_published_at: '2026-12-24T05:00:00Z'
feed_snapshot: docs/runs/2026-12-24-feed-snapshot.json
rating: Optional
technical_rating: Important
---

The expensive part of checking a report may be rereading its evidence. A [new verification audit](https://arxiv.org/html/2612.37895v1) finds that sending only a few selected sentences to a checker can preserve much of that expense while leaving more mistakes unchecked.

Mujing Li studies a two-stage system: a smaller selector chooses claims, then a larger model checks them against fixed reference material. On 343 fully annotated sources drawn from English news and meeting summaries, a MiniCheck shortlist of up to three sentences per source led the verifier to catch 58 errors. Checking every sentence together caught 83.

The shortlist reduced the verifier's token-based compute measure by only 2.2% before adding the selector's own cost. The shared reference material dominated the input. Under the paper's default penalties for missed errors and false alarms, the complete batch had lower total modeled loss than either tested shortlist.

This is a preprint about specified datasets and model configurations. Its cost model is sensitive to error penalties, selection expense and caching. It does not measure whether an alarm changes a deployed agent's later actions.

For a reporting team, compare two complete routes on the same reviewed documents. One reads all claims together; the other first selects a subset. Count the evidence processed, selection work, checking calls and errors that remain. Include the time someone spends investigating a false warning.

Choose the review sample independently of the selector so quiet omissions remain visible. A checker that only sees suspicious sentences cannot tell you how many mistakes the selection process discarded.

Then match the error costs to the job. Missing an incorrect payment amount and flagging an acceptable phrase impose different burdens. Buy the cheaper route only after the task owner can see which errors its savings leave behind.
