---
title: Google separates search history from future AI training
summary: Google is rolling out an option to retain Search Services History while excluding future activity
  from generative AI training. Availability and the account in use still need checking.
section: Security
topics:
- governance
- security
reader_job: What does Google’s new Search Services History control let an employee decide, and what remains
  unspecified?
takeaways:
- Google says users will be able to keep Search Services History while opting future Search, Maps and
  Shopping activity out of generative AI training.
- The setting rolls out globally over coming months; defaults and the treatment of earlier training data
  remain unspecified.
leader_action: Review guidance for business information entered through employees’ Google accounts against
  the specific history and training settings available.
individual_action: Confirm the signed-in account and available Search Services History controls before
  deciding what activity to retain or exclude from training.
rank: 3
article_id: art_2e598992e77a1b9f
story_key: https://blog.google/products-and-platforms/products/search/search-services-history-controls
edition_date: '2026-12-01'
published_at: '2026-12-01T13:12:33.406323Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
evidence_type: vendor
sources:
- url: https://blog.google/products-and-platforms/products/search/search-services-history-controls/
  title: We’re rolling out a new model training control for Search Services History
  publisher: Google
  published_at: '2026-11-30T15:00:00Z'
  kind: vendor
- url: https://techcrunch.com/2026/11/30/google-backtracks-on-controversial-ai-training-policy/
  title: Google backtracks on controversial AI training policy
  publisher: TechCrunch
  published_at: '2026-11-30T16:44:41Z'
  kind: reporting
eligibility:
  url: https://blog.google/products-and-platforms/products/search/search-services-history-controls/
  published_at: '2026-11-30T15:00:00Z'
  precision: second
  verification: jsonld
  evidence: Google’s original NewsArticle JSON-LD datePublished and named published_time metadata both
    read 2026-11-30T15:00:00+00:00. JSON-LD dateModified is 2026-11-30T15:00:00.411312+00:00. Read the
    complete original announcement and TechCrunch’s original report at 2026-11-30T16:44:41Z. The exact
    primary timestamp controls eligibility.
  event: original_publication
  verified_at: '2026-12-01T13:12:33.406323Z'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_b5961465966ec228
feed_title: We're rolling out a new model training control for Search Services History. [ ~ ] [ ◻ ]
feed_summary: Manage your Google data with a new setting that lets you opt out of AI training while keeping
  your Search, Maps, and Shopping history. Update yours.
feed_published_at: '2026-11-30T15:00:00Z'
feed_snapshot: docs/runs/2026-12-01-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

Keeping a searchable history and allowing that activity to train a model are separate decisions. [Google’s new Search Services History setting](https://blog.google/products-and-platforms/products/search/search-services-history-controls/) will let users retain their history while opting future activity out of generative AI training.

Google names Search, Maps and Shopping among the affected services. It says the setting will roll out globally over the coming months. The announcement therefore describes an incoming control, with availability for a particular account still to be checked.

[TechCrunch reports](https://techcrunch.com/2026/11/30/google-backtracks-on-controversial-ai-training-policy/) that the earlier arrangement tied the training choice to turning off search history altogether. Separating the controls lets someone preserve a useful record without making the same decision about its use in model development.

The word future carries an important limit. Google’s short announcement does not promise removal of information from models already trained. It also leaves the new setting’s default state unspecified. Those details matter when someone assumes that retaining history or receiving an announcement means a particular training preference is already in effect.

For an employee, start with the account actually signed in. A browser can contain several Google accounts, and a setting inspected in one does not establish the state of another. Once the control appears, review the history and training choices together and retain the date of the check if a work process depends on it.

An organization reviewing its guidance should keep the scope equally precise. This announcement concerns Search Services History. Decisions about other products or contractual data protections need evidence for those products and accounts.

The practical gain is a more specific choice about future activity. Making that choice useful still requires knowing which account collected the activity, which control is available and what its selected state means.
