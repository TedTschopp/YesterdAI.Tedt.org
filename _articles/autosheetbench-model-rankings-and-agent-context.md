---
title: AutosheetBench Adds Model Rankings While Preserving the Agent Comparison
summary: Autosheet’s new benchmark interface starts with models, then exposes the agents running them.
  Its older test results show why a model label alone does not describe the spreadsheet workflow.
section: Enterprise Ops
topics:
- evaluation
- economics-adoption
evidence_type: vendor
reader_job: How can a spreadsheet buyer compare models without losing the tools, effort settings and extra
  models behind each result?
takeaways:
- The new page opens on model rankings and retains agent comparisons, with results drawn from the December
  22 run.
- Autosheet’s supplier-reported results include tool differences, bulk-model help and cost conventions
  that qualify a model-only comparison.
leader_action: Choose the spreadsheet product and complete configuration that staff can actually use before
  budgeting from a model ranking.
individual_action: Open a representative task’s output and compare correctness, correction time and actual
  charges across the available agents.
sources:
- url: https://autosheet.com/blog/autosheetbench-now-ranks-ai-models
  title: AutosheetBench now ranks AI models in Excel and Google Sheets
  publisher: Stanislas Marion / Talarian
  authors:
  - Stanislas Marion
  published_at: '2026-12-27T12:00:00Z'
  kind: vendor
- url: https://autosheet.com/benchmark
  title: 'AutosheetBench 2.0.2: December 22 run and December 27 interface'
  publisher: Talarian / Autosheet
  published_at: '2026-12-27T12:00:00Z'
  kind: vendor
  date_note: The dated new post establishes availability of this interface by noon December 27. The underlying
    test run is December 22; the dataset’s original date is October 6. This is not a new experiment or
    model release.
article_id: art_2438783306b65ed2
story_key: https://autosheet.com/blog/autosheetbench-now-ranks-ai-models
edition_date: '2026-12-28'
published_at: '2026-12-28T13:15:36.030790Z'
rank: 2
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://autosheet.com/blog/autosheetbench-now-ranks-ai-models
  published_at: '2026-12-27T12:00:00Z'
  precision: second
  verification: jsonld
  evidence: Original Talarian/Autosheet BlogPosting JSON-LD and article:published_time agree at 2026-12-27T12:00:00.000Z;
    dateModified is identical. Complete new post read. It announces a redesigned model-first benchmark
    page with agent comparisons and a unified frontier, while explicitly using the older December 22 AutosheetBench
    2.0.2 run. The benchmark’s original October date and repository’s December 23 release commits are
    retained as older background, not renewed test clocks.
  timestamp_url: https://autosheet.com/blog/autosheetbench-now-ranks-ai-models
  verified_at: '2026-12-28T13:15:36.030790Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_f88effa15cb7e4a1
feed_url: https://autosheet.com/benchmark
feed_title: AutosheetBench benchmarks AI models on Excel and Google Sheets tasks [ ~ ] [ ◻ ]
feed_summary: AutosheetBench compares AI models on Excel and Google Sheets tasks. Its published results
  show scores ranging from 79.8% to 97.6% for the listed systems, including Astra and Opus 5.5.
feed_published_at: '2026-12-28T10:18:18Z'
feed_snapshot: docs/runs/2026-12-28-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

A model name leaves much of a spreadsheet assistant unspecified. [Autosheet’s new benchmark interface](https://autosheet.com/blog/autosheetbench-now-ranks-ai-models) starts with model rankings, then lets readers compare the agents that run each model in Excel or Google Sheets.

The change is a new way to inspect existing results. Stanislas Marion, chief executive of Autosheet maker Talarian, explicitly bases the post’s tables on the December 22 run of AutosheetBench 2.0.2. It covers 191 tasks. The post does not establish a newly run experiment or a new model release.

One comparison makes the missing context visible. With Haiku 5.5 at High effort, Talarian reports 92.1% in Autosheet in Excel and 82.7% in Claude in Excel. Autosheet was faster in that comparison but cost more. The agent supplies instructions and tools, and it can choose another model for bulk work.

That last detail matters. The supplier says bulk tasks account for about half of Autosheet’s Haiku advantage in Excel. Some other comparisons also use different reasoning effort. Those results describe complete configurations; they do not isolate the underlying model’s ability.

The [benchmark page](https://autosheet.com/benchmark) provides task outputs and cost information. Talarian sells one of the products being compared. Its announced prices, score definitions and plan-based estimates for products without token reporting need to stay beside the numbers. The results have not been independently replayed here.

For a purchasing trial, first choose a task staff actually perform: repairing a formula, normalizing a column or making a readable chart. Keep the source workbook, expected result and permitted data access the same across the products available to the team.

Inspect the delivered sheet, including values, formulas and display problems. Record correction time and the charges your account incurs. A model-first ranking helps locate a candidate; the product and its complete working arrangement still determine what the employee receives.
