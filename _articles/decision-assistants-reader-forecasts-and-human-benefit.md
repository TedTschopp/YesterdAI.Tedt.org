---
title: Decision Assistants Learn From the Consequences Readers Predict
summary: A new preprint trains models by testing what another model learns from their forecasts. Better
  retrospective scores leave benefits to human decision makers unmeasured.
section: Big Moves
topics:
- evaluation
- agents
- governance
reader_job: What evidence would show that a model’s long-form advice helps people anticipate consequences?
takeaways:
- Reader Outcome Rewards grade a forecast through another model’s probabilities on hidden questions about
  known outcomes.
- The study reports improved retrospective forecasting, but includes no longitudinal human study or causal
  test of actions not taken.
leader_action: Require evidence that advice improves the recipient’s predictions before treating a forecasting
  score as better organizational judgment.
individual_action: Write dated, resolvable questions before viewing an assistant’s advice, then compare
  the recipient’s forecasts with and without it.
evidence_type: preprint
sources:
- url: https://arxiv.org/abs/2612.37771
  title: Decision Assistants
  publisher: Shashwat Goel, Shashwat Chandra, Advay Pal, Albert Catalan-Tatjer, Nikhil Chandak and Jonas
    Geiping
  authors: &id001
  - Shashwat Goel
  - Shashwat Chandra
  - Advay Pal
  - Albert Catalan-Tatjer
  - Nikhil Chandak
  - Jonas Geiping
  published_at: '2026-12-24T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-22T18:32:37Z'
  version: v1
- url: https://arxiv.org/html/2612.37771v1
  title: Decision Assistants (full text)
  publisher: Shashwat Goel, Shashwat Chandra, Advay Pal, Albert Catalan-Tatjer, Nikhil Chandak and Jonas
    Geiping
  authors: *id001
  published_at: '2026-12-24T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-22T18:32:37Z'
  version: v1
rank: 2
article_id: art_11293d62af0856a6
story_key: https://arxiv.org/abs/2612.37771
edition_date: '2026-12-24'
published_at: '2026-12-24T13:09:14.436088Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.37771
  published_at: '2026-12-24T01:00:00Z'
  precision: second
  verification: visible
  evidence: The original cs.CL new-submission listing headed Thursday, 24 December 2026 contains this
    v1 in New submissions as entry [1], not Cross submissions or Replacements. The official availability
    schedule announces the Wednesday batch at 20:00 Eastern, December 24 at 01:00 UTC. The abstract retains
    submission 2026-12-22T18:32:37Z. Moderation may delay announcement beyond submission; the observed
    new-submission listing and public-release schedule control eligibility, not the submission clock or
    ranked feed time.
  timestamp_url: https://arxiv.org/list/cs.CL/new
  verified_at: '2026-12-24T13:09:14.436088Z'
  event: first_public_announcement
  submitted_at: '2026-12-22T18:32:37Z'
  schedule_url: https://info.arxiv.org/help/availability.html
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_ca90dd2cb9cf7835
feed_url: https://arxiv.org/abs/2612.37771
feed_title: Researchers train language models to predict action outcomes, reporting better decision forecasts
  than Claude Opus 5.5 and Gemini 4 Neon at lower cost [ ~ ] [ ◻ ]
feed_summary: Researchers introduce a method for training language models to describe the likely consequences
  of actions, aiming to help people make decisions based on their own preferences. Their approach uses
  a reader model to evaluate long-form predictions against verifiable forecasting questions drawn from
  personal, public, and scientific decisions. Using Reader Outcome Rewards, the researchers post-trained
  models with up to 594 billion parameters. They report improved predictions of important consequences
  and more accurate expressions of uncertainty, while the outputs were shorter; the models outperformed
  Claude Opus 5.5 and Gemini 4 Neon at roughly 50 times lower cost.
feed_published_at: '2026-12-24T05:00:00Z'
feed_snapshot: docs/runs/2026-12-24-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

Advice is useful when it changes what a reader correctly expects to happen. The [Decision Assistants preprint](https://arxiv.org/html/2612.37771v1) turns that idea into a training signal for models that describe the consequences of an action.

Shashwat Goel and colleagues assemble personal, public and scientific decisions whose later outcomes are known. A model writes a forecast. A separate reader model uses that text to assign probabilities to hidden questions about the outcome. The forecast earns a better reward when those probabilities better match the known outcomes.

The authors train on 6,500 examples in each domain and test on 650 later examples per domain. They report improved forecasting across the trained models. A different model family supplies the reader for evaluation, reducing reliance on the reader used during training. The strongest frontier models still retain an advantage on the scientific split.

The [discussion](https://arxiv.org/html/2612.37771v1#S5) draws a consequential boundary: these are retrospective prediction tests, without a longitudinal human study. Observed events do not establish that the action caused them. The study also cannot directly assess what would have happened under an action nobody took.

For an enterprise strategy team, the transferable idea is to make advice answerable to later evidence. Before requesting a forecast, write several questions that matter to the decision and specify when each can be resolved. Keep those questions separate from the model's generated narrative.

In a limited trial, ask participants for their probabilities before and after reading the advice. Compare both with eventual outcomes, and record whether the report changed an actual choice. That supplies evidence about the recipient rather than merely the fluency of the text.

Preserve the distinction between a prediction and a recommendation. A model can help estimate consequences; the person responsible for the decision still has to decide which consequences are acceptable.
