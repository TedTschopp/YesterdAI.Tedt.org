---
title: Intuit’s NightFalcon report connects findings to business rules
summary: Intuit reports that 87% of NightFalcon findings were confirmed vulnerabilities that were fixed.
  Its cross-service review still needs the application’s rules, reachability evidence and engineer validation.
section: Security
topics:
- security
- agents
- evaluation
reader_job: What does NightFalcon’s reported finding-confirmation rate establish about reviewing a business
  workflow?
takeaways:
- Intuit reports that 87% of NightFalcon findings were confirmed vulnerabilities that were fixed; this
  does not measure missed vulnerabilities.
- The review connects code across services with business rules, then challenges higher-severity findings
  before engineering review.
leader_action: Give a cross-service security review an accountable business-rule owner and an engineering
  route to validate findings.
individual_action: Retain the reviewed code version, approval rule and deployment reachability evidence
  with each candidate finding.
evidence_type: vendor
rank: 3
sources:
- url: https://openai.com/business/customer-stories/intuit
  title: Intuit and OpenAI build NightFalcon to secure complex workflows
  publisher: OpenAI and Intuit
  published_at: '2026-12-03T14:00:00Z'
  kind: vendor
- url: https://www.intuit.com/blog/innovative-thinking/tech-innovation/nightfalcon-context-aware-security-review/
  title: 'Open-sourcing NightFalcon: Intuit’s context-aware security harness'
  publisher: Intuit
  published_at: '2026-12-03T14:00:00Z'
  kind: vendor
- url: https://github.com/intuit/NightFalcon/blob/4fea7efa6c15c98b779a3fe9182c09e4a0b3b499/README.md
  title: NightFalcon README at 4fea7ef
  publisher: Intuit
  published_at: '2026-10-27T08:34:49Z'
  kind: vendor
  date_note: Repository version timestamp from the GitHub commit API; not a claim of a new December software
    release.
article_id: art_4cb875fa8c036c79
story_key: https://openai.com/business/customer-stories/intuit
edition_date: '2026-12-04'
published_at: '2026-12-04T13:06:31.103749Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://openai.com/business/customer-stories/intuit
  published_at: '2026-12-03T14:00:00Z'
  precision: second
  verification: publisher_api
  evidence: 'The official OpenAI News XML RSS item gives Thu, 03 Dec 2026 14:00:00 GMT for the exact customer-story
    URL. The original Intuit release article independently has article:published_time 2026-12-03T14:00:00+00:00.
    Read both complete reports and the versioned README. This article reports the newly published operational
    account and its 87% result, not a new repository version: the latest pre-cutoff public repository
    commit is 4fea7efa6c15c98b779a3fe9182c09e4a0b3b499, dated October 27. The reimbursement scenario is
    explicitly hypothetical in the sources.'
  timestamp_url: https://openai.com/news/rss.xml
  verified_at: '2026-12-04T13:06:31.103749Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_7cc2caea52cedbe4
feed_title: Intuit and OpenAI launch NightFalcon to automate security reviews of complex business workflows
  using AI models [ * ] [ ◼ ]
feed_summary: Intuit and OpenAI collaborated to create NightFalcon, an AI-powered system that automates
  security investigations across complex business workflows by combining Intuit's application knowledge
  with OpenAI's cyber capabilities. NightFalcon maps services, data, and workflows to identify vulnerabilities
  such as authorization gaps and excessive permissions, providing engineers with context, evidence, and
  remediation steps. In Intuit's use of NightFalcon, 87% of findings were confirmed vulnerabilities that
  were fixed, while the rest were deemed benign. The system uses AI agents to trace business logic across
  services, perform adversarial reviews of high-severity issues, and generate detailed reports to help
  security and engineering teams efficiently validate and address potential security flaws.
feed_published_at: '2026-12-03T14:00:00Z'
feed_snapshot: docs/runs/2026-12-04-feed-snapshot.json
rating: Important
technical_rating: Important
---

Approval belongs to a particular request and amount. In [Intuit’s newly published NightFalcon account](https://www.intuit.com/blog/innovative-thinking/tech-innovation/nightfalcon-context-aware-security-review/), a hypothetical reimbursement passes through recording, approval and payment services. Changing an approved $50 request to $500 without renewed approval can leave each service following an incomplete rule.

NightFalcon investigates that gap across repositories. Intuit says the harness maps services, data and workflows into a code graph, then uses agents to follow the implementation alongside supplied business rules. Separate agents challenge higher-severity findings before reports reach engineers with evidence, reproduction steps and suggested fixes.

In [OpenAI’s accompanying case study](https://openai.com/business/customer-stories/intuit), Intuit reports that 87% of NightFalcon findings were confirmed vulnerabilities that were fixed; the remainder were assessed as benign. That is a company-reported result from its own use. The account gives no sample count, assessment period or independent comparison sufficient to estimate performance elsewhere.

The denominator is findings the system produced. It cannot reveal how many vulnerabilities the review missed. A high confirmation share can coexist with important omissions, particularly when a business rule is absent from both the code and the context supplied to the reviewer.

The [versioned project documentation](https://github.com/intuit/NightFalcon/blob/4fea7efa6c15c98b779a3fe9182c09e4a0b3b499/README.md) also separates a code defect from its reachability in deployment. Another service may block the path. Engineers still need to locate that control and establish which routes it covers. A missing repository can leave the review without that evidence.

For a pilot, choose a workflow whose owner can state an invariant, such as requiring approval of the amount actually paid. Include the repositories that enforce it. Keep the reviewed version, expected rule and reachable path beside each finding, then have the responsible engineers confirm or reject the evidence.

Add known defects and correctly protected cases to that exercise. Counting misses as well as false alarms gives the team a more useful purchasing question: which failures can this review reliably help people find and fix?
