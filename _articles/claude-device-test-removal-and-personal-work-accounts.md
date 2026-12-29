---
title: Claude Removes Device Test and Advises Desktop Updates
summary: Anthropic says its device test excluded enterprise plans but could include personal accounts
  on work computers. Ending collection, deleting data and removing installed code require separate evidence.
section: Security
topics:
- security
- governance
evidence_type: reporting
reader_job: Which accounts were in scope for Claude’s device test, and what does its removal require an
  endpoint owner to verify?
takeaways:
- Anthropic says the test reached fewer than 10% of personal-plan desktop accounts, including possible
  use on work devices.
- The company says collection has ended; updating the application removes inactive code, while data deletion
  follows its stated retention limits.
leader_action: Have the endpoint owner distinguish personal-account use from the organization’s contracted
  plans before deciding which devices need follow-up.
individual_action: Check the installed release channel and version against the supplier advisory, and
  route managed updates through the device owner.
sources:
- url: https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner
  title: Anthropic removes Claude feature that silently scanned your devices
  publisher: The Verge
  authors:
  - Jess Weatherbed
  published_at: '2026-12-29T11:11:29Z'
  kind: reporting
- url: https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude
  title: Removing a fraud prevention test from Claude — December 29 support update
  publisher: Anthropic / Claude Help Center
  published_at: '2026-12-29T00:52:55Z'
  modified_at: '2026-12-29T00:52:55Z'
  original_published_at: null
  timestamp_type: substantive_update
  kind: vendor
  date_note: The required source timestamp records the verified support-update time, not an invented original
    publication time. Article JSON-LD exposes dateModified only. Eligibility is the independently timed
    original Verge report.
article_id: art_5f7be6b405c87c77
story_key: https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner
edition_date: '2026-12-29'
published_at: '2026-12-29T13:05:59.247562Z'
rank: 1
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
eligibility:
  url: https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner
  published_at: '2026-12-29T11:11:29Z'
  precision: second
  verification: jsonld
  evidence: Original Verge NewsArticle JSON-LD, article:published_time, parsely-pub-date and visible time
    agree at 2026-12-29T11:11:29+00:00; author Jess Weatherbed. Complete body reports the removal and
    links the official support explanation. The support page exposes only dateModified/time 2026-12-29T00:52:55Z,
    not an original publication clock. Its material account-scope, deletion and update details corroborate
    the new report; that update time is explicitly marked as an update in the source record.
  timestamp_url: https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner
  verified_at: '2026-12-29T13:05:59.247562Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_29548fa05d05a6fc
feed_url: https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner
feed_title: Anthropic removes Claude Desktop module that queried users' devices, saying a fraud-prevention
  test affected fewer than 10% of accounts [ * ] [ ◼ ]
feed_summary: Anthropic removed the undocumented "Umber Finch" module from Claude Desktop after users
  criticized its collection of device information. The company said the fraud-prevention test ran from
  December 15 to December 27 on fewer than 10% of Free, Pro, Max, and Ultra accounts; it is deleting the
  collected data and says the module did not read chats, documents, or user-entered text. A developer
  who uncovered the module reported that it made 153 system queries and produced a report with 136 data
  fields, including hardware and security-software details. Anthropic said the code was broader than the
  test required and that it will aim to be more transparent about similar tests in the future. Users can
  remove inactive code by updating Claude Desktop to the latest version.
feed_published_at: '2026-12-29T11:11:29Z'
feed_snapshot: docs/runs/2026-12-29-feed-snapshot.json
rating: Important
technical_rating: Important
---

A work computer can run a personal AI account. That distinction matters in [Anthropic’s explanation of its now-ended device test](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude): personal accounts could be included even when the machine belonged to an employer.

The company says the Claude Desktop test ran December 15–27 on fewer than 10% of Free, Pro, Max and Ultra accounts. It excludes Team, Enterprise and API accounts, and Claude Code in the terminal. [Jess Weatherbed’s new reporting for The Verge](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner) describes the removal after developers uncovered the Umber Finch module.

Anthropic lists hardware, network, region and security settings among the information collected. It says the test left chats, documents and typed content unread. Data deletion is underway, with exceptions where retention is legally required. These remain the supplier’s statements about collection and cleanup.

Ending collection and removing installed code are separate steps. The advisory says updating Desktop removes the inactive code; stable-channel version 20.3155.2 includes that change. Other release channels have their own minimum versions. Managed installations may need an administrator to deliver the update.

For an endpoint owner, start with the account used on the device. An inventory containing only the approved enterprise subscription can miss personal-account use. Keep that question separate from whether the application is installed or current.

Then record the release channel, installed version and update result. Preserve the supplier’s notice for the privacy owner to assess against the organization’s own requirements. An updated application establishes one part of the response; the supplier’s deletion process needs its own record.

A local Umber Finch file alone does not establish that collection ran, according to the advisory. Avoid turning a file-presence check into a definitive exposure list. Close the review with what the account and version evidence actually support, and name any questions that still require a supplier answer.
