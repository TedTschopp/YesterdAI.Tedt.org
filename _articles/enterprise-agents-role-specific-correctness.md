---
title: An enterprise agent’s correct answer depends on who is asking
summary: A new service-operations benchmark changes the correct answer with the requester’s role. Its
  small synthetic pilot shows why pooled scores can hide different operational strengths.
section: Enterprise Ops
topics:
- agents
- evaluation
- governance
reader_job: How should a service-operations pilot test whether an agent answers the question of the person
  relying on it?
takeaways:
- The benchmark makes incident managers, operations managers and process owners derive different answers
  from shared records.
- Two models each solved five of 12 fully specified role tasks, with only three successes shared. The
  small, single-trial pilot cannot establish definitive rankings.
leader_action: Specify each operational role’s objective, evidence and authority before comparing assistants
  by a pooled success score.
individual_action: Replay one incident dataset under distinct operational roles and inspect diagnosis,
  supporting records and proposed action separately.
evidence_type: preprint
rank: 2
sources:
- url: https://arxiv.org/abs/2612.03696
  title: Who’s Asking? A Role-Conditioned Benchmark for Operational Reasoning in Enterprise Agents
  publisher: Trishala Jayesh Ahalpara and Jesica Bauer / arXiv
  published_at: '2026-12-03T05:00:00Z'
  kind: preprint
article_id: art_959885d0838b29a8
story_key: https://arxiv.org/abs/2612.03696
edition_date: '2026-12-03'
published_at: '2026-12-04T03:52:30.576957Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.03696
  published_at: '2026-12-03T05:00:00Z'
  precision: second
  verification: publisher_api
  evidence: 'The official arXiv cs.AI RSS item identifies 2612.03696v1 as Announce Type: new, with pubDate
    Thu, 03 Dec 2026 00:00:00 -0500 (05:00 UTC). The cs.AI new-submissions listing for Thursday, 3 December
    contains it as entry 63. The abstract’s original deposit is separately recorded as December 2 12:04:07
    UTC; no deposit or discovery timestamp is substituted for the official feed publication. Read version-one
    design, results, setup and limitations.'
  timestamp_url: https://rss.arxiv.org/rss/cs.AI
  verified_at: '2026-12-04T03:52:30.576957Z'
  event: public_announcement
  submitted_at: '2026-12-02T12:04:07Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_a8350906f073ee3f
feed_title: Who's Asking? A Role-Conditioned Benchmark for Operational Reasoning in Enterprise Agents
  [ ~ ] [ ◻ ]
feed_summary: 'arXiv:2612.03696v1 Announce Type: new Abstract: Enterprise agent benchmarks test whether
  a model can execute the work by opening an incident, routing it, closing it, but delegating judgment
  raises a harder question: can a model read the state of an operation and decide what to do, the way
  the person in a specific seat would? We show this question has no role-neutral answer. The same incident
  and audit data, read by an Incident Manager, Operations Manager, or Process Owner, yields different
  correct answers, because the three roles differ in objective, unit of analysis, and authority to act.
  We present a role-conditioned benchmark on an enterprise environment where every task is solvable by
  a scripted oracle through the agent''s own tools. Ground truth is never stored: each answer is recomputed
  by an executable function against a frozen, fingerprint-verified copy of the instance, so the benchmark
  is designed to port to other instances without re-annotation, and a typed answer contract makes wrong-role
  answers mechanically detectable. Across eight models on 28 gate-admitted task instances, no model is
  best across roles: of twelve scenario-role tasks, gpt-5.1 and Claude Sonnet 4.6 each solve five, but
  only three are the same, so a pooled score ranks them equal despite different strengths. Models also
  answer in another role''s frame and default to different perspectives when no role is stated. These
  findings highlight the need for modern operational benchmarks to evaluate agents across multiple roles,
  as the correct answer in enterprise service operations depends on who is asking.'
feed_published_at: '2026-12-03T05:00:00Z'
feed_snapshot: docs/runs/2026-12-03-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

An incident queue can raise three different questions. Which tickets need attention now? Which shift lacks capacity? Did a changed rule make the reported breach rate rise? A [new enterprise-agent preprint](https://arxiv.org/abs/2612.03696) makes the requester’s role part of what counts as a correct answer.

Trishala Jayesh Ahalpara and Jesica Bauer build a service-operations benchmark around an incident manager, operations manager and process owner. Each role has an objective, a level of analysis and authority to act. The same underlying records can therefore require different evidence and recommendations.

The researchers create synthetic records in a ServiceNow instance, then freeze the data. Executable functions recompute the expected answers from that snapshot. The agent reads through tools, and its answer must supply a diagnosis, evidence type, record identifiers and recommended action. This makes an answer in another role’s frame detectable without judging only how convincing the prose sounds.

In the [fully specified role condition](https://arxiv.org/html/2612.03696v1), GPT-5.1 and Claude Sonnet 4.6 each solved five of 12 tasks. Only three successes were shared. Their equal total concealed different strengths. A correct diagnosis could also fail the stricter test by omitting required evidence.

The limits are substantial: eight models, four scenarios in one synthetic organization, and one run per model on each of 28 instances across three prompting conditions. Most model differences were not statistically significant. All tasks were read-only. The experiment cannot establish reliability when an agent changes a live service record.

For a service-assistant pilot, give the same incident history to each role and specify what that person may decide. Score the diagnosis, cited records and proposed action separately. Include a case where identifying a root cause fails to answer the immediate ticket question.

The operator receiving an answer needs evidence for the decision within their responsibility. A plausible explanation at the wrong organizational level can leave that person’s actual work untouched.
