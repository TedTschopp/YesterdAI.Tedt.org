---
title: Orchelio Tests Model Routing With a Narrower Data Boundary
summary: Orchelio’s preprint tests routing across local and commercial models using a small feature record.
  Its cost comparisons leave long-context and agentic workloads unmeasured.
section: Enterprise Ops
topics:
- infrastructure
- economics-adoption
- evaluation
reader_job: Which cost and data-handling assumptions should a team test before adding a model-routing
  service?
takeaways:
- The routing service receives coarse request features; selected model providers still receive the full
  messages.
- Reported commercial savings compare single-turn benchmarks against the most expensive model and use
  announced January 2027 list prices.
leader_action: Compare routing with the current approved service on accepted work, using actual prices
  and explicit permitted destinations.
individual_action: Inspect which endpoints receive prompts, preserve routing-table versions and record
  rejected or corrected outputs alongside cost.
evidence_type: preprint
sources:
- url: https://arxiv.org/abs/2612.29874
  title: 'Orchelio: Priority-Aware, Prompt-Blind Routing across Local and Commercial LLMs'
  publisher: Fumiaki Kan / MindTech LLC
  published_at: '2026-12-21T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-18T01:57:24Z'
  version: v1
  timestamp_evidence: First public announcement verified from the original listing and official schedule;
    original submission retained separately.
- url: https://arxiv.org/html/2612.29874v1
  title: 'Orchelio: Priority-Aware, Prompt-Blind Routing across Local and Commercial LLMs (full text)'
  publisher: Fumiaki Kan / MindTech LLC
  published_at: '2026-12-21T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-18T01:57:24Z'
  version: v1
rank: 2
article_id: art_c7f43032efa6efc8
story_key: https://arxiv.org/abs/2612.29874
edition_date: '2026-12-21'
published_at: '2026-12-21T13:13:10.213506Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.29874
  published_at: '2026-12-21T01:00:00Z'
  precision: second
  verification: visible
  evidence: The official Computer Science new-submission listing headed Monday, 21 December 2026 contains
    this v1 as entry [195]. The original abstract preserves submission 2026-12-18T01:57:24Z; submission
    is not public announcement. The official arXiv availability schedule posts the Thursday 14:00–Friday
    14:00 Eastern batch on Sunday at 20:00 Eastern. That is December 21 at 01:00 UTC in December. The
    listing and schedule verify the first public announcement inside this edition’s exact 36-hour window.
    The earlier submission time and research dates remain separate; no claim of a new product launch or
    new experiment date is made.
  timestamp_url: https://arxiv.org/list/cs/new
  schedule_url: https://info.arxiv.org/help/availability.html
  verified_at: '2026-12-21T13:13:10.213506Z'
  event: first_public_announcement
  submitted_at: '2026-12-18T01:57:24Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_a096a0284178eff9
feed_url: https://arxiv.org/abs/2612.29874
feed_title: Researchers introduce Orchelio, a prompt-blind router for local and commercial LLMs that balances
  quality, cost, and speed [ * ] [ ◼ ]
feed_summary: Researchers present Orchelio, a router that selects local or commercial large language models
  according to a user's priorities for quality, cost, and speed. It classifies requests on the user's
  device and sends only a short feature record to a cloud service; prompts and responses remain local.
  In tests across 30 open-weight and 10 commercial models, a balanced setting retained 95-98% of the accuracy
  of always using the most expensive commercial model while costing 2-20% as much. The researchers also
  report lower response times with speed-focused routing and reduced energy use on a local GPU. Orchelio
  adapts to model changes by updating its performance table rather than retraining the router.
feed_published_at: '2026-12-21T05:00:00Z'
feed_snapshot: docs/runs/2026-12-21-feed-snapshot.json
rating: Important
technical_rating: Important
---

Choosing a cheaper model adds a second question: who gets to read the request while making that choice? In [a new Orchelio preprint](https://arxiv.org/html/2612.29874v1), MindTech’s Fumiaki Kan describes a routing service that receives a small feature record instead of the prompt.

Software on the user’s machine classifies the request and sends its category, format, input length, priorities and available models. A central performance table returns an execution plan. The selected model providers still receive the full messages, and the routing service can see request timing and coarse features. The design narrows one data boundary without making the entire workflow local.

Across four single-turn benchmark families and ten commercial models, the paper reports that balanced routing retained 95%–98% of the most expensive model’s accuracy at 2%–20% of its calculated cost. That comparator is the most expensive model, not necessarily the strongest or the buyer’s current choice.

The [evaluation limits](https://arxiv.org/html/2612.29874v1#S6) matter. Most comparisons replay stored outcomes; long-context, multistep agent and open-ended workloads are unmeasured. The commercial calculations use announced January 2027 list prices. MindTech sells the product and does not release its performance tables or outcome files.

For a local trial, begin with the service your team already approves and the prices it actually pays. Select a recurring task with an output the owner can accept or reject. Keep the same source material and acceptance checks across the current route and the proposed one.

Inspect the destinations as well as the invoice. A route that escalates to another provider may change where the messages go. Limit the candidate list before sending confidential work, then test a provider failure and the fallback it triggers.

Record corrected outputs, elapsed time and charges per accepted result, with the table version that selected the model. A lower-priced call earns its place when the complete route still delivers work the recipient can use.
