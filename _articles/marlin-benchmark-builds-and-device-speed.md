---
title: Marlin Separates Benchmark Accuracy From Its Smaller Model Build
summary: A Marlin documentation correction separates BF16 benchmark scores from a compact model’s
  memory and device-speed claims. Buyers need results from the exact build they intend to run.
section: Vendors
topics:
- infrastructure
- evaluation
evidence_type: vendor
reader_job: Do Marlin’s accuracy, memory and speed figures describe one tested configuration, and what
  should a local-model trial compare?
takeaways:
- The maintainer now identifies the 66% six-exam score as BF16 on H100, while 2.6 GB and M4 Max speed
  describe Q4_K_M.
- The table’s 11.2-second decode figure is a calculation under assumed bandwidth, separate from a measured
  device run.
leader_action: Require accuracy, memory and response-time results from the same model file and runtime
  before approving a local-model deployment.
individual_action: Record the model-file hash, quantization, runtime settings and device beside each benchmark
  result.
sources:
- url: https://github.com/simeronAI/marlin/commit/cc6168c20e71a31c91f0e787e340873b0fd0fb56
  title: Clarify BF16 vs Q4_K_M build, add Est. Decode formula footnote, and clarify Devstral 24B parity
  publisher: Simeron Technologies / simeronAI
  authors:
  - Konstantinos Sarantinos
  published_at: '2026-12-30T12:25:32Z'
  kind: vendor
  timestamp_type: substantive_update
- url: https://github.com/simeronAI/marlin/blob/cc6168c20e71a31c91f0e787e340873b0fd0fb56/README.md
  title: Marlin README at cc6168c — build and benchmark clarification
  publisher: Simeron Technologies / simeronAI
  authors:
  - Konstantinos Sarantinos
  - Gregory Sarantinos
  published_at: '2026-12-30T12:25:32Z'
  kind: vendor
  timestamp_type: substantive_update
  date_note: Timestamp identifies the pinned documentation revision, not the README’s original publication
    or a newly executed experiment.
article_id: art_123a25d231950b96
story_key: https://github.com/simeronAI/marlin
edition_date: '2026-12-30'
published_at: '2026-12-30T13:03:06.944167Z'
rank: 2
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://github.com/simeronAI/marlin/commit/cc6168c20e71a31c91f0e787e340873b0fd0fb56
  published_at: '2026-12-30T12:25:32Z'
  precision: second
  verification: publisher_api
  evidence: 'GitHub commit API author and committer clocks agree at 2026-12-30T12:25:32Z for cc6168c20e71a31c91f0e787e340873b0fd0fb56.
    Inspected its README diff and exact pinned README: it adds BF16/H100 versus Q4_K_M build labels, sample-slice
    qualifications and the estimated-decode formula. This materially clarifies the comparison. The API
    also exposes an initial-release-labeled commit at 2026-12-29T15:21:24Z; the repository itself was
    created December 24. No assertion that the current documentation is a new model training run or that
    an authored commit alone establishes public launch time. No independently executed benchmark.'
  timestamp_url: https://api.github.com/repos/simeronAI/marlin/commits/cc6168c20e71a31c91f0e787e340873b0fd0fb56
  verified_at: '2026-12-30T13:03:06.944167Z'
  event: substantive_update
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_cdcd0318c60ed35a
feed_url: https://github.com/simeronAI/marlin
feed_title: SimeronAI says its 2.6GB Marlin-4B model scores 66% across six exams at nearly 115 tokens
  per second, outperforming several larger open models [ ~ ] [ ◻ ]
feed_summary: SimeronAI has released Marlin-4B, a 2.6GB open-weight model that the company says achieved
  a 66% average across six exams while generating nearly 115 tokens per second on an Apple M4 Max. Its
  benchmark results exceed those of 11 open models ranging from 3B to 24B parameters, including Mistral
  Small 3.2 24B and Gemma 3 12B. The comparisons used a shared zero-shot, greedy evaluation setup across
  GPQA Diamond, MATH-500, HumanEval, MBPP, IFEval, and LiveCodeBench. The project also offers Marlin-4B-Dory
  and Marlin-9B variants, with benchmark logs published alongside the models.
feed_published_at: '2026-12-29T15:45:09Z'
feed_snapshot: docs/runs/2026-12-30-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

One headline can join measurements from different model builds. A [new Marlin documentation correction](https://github.com/simeronAI/marlin/commit/cc6168c20e71a31c91f0e787e340873b0fd0fb56) makes that distinction explicit for a small model advertised for local use.

The maintainer now identifies Marlin-4B’s 66% average across six exams as a BF16 result on an H100 GPU. The 2.6 GB footprint and reported 114.9 tokens per second on an Apple M4 Max concern the compressed Q4_K_M build. BF16 uses a different numerical representation from that four-bit file; an accuracy score from one cannot automatically be assigned to the other.

The [pinned benchmark explanation](https://github.com/simeronAI/marlin/blob/cc6168c20e71a31c91f0e787e340873b0fd0fb56/README.md#benchmarks) supplies another qualification. Its 11.2-second estimated decode figure comes from generated-token totals, four-bit model size and an assumed 100 GB/s bandwidth. That calculation is separate from a measured run on the purchasing team’s hardware.

The updated documentation also reports small, 30-problem slices for the compact build. Its GPQA result is 43.3%, alongside a 54% BF16 figure from the larger benchmark. Different samples and configurations prevent treating that gap as a controlled measurement of compression’s effect.

These remain maintainer measurements and estimates. The correction improves the description of what was measured; it does not provide independent replication or establish performance on a workplace task.

For a local-model trial, choose the exact downloadable file first. Preserve its hash, runtime version, device, context allowance and generation settings. Run the same reviewed examples on that build and on the alternative the team could actually deploy.

Measure accepted answers, peak memory and complete-response time together. Include a request long enough to expose context-memory costs, rather than relying only on the file’s download size.

The deployment decision needs one coherent record: the quality, resource use and waiting time of the model that will run on the employee’s machine.
