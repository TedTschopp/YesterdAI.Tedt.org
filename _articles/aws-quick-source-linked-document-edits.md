---
title: AWS Quick puts source-linked edits inside office documents
summary: AWS plans Quick Docs preview in December and Sheets and Slides in January. Its proposed source-linked
  changes make review and recovery central to a useful pilot.
section: Vendors
topics:
- agents
- economics-adoption
reader_job: What should a team test before trusting AWS Quick to keep shared documents current?
takeaways:
- Quick Docs preview is planned for December 2026; Quick Sheets and Slides are planned for January 2027.
- AWS says updates appear as source-linked suggestions. A pilot should check the evidence, acceptance
  and recovery of each change.
leader_action: Choose a document workflow with clear owners and acceptance criteria before funding a suite-wide
  rollout.
individual_action: Test a source correction and a conflicting update, then inspect the proposed edit and
  the path back to the previous version.
rank: 2
article_id: art_0bb7c26a63fa0d9d
story_key: https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work
edition_date: '2026-12-01'
published_at: '2026-12-01T13:12:33.406323Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
evidence_type: vendor
sources:
- url: https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work
  title: AWS Quick’s new AI-native productivity tools transform how work gets done
  publisher: Amazon
  published_at: '2026-11-30T08:01:16.041Z'
  kind: vendor
- url: https://arstechnica.com/information-technology/2026/11/amazon-takes-another-shot-at-productivity-software-this-time-with-ai-agents/
  title: Amazon takes another shot at productivity software, this time with AI agents
  publisher: Ars Technica
  published_at: '2026-11-30T20:13:36Z'
  kind: reporting
eligibility:
  url: https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work
  published_at: '2026-11-30T08:01:16.041Z'
  precision: second
  verification: meta
  evidence: Amazon’s original article:published_time and visible time datetime both read 2026-11-30T08:01:16.041Z.
    The article:modified_time matches. Read the complete announcement and the independent Ars report,
    whose original datePublished is 2026-11-30T20:13:36Z. Use the original Amazon timestamp, not the later
    discovery time.
  event: original_publication
  verified_at: '2026-12-01T13:12:33.406323Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_7a3edd5d43f841e9
feed_title: Amazon launches AI-powered Quick Docs, Sheets, and Slides for businesses with proactive AI
  agents to edit and comment on documents, preview starting December 2026 [ * ] [ ◼ ]
feed_summary: Amazon has introduced Quick Docs, Quick Sheets, and Quick Slides as part of its AWS Quick
  AI assistant suite, aiming to enhance business productivity with AI agents that proactively edit, comment,
  and update documents. These cloud-based apps allow AI agents to track project progress, respond to user
  queries, and integrate new information from emails or news into documents. The new productivity suite
  follows Amazon's earlier WorkDocs product, which was discontinued in 2025 after struggling against Microsoft
  and Google offerings. Quick Docs will be available for preview in December 2026, with Quick Sheets and
  Quick Slides following in January 2027, requiring an AWS Quick subscription starting at $3 per user
  per month. Amazon aims to compete in the AI-powered productivity space dominated by Microsoft, Google,
  OpenAI, and Anthropic by leveraging its AWS cloud infrastructure and AI capabilities.
feed_published_at: '2026-11-30T20:13:36Z'
feed_snapshot: docs/runs/2026-12-01-feed-snapshot.json
rating: Important
technical_rating: Important
---

A spreadsheet can become wrong after its author finishes checking it. A new sale arrives, a price changes or a decision is revised elsewhere. [AWS’s new Quick document tools](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work) aim to bring those changes into the file as suggestions linked to their sources.

Amazon is introducing Quick Docs, Quick Sheets and Quick Slides for people and agents to work together in cloud documents. The company says agents can make tracked edits, respond to comments and keep connected data current. A visible cursor shows where the agent is working, while a file changelog records progress and decisions.

The availability dates are still ahead. Quick Docs is planned for customer preview in December 2026; Sheets and Slides follow in January 2027. [Ars Technica’s reporting](https://arstechnica.com/information-technology/2026/11/amazon-takes-another-shot-at-productivity-software-this-time-with-ai-agents/) describes the launch as another attempt by Amazon to compete in business productivity software. These announced capabilities do not establish an independently measured improvement in completed work.

The useful mechanism is the connection between a proposed edit and the information that caused it. AWS says, for example, that a customer-record change can update a finance projection, with the update presented as a source-linked suggestion. That gives the reviewer something concrete to inspect before accepting the new number.

Consider a finance pilot with a small forecast and a named owner. Change a source value, correct it again and introduce a contradictory message. Check which information the agent selects, whether the proposed revision preserves the formulas and assumptions, and whether the owner can recover the previous accepted version.

Count review and repair time alongside drafting time. A document that stays current is useful when its owner can explain each accepted change and recover from a mistaken one.
