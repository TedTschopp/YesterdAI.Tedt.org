---
title: NewsLabs Puts Confirmed Errors Beside Writing Time and Cost
summary: A NewsLabs preprint evaluates captured newsroom requests with code, model checks and human review.
  Its small sample and unmeasured missed errors bound the result.
section: Enterprise Ops
topics:
- evaluation
- economics-adoption
reader_job: What does a writing benchmark’s no-confirmed-error score establish, and how should a team
  test what its checker misses?
takeaways:
- NewsLabs replays captured requests and combines programmatic checks, source-linked model findings and
  human confirmation.
- A story with no confirmed error may contain an unflagged one; 25 requests and one run per setup leave
  substantial uncertainty.
leader_action: Budget independent review of passed outputs and correction effort before using a writing
  score to set staffing or publishing expectations.
individual_action: Keep each checked claim tied to its source and record missed errors found while reviewing
  a sample of passed outputs.
evidence_type: preprint
sources:
- url: https://arxiv.org/abs/2612.30496
  title: 'The NewsLabs Leaderboard: Evaluating Language Models on the Work of Journalists'
  publisher: Bruno Nad, Paulo Sankovic and Ivan Muzic / NewsLabs Research
  published_at: '2026-12-21T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-18T10:50:52Z'
  version: v1
  timestamp_evidence: First public announcement verified from the original listing and official schedule;
    original submission retained separately.
- url: https://arxiv.org/html/2612.30496v1
  title: 'The NewsLabs Leaderboard: Evaluating Language Models on the Work of Journalists (full text)'
  publisher: Bruno Nad, Paulo Sankovic and Ivan Muzic / NewsLabs Research
  published_at: '2026-12-21T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-18T10:50:52Z'
  version: v1
rank: 3
article_id: art_45a3b6636388143c
story_key: https://arxiv.org/abs/2612.30496
edition_date: '2026-12-21'
published_at: '2026-12-21T13:13:10.213506Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.30496
  published_at: '2026-12-21T01:00:00Z'
  precision: second
  verification: visible
  evidence: The official Computer Science new-submission listing headed Monday, 21 December 2026 contains
    this v1 as entry [506]. The original abstract preserves submission 2026-12-18T10:50:52Z; submission
    is not public announcement. The official arXiv availability schedule posts the Thursday 14:00–Friday
    14:00 Eastern batch on Sunday at 20:00 Eastern. That is December 21 at 01:00 UTC in December. The
    listing and schedule verify the first public announcement inside this edition’s exact 36-hour window.
    The earlier submission time and research dates remain separate; no claim of a new product launch or
    new experiment date is made.
  timestamp_url: https://arxiv.org/list/cs/new
  schedule_url: https://info.arxiv.org/help/availability.html
  verified_at: '2026-12-21T13:13:10.213506Z'
  event: first_public_announcement
  submitted_at: '2026-12-18T10:50:52Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_85f6c70e80dc7e6b
feed_url: https://arxiv.org/abs/2612.30496
feed_title: 'The NewsLabs Leaderboard: Evaluating Language Models on the Work of Journalists [ ~ ] [ ◻
  ]'
feed_summary: 'arXiv:2612.30496v1 Announce Type: new Abstract: A newsroom that puts a language model behind
  a writing tool needs to know how often that model''s stories can be published without correction, how
  long an editor waits for them and what they cost. General benchmarks answer none of these questions,
  and audits of consumer assistants show that a problem exists without saying which model to use. We describe
  the method behind the NewsLabs Leaderboard, which measures models on the work itself. The test instances
  are requests that editors made in the NewsLabs product, captured as the product sent them and replayed
  unchanged to every model. Each request carries its own definition of a correct answer (its sources,
  the structure and length of the story and the newsroom''s house style), which we turn into checks in
  six areas: facts, quotes, links, structure, length and style. Checking has three stages. A program decides
  everything that can be counted or parsed; a model-based judge answers narrow questions about short passages,
  citing the source sentences that support each claim; and a person confirms or dismisses every flagged
  error. A story counts as correct only when no confirmed error remains, and every result is reported
  with the time to the first words, the time to the full story and the cost at list prices. Transcription
  is tested separately on parliamentary debate against hand-corrected references, with the word error
  rate reported overall and per speaker. A snapshot of December 2026, with ten model setups from six makers,
  illustrates what a release reports and how far its numbers can be trusted at the present sample size.
  Such results change with every model release; the method is what this paper is about, and we give its
  definitions, statistical treatment and limits in full.'
feed_published_at: '2026-12-21T05:00:00Z'
feed_snapshot: docs/runs/2026-12-21-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

A writing system can pass its checks because the checker missed the mistake. A [new NewsLabs preprint](https://arxiv.org/html/2612.30496v1) makes that boundary explicit while measuring models against requests captured from its newsroom product.

Bruno Nad, Paulo Sankovic and Ivan Muzic replay the same requests across model setups. Each request supplies its own sources, structure, length and house style. Programs check what can be counted or parsed; a model identifies source-linked candidate errors; a person confirms or dismisses every flagged violation.

The December snapshot covers 25 writing requests, with one story per setup and request. The highest-scoring setup had no confirmed error on 76% of stories, with a 95% interval from 57% to 89%. That wide interval limits close comparisons. NewsLabs also reports time and list-price cost, leaving the buyer to weigh them.

The [limitations](https://arxiv.org/html/2612.30496v1#S10) change how the headline figure should be used. Unflagged errors receive no systematic human review. The authors therefore treat reported accuracy as an upper bound. Customer requests are private, preventing independent replay, and the work comes from one product. A style slip and an invented fact each fail the strict story-level measure.

For a team evaluating generated reports, borrow the traceable checks and add an independent sample of passing outputs. Have a reviewer inspect those reports against the original evidence without relying on the checker’s verdict. Record the errors that escaped, including whether they change a decision or merely require a small edit.

Keep correction time beside generation time. A cheap draft with an unnoticed wrong date can create more work after distribution than a slower draft creates before review. Use the separate error categories to decide which checks can run automatically and which need a person with subject knowledge.

Repeat the comparison on the reports your recipients actually need. A passing score describes the evidence the test collected. The publishing decision also depends on the mistakes that evidence has yet to reveal.
