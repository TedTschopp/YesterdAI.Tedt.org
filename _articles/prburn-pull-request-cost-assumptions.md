---
title: PRBurn Makes Its Pull Request Cost Assumptions Visible
summary: The newly published PRBurn tool combines pull request signals with adjustable cost assumptions.
  Its estimates can guide an investigation when reviewers keep the evidence and the model separate.
section: Enterprise Ops
topics:
- evaluation
- economics-adoption
evidence_type: practitioner
reader_job: How should an engineering owner interpret a tool’s estimate of spending associated with pull
  request churn?
takeaways:
- PRBurn combines repository signals with assumed runner and reviewer costs; its dollar totals are modeled
  estimates.
- Inspect the underlying work and actual billing before treating a closed request or repeated edit as
  avoidable waste.
leader_action: Ask the engineering owner to reconcile one flagged work item with its purpose, measured
  review effort and actual CI charges.
individual_action: Record the sample window and cost settings, then inspect the linked changes before
  accepting a repository score.
sources:
- url: https://news.ycombinator.com/item?id=51070856
  title: 'Show HN: PRBurn — client-side pull request auditor'
  publisher: Integrityo / Hacker News
  published_at: '2026-12-27T05:56:09Z'
  kind: practitioner
- url: https://github.com/BlackBadHope/prburn/blob/bf8352a2739b382d81d0268ff5aa344bec9c7c9b/README.md
  title: PRBurn methodology at bf8352a
  publisher: BlackBadHope / PRBurn
  published_at: '2026-12-27T05:31:22Z'
  kind: practitioner
  version: bf8352a2739b382d81d0268ff5aa344bec9c7c9b
  date_note: Supporting revision commit clock; repository push 05:38:16Z and original public launch 05:56:09Z
    corroborate availability before cutoff. The commit clock is not called the first public release.
- url: https://github.com/BlackBadHope/prburn/blob/bf8352a2739b382d81d0268ff5aa344bec9c7c9b/public/analyzer.js
  title: PRBurn analyzer and cost assumptions at bf8352a
  publisher: BlackBadHope / PRBurn
  published_at: '2026-12-27T05:31:22Z'
  kind: practitioner
  version: bf8352a2739b382d81d0268ff5aa344bec9c7c9b
  date_note: Pinned supporting implementation, with the same commit/public-availability distinction as
    the README.
article_id: art_29232c9615e2b0ff
story_key: https://github.com/BlackBadHope/prburn
edition_date: '2026-12-27'
published_at: '2026-12-27T13:11:18.833946Z'
rank: 2
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://news.ycombinator.com/item?id=51070856
  published_at: '2026-12-27T05:56:09Z'
  precision: second
  verification: publisher_api
  evidence: Original Show HN item 51070856 was submitted by Integrityo at Unix 1798350969 / 2026-12-27T05:56:09Z,
    confirmed by Firebase and Algolia APIs. Its URL is the discovery URL. The author profile links BlackBadHope;
    that public repository identifies the same homepage, was created today at 05:22:24Z and pushed at
    05:38:16Z. Pinned implementation bf8352a and README substantiate the methodology. Commit clock 05:31:22Z
    is retained separately from public announcement. A dead child comment provides no publication evidence
    and was not used.
  timestamp_url: https://news.ycombinator.com/item?id=51070856
  verified_at: '2026-12-27T13:11:18.833946Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_fbd7180936d4ddaf
feed_url: https://prburn.pages.dev/
feed_title: PRBurn launches client-side tool to audit AI-generated pull requests for code churn and CI
  costs [ ~ ] [ ◻ ]
feed_summary: PRBurn is a client-side tool designed to analyze repositories for issues associated with
  AI-generated pull requests. It presents a slop index, estimated monthly costs, explicit reverts, overlapping
  code changes, and files affected by repeated or abandoned pull requests.
feed_published_at: '2026-12-27T05:56:09Z'
feed_snapshot: docs/runs/2026-12-27-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

A cost estimate can look precise while its inputs remain guesses. [PRBurn’s new public launch](https://news.ycombinator.com/item?id=51070856) offers a useful reason to examine those inputs when assessing work produced around coding agents.

The browser-based tool inspects decided GitHub pull requests. Its [methodology](https://github.com/BlackBadHope/prburn/blob/bf8352a2739b382d81d0268ff5aa344bec9c7c9b/README.md) combines requests closed without merging, explicit revert signals, overlapping changed regions and human-approval records. It also identifies likely agent involvement through account, branch and attribution patterns, excluding specified dependency and mirror bots.

Those signals become dollar projections through a cost model. The [pinned analyzer](https://github.com/BlackBadHope/prburn/blob/bf8352a2739b382d81d0268ff5aa344bec9c7c9b/public/analyzer.js) supplies default assumptions for runner time, runs per request, reviewer time, hourly rates and rework. Users can change cost settings. Short sample windows receive a seven-day floor when projecting a monthly rate.

The important distinction is between repository events and their interpretation. Closing a request can finish a useful experiment. Two changes touching the same region can be planned cooperation. A missing recorded approval leaves the team’s actual review process to be established. Pattern-based agent attribution also needs checking.

PRBurn’s maker sells related services. The project’s published totals are its own modeled results; they do not establish measured invoices, individual performance or AI causation. This review inspected the documentation and implementation without independently replaying the advertised repository audit.

Start with one flagged request whose owner can explain the work. Read the discussion and final disposition, then compare actual runner charges and review effort with the tool’s assumptions. Preserve useful rejected experiments rather than counting every unmerged change as avoidable spending.

Next, repeat the estimate with rates and a sample window that represent the team. A score that changes sharply under reasonable inputs should carry that uncertainty into the planning discussion.

Use the linked evidence to choose a specific repair, such as redundant builds or an unclear review handoff. The number earns attention when it leads to work the owner can verify and improve.
