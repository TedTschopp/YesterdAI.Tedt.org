---
title: Gemini Helium puts thinking settings inside the cost comparison
summary: Google announces Gemini Helium with lower-cost coding claims at specified thinking settings.
  Compare the complete cost of accepted work before changing a model route.
section: Vendors
topics:
- infrastructure
- economics-adoption
- evaluation
evidence_type: vendor
reader_job: How should a team test whether Gemini Helium reduces the cost of its recurring work?
takeaways:
- Google lists Helium at $1.50 per million input tokens and $7.50 per million output tokens, with a one-million-token
  context window.
- Its internal coding comparisons use different thinking settings; keep the setting and accepted output
  attached to each cost claim.
leader_action: Compare cost per accepted task at fixed thinking settings, including retries and review,
  before expanding a Helium route.
individual_action: Preserve the task, model setting, token usage and corrected result for each comparison
  run.
sources:
- url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
  title: Introducing Gemini Helium
  publisher: Google / Koray Kavukcuoglu
  published_at: '2026-12-18T16:00:00+00:00'
  kind: vendor
rank: 1
article_id: art_bbc9f70e777a5d3f
story_key: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium
edition_date: '2026-12-19'
published_at: '2026-12-19T13:10:28.244683Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
  published_at: '2026-12-18T16:00:00+00:00'
  precision: second
  verification: jsonld
  evidence: Original NewsArticle JSON-LD datePublished and published_time metadata agree on 2026-12-18T16:00:00+00:00.
    The visible date is December 18. dateModified is separately 2026-12-19T02:01:14.860955+00:00; it is
    not used to renew eligibility.
  timestamp_url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
  verified_at: '2026-12-19T13:10:28.244683Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_692cdaaf021a7a1a
feed_url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
feed_title: Google launches Gemini Helium, a faster, lower-cost model for coding and high-volume workflows
  [ * ] [ ◼ ]
feed_summary: Google introduced Gemini Helium, an AI model designed for coding, multi-step workflows,
  and other high-volume tasks. The company says it offers stronger performance at lower latency and cost
  than Gemini Hydrogen, while using more than 40% fewer output tokens at its default thinking setting.
  Google reports that Helium cuts estimated live-coding costs by 20% to 30% in internal tests and can
  complete coding turns up to twice as fast at its highest thinking setting. It is rolling out through
  the Gemini API, Google AI Studio, the Gemini app, Google Search and other Google products, with pricing
  of $1.50 per million input tokens and $7.50 per million output tokens.
feed_published_at: '2026-12-18T16:00:00Z'
feed_snapshot: docs/runs/2026-12-19-feed-snapshot.json
rating: Important
technical_rating: Important
---

A lower model bill has two moving parts: what each token costs and how much work a request consumes. [Google’s Gemini Helium announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) puts both into the comparison, with claims that depend on the model’s thinking setting.

Google lists $1.50 per million input tokens, $7.50 per million output tokens and a one-million-token context window. It announces rollout through the Gemini API, Google AI Studio and other developer, business and consumer products. Confirm the features available through the particular surface your team would use.

The company says Helium matches Gemini Hydrogen’s top intelligence score at its default setting while using over 40% fewer output tokens. In its internal live coding tests, estimated cost falls 20%–30% at medium thinking, while coding turns finish up to twice as fast at xhigh. These are supplier-reported comparisons with different settings and measures.

A buyer cannot combine those figures into one promised saving. A shorter response can reduce output charges while leaving expensive tool calls, retries or corrections elsewhere in the workflow. A faster coding turn can still produce a change that waits for review.

Choose a recurring job with a result someone can accept or reject. For a hypothetical code-maintenance pilot, use the same small changes, repository versions, tool permissions and acceptance checks across candidate settings. Include a case that should make the agent stop and ask for missing information.

Record elapsed time, model charges, failed attempts and reviewer effort for each accepted change. Keep medium and xhigh runs separate so the person reading the results can see which setting bought which outcome. Check whether cheaper runs send more unfinished work to a larger model or a colleague.

Expand the route only when those complete results support it. The useful saving is the reduction in work and expense required to deliver a change the owner can keep.
