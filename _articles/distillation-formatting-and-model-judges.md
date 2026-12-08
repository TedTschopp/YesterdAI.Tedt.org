---
title: A distillation study traces score gains to formatting and judges
summary: A preprint on one Qwen3.5-9B student and Chinese technical documentation finds inherited formatting
  can alter judge scores, alongside a smaller factual-grounding gain.
section: Enterprise Ops
topics:
- evaluation
- infrastructure
evidence_type: preprint
reader_job: What evidence distinguishes a fine-tuned model’s reasoning or factual improvement from inherited
  formatting and judge preference?
takeaways:
- Removing Markdown nearly erased one judge’s measured answer-source advantage while two other judges
  changed little.
- The experiment also found a modest factual-grounding gain; one model, one training seed and asymmetric
  prompts limit broader conclusions.
leader_action: Require evidence specific to the claimed improvement before accepting a fine-tuning score
  as a release justification.
individual_action: Inspect answer samples with training provenance, decoding settings and judge versions,
  plus checks tied to the actual task.
rank: 3
article_id: art_e8fe3514b24d4b29
story_key: https://arxiv.org/abs/2612.10488
edition_date: '2026-12-08'
published_at: '2026-12-08T13:05:05.345951Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
sources:
- url: https://arxiv.org/abs/2612.10488
  title: 'Style, Not Capability: Question-Type Invariance Reveals What Distillation Transfers'
  publisher: Jiawei Xin and Minjie Chen / arXiv
  published_at: '2026-12-08T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-07T07:21:24Z'
  version: v1
  timestamp_evidence: Verified public announcement, distinct from preserved v1 submission time; see eligibility
    evidence and source audit.
- url: https://arxiv.org/html/2612.10488v1
  title: 'Style, Not Capability: Question-Type Invariance Reveals What Distillation Transfers (full text)'
  publisher: Jiawei Xin and Minjie Chen / arXiv
  published_at: '2026-12-08T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-07T07:21:24Z'
  version: v1
  timestamp_evidence: Verified public announcement, distinct from preserved v1 submission time; see eligibility
    evidence and source audit.
eligibility:
  url: https://arxiv.org/abs/2612.10488
  published_at: '2026-12-08T01:00:00Z'
  precision: second
  verification: visible
  evidence: The original v1 submission is 2026-12-07T07:21:24Z, preserved separately. The paper appears
    as new submission [89] in the arXiv cs.CL listing headed Tuesday, 8 December 2026. The official availability
    schedule releases the Friday 14:00–Monday 14:00 Eastern batch on Monday at 20:00 Eastern, or December
    8 01:00 UTC. Both submission and verified public announcement fall within the 36-hour window. The
    ranked feed timestamp is discovery evidence only.
  verified_at: '2026-12-08T13:05:05.345951Z'
  event: first_public_announcement
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_01939a5b52af49dd
feed_url: https://arxiv.org/abs/2612.10488
feed_title: Researchers find that distillation gains in LLMs stem mainly from output formatting style
  rather than reasoning capability, invariant across question types [ ~ ] [ ◻ ]
feed_summary: A study on Qwen3.5-9B using a 2x2x2 provenance ablation and 64,000 generations scored by
  four LLM judges reveals that improvements attributed to distillation are primarily due to changes in
  answer formatting, such as markdown usage, rather than enhanced reasoning ability. This effect is consistent
  across both factoid and reasoning questions and disappears without chain-of-thought prompting. The researchers
  demonstrate that stripping formatting markers eliminates the perceived gain for some judges, confirming
  that style, not content, drives the observed improvements. They recommend reporting protocols that include
  stratifying by question type and decoding mode, and caution against relying on a single judge from the
  model family that produced the distillation data.
feed_published_at: '2026-12-08T05:00:00Z'
feed_snapshot: docs/runs/2026-12-08-feed-snapshot.json
---

A model’s higher evaluation score can partly reflect how it formats an answer. A [new distillation preprint by Jiawei Xin and Minjie Chen](https://arxiv.org/html/2612.10488v1) follows that effect from training examples into the model used to judge the result.

Distillation trains a student model on answers supplied by a teacher. The researchers fine-tuned eight Qwen3.5-9B variants, changing the sources of training material, and evaluated them on 1,000 questions with four model judges. Two judges also belonged to the families that produced the training corpora.

The regenerated teacher answers used Markdown in 97% of relevant training examples, compared with none of the originals. Students inherited that formatting. In a follow-up intervention, removing Markdown markers while preserving the prose reduced one judge’s measured answer-source advantage from 0.192 to 0.005 points on its five-point scale. Two other judges’ estimates changed little.

That disagreement is part of the finding. It does not establish that every reported gain was merely presentation. The authors also found a modest improvement in source-supported factual claims that survived marker removal.

The [paper’s limitations](https://arxiv.org/html/2612.10488v1#S7) keep the result narrow: one student model, one training seed and Chinese aero-engine documentation. The teacher prompts differed, so the experiment cannot cleanly separate a teacher’s default style from the instructions used to generate its answers. Removing Markdown also left differences in length and line breaks.

For a team buying a fine-tuning result, ask to see the answers behind the average score. Preserve the training-data source, generation instructions, decoding settings and judge version with each comparison. Include task checks that can be inspected without accepting a model’s overall impression.

If formatting helps a person use the answer, measure that benefit directly. If the claim is better reasoning or factual reliability, test those properties separately. The acceptance decision needs to identify what improved, so the next team can tell whether the improvement survives a change of judge.
