---
title: EviMap Tests Whether Agent Edits Earn Credit for a Fix
summary: EviMap stores task histories to distinguish useful harness changes from lucky reruns. Its preprint
  reports gains on two question-answering benchmarks, while repeated baselines and weaker AppWorld transfer
  limit the conclusion.
section: Enterprise Ops
topics:
- agents
- evaluation
evidence_type: preprint
reader_job: What evidence should an agent team retain before calling a prompt or tool change a fix?
takeaways:
- In 23 apparent fixes with only earlier failures, the unchanged harness still passed 31.9% of fresh trials;
  one later success cannot establish a repair.
- EviMap improves mean accuracy on two question-answering benchmarks in the reported setup, while AppWorld
  results show limits to transfer.
leader_action: Require repeated comparisons with the unchanged harness and a separate held-out check before
  retaining an automatic edit.
individual_action: Save versioned prompts, tools, traces and both successful and failed outcomes instead
  of a diary that labels one success as fixed.
sources:
- url: https://arxiv.org/abs/2612.48915
  title: 'EviMap: Measured Evidence as Memory for Self-Improving LLM Agent Harnesses'
  publisher: arXiv
  authors:
  - Yan Zhan
  - Ziteng Feng
  - Yuxiang Xie
  - Zhenyu Cui
  - Mengkai Hou
  - Wanting Zhang
  - Tingyuan Zhu
  - Xin Wang
  - Yunze Song
  - Shaobo Liu
  - Zhijun Gao
  published_at: '2026-12-30T17:25:50Z'
  kind: preprint
- url: https://arxiv.org/html/2612.48915v1
  title: EviMap — version 1 full text
  publisher: arXiv
  published_at: '2026-12-30T17:25:50Z'
  kind: preprint
article_id: art_f145f33b3a1e24a0
story_key: https://arxiv.org/abs/2612.48915
edition_date: '2026-12-31'
published_at: '2026-12-31T13:10:26.321005Z'
rank: 3
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://arxiv.org/abs/2612.48915
  published_at: '2026-12-30T17:25:50Z'
  precision: second
  verification: visible
  evidence: Original arXiv submission history identifies v1 Wednesday December 30 2026 at 17:25:50 UTC,
    not the feed’s next-day announcement. Read the full main text, Sections 4–5 and Section 7 limitations.
    The 31.9% figure is a mean across six new parent trials per case in 23 cases with all earlier failures,
    not the whole 63-case audit. Three searches, a fixed executor and post-OfficeQA setting selection
    remain explicit.
  timestamp_url: https://arxiv.org/abs/2612.48915
  verified_at: '2026-12-31T13:10:26.321005Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_06fa14d79a4a9e63
feed_url: https://arxiv.org/abs/2612.48915
feed_title: Researchers introduce EviMap, a shared memory for improving LLM agent harnesses, raising test
  accuracy by up to 8.6 points over Meta-Harness [ ~ ] [ ◻ ]
feed_summary: Researchers introduce EviMap, a shared memory system that uses task histories to guide changes
  to language agents' prompts, tools, and control logic. In tests, it improved mean accuracy over the
  Meta-Harness baseline by 6.3 percentage points on OfficeQA and 8.6 points on BrowseComp-Plus; results
  were similar on AppWorld. The researchers also retested 63 apparent fixes on OfficeQA and found that,
  among 23 cases where all previous attempts had failed, the original harnesses still passed an average
  of 31.9% of six new trials. In a separate comparison, using EviMap and its guidance instead of a proposer's
  diary increased mean OfficeQA accuracy from 62.6% to 64.8%.
feed_published_at: '2026-12-31T05:00:00Z'
feed_snapshot: docs/runs/2026-12-31-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

An agent succeeds after a prompt change. Did the change fix anything? The [EviMap preprint](https://arxiv.org/html/2612.48915v1) tests that familiar inference by rerunning both the edited system and the version it replaced.

Yan Zhan and colleagues examine 63 apparent fixes on OfficeQA. In 23 cases, every earlier attempt had failed. Even there, the unchanged harness reached a mean 31.9% pass rate across six fresh trials per case. The edited versions averaged 50.0%, but won only 12 of those 23 comparisons. Improvement across a group does not establish that each individual change repaired its assigned problem.

The harness is the collection of prompts, tools and control logic around the model. EviMap keeps task outcomes and traces across versions, separating the decision to retain an edit from the evidence that a particular failure was resolved. Its proposal process can compare successful and failed runs and identify their first differing tool call.

Across three searches per method, the authors report mean accuracy above Meta-Harness by 6.3 percentage points on OfficeQA and 8.6 on BrowseComp-Plus. Results on AppWorld were similar between the two methods. All compared optimizers improved its Challenge split but fell below the unchanged baseline on the separate Normal split.

These are results from a fixed executor and the researchers' chosen setup. The [limitations](https://arxiv.org/html/2612.48915v1#S7) say search settings were fixed after the OfficeQA experiments. In one controlled comparison, the benefit combines paired traces with additional proposal guidance, so it cannot be assigned to memory alone.

For a team maintaining an agent, save the unchanged version before accepting an automatic edit. Repeat both versions on the same cases, retain successes as well as failures, and keep a separate test set outside the editing loop.

Record two conclusions independently: whether the complete configuration improved and which individual failures remain convincingly repaired. A useful maintenance history lets the next person challenge the word fixed.
