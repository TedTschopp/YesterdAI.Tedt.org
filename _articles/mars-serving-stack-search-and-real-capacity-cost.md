---
title: MARS Finds Serving Savings by Searching the Whole Stack
summary: A new MARS paper finds that hardware, serving software, precision and GPU allocation account
  for much of its savings. Its cost and latency assumptions still need a workload-specific check.
section: Enterprise Ops
topics:
- infrastructure
- economics-adoption
- evaluation
reader_job: Which serving choices should an infrastructure team compare before fine-tuning engine settings?
takeaways:
- MARS tied an agent-executed tuning protocol in five model–precision settings and lowered measured cost
  by 7%–55% in the other five.
- The cost model assumes used GPUs can fill an instance with replicas; interactive token speed and output
  quality need separate checks.
leader_action: Compare complete serving configurations using the capacity actually purchased and the response
  behavior users require.
individual_action: Repeat candidate measurements on the same workload, checking output quality, first-token
  latency, later-token speed and unused capacity.
evidence_type: preprint
sources:
- url: https://arxiv.org/abs/2612.40066
  title: Surrogate-Guided Measured Search for Cost-Efficient LLM Serving Configurations
  publisher: Vishwanath Kumaraswamy, Rohit Saboo, Fatemeh Mansoori, Bharat Bojja, Deepak Gowda, Aditya
    Aggarwal, Nabeel Ahmad Khan, Prashant Chauhan, Andrei Zinovjev, Dan Liu, Shixian Cui, Abhishek Tiwary,
    Andrey Skripka, Abhinav Shankaranarayanan Venkataraman, Shreesha Prabhu Karkala, Laxman Muttineni,
    Udbhav Govil, Connor Hovanessian, Gabriele L. Norsworthy, Surya Vengadesan, Athanasios Nikolakopoulos,
    Vidit Bansal, Abhijit Shanbhag, Shruti Dubey, Haohang Huang, Emilio Maldonado, Venessa Tauro, Wisam
    Hussain, Tao Zhang, Erdinc Basci, Ido Rosen
  authors: &id001
  - Vishwanath Kumaraswamy
  - Rohit Saboo
  - Fatemeh Mansoori
  - Bharat Bojja
  - Deepak Gowda
  - Aditya Aggarwal
  - Nabeel Ahmad Khan
  - Prashant Chauhan
  - Andrei Zinovjev
  - Dan Liu
  - Shixian Cui
  - Abhishek Tiwary
  - Andrey Skripka
  - Abhinav Shankaranarayanan Venkataraman
  - Shreesha Prabhu Karkala
  - Laxman Muttineni
  - Udbhav Govil
  - Connor Hovanessian
  - Gabriele L. Norsworthy
  - Surya Vengadesan
  - Athanasios Nikolakopoulos
  - Vidit Bansal
  - Abhijit Shanbhag
  - Shruti Dubey
  - Haohang Huang
  - Emilio Maldonado
  - Venessa Tauro
  - Wisam Hussain
  - Tao Zhang
  - Erdinc Basci
  - Ido Rosen
  published_at: '2026-12-25T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-23T23:10:50Z'
  version: v1
- url: https://arxiv.org/html/2612.40066v1
  title: Surrogate-Guided Measured Search for Cost-Efficient LLM Serving Configurations (full text)
  publisher: Vishwanath Kumaraswamy, Rohit Saboo, Fatemeh Mansoori, Bharat Bojja, Deepak Gowda, Aditya
    Aggarwal, Nabeel Ahmad Khan, Prashant Chauhan, Andrei Zinovjev, Dan Liu, Shixian Cui, Abhishek Tiwary,
    Andrey Skripka, Abhinav Shankaranarayanan Venkataraman, Shreesha Prabhu Karkala, Laxman Muttineni,
    Udbhav Govil, Connor Hovanessian, Gabriele L. Norsworthy, Surya Vengadesan, Athanasios Nikolakopoulos,
    Vidit Bansal, Abhijit Shanbhag, Shruti Dubey, Haohang Huang, Emilio Maldonado, Venessa Tauro, Wisam
    Hussain, Tao Zhang, Erdinc Basci, Ido Rosen
  authors: *id001
  published_at: '2026-12-25T01:00:00Z'
  kind: preprint
  submitted_at: '2026-12-23T23:10:50Z'
  version: v1
rank: 1
article_id: art_f112374a786ee4e4
story_key: https://arxiv.org/abs/2612.40066
edition_date: '2026-12-25'
published_at: '2026-12-25T13:03:17.334729Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://arxiv.org/abs/2612.40066
  published_at: '2026-12-25T01:00:00Z'
  precision: second
  verification: visible
  evidence: The primary cs.DC listing headed Friday, 25 December 2026 identifies this v1 as [8] arXiv:2612.40066
    [ pdf , html , other ] in New submissions (showing 20 of 20 entries). The official Thursday announcement
    schedule is 20:00 Eastern, December 25 at 01:00 UTC. Observed first public announcement controls eligibility;
    the separate submission clock 2026-12-23T23:10:50Z and feed discovery clock are not substituted for
    it.
  timestamp_url: https://arxiv.org/list/cs.DC/new
  verified_at: '2026-12-25T13:03:17.334729Z'
  event: first_public_announcement
  submitted_at: '2026-12-23T23:10:50Z'
  schedule_url: https://info.arxiv.org/help/availability.html
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_c3da42b474e4da1c
feed_url: https://arxiv.org/abs/2612.40066
feed_title: Surrogate-Guided Measured Search for Cost-Efficient LLM Serving Configurations [ * ] [ ◼ ]
feed_summary: 'arXiv:2612.40066v1 Announce Type: cross Abstract: Serving cost is a major factor in deploying
  large language models, and serving one cheaply requires choosing a cloud instance, a serving framework,
  a numerical precision, a degree of tensor parallelism, and many engine settings. In our measurements,
  the first four choices change cost by up to 4x, while tuning engine settings on a fixed stack usually
  changes it by only a few percent. These choices interact, and the space is large: 12,480-66,200 candidate
  configurations per model and precision setting after removing infeasible ones, with a single-GPU benchmark
  taking about half a GPU-hour. Existing tools either predict performance offline or tune one engine on
  hardware the user chooses. We present MARS (Model Acceleration and Recommendation Service), a system
  that searches all of these choices together. It ranks every candidate with a roofline model built from
  published hardware specifications, benchmarks a small batch on the target hardware each round, and corrects
  the model from the measurements. Across five LLMs, with up to four NVIDIA GPU families and two serving
  frameworks per model, MARS measures fewer than 0.3% of the candidates and finds configurations within
  about 3% of the cheapest one measured by any method. On the fixed stacks we tested, published tuners
  tie it, so its benefit comes from searching the stack. Against a written tuning protocol executed by
  an agent, its first round costs about as many GPU-hours as the entire protocol and already matches or
  beats it in the three settings where search costs are comparable. Overall, MARS ties the protocol in
  five of ten settings and costs 7-55% less in the other five; four of those gains come from selecting
  a different instance or tensor-parallel degree. On eight production workloads at Amazon, its recommendations
  reduced serving cost by a median of 20%.'
feed_published_at: '2026-12-25T05:00:00Z'
feed_snapshot: docs/runs/2026-12-25-feed-snapshot.json
rating: Important
technical_rating: Important
---

Changing the machine can matter more than tuning the engine. A [new MARS paper](https://arxiv.org/html/2612.40066v1) examines that choice by searching cloud instances, serving software, numerical precision and how a model is split across GPUs together.

Vishwanath Kumaraswamy and colleagues rank candidate configurations using hardware specifications, measure a small batch, then revise their estimates. Across five models and ten model–precision settings, MARS tied a written tuning protocol executed by an agent in five settings and cost 7%–55% less in the other five. Four wins involved a different instance or GPU split. Published tuners tied MARS on the fixed stacks tested.

The authors also report roughly 20% median savings across eight Amazon production workloads. These are their measurements, rather than an independent comparison or a promised reduction for another service.

The [limitations](https://arxiv.org/html/2612.40066v1#S6) affect the purchasing decision. Cost charges only the GPUs used and assumes an instance can be filled with replicas. The laboratory search does not enforce output quality, and its latency constraint covers the first token, leaving subsequent token speed unconstrained.

For an infrastructure owner, start with a workload that represents the service people actually use. Compare complete configurations before spending days adjusting one engine. Keep model versions, request lengths and acceptance checks fixed so a cheaper candidate has to do the same useful work.

Price the capacity your organization would buy. If a service needs one replica, include the rest of the rented instance even when those GPUs sit idle. Put the time required to generate the complete response beside the time until its first word appears.

Repeat the apparent winner before changing a live route, and check its outputs after any reduction in precision. A configuration earns a lower-cost recommendation when the bill, delivered response and quality checks all support the same choice.
