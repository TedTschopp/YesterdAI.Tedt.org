---
title: New York’s RAISE Act Starts Its AI Incident Reporting Clock
summary: New York’s frontier-AI law takes effect January 1. Its reporting provisions distinguish a 72-hour
  critical-incident deadline from a faster imminent-danger notice, making escalation ownership a practical
  supplier question.
section: Policy
topics:
- governance
- security
evidence_type: reporting
reader_job: What reporting clocks begin under New York’s RAISE Act, and what handoff should an enterprise
  establish with its model supplier?
takeaways:
- New York’s RAISE Act takes effect January 1. CNBC reports six major developers have registered with
  the state’s oversight office.
- Section 1422 sets a 72-hour critical-incident clock tied to a determination or sufficient facts, and
  a 24-hour notice for discovered imminent danger. Scope and designated federal arrangements require separate
  review.
leader_action: Have the legal owner determine applicability and establish the supplier contact, notification
  route and evidence needed for a qualifying incident.
individual_action: Record when relevant facts became known, who accepted the escalation and which reporting
  route the responsible owner selected.
eligibility:
  url: https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html
  published_at: '2027-01-01T11:00:01Z'
  precision: second
  verification: jsonld
  evidence: CNBC NewsArticle JSON-LD, article:published_time and visible January 1 06:00:01 EST agree
    on 11:00:01 UTC; original and modification clocks match. The new reporting concerns the January 1
    effective date, independently confirmed by the official Attorney General November 17 statement and
    the Senate’s current section 1422 effective-date note. Read the entire statutory section, including
    imminent-danger and designated-federal-standard provisions. This is not a new enactment claim or an
    assertion that every enterprise buyer is regulated.
  timestamp_url: https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html
  verified_at: '2027-01-01T13:04:10.292015Z'
  event: original_reporting_on_effective_date
sources:
- url: https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html
  title: NY RAISE Act sets 72-hour AI safety reporting deadline
  publisher: CNBC
  authors:
  - Isabel O’Brien
  published_at: '2027-01-01T11:00:01Z'
  kind: reporting
- url: https://legislation.nysenate.gov/pdf/laws/GBS1422
  title: 'New York General Business Law § 1422: Reporting'
  publisher: New York State Senate
  published_at: '2026-03-27T00:00:00-04:00'
  precision: day
  kind: research
  date_note: 'Day-level enactment provenance: S8828 signed as Chapter 96 on March 27, 2026. The current
    text states effective January 1, 2027; this is not a source publication clock.'
- url: https://www.nysenate.gov/legislation/bills/2025/S8828
  title: S8828 legislative text and signed Chapter 96 history
  publisher: New York State Senate
  published_at: '2026-03-27T00:00:00-04:00'
  precision: day
  kind: research
  date_note: Official signed-action date, not an inferred time of day.
- url: https://ag.ny.gov/press-release/2026/attorney-general-james-announces-creation-ai-safety-standards-enforcement-and
  title: Attorney General James announces creation of AI Safety, Standards, Enforcement, and Transparency
    Unit
  publisher: New York State Office of the Attorney General
  published_at: '2026-11-17T00:00:00-05:00'
  precision: day
  kind: research
  date_note: Visible November 17 date, represented at the beginning of the New York local day; supporting
    material only.
article_id: art_8e5c763ac80654f0
story_key: https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html
edition_date: '2027-01-01'
published_at: '2027-01-01T13:04:10.292015Z'
rank: 3
format: brief
reading_minutes: 2
editorial_contract: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_9e4fcf508fd319ba
feed_url: https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html
feed_title: New York's RAISE Act takes effect, requiring six AI developers to report critical safety incidents
  within 72 hours [ * ] [ ◼ ]
feed_summary: New York's RAISE Act took effect Jan. 1, requiring six major AI developers-Anthropic, Google,
  Meta, Microsoft, OpenAI and SpaceX-to report critical safety incidents to the state within 72 hours
  of discovery. The law applies to developers registered as large frontier AI companies. The reporting
  deadline is shorter than California's 15-day requirement. New York and Illinois also require companies
  to notify public safety authorities within 24 hours when an incident poses an imminent risk of physical
  harm. OpenAI and Anthropic have supported the state law while calling for federal AI safety standards.
  How New York's rules will affect companies' safety monitoring remains unclear; some labs had already
  established internal incident-reporting processes before the law took effect.
feed_published_at: '2027-01-01T11:00:01Z'
feed_snapshot: docs/runs/2027-01-01-feed-snapshot.json
rating: Important
technical_rating: Important
---

A reporting deadline is only useful when someone knows the clock has started. [New CNBC reporting by Isabel O’Brien](https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html) marks the January 1 start of New York’s Responsible AI Safety and Education Act and identifies six major developers registered with the state’s oversight office.

The effective date is also confirmed in the [New York attorney general’s earlier announcement](https://ag.ny.gov/press-release/2026/attorney-general-james-announces-creation-ai-safety-standards-enforcement-and). The law was already enacted; today’s change is the beginning of its requirements.

The [official reporting provision, section 1422](https://legislation.nysenate.gov/pdf/laws/GBS1422), gives a covered frontier developer 72 hours after determining that a critical safety incident occurred, or learning facts sufficient to establish a reasonable belief that one occurred. A completed investigation is not the stated prerequisite for that clock.

A separate provision requires disclosure within 24 hours to an appropriate authority when a developer discovers that an incident poses imminent risk of death or serious physical injury. These are different triggers and destinations, so a generic three-day response plan can miss the faster route.

The same section allows compliance through designated federal reporting standards after the required declaration, with copies sent to the state. Applicability and that alternative belong with the legal owner. Using an AI service does not, by itself, establish that its customer has the developer’s reporting obligations.

For an enterprise relying on a model supplier, the immediate operational question is the handoff. Who receives a suspected model-safety incident, what evidence accompanies it and how quickly does the supplier acknowledge responsibility? Keep that route beside the ordinary security contact, where staff can find it during an incident.

Exercise the process with a harmless tabletop scenario. Record when relevant facts arrive, when someone accepts the escalation and how the responsible owner selects the reporting route. Include an incomplete investigation so the exercise exposes any habit of waiting for a final explanation.

An internal alert needs a person and a destination. Establish both before an urgent event turns a legal deadline into a search through an address book.
