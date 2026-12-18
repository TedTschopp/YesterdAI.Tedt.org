---
title: Mistral 5 previews pair smaller models with commercial conditions
summary: Mistral releases Nano and Flash previews with downloadable weights and hosted access. Its license
  separates temporary internal evaluation from commercial use by model hosts and large enterprises.
section: Vendors
topics:
- infrastructure
- economics-adoption
- governance
evidence_type: vendor
reader_job: What must an enterprise establish before moving a Mistral 5 evaluation into self-hosted use?
takeaways:
- Nano and Flash are preview releases; Mistral reports smaller active parameter counts and offers weights
  and API access.
- The license requires separate commercial terms for defined model-hosting businesses and groups exceeding
  $1 billion in revenue, with a bounded internal-evaluation exception.
leader_action: Resolve the applicable model terms and compare total operating cost before turning a preview
  evaluation into an internal service.
individual_action: Keep the checkpoint, runtime, concurrency and accepted-task results together when comparing
  Nano, Flash and hosted access.
sources:
- url: https://mistral.ai/news/mistral-5/
  title: Mistral 5. Nano and Flash
  publisher: Mistral AI
  published_at: '2026-12-17T12:00:06.000Z'
  kind: vendor
- url: https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/blob/418b84aa0a1f4c912fe220f544f515a44b259389/LICENSE.md
  title: Mistral 5 Ecosystem Open-Weight License at 418b84a
  publisher: Mistral AI on Hugging Face
  published_at: '2026-12-17T22:03:11.000Z'
  kind: vendor
  date_note: Timestamp of the pinned model repository revision, verified with the official Hugging Face
    model API; not a claim that the license was first written at this instant.
rank: 1
article_id: art_12be5a024826a820
story_key: https://mistral.ai/news/mistral-5
edition_date: '2026-12-18'
published_at: '2026-12-18T13:06:34.033989Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://mistral.ai/news/mistral-5/
  published_at: '2026-12-17T12:00:06.000Z'
  precision: second
  verification: jsonld
  evidence: Original BlogPosting JSON-LD datePublished is 2026-12-17T12:00:06.000Z; visible text says
    December 17. dateModified is separately 2026-12-18T11:47:01.880Z and does not renew eligibility. Read
    the complete announcement and the pinned released model license. The Hugging Face API gives revision
    418b84aa0a1f4c912fe220f544f515a44b259389 lastModified 2026-12-17T22:03:11.000Z, before cutoff.
  timestamp_url: https://mistral.ai/news/mistral-5/
  verified_at: '2026-12-18T13:06:34.033989Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_ebd8d079f9efc8c0
feed_url: https://mistral.ai/news/mistral-5/
feed_title: Mistral AI launches Mistral 5 Nano and Flash open models with frontier-class performance and
  high efficiency, developed with NVIDIA and available under an open-weight license [ * ] [ ◼ ]
feed_summary: Mistral AI has introduced two new open models, Mistral 5 Nano and Mistral 5 Flash, designed
  to deliver advanced AI performance at significantly reduced size and cost. Developed in partnership
  with NVIDIA and the Nemotron Coalition, these models excel in cyber defense and offer high refusal rates
  for malicious tasks, making them suitable for a wide range of AI workloads. The models are available
  for preview with flexible licensing and can be run on NVIDIA Hopper GPUs or accessed via API. Mistral
  5 Nano operates at about one-tenth the size of typical frontier models with 95 billion parameters (7
  billion active), providing efficient intelligence per dollar and enabling frontier-class cyber defense
  capabilities for compute-constrained teams. Mistral 5 Flash, with 422 billion parameters (24 billion
  active), matches or exceeds the performance of recent models from DeepSeek, GLM, and Qwen while being
  smaller and more cost-effective. Both models rank highly on the Artificial Analysis Intelligence Index
  and are positioned to offer enterprises sovereign AI capabilities with improved efficiency and trust.
  The release aims to make frontier-level AI accessible for organizations needing reliable cyber defense
  and AI services on their own infrastructure, avoiding dependency on hosted APIs. Pricing details for
  the preview are provided, and the models are distributed under a modified MIT license that permits free
  use except for large-scale commercial hosting. Mistral emphasizes ongoing improvements and collaboration
  with NVIDIA as part of its commitment to advancing safe and efficient AI technologies.
feed_published_at: '2026-12-17T18:33:57Z'
feed_snapshot: docs/runs/2026-12-18-feed-snapshot.json
rating: Important
technical_rating: Important
---

A downloadable model still comes with a purchasing decision. [Mistral’s new Mistral 5 preview](https://mistral.ai/news/mistral-5/) offers Nano and Flash as weights an organization can run itself, alongside hosted API access. The release makes both the operating requirements and the commercial terms part of the comparison.

Mistral reports 95 billion total parameters with seven billion active for Nano, and 422 billion with 24 billion active for Flash. It says Nano can run on a single NVIDIA Hopper GPU. These are preview releases developed with NVIDIA; the performance claims and hardware statement come from the supplier.

An active parameter count describes the portion used for computation. It should not become a substitute for checking the memory, runtime and workload needed to serve the complete model. A team choosing a smaller model still needs to find out how many useful requests its available equipment can finish.

The [released license](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/blob/418b84aa0a1f4c912fe220f544f515a44b259389/LICENSE.md) adds a separate boundary. It requires a commercial agreement before use by a licensee or affiliate operating a defined Model as a Service business, or a group whose aggregate revenue exceeds $1 billion over any consecutive 12 months.

The text exempts temporary internal testing, evaluation and benchmarking that does not expose the model to third parties. It also exempts use through Mistral’s official products from that requirement. Its hosting definition distinguishes giving a third party meaningful control over model inputs, parameters or training data from embedding capabilities within specific product features.

For an enterprise pilot, have the person responsible for model terms establish which route applies before expanding access. Compare a pinned self-hosted checkpoint and hosted service on the same accepted tasks. Record response time under expected concurrency, equipment cost, failed attempts and the work a reviewer must repair.

Keep the evaluation’s end point explicit. A successful internal trial supplies evidence for a deployment decision; it does not settle the terms or operating cost of the service that follows.
