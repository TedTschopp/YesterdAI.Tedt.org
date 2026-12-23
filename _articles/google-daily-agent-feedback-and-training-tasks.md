---
title: Google Turns Daily Agent Failures Into Training Tasks
summary: Google describes daily blind tests feeding Gemini training and more than 100,000 engineers adopting
  agent workflows. The account makes evaluation independence a separate operational question.
section: Enterprise Ops
topics:
- evaluation
- agents
- governance
reader_job: How can a team turn agent failures into improvements while preserving a useful independent
  evaluation?
takeaways:
- Google says teams run daily blind tests and turn failures into training tasks; its separate 100,000-engineer
  figure describes workflow adoption.
- Keep improvement examples separate from an evaluation set that can still challenge the revised system.
leader_action: Give the task owner responsibility for a held-out evaluation alongside the feedback used
  to improve the agent.
individual_action: Preserve the failed attempt, required behavior and later evaluation result with the
  system versions that produced them.
evidence_type: vendor
sources:
- url: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/
  title: How we got Gemini back to the frontier
  publisher: Google
  published_at: '2026-12-22T19:20:00+00:00'
  kind: vendor
  authors:
  - News from Google Team
  interviewee: Melvin Johnson
rank: 2
article_id: art_c05100c725de54f9
story_key: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson
edition_date: '2026-12-23'
published_at: '2026-12-23T13:03:57.367935Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/
  published_at: '2026-12-22T19:20:00+00:00'
  precision: second
  verification: jsonld
  evidence: The original NewsArticle JSON-LD datePublished and published_time metadata agree on 2026-12-22T19:20:00+00:00.
    The visible date is December 22. dateModified is separately 19:25:04.510337 UTC and is not used to
    renew eligibility.
  timestamp_url: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/
  verified_at: '2026-12-23T13:03:57.367935Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_26e6a4561f13491c
feed_url: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/
feed_title: Google DeepMind details Gemini post-training overhaul and agent testing, including daily blind
  tests with more than 100,000 Google engineers [ * ] [ ◼ ]
feed_summary: Google DeepMind VP Melvin Johnson says the team rebuilt Gemini's coding and agent training
  data, post-training methods, and evaluation pipelines after identifying gaps in agentic coding. The
  changes helped drive recent model releases, including Gemini Neon and Helium. Johnson says Google evaluates
  agent behavior for reliability and safety, and more than 100,000 engineers use an agent-first workflow
  and take part in daily blind tests. Feedback from those tests becomes training material for later iterations.
feed_published_at: '2026-12-22T19:20:00Z'
feed_snapshot: docs/runs/2026-12-23-feed-snapshot.json
rating: Important
technical_rating: Important
update_of: art_bbc9f70e777a5d3f
substantive_update: The new December 22 supplier interview discloses daily blind-test feedback, adoption-count
  scope and behavior-evaluation dimensions. This follow-up addresses evaluation operations and does not
  repeat the December 19 brief’s model launch, prices, token savings or speed comparisons.
---

An internal agent failure can become the next training task. In [Google’s December 22 Q&A](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/), Gemini post-training leader Melvin Johnson describes that daily feedback loop.

Post-training shapes behavior after base training. Johnson says teams run blind tests daily, with failures becoming future training tasks. Google also reports more than 100,000 engineers adopting agent workflows. It does not say each engineer joins every test or quantify individual productivity.

Johnson describes checks across intent, execution, interaction and delivery, balancing premature stops against actions exceeding the request. This is a supplier account of internal practice.

The operational lesson is about keeping two kinds of evidence useful. A failure collected to improve the system can become familiar to the next version. A separate evaluation still needs unfamiliar examples capable of rejecting that version.

For a hypothetical document-processing agent, keep a queue of reviewed failures with the original request, attempted actions and required result. Let the engineering team use that queue to repair prompts, tools or training. Give the document owner a separate set of acceptance cases that does not enter that improvement work.

Include requests that should complete, requests with missing information and requests that exceed the agent’s authority. Score the delivered result, unnecessary stops and unauthorized actions separately. A single success total can hide which behavior changed.

Preserve model, prompt and tool versions beside each evaluation, then repeat it when one changes. The person accepting the revised service needs evidence of progress on fresh work as well as repairs to the failures everyone already knows.
