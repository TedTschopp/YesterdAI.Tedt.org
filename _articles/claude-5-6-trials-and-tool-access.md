---
title: Claude 5.6 Trials Expose the Tools Behind the Output
summary: Simon Willison’s first Claude 5.6 experiments show why model comparisons also need the effort
  setting, available tools and ways to inspect the output.
section: Vendors
topics:
- evaluation
- agents
- infrastructure
reader_job: How should a team interpret early Claude 5.6 demonstrations when competing products expose
  different tools?
takeaways:
- Willison reports creative trials with the newly released Claude 5.6 models, including a 50-minute video-generation
  attempt.
- The compared products offered different image and audio tools; these examples do not isolate model quality.
leader_action: Compare the complete product configuration employees would receive before treating a demonstration
  as a model-selection result.
individual_action: Record effort level, asset tools, output inspection and elapsed time alongside an accepted
  creative result.
evidence_type: practitioner
sources:
- url: https://simonwillison.net/2026/Dec/21/claude-5-6/
  title: Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you
  publisher: Simon Willison
  published_at: '2026-12-21T23:47:39Z'
  kind: practitioner
rank: 2
article_id: art_96f349ad0804e67b
story_key: https://simonwillison.net/2026/Dec/21/claude-5-6
edition_date: '2026-12-22'
published_at: '2026-12-22T13:10:39.250396Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://simonwillison.net/2026/Dec/21/claude-5-6/
  published_at: '2026-12-21T23:47:39Z'
  precision: second
  verification: publisher_api
  evidence: Willison’s original Atom entry for the canonical /2026/Dec/21/claude-5-6/ URL gives published
    and updated 2026-12-21T23:47:39+00:00. The page also visibly says December 21 at 11:47 pm. Eligibility
    is this original practitioner report, not an invented precise time for Anthropic’s date-only announcement.
    The official announcement corroborates the release and is dated December 21; that original calendar
    date is retained separately in the source audit without assuming its timezone.
  timestamp_url: https://simonwillison.net/atom/everything/
  verified_at: '2026-12-22T13:10:39.250396Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_94d2615d0e62e417
feed_url: https://simonwillison.net/2026/Dec/21/claude-5-6/
feed_title: Anthropic releases Claude Sonnet 5.6 and Opus 5.6 with upgraded capabilities and unchanged
  pricing, while restricting external pretraining research [ * ] [ ◼ ]
feed_summary: Anthropic released Claude Sonnet 5.6 and Opus 5.6 at the same prices as their predecessors,
  with the author describing them as major capability upgrades. Anthropic also doubled subscribers' usage
  limits and offered a free reset over the holidays. The release comes amid a new policy, announced by
  co-founder Sam McCandlish, to block future Opus models from helping with research on large language
  model pretraining. Anthropic says the restriction is intended to limit risks from models discovering
  compute-saving methods that could accelerate the development of powerful AI; the company says its own
  research models will not have the restriction. The policy has drawn criticism, and a "MIT + NO CLAUDE"
  software license has reportedly appeared in thousands of repositories. The author tested Opus 5.6 on
  creative coding tasks and noted that its abilities and limitations differ from competitors, including
  in generating video and audio.
feed_published_at: '2026-12-22T00:09:39Z'
feed_snapshot: docs/runs/2026-12-22-feed-snapshot.json
rating: Important
technical_rating: Important
---

A creative model’s result depends on the tools it can use. In [his first report on Claude Sonnet 5.6 and Opus 5.6](https://simonwillison.net/2026/Dec/21/claude-5-6/), Simon Willison describes creative experiments that make this distinction concrete.

Using Opus 5.6 at Medium effort in the Claude iPhone app, he asked for an animated airport transformed into a walking machine. He reports that the model added a view showing its center of mass in response to his request for credible physics.

A separate video request at Max effort took 50 minutes. Willison compares it with an earlier GPT-6.3 Astra attempt, then identifies two differences in the products’ tools. Astra had an image generator available to create assets, while Claude generated everything with code. Astra could inspect audio directly; Claude could not listen to its own sound. Willison describes Claude rendering sound as an image to estimate its levels visually.

These are the author’s reported trials, with linked transcripts and outputs. They offer inspectable examples of behavior, rather than a controlled ranking across ordinary business tasks. A visually appealing result also leaves the requested physics or sound quality open to assessment.

The release brings a practical opportunity to compare configurations. Willison reports unchanged per-token prices relative to the preceding models and Sonnet 5.6’s arrival on Claude’s free consumer tier. A product available to try is not necessarily the same environment an employee would receive through an enterprise account or API.

Choose one deliverable that an actual recipient can judge. For a hypothetical training animation, specify the required movement, spoken wording and export format. Record which asset libraries, rendering tools and inspection methods each configuration receives, along with its effort setting and elapsed time.

If the products have different tools, preserve that difference in the conclusion. It may be a valid reason to choose one product, but it cannot by itself establish that its underlying model is stronger. Give the reviewer the output and the means to check what the demonstration claims.
