---
title: Datasette’s new LLM release separates tracing from prompt contents
summary: The datasette-llm 0.2a0 prerelease adds call spans and token metrics without recording prompt
  text in those instruments. Its documentation explains why cached-token counts cannot reliably estimate
  cost.
section: Enterprise Ops
topics:
- infrastructure
- agents
- economics-adoption
evidence_type: practitioner
rank: 2
reader_job: What can datasette-llm’s new telemetry explain about a model call, and where do privacy and
  cost inferences stop?
takeaways:
- The prerelease records model, purpose, actor presence and call outcomes while omitting prompt and response
  text from its own telemetry.
- Instrumentation needs an OpenTelemetry SDK and providers; cached-token accounting varies by model plugin
  and cannot reliably price cached workloads.
leader_action: Specify the operational fields a model service may export and keep a separate, provider-aware
  method for cost accounting.
individual_action: Exercise successful, failed and cancelled calls with synthetic data, then inspect exported
  fields and cached-token behavior.
article_id: art_a2efeeb2a86a06e1
story_key: https://github.com/datasette/datasette-llm/releases/tag/0.2a0
edition_date: '2026-12-06'
published_at: '2026-12-06T17:37:56.302466Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
sources:
- url: https://github.com/datasette/datasette-llm/releases/tag/0.2a0
  title: datasette-llm 0.2a0 release notes
  publisher: Datasette
  published_at: '2026-12-05T23:12:52Z'
  kind: practitioner
- url: https://github.com/datasette/datasette-llm/blob/4019a333a5815965230763ae70b5856d83e78ca8/README.md
  title: datasette-llm README at release 0.2a0
  publisher: Datasette
  published_at: '2026-12-05T23:11:32Z'
  kind: practitioner
  date_note: Timestamp of the pinned release commit; not a claim that the entire README was first published
    at that instant.
- url: https://simonwillison.net/2026/Dec/5/datasette-llm/
  title: 'Release: datasette-llm 0.2a0'
  publisher: Simon Willison
  published_at: '2026-12-05T23:12:52Z'
  kind: practitioner
eligibility:
  url: https://github.com/datasette/datasette-llm/releases/tag/0.2a0
  published_at: '2026-12-05T23:12:52Z'
  precision: second
  verification: publisher_api
  evidence: The GitHub publisher release API reports published_at 2026-12-05T23:12:52Z and prerelease
    true for 0.2a0, distinct from created_at 23:11:32Z. The original Simon Willison post and official
    Atom feed independently give 23:12:52 UTC. Read the full release notes and README at tag 0.2a0, resolved
    to commit 4019a333a5815965230763ae70b5856d83e78ca8 dated 23:11:32 UTC, including cancellation/abandonment,
    SDK setup, fixed purpose identifiers and cached-token caveats. The same-day Agent demonstration is
    context, not a new launch of the older Agent product.
  timestamp_url: https://api.github.com/repos/datasette/datasette-llm/releases/tags/0.2a0
  verified_at: '2026-12-06T17:37:56.302466Z'
  event: original_release
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_4eafa51407ff2c89
feed_title: datasette-llm 0.2a0 [ ~ ] [ ◻ ]
feed_summary: 'Release: datasette-llm 0.2a0 Installing Datasette Agent always pulls in the datasette-llm
  dependency, which itself pulls in LLM. datasette-llm now adds a datasette llm sub-command to Datasette
  which makes all of the standard LLM commands available. This means that you can configure an API key
  like this: datasette llm keys set openai # Paste key here Previously you needed to use LLM directly,
  but if you had installed Datasette using Homebrew or uv tool install datasette followed by the plugin
  then LLM would not be on your $PATH. Tags: llm, datasette, generative-ai, datasette-agent, ai, llms'
feed_published_at: '2026-12-05T23:12:52Z'
feed_snapshot: docs/runs/2026-12-06-precutoff-discovery.json
rating: Optional
technical_rating: Informational
---

An AI service can record that a model call failed without copying the employee’s question into its tracing system. The [datasette-llm 0.2a0 prerelease](https://github.com/datasette/datasette-llm/releases/tag/0.2a0) adds that separation to the shared model interface used by Datasette plugins.

The release adds OpenTelemetry spans, timed records of an operation, for direct prompts and chains of model responses. Its instruments record the model, the declared purpose, whether an actor was attached and the exception class on failure. Cancelled and abandoned calls receive distinct outcomes. The documented telemetry omits prompt text, response text, actor details and error messages.

The [versioned documentation](https://github.com/datasette/datasette-llm/blob/4019a333a5815965230763ae70b5856d83e78ca8/README.md) makes two limits useful to an operator explicit. First, the instruments do nothing until an OpenTelemetry software development kit and providers are configured. Installing the plugin alone does not create an exported operational record.

Second, its input and output token metrics are not a reliable cost estimate for workloads using a prompt cache. OpenAI and Gemini plugins include cached input in the input count, while the Anthropic plugin excludes cache reads and writes. The instrument does not record cached tokens separately. The same-looking count can therefore represent different billable work.

Purpose labels also need discipline. The documentation calls for fixed identifiers such as an agent’s function, rather than a user’s name or a unique request value. A label is itself information exported with the metric.

For a trial, use synthetic data and exercise a successful call, a provider failure and a cancelled request. Inspect what reaches the monitoring destination. Check token accounting against the selected provider’s usage record, including a repeated request that uses its cache.

Keep answer verification separate from that exercise. A clean operational trace can explain where a request stopped while leaving the answer’s correctness unresolved. The maintainer needs that distinction when deciding whether to retry a call, investigate a bill or challenge the result.
