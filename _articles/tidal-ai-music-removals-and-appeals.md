---
title: Tidal’s coming AI music removals put appeals beside detection
summary: WIRED’s new interview examines Tidal’s December 9 removals, which were announced earlier. The
  policy’s wholly generated recording boundary and appeal route matter when a label is wrong.
section: Enterprise Ops
topics:
- governance
- economics-adoption
- evaluation
evidence_type: reporting
reader_job: What operational checks does a content marketplace need when an AI-content classification
  can remove a creator’s work?
takeaways:
- The new interview estimates 29 million tracks face removal; the earlier announced cleanup is still ahead.
- Tidal defines wholly generated recordings and provides an appeal route, making restoration part of the
  operating process.
leader_action: Assign an accountable reviewer and restoration path before a content classifier can remove
  a contributor’s work.
individual_action: Test submission, notice, appeal and restoration using human, wholly generated and disputed
  recordings.
rank: 2
article_id: art_25187c8352bb32f8
story_key: https://www.wired.com/story/tidal-is-building-a-safe-haven-from-ai-music-slop
edition_date: '2026-12-07'
published_at: '2026-12-07T13:07:10.089664Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
sources:
- url: https://www.wired.com/story/tidal-is-building-a-safe-haven-from-ai-music-slop/
  title: Tidal Is Building a Safe Haven From AI Music Slop
  publisher: WIRED
  published_at: '2026-12-06T12:00:00.000Z'
  kind: reporting
- url: https://support.tidal.com/hc/en-us/articles/48031883413521-AI-Policy
  title: AI Policy
  publisher: Tidal
  published_at: '2026-06-23T12:16:33Z'
  modified_at: '2026-11-24T13:56:17Z'
  kind: vendor
  timestamp_evidence: Official Zendesk API article created_at and updated_at; current version predates
    the coverage cutoff.
eligibility:
  url: https://www.wired.com/story/tidal-is-building-a-safe-haven-from-ai-music-slop/
  published_at: '2026-12-06T12:00:00.000Z'
  precision: second
  verification: jsonld
  evidence: The original WIRED NewsArticle datePublished and dateModified are 2026-12-06T07:00:00.000-05:00,
    matching article:published_time 2026-12-06T12:00:00.000Z and the visible December 6 7 a.m. time. This
    is new interview/reporting, not a newly announced ban; the original Tidal announcement visibly dates
    November 25.
  verified_at: '2026-12-07T13:07:10.089664Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_900f9938ca0572c1
feed_url: https://www.wired.com/story/tidal-is-building-a-safe-haven-from-ai-music-slop/
feed_title: Tidal Is Building a Safe Haven From AI Music Slop [ ~ ] [ ◻ ]
feed_summary: Tidal is about to scrub 29 million AI-generated songs from its platform and will ban any
  future uploads. It's part of an effort to appease artists and listeners.
feed_published_at: '2026-12-06T12:00:00Z'
feed_snapshot: docs/runs/2026-12-06-feed-snapshot.json
---

Tidal’s December 9 music removals will depend on a classification that an artist can challenge. In a [new WIRED interview](https://www.wired.com/story/tidal-is-building-a-safe-haven-from-ai-music-slop/), platform head Robert Andersen says earlier demonetization failed to stop generated uploads. The report estimates 29 million tracks face removal, with cleanup expected to take weeks.

The ban was announced earlier. The new reporting examines the work of putting it into effect. The catalog cleanup remains ahead.

Tidal’s [published AI policy](https://support.tidal.com/hc/en-us/articles/48031883413521-AI-Policy) carries the December 9 notice and defines AI-generated recordings as recordings wholly produced using generative AI. Its current rules distinguish those recordings from AI-generated compositions. The page also gives artists a support route to contest a track incorrectly identified as wholly generated.

That makes the definition and the appeal part of the same operational problem. A label can change what a listener finds and whether an artist’s work remains available. A detector’s output therefore needs to stay connected to the particular recording and the decision made about it.

For an enterprise running a content marketplace, the useful question is how a challenged removal gets resolved. Preserve the submitted file, the policy version, the reason for the flag and the evidence used in review. Give the submitter a clear way to supply contradictory evidence, and give a named reviewer authority to restore incorrectly removed work.

A trial should include wholly generated material, human recordings and disputed cases involving assistance at different stages of production. Check the entire route from submission through notice, appeal and restoration. Measure wrongful removals and the time needed to resolve them alongside the volume rejected.

Tidal’s announcement sets a category boundary. The people applying it still need a recovery process when the system puts a recording on the wrong side.
