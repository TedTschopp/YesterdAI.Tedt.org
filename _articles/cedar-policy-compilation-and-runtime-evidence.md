---
title: A Cedar Policy Study Tests the Runtime Evidence Behind Authorization
summary: An AWS AI Labs preprint separates valid policy compilation from correct authorization. Missing
  runtime context and generated test cases limit what its results establish.
section: Security
topics:
- agents
- governance
- security
reader_job: What evidence should an agent owner require before trusting automatically compiled authorization
  rules?
takeaways:
- The authors report 98.9% schema-valid compilation and 92.6% correct authorization decisions on a generated
  benchmark.
- Correct decisions require the policy, runtime attributes and test cases to describe the same state;
  this is not a production safety guarantee.
leader_action: Require independent authorization tests and an accountable owner for the runtime facts
  used by each consequential rule.
individual_action: Exercise permitted and prohibited cases using the actual user attributes and session
  state available at the enforcement point.
evidence_type: preprint
sources:
- url: https://arxiv.org/abs/2612.29911
  title: Compiling Natural Language Governance into Executable Enforcement Systems for AI Agents
  publisher: Sadat Shahriar, Chao Shang, Wanyu Du, Rui Dong, Min Bai and Sandesh Swamy / AWS AI Labs
  published_at: '2026-12-21T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-18T02:35:37Z'
  version: v1
  timestamp_evidence: First public announcement verified from the original listing and official schedule;
    original submission retained separately.
- url: https://arxiv.org/html/2612.29911v1
  title: Compiling Natural Language Governance into Executable Enforcement Systems for AI Agents (full
    text)
  publisher: Sadat Shahriar, Chao Shang, Wanyu Du, Rui Dong, Min Bai and Sandesh Swamy / AWS AI Labs
  published_at: '2026-12-21T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-18T02:35:37Z'
  version: v1
rank: 1
article_id: art_1ad4e3ad81c65266
story_key: https://arxiv.org/abs/2612.29911
edition_date: '2026-12-21'
published_at: '2026-12-21T13:13:10.213506Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.29911
  published_at: '2026-12-21T01:00:00Z'
  precision: second
  verification: visible
  evidence: The official Computer Science new-submission listing headed Monday, 21 December 2026 contains
    this v1 as entry [218]. The original abstract preserves submission 2026-12-18T02:35:37Z; submission
    is not public announcement. The official arXiv availability schedule posts the Thursday 14:00–Friday
    14:00 Eastern batch on Sunday at 20:00 Eastern. That is December 21 at 01:00 UTC in December. The
    listing and schedule verify the first public announcement inside this edition’s exact 36-hour window.
    The earlier submission time and research dates remain separate; no claim of a new product launch or
    new experiment date is made.
  timestamp_url: https://arxiv.org/list/cs/new
  schedule_url: https://info.arxiv.org/help/availability.html
  verified_at: '2026-12-21T13:13:10.213506Z'
  event: first_public_announcement
  submitted_at: '2026-12-18T02:35:37Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_637ed25d7902347e
feed_url: https://arxiv.org/abs/2612.29911
feed_title: Researchers propose an environment-aware compiler that turns AI agent governance policies
  into executable Cedar rules, with 92.6% authorization accuracy across 12,000 policies [ * ] [ ◼ ]
feed_summary: Researchers present a framework that converts natural-language governance policies for AI
  agents into executable Cedar authorization rules. It first models the agent's runtime environment-including
  tool arguments, user attributes, session state, and signals from agent inputs or outputs-so enforcement
  rules account for the context in which decisions are made. In tests spanning 20 domains and 12,000 policies,
  the framework achieved 98.9% schema-valid compilation and 92.6% closed-loop authorization accuracy.
  The authors conclude that reliable enforcement depends on grounding policies in the agent's runtime
  environment.
feed_published_at: '2026-12-21T05:00:00Z'
feed_snapshot: docs/runs/2026-12-21-feed-snapshot.json
rating: Important
technical_rating: Important
---

A rule can compile correctly and still allow the wrong action. A [new AWS AI Labs preprint](https://arxiv.org/html/2612.29911v1) tests the gap by translating natural-language governance into Cedar, a language for deciding whether an action is permitted.

The compiler builds an interface exposing the facts each rule needs: tool arguments, user attributes, session state and signals derived from inputs or outputs. Across 12,194 generated policies spanning 20 domains, the authors report 98.9% schema-valid compilation. Correct authorization decisions reach 92.6%, including 89.8% on violating cases.

Those percentages measure different things. Schema validation checks whether a rule fits the available interface. Behavioral tests ask whether it makes the intended decision. Removing user and state information, leaving only tool parameters, lowered authorization accuracy to 73.4%.

The [error analysis](https://arxiv.org/html/2612.29911v1#A8) identifies mismatched derived attributes, missing state conditions and incomplete translations. A restriction can disappear when the fact meant to trigger it never reaches the enforcer.

These are the researchers’ results on constructed environments and generated scenarios, not a production audit. The authors also distinguish blocking an action from carrying out the next step, such as redirecting a user for approval. That behavior still needs application support.

For a deployment review, take one consequential rule and follow its evidence into the running service. In a hypothetical purchasing assistant, who supplies the requester’s spending authority? Which system records the amount already committed? Can those facts become stale between approval and execution?

Have the responsible owner write permitted and prohibited examples independently of the compiler. Include missing attributes, an expired approval and a session whose accumulated spending crosses the limit. Keep the observed decision beside the exact runtime values used to make it.

Approve the gate only for the boundary those checks establish. A readable policy gives people a rule to inspect; dependable enforcement also needs trustworthy facts at the moment the action begins.
