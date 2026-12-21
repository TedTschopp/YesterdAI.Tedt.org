---
title: Gemini Live Duplex keeps listening while it speaks
summary: Google’s new full-duplex model combines incoming speech, video and its own voice. Its English
  focus differs from Gemini Live 1’s multilingual production role, creating distinct tests for voice-agent
  buyers.
section: Vendors
topics:
- agents
- infrastructure
- evaluation
evidence_type: vendor
reader_job: Which new Gemini Live model fits a voice workflow, and how should simultaneous interaction
  be tested?
takeaways:
- Gemini Live Duplex 1 can keep processing speech and video while speaking; Google primarily optimizes
  it for English.
- Gemini Live 1 targets multilingual production voice agents. Conversational fluency and correct tool
  execution need separate checks.
leader_action: Choose the interaction pattern and supported languages before comparing model quality or
  availability.
individual_action: Test interruptions, background speech and changing screen content while checking which
  tool actions actually finish.
eligibility:
  url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
  published_at: '2026-12-16T20:00:00+00:00'
  precision: second
  verification: jsonld
  evidence: Original Google NewsArticle JSON-LD datePublished and published_time metadata give December
    16 at 20:00 UTC; dateModified is 20:00:39.525673 UTC. The archived ranked DeepMind discovery URL redirects
    to this canonical Google article and is separately timed 20:03:38 UTC.
  event: original_publication
  verified_at: '2026-12-17T22:36:41.209432Z'
sources:
- url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
  title: Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1
  publisher: Google
  published_at: '2026-12-16T20:00:00+00:00'
  kind: vendor
rank: 3
article_id: art_aca19848d698d837
story_key: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1
edition_date: '2026-12-17'
published_at: '2026-12-17T22:36:41.209432Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_b6c6f54c4fea1691
feed_url: https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/
feed_title: Google DeepMind launches Gemini Live 1 and Gemini Live Duplex 1 for real-time audio-visual
  conversations with full-duplex capabilities and global scale [ * ] [ ◼ ]
feed_summary: Google DeepMind announced Gemini Live 1 and Gemini Live Duplex 1, new AI models designed
  for natural, real-time spoken conversations with audio and video. Gemini Live Duplex 1 supports full-duplex
  interaction, allowing it to see, listen, and speak simultaneously for more natural collaboration, while
  Gemini Live 1 offers an upgraded production engine supporting over 70 languages and 2000 voices. Both
  models build on the Gemini 4 Live foundation with improved voice naturalness and real-time video understanding.
  Gemini Live Duplex 1 leads in conversational quality and task completion on industry benchmarks, and
  both models support implicit context caching to reduce costs for extended multi-turn sessions. Users
  can access these models via Google AI Studio and the Gemini app starting December 2026. These advancements
  aim to move beyond traditional turn-taking in voice AI, enabling more fluid and interactive conversations
  where users can interrupt, acknowledge, and collaborate naturally without waiting for pauses. Gemini
  Live Duplex 1 is primarily optimized for English, while Gemini Live 1 supports a broad multilingual
  user base.
feed_published_at: '2026-12-16T20:03:38Z'
feed_snapshot: docs/runs/2026-12-17-feed-snapshot.json
rating: Important
technical_rating: Important
---

A voice assistant can sound natural while still making everyone wait their turn. [Google’s new Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) changes that interaction: it processes incoming speech and video while producing its own speech, allowing interruptions and responses to a changing scene.

Google announced it alongside Gemini Live 1, with different intended jobs. Duplex 1 is primarily optimized for English and simultaneous collaboration. Live 1 targets production voice agents across more than 70 languages, including narration while reasoning and carrying out multistep tool calls. Treating the pair as interchangeable would hide a consequential choice about how employees or customers speak to the service.

The mechanism is three continuous streams: the user’s video, the user’s audio and the model’s audio. Google says Duplex 1 can keep watching while it speaks, give brief listening cues and interject when it identifies an opening. Camera and screen access still require permission.

The company reports an 88.4% average on Full-Duplex-Bench v1.5, covering interruption handling, listening cues, background speech and side conversations. That is a benchmark result reported by the supplier. It cannot establish reliability on a particular call queue, accent mix or noisy workplace, and it does not measure whether a requested business action completed correctly.

Both models are available to try in Google AI Studio and through the Live Interactions API, according to the announcement. Live 1 also powers the mobile Gemini Live rollout. Availability in a consumer application should remain separate from the development route chosen for a work system.

In a hypothetical support pilot, interrupt a request before its tool call finishes, add a brief acknowledgement and change the displayed information while the assistant talks. Check whether the system follows the correction, yields at the right moment and accurately reports the resulting action. Include background speech that should leave the request unchanged.

A more fluid conversation moves the testing problem into overlapping events. The person deploying the service needs to know which instruction took effect and whether the work finished, even when the exchange sounds effortless.
