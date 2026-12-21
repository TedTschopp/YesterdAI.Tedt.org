---
title: OpenAI and AWS expand cyber access with expiring credits
summary: Eligible AWS customers gain OpenAI cyber access and an offer of Daybreak credits expiring March
  31. GPT-6.2 Cyber and a Continuum connection remain announced next steps.
section: Security
topics:
- security
- agents
- economics-adoption
rank: 2
reader_job: What can a security team evaluate now under the OpenAI and AWS expansion, and what remains
  forthcoming?
takeaways:
- OpenAI offers up to $25 million in AWS credits for eligible essential-services customers, with $50,000
  per eligible customer and expiry on March 31, 2027.
- Current eligible access and forthcoming GPT-6.2 Cyber are separate. A pilot should retain exploitability
  evidence and tests for every proposed repair.
leader_action: Confirm eligibility and define a completed-remediation measure that includes review and
  operating cost after credits expire.
individual_action: Keep the affected code, reachability evidence, proposed change and regression results
  together for the person approving a fix.
evidence_type: vendor
sources:
- url: https://openai.com/index/openai-aws-reinvent-2026/
  title: OpenAI and AWS expand partnership at re:Invent
  publisher: OpenAI
  published_at: '2026-12-01T16:30:00Z'
  kind: vendor
article_id: art_0578a492dd719d53
story_key: https://openai.com/index/openai-aws-reinvent-2026
edition_date: '2026-12-02'
published_at: '2026-12-02T13:07:12.585504Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://openai.com/index/openai-aws-reinvent-2026/
  published_at: '2026-12-01T16:30:00Z'
  precision: second
  verification: publisher_api
  evidence: The official OpenAI News RSS entry with link and GUID https://openai.com/index/openai-aws-reinvent-2026
    has pubDate Tue, 01 Dec 2026 16:30:00 GMT. The complete original article visibly says December 1,
    2026. Related-story time elements are not used as the article timestamp. RSS is parsed as XML for
    date verification.
  event: original_publication
  verified_at: '2026-12-02T13:07:12.585504Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_1ab271a9f14c9bcc
feed_title: OpenAI and AWS expand partnership to enhance enterprise cyber defenses and AI production with
  new models, credits, and joint engineering support [ * ] [ ◼ ]
feed_summary: OpenAI and AWS announced an expansion of their partnership at re:Invent 2026 to help enterprises
  strengthen cybersecurity and deploy AI in production environments. The collaboration includes new Cyber
  models on Amazon Bedrock, AWS credits for eligible customers, and joint engineering support to accelerate
  AI adoption and security testing. The partnership enables AWS customers to access GPT-6 Cyber models
  for vulnerability detection and penetration testing, with JPMorgan Chase using these tools for faster
  security evaluations. OpenAI is offering up to $25 million in AWS credits to eligible customers in essential
  services industries to encourage adoption. Additionally, AWS Continuum will integrate with OpenAI Daybreak
  to prioritize and test fixes for code vulnerabilities, streamlining security workflows. To support enterprise
  AI deployment, OpenAI and AWS are launching a joint engineering program with forward deployed engineers
  working directly in customer environments. This initiative aims to help organizations implement AI solutions
  effectively while maintaining control over their data and systems.
feed_published_at: '2026-12-01T16:30:00Z'
feed_snapshot: docs/runs/2026-12-02-feed-snapshot.json
rating: Important
technical_rating: Important
---

An AI security pilot can become easier to fund before it becomes easier to operate. [OpenAI’s expanded AWS partnership](https://openai.com/index/openai-aws-reinvent-2026/) offers up to $25 million in OpenAI-funded AWS credits for eligible customers in essential services industries. Each eligible customer can receive $50,000 toward qualifying Daybreak models on Amazon Bedrock. The credits expire March 31, 2027.

The availability distinctions matter. OpenAI says eligible AWS customers can now access GPT-6 Cyber through Daybreak Red, and GPT-6 Sol and GPT-6 Luna through Daybreak Blue. GPT-6.2 Cyber is coming soon to Bedrock. The announcement does not make that successor available today or make every customer eligible for the credit offer.

OpenAI also plans to connect AWS Continuum’s code-vulnerability work with Daybreak. It describes a process that brings findings, evidence and proposed patches into a developer’s review. Network paths and access permissions help establish whether a weakness can actually be exploited in the customer’s environment.

That evidence is the useful bridge between a scanner’s finding and an interruption to planned engineering work. A severe-looking flaw in isolated test code and a reachable flaw beside customer records can call for different responses. A proposed patch then needs a second kind of evidence: that it closes the exposure while preserving required behavior.

For a pilot, retain the affected code version, the reachability evidence, the proposed change and the regression results in one reviewable record. Count accepted repairs and reviewer time alongside model spending. The announcement’s customer examples and testimonials do not supply an independent comparison of remediation cost or quality.

Set the post-credit budget before the trial ends. A subsidized model call is useful when it helps a team produce a repair it can explain, test and maintain.
