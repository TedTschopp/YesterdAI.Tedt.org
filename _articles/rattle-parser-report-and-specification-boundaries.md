---
title: Rattle’s parser report puts the specification beside the proof
summary: A practitioner reports three rejected syntax cases in Anthropic’s Rattle research preview. The
  examples distinguish agreement with a grammar from the language behavior its authors intended.
section: Enterprise Ops
topics:
- evaluation
- governance
evidence_type: practitioner
reader_job: What should an engineering owner ask for when a supplier calls a software component formally
  verified?
takeaways:
- Modestas Valauskas reports three syntax cases rejected by Rattle, each paired with a nearby accepted
  example.
- A proof follows its stated specification and assumptions; review the intended behavior and the toolchain’s
  trusted components too.
leader_action: Require the specification, proof scope, assumptions and behavior examples together when
  assessing a verification claim.
individual_action: Keep paired accepted and rejected cases beside the requirement they are intended to
  exercise.
sources:
- url: https://modulovalue.com/blog/bugs-in-a-verified-parser/
  title: Three bugs in Anthropic’s verified Rattle parser
  publisher: Modestas Valauskas / modulovalue
  published_at: '2026-12-19T00:00:00+01:00'
  kind: practitioner
- url: https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md
  title: Rattle research-preview README at initial release 3237c14
  publisher: Anthropic
  published_at: '2026-12-17T18:59:25Z'
  kind: vendor
  date_note: Timestamp of the immutable initial-release revision, verified with GitHub commits API. Supporting
    context predates the reporting window; the new practitioner report establishes this article’s eligibility.
rank: 3
article_id: art_316b1e8d862ccac3
story_key: https://modulovalue.com/blog/bugs-in-a-verified-parser
edition_date: '2026-12-19'
published_at: '2026-12-19T13:10:28.244683Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://modulovalue.com/blog/bugs-in-a-verified-parser/
  published_at: '2026-12-19T00:00:00+01:00'
  precision: second
  verification: jsonld
  evidence: The publisher’s BlogPosting JSON-LD datePublished, article:published_time and time datetime
    agree on 2026-12-19T00:00:00+01:00, equivalent to December 18 at 23:00 UTC. This is the original publisher’s
    explicit offset timestamp, not the curated feed’s midnight UTC placeholder. dateModified is identical.
    The newly reported syntax cases control eligibility; the older toolchain release is supporting context.
    The author’s own Atom feed https://modulovalue.com/feed.xml independently exposes the same published
    and updated offset timestamp.
  timestamp_url: https://modulovalue.com/blog/bugs-in-a-verified-parser/
  verified_at: '2026-12-19T13:10:28.244683Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_46e14206e8be2c81
feed_url: https://modulovalue.com/blog/bugs-in-a-verified-parser/
feed_title: Three bugs found in Anthropic's formally verified Rattle parser
feed_summary: A developer reports three syntax bugs in Rattle, Anthropic's new Rust-like language with
  a formally verified parser. The issues reject valid code when an attribute precedes a character literal,
  a trait uses `spec` as its final bound, or a target-specific contract clause follows trait bounds. Rattle's
  parser is proved to match an executable grammar, but the author says the grammar itself differs from
  what its creators likely intended. The findings illustrate that formal verification can establish a
  parser's consistency with its specification without ensuring the specification captures the intended
  language.
feed_published_at: '2026-12-18T23:17:24Z'
feed_snapshot: docs/runs/2026-12-19-feed-snapshot.json
rating: ''
technical_rating: ''
---

A proof can establish that software follows a rule while leaving the rule itself open to challenge. In [a new report on Anthropic’s Rattle parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/), Modestas Valauskas presents three syntax cases he says the language rejects unintentionally.

Each comes with a nearby example that is accepted. One places an attribute before a character literal rather than a number. Another uses `spec` as the final name in a list of trait bounds. The third puts a target-specific contract clause after a bounded return type. The report traces the rejections to the grammar’s handling of those cases.

Valauskas’s argument leaves the parser’s agreement with its executable grammar intact. His challenge concerns whether that grammar expresses the intended language. These are attributed practitioner findings with paired examples; this article does not claim an independent reproduction or a complete compiler audit.

Anthropic’s [pinned release README](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) supplies another boundary. It calls Rattle a research preview, warns against production use and describes known holes and trusted components. Its source-language frontend remains trusted because formal semantics begin at the compiler’s intermediate representation.

For an engineering owner, the useful review packet brings the requirement, specification, proof and assumptions together. Ask the supplier to show ordinary cases that should succeed, cases that should fail and neighboring cases where the distinction changes. Have the person responsible for the required behavior inspect those examples.

This applies to AI-assisted development too. If a generated implementation and its formal specification share a mistaken interpretation, checking their agreement leaves that misunderstanding in place. Use acceptance examples derived from the actual requirement to challenge both.

A bounded proof can still be valuable. Keep its boundary visible so the next reviewer knows which questions have been answered and which still require judgment.
