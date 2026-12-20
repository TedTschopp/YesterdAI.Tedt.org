---
title: MITNC Adds an Anthropic Exclusion to MIT-Style Terms
summary: The newly published MITNC-1.0 license excludes Anthropic while preserving a clause for independent
  users’ chosen tools. Review the exact text before treating it as ordinary MIT.
section: Vendors
topics:
- governance
- economics-adoption
evidence_type: practitioner
reader_job: What changes when a dependency uses MITNC-1.0 rather than the standard MIT license?
takeaways:
- MITNC-1.0 adds an exclusion for Anthropic and specified affiliated activity; the repository calls the
  result source-available.
- Its independent-user clause preserves chosen tools for non-Anthropic purposes while withholding rights
  from Anthropic itself.
leader_action: Route a proposed MITNC dependency through review of its exact license and intended service
  path.
individual_action: Preserve the dependency revision, license text and proposed model-service use in the
  review record.
sources:
- url: https://github.com/the-shop/mitnc
  title: MIT + NO CLAUDE License project
  publisher: The Shop / Mladen Lotar
  published_at: '2026-12-19T13:24:49Z'
  kind: practitioner
- url: https://github.com/the-shop/mitnc/blob/c60939f0d38bcd3368c16680de33d2cf96adb87a/LICENSE
  title: MITNC-1.0 license at initial commit c60939f
  publisher: The Shop
  published_at: '2026-12-19T13:24:49Z'
  kind: practitioner
- url: https://github.com/the-shop/mitnc/blob/c60939f0d38bcd3368c16680de33d2cf96adb87a/README.md
  title: MITNC-1.0 README at initial commit c60939f
  publisher: The Shop
  published_at: '2026-12-19T13:24:49Z'
  kind: practitioner
- url: https://www.anthropic.com/news/expanding-safeguards-ai-research
  title: Expanding our safeguards on AI research
  publisher: Sam McCandlish / Anthropic
  published_at: '2026-12-18T00:00:00Z'
  kind: vendor
  date_note: Older supporting context; its original publication does not establish this article’s eligibility.
    A later modified timestamp is not used to renew it.
- url: https://opensource.org/osd
  title: The Open Source Definition
  publisher: Open Source Initiative
  published_at: '2006-07-07T00:00:00Z'
  kind: research
  date_precision: day
  date_note: The definition page visibly identifies July 7, 2006 as creation and February 16, 2024 as
    modification. Both are day-only supporting context; no precise clock or fresh development is claimed.
  modified_at: '2024-02-16T00:00:00Z'
rank: 2
article_id: art_da8a37e0b4973d67
story_key: https://github.com/the-shop/mitnc
edition_date: '2026-12-20'
published_at: '2026-12-20T13:06:16.371817Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://github.com/the-shop/mitnc
  published_at: '2026-12-19T13:24:49Z'
  precision: second
  verification: publisher_api
  evidence: GitHub’s original repository API gives created_at 2026-12-19T13:24:49Z and pushed_at 2026-12-19T13:25:03Z.
    Its sole initial commit c60939f0d38bcd3368c16680de33d2cf96adb87a has author and committer time 13:24:35Z.
    Use repository creation, after commit authorship, as the conservative publication bound. Read the
    complete immutable LICENSE and README. This new license publication is distinct from the older Anthropic
    safeguard announcement used only as supporting context.
  timestamp_url: https://api.github.com/repos/the-shop/mitnc
  verified_at: '2026-12-20T13:06:16.371817Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_fa84c882206cd2c7
feed_url: https://github.com/the-shop/mitnc
feed_title: MITNC-1.0 license grants MIT-style rights to everyone except Anthropic [ ~ ] [ ◻ ]
feed_summary: MITNC-1.0 is a custom, MIT-derived license that permits others to copy, modify, distribute,
  and sell covered work while excluding Anthropic, its affiliates, and systems acting on its behalf from
  those rights. It also reserves text-and-data-mining rights. The license is source-available, not an
  OSI-approved open-source or FSF free-software license.
feed_published_at: '2026-12-19T16:14:51Z'
feed_snapshot: docs/runs/2026-12-20-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

A familiar license name can hide a different permission boundary. [The Shop’s newly published MITNC-1.0 project](https://github.com/the-shop/mitnc) offers MIT-style permissions while adding an explicit exclusion for Anthropic and specified affiliated activity.

The [license text](https://github.com/the-shop/mitnc/blob/c60939f0d38bcd3368c16680de33d2cf96adb87a/LICENSE) extends that exclusion across code, research, documentation, datasets and other covered material. It requires the exclusion to accompany redistributed or derived work. Its definition covers Anthropic, controlled affiliates, people acting on their behalf and specified systems operating for their benefit.

Section 2(c) adds a consequential qualification: independent third-party users may use their chosen tools or services for their own non-Anthropic purposes. The clause says that doing so grants Anthropic no rights to retain, train on, evaluate on or otherwise use the material. Reading only the project’s name would miss that distinction.

The [README](https://github.com/the-shop/mitnc/blob/c60939f0d38bcd3368c16680de33d2cf96adb87a/README.md) describes the license as source-available. The [Open Source Definition](https://opensource.org/osd) avoids restrictions against particular people or groups, which is why an MIT-derived text with this exclusion should not enter a dependency inventory simply as MIT.

The repository presents its publication as a response to [Anthropic’s December 18 safeguards announcement](https://www.anthropic.com/news/expanding-safeguards-ai-research). Anthropic says its next Opus model will block specified large-language-model pretraining research while internal research models retain broader capabilities. The license is a new response to that earlier announcement. Its publication alone supplies no evidence of broad adoption or a court’s assessment of its terms.

For an engineering team, preserve the exact revision and license alongside the proposed use. Identify whether the material enters a hosted model service, a distributed product or an internal tool, and give the organization’s license reviewer that concrete path. Have the reviewer resolve the interaction between the independent-user clause, service terms and any redistribution before approving the dependency.

A package label makes discovery easier. The decision still rests on the permissions in the version your team intends to use.
