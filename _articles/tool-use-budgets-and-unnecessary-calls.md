---
title: A Tool Budget Reveals Costs That Accuracy Conceals
summary: The ALSW preprint compares seven models on 2,000 questions. Tools improve accuracy, while a task-relative
  score exposes unnecessary calls and leaves real operating costs to be measured.
section: Enterprise Ops
topics:
- agents
- evaluation
- economics-adoption
reader_job: How should an agent owner distinguish useful tool calls from avoidable work?
takeaways:
- Tools improved accuracy for all seven tested models, but calls on easier questions often repeated work
  the model could complete unaided.
- QScore penalizes spending relative to empirical task budgets; it is not an invoice and does not penalize
  spending on the hardest level.
leader_action: Evaluate tool policies by task difficulty and required evidence, keeping actual charges
  and waiting time beside accepted results.
individual_action: Replay the same bounded requests with tools available and disabled, preserving required
  retrieval and permission checks.
evidence_type: preprint
sources:
- url: https://arxiv.org/abs/2612.38889
  title: 'Acting Less, Solving Well: Benchmarking Resource Allocation in Tool-Augmented Reasoning'
  publisher: Anzhe Lyu, Liuji Chen, Qiang Liu, Shu Wu and Liang Wang
  authors: &id001
  - Anzhe Lyu
  - Liuji Chen
  - Qiang Liu
  - Shu Wu
  - Liang Wang
  published_at: '2026-12-24T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-23T11:37:12Z'
  version: v1
- url: https://arxiv.org/html/2612.38889v1
  title: 'Acting Less, Solving Well: Benchmarking Resource Allocation in Tool-Augmented Reasoning (full
    text)'
  publisher: Anzhe Lyu, Liuji Chen, Qiang Liu, Shu Wu and Liang Wang
  authors: *id001
  published_at: '2026-12-24T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-23T11:37:12Z'
  version: v1
rank: 3
article_id: art_8d342bf7cf0a5a05
story_key: https://arxiv.org/abs/2612.38889
edition_date: '2026-12-24'
published_at: '2026-12-24T13:09:14.436088Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.38889
  published_at: '2026-12-24T01:00:00Z'
  precision: second
  verification: visible
  evidence: The original cs.CL new-submission listing headed Thursday, 24 December 2026 contains this
    v1 in New submissions as entry [47], not Cross submissions or Replacements. The official availability
    schedule announces the Wednesday batch at 20:00 Eastern, December 24 at 01:00 UTC. The abstract retains
    submission 2026-12-23T11:37:12Z. Moderation may delay announcement beyond submission; the observed
    new-submission listing and public-release schedule control eligibility, not the submission clock or
    ranked feed time.
  timestamp_url: https://arxiv.org/list/cs.CL/new
  verified_at: '2026-12-24T13:09:14.436088Z'
  event: first_public_announcement
  submitted_at: '2026-12-23T11:37:12Z'
  schedule_url: https://info.arxiv.org/help/availability.html
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_62a5a63a1f900d89
feed_url: https://arxiv.org/abs/2612.38889
feed_title: 'Acting Less, Solving Well: Benchmarking Resource Allocation in Tool-Augmented Reasoning [
  ~ ] [ ◻ ]'
feed_summary: 'arXiv:2612.38889v1 Announce Type: new Abstract: Accuracy alone cannot tell whether a tool-augmented
  language model reached a correct answer economically or through many unnecessary calls. We present ALSW
  (Acting Less, Solving Well), a resource-allocation benchmark of 2,000 questions in five categories,
  each assigned one of four empirical resource levels by how often five reference models solve it under
  tiered output-token and tool-call budgets. Our metric, QScore, gives incorrect answers no credit and
  discounts correct answers that exceed their level''s budget. Across seven models, tools shrink the accuracy
  spread from 8.20 to 2.25 points, yet QScore identifies a significant leader, which two existing call-efficiency
  metrics rank near the bottom because they do not distinguish necessary from unnecessary calls. Discounts
  concentrate on low-level questions, where 96.5% of answers penalized for calling tools concern questions
  the same model answers correctly without tools. As a result, under the default penalty no model''s tool
  use scores significantly higher than its own tool-free answers, although tools pay off at the two highest
  levels for every model. These findings suggest that current models can benefit from tools but cannot
  yet judge when a tool is needed, highlighting the need for future models that match their tool use to
  what each question requires.'
feed_published_at: '2026-12-24T05:00:00Z'
feed_snapshot: docs/runs/2026-12-24-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

Giving an assistant a search box can add work even when it already has the answer. The [new ALSW benchmark](https://arxiv.org/html/2612.38889v1) asks whether models spend tool calls where the question requires them.

Anzhe Lyu and colleagues test seven models on 2,000 questions spanning mathematics, algorithms, logic, science and question answering. Models receive Python and web search. Five separate reference models establish empirical resource levels through repeated attempts under token and call limits.

Tools improve accuracy for every evaluated model. The proposed QScore also discounts correct answers that exceed their level's budget. Among correct answers on the two easier levels that used tools, 96.5% concerned questions the same model also answered correctly without tools.

Under the default penalty, no model's tool-enabled score significantly exceeds its own tool-free score overall. Tools nevertheless improve that score at both harder levels for every model. The finding supports more selective use, with the task's requirements kept visible.

The [limitations](https://arxiv.org/html/2612.38889v1#Sx1) narrow the conclusion. Each evaluated model answers each question once per mode. The tasks involve single questions and two tools; most evaluated models are cost-efficient variants. QScore reflects chosen penalties, omits spending penalties at the hardest level and measures neither a complete invoice nor long-running agent reliability.

For a service owner, divide a trial into recurring task types before comparing policies. Use the same requests with tools enabled and disabled. Record accepted answers, charges, elapsed time and which calls supplied information the result actually needed.

Keep evidence requirements explicit. A request for a current price still needs a current source, even if the model recalls a plausible number. A task requiring authorization still needs that check.

Set budgets from those observed jobs and preserve an escalation path for the difficult cases. The useful saving comes from avoiding needless work while retaining the calls that make the answer trustworthy.
