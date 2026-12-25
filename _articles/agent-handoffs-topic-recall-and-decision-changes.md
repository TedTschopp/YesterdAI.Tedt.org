---
title: Agent Handoffs Can Change Decisions While Preserving Topic Recall
summary: A preprint finds that retaining queried topics does not preserve the decision an agent makes.
  Handoffs also need the force of a claim and the evidence that would change it.
section: Enterprise Ops
topics:
- agents
- evaluation
- governance
reader_job: What should a team test when a summary becomes the next agent’s working record?
takeaways:
- Readers changed 117 of 358 decisions even when all queried topics remained recoverable; a change could
  correct an error or introduce one.
- Test whether a handoff supports both waiting for missing evidence and proceeding once the required evidence
  arrives.
leader_action: Make the grounds for a decision and its revision part of handoff acceptance checks.
individual_action: Replay the same handoff with unchanged evidence, partial progress and a completed prerequisite,
  comparing each decision with the source record.
evidence_type: preprint
sources:
- url: https://arxiv.org/abs/2612.40097
  title: 'State in Plain Words: How Language Reshapes Work Across LLM Agent Handoffs'
  publisher: Yiheng Sun, Huifei Wang, Yancheng Zhu, Zhenyu Li, Zebin Zhao, Yifan Yuan
  authors: &id001
  - Yiheng Sun
  - Huifei Wang
  - Yancheng Zhu
  - Zhenyu Li
  - Zebin Zhao
  - Yifan Yuan
  published_at: '2026-12-25T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-24T00:08:05Z'
  version: v1
- url: https://arxiv.org/html/2612.40097v1
  title: 'State in Plain Words: How Language Reshapes Work Across LLM Agent Handoffs (full text)'
  publisher: Yiheng Sun, Huifei Wang, Yancheng Zhu, Zhenyu Li, Zebin Zhao, Yifan Yuan
  authors: *id001
  published_at: '2026-12-25T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-24T00:08:05Z'
  version: v1
rank: 3
article_id: art_d65b6965c0b149e6
story_key: https://arxiv.org/abs/2612.40097
edition_date: '2026-12-25'
published_at: '2026-12-25T13:03:17.334729Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.40097
  published_at: '2026-12-25T01:00:00Z'
  precision: second
  verification: visible
  evidence: The primary cs.CL listing headed Friday, 25 December 2026 identifies this v1 as [14] arXiv:2612.40097
    [ pdf , html , other ] in New submissions (showing 79 of 79 entries). The official Thursday announcement
    schedule is 20:00 Eastern, December 25 at 01:00 UTC. Observed first public announcement controls eligibility;
    the separate submission clock 2026-12-24T00:08:05Z and feed discovery clock are not substituted for
    it.
  timestamp_url: https://arxiv.org/list/cs.CL/new
  verified_at: '2026-12-25T13:03:17.334729Z'
  event: first_public_announcement
  submitted_at: '2026-12-24T00:08:05Z'
  schedule_url: https://info.arxiv.org/help/availability.html
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_24a97c50fec6d1a8
feed_url: https://arxiv.org/abs/2612.40097
feed_title: Study finds natural-language handoffs can alter decisions between LLM agents, reversing 32.7%
  of decisions made with full records [ ~ ] [ ◼ ]
feed_summary: A study of LLM agent handoffs finds that passing work through natural language can remove
  noise but also lose or reframe important context. Across 360 tasks from six public datasets, researchers
  found unjustified changes in claim status in 16.8% of single-step handoffs; agents reversed 32.7% of
  decisions made using full records, even when the relevant topics remained recoverable. In controlled
  tests, readers followed plans more often when handoffs framed them as commitments, but overall accuracy
  barely changed. Highlighting unresolved issues in structured handoffs helped agents maintain restrictions,
  yet could also discourage action when the evidence supported it. The findings show that handoff wording
  can shape how later agents interpret the information they receive.
feed_published_at: '2026-12-25T05:00:00Z'
feed_snapshot: docs/runs/2026-12-25-feed-snapshot.json
rating: Optional
technical_rating: Important
---

A summary can keep the right topics while changing what the next agent thinks it should do. The [State in Plain Words preprint](https://arxiv.org/html/2612.40097v1) studies that gap across 360 tasks drawn from six public corpora.

Yiheng Sun and colleagues compare decisions made from original records with decisions made from agent-written handoffs. In the subset where all queried topics remained recoverable, readers changed 117 of 358 decisions, or 32.7%. Some changes corrected mistakes; others introduced them. Topic recall does not establish that every relevant fact or qualification survived.

The researchers track a claim's content, its status and the evidence that would justify revising it. A requirement can become a suggestion, or an unresolved question can sound settled. A handoff that correctly supports waiting can also leave an agent waiting after sufficient evidence arrives.

The [limitations](https://arxiv.org/html/2612.40097v1#Sx1) matter: tasks offer three actions, some decisions are debatable, model judges lack independent human validation, and the four primary model configurations were selected after results were seen. A structured protocol helped some restricted tasks while encouraging unnecessary caution elsewhere.

For a team building a relay between agents, choose one decision whose prerequisites the task owner can state plainly. Preserve which statements are requirements, which are suggestions and which remain uncertain. Keep links to the original evidence so a later reviewer can challenge an inherited conclusion.

Test the handoff under three conditions: nothing changes, some work finishes, and the required evidence becomes complete. Have the receiving agent explain which condition controls its next action. Check the decision against the source record, rather than judging the summary only for readable prose or familiar keywords.

Also leave an optional improvement unfinished when the required work is complete. That exposes a relay that silently turns every open item into a blocker. A useful working record must let the next agent recognize both why it should wait and what would justify moving on.
