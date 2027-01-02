---
title: Anthropic Details Sift Data Sharing Across Claude Plans
summary: Anthropic’s notice confirms title sharing across Claude web and desktop plans, describes other
  affected data and lists exclusions. Deletion remains a process to verify.
section: Security
topics:
- security
- governance
- agents
evidence_type: vendor
reader_job: How does Anthropic’s official Sift notice change the affected-product assessment following
  the earlier researcher disclosure?
takeaways:
- The notice covers Claude web and Desktop across all plans, while excluding title sharing from the API
  and terminal CLI.
- Check the product and period actually used; a supplier’s deletion commitment does not establish completed
  deletion.
leader_action: Update the privacy review with Anthropic’s product-specific scope and seek a record of
  the deletion outcome.
individual_action: Follow the official refresh, restart and mobile-version guidance, keeping local updates
  separate from deletion at the recipient.
update_of: art_d6da1f75ced86206
substantive_update: The January 1 official notice confirms the integration, adds product/account coverage,
  date ranges, explicit exclusions, page-address and limited-location sharing, and deletion/remediation
  commitments beyond the December 31 researcher cache disclosure. The notice’s verified 02:04:16 UTC revision
  follows the December 31 edition cutoff and lies within this edition’s window. January 1 independent
  reporting corroborates the newly published response. This is separate from the earlier Umber Finch device
  test.
story_key: https://github.com/DavidBellamy/claude-sift-beacon-evidence
eligibility:
  url: https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
  published_at: '2027-01-01T02:04:16Z'
  precision: second
  verification: jsonld
  evidence: Official Help Center Article JSON-LD dateModified and visible time datetime agree at January
    1 02:04:16 UTC. This is an evidenced substantive notice revision, not an asserted creation time. The
    complete notice confirms fields, products, all-plan coverage, periods, excluded routes and corrective
    actions absent from the December 31 researcher report. Emma Roth’s complete January 1 report, original
    16:56:47 UTC, independently identifies the new vendor admission. Both clocks are in-window; the notice
    revision follows the previously covered edition’s December 31 13:00 UTC cutoff.
  timestamp_url: https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
  verified_at: '2027-01-02T13:09:07.503553Z'
  event: substantive_update
sources:
- url: https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
  title: Chat titles and location data erroneously shared with our fraud prevention provider
  publisher: Anthropic / Claude Help Center
  published_at: '2027-01-01T02:04:16Z'
  kind: vendor
  timestamp_type: substantive_update
  date_note: Verified notice revision; original creation time is not supplied.
- url: https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift
  title: Anthropic says it ‘unintentionally’ sent chat and location data to a third party
  publisher: The Verge
  authors:
  - Emma Roth
  published_at: '2027-01-01T16:56:47Z'
  kind: reporting
article_id: art_84992e71ae9fb144
edition_date: '2027-01-02'
published_at: '2027-01-02T13:09:07.503553Z'
rank: 2
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_0fd6065d16e329df
feed_url: https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift
feed_title: Anthropic says it 'unintentionally' sent chat and location data to a third party [ * ] [ ◼
  ]
feed_summary: Anthropic said it "unintentionally" sent Claude chat titles and location data to the third-party
  fraud prevention platform, Sift, for more than two years. In an update on Friday, Anthropic wrote that
  "Sift doesn't need all this data, and we shouldn't have sent it," as reported earlier by Axios and Business
  Insider. Sift's website says it [...]
feed_published_at: '2027-01-01T16:56:47Z'
feed_snapshot: docs/runs/2027-01-02-feed-snapshot.json
rating: Important
technical_rating: Important
---

A supplier’s scope statement can change a privacy review. [Anthropic’s new Sift notice](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider) confirms sharing that the [earlier researcher disclosure](/articles/claude-sift-cache-disclosure-and-chat-title-privacy/) left unresolved, including Claude web and Desktop across all plans from June 2024 through December 2026.

The company says it sent chat, project and artifact titles to its fraud-prevention provider. Full conversations were excluded, but titles can reproduce prompt text. Certain page addresses could also contain pre-filled prompts or Console information. Limited mobile location sharing depended on location permission and affected app releases.

The notice gives different periods for other affected products. It excludes title sharing from the Claude API, terminal Claude Code, third-party Desktop mode, government offering and listed cloud-provider routes. It also says API requests and responses were excluded. Those distinctions belong beside the account plan in any assessment.

[Emma Roth’s reporting for The Verge](https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift) describes the admission and planned cleanup. Anthropic says Sift is helping delete the relevant data. That commitment leaves the completion and exceptions to be established. This integration is distinct from the separate Umber Finch device test.

Start with the product people actually used. A corporate subscription does not settle whether someone worked in a browser, the terminal or a desktop integration. Match that use to the notice’s dates and exclusions before assigning an exposure category.

Then separate local corrective action from the recipient’s records. The advisory calls for refreshing web sessions, restarting Desktop and using mobile version 1.260709 or later. Applying those instructions cannot demonstrate what Sift has deleted.

Keep a dated copy of the notice and ask the supplier for the deletion outcome. A complete response should let the privacy owner explain both why a particular workflow was in scope and what evidence closes its remaining questions.
