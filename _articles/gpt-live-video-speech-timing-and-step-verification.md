---
title: GPT-Live-1.2 adds video, with timing and completion to check
summary: OpenAI adds simultaneous video, listening and speech to GPT-Live-1.2. Its response-timing control
  and stated visual errors create specific checks for a guided-work pilot.
section: Enterprise Ops
topics:
- agents
- infrastructure
- evaluation
evidence_type: vendor
reader_job: What should a team verify before using GPT-Live-1.2 to guide someone through visible work?
takeaways:
- OpenAI makes GPT-Live-1.2 available through its API and adds mobile ChatGPT live video for Plus, Pro,
  Business and Enterprise users.
- The speech_eagerness control changes response timing; visual mistakes and false step-completion claims
  still need explicit checks.
leader_action: Define the evidence required to mark a guided step complete before connecting a live-video
  assistant to consequential work.
individual_action: Exercise interruptions, pauses, small text and skipped steps, recording both the spoken
  response and observed task state.
sources:
- url: https://openai.com/index/introducing-gpt-live-1-2/
  title: Introducing GPT-Live-1.2 with full-duplex video
  publisher: OpenAI
  published_at: '2026-12-18T08:00:00Z'
  kind: vendor
rank: 2
article_id: art_59a3bc9939b05d6b
story_key: https://openai.com/index/introducing-gpt-live-1-2
edition_date: '2026-12-19'
published_at: '2026-12-19T13:10:28.244683Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://openai.com/index/introducing-gpt-live-1-2/
  published_at: '2026-12-18T08:00:00Z'
  precision: second
  verification: publisher_api
  evidence: OpenAI official publisher RSS https://openai.com/news/rss.xml matches the original article
    URL and gives pubDate Fri, 18 Dec 2026 08:00:00 GMT. The original page corroborates December 18 but
    has no precise article clock in the extracted metadata. Ranked-feed discovery at 16:04:39 UTC is separate.
  timestamp_url: https://openai.com/news/rss.xml
  verified_at: '2026-12-19T13:10:28.244683Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_767b3597f27b2f25
feed_url: https://openai.com/index/introducing-gpt-live-1-2/
feed_title: OpenAI launches GPT-Live-1.2 with full-duplex video for ChatGPT and API developers [ * ] [
  ⬢ ]
feed_summary: OpenAI introduced GPT-Live-1.2, a voice model that can listen, speak, and process live video
  simultaneously. The company says it can provide real-time visual guidance, answer questions about a
  user's surroundings, and translate written text. GPT-Live-1.2 is the default voice model for ChatGPT
  Plus, Pro, Business, and Enterprise users, with live video and screen sharing available on iOS and Android.
  A variant called GPT-Live-1.2 Quip is the default for Free and Go users; developers can also access
  the model and its video capabilities through the OpenAI API.
feed_published_at: '2026-12-18T16:04:39Z'
feed_snapshot: docs/runs/2026-12-19-feed-snapshot.json
rating: Important
technical_rating: Transformational
---

A voice assistant can watch a step happen and still wrongly say it is finished. [OpenAI’s GPT-Live-1.2 release](https://openai.com/index/introducing-gpt-live-1-2/) makes that distinction an immediate testing question as simultaneous video, listening and speech reach ChatGPT and the API.

OpenAI says the model continuously processes speech and camera or shared-screen frames while deciding when to speak. Developers also gain a speech_eagerness parameter to adjust how quickly it responds, allowing either brisk exchanges or more room for a person to pause.

The company makes GPT-Live-1.2 the default voice model for ChatGPT Plus, Pro, Business and Enterprise users, with live video and screen sharing on iOS and Android. Free and Go users receive GPT-Live-1.2 Quip as their voice default. Developers can use GPT-Live-1.2’s video capabilities through the API. Those access routes have different feature boundaries.

OpenAI explicitly warns that live video can miss quick movements, misread small text or claim a user completed a skipped step. Its announcement supplies vendor evaluations and partner accounts; these leave reliability on your own task to be established.

For a hypothetical equipment-setup pilot, use a harmless training device and a known sequence. Have a participant pause midway, interrupt an instruction and leave one step incomplete. Check whether the assistant waits, follows the correction and identifies what remains undone. Keep the visual state beside the spoken instruction when reviewing a failure.

Try the same sequence at different response settings. A faster reply may feel helpful while arriving before the person has supplied enough evidence. Measure unnecessary interruptions and wrongly accepted steps alongside the time required to finish.

Make the completion rule explicit before granting the assistant more responsibility. A conversational acknowledgement should move the task forward only when the required evidence supports it. The person receiving guidance needs a reliable way to stop, correct the record and resume from the actual state.
