---
title: Earshot brings local transcription into a browser, with limits to check
summary: Robert Wittams announces a browser port of Cohere’s transcription model, and Simon Willison reports
  an iPhone trial. The small demonstration leaves accuracy, device support and data handling to verify.
section: Enterprise Ops
topics:
- infrastructure
- evaluation
- security
evidence_type: practitioner
reader_job: What does Earshot’s browser demonstration establish before a team considers local transcription
  for work audio?
takeaways:
- Wittams announces a roughly 290 MB browser model; Willison separately reports live transcription running
  in Mobile Safari on an iPhone.
- The reports do not establish reliable speaker identification, general meeting accuracy or an independent
  audit of audio handling.
leader_action: Bound a browser-transcription trial by the devices, recording conditions and correction
  effort the workflow requires.
individual_action: Use a known transcript to check names, overlapping speakers, device performance and
  the deployed page’s network behavior.
eligibility:
  url: https://x.com/rjwittams/status/2130394749550924055
  published_at: '2026-12-08T20:11:03.000Z'
  precision: second
  verification: publisher_api
  evidence: The creator’s original public X announcement is id_str 2130394749550924055, user rjwittams,
    created_at 2026-12-08T20:11:03.000Z in X’s syndication API; original page article:published_time agrees.
    It links the browser demo. Willison’s original Atom published and updated times independently give
    2026-12-08T22:38:00+00:00 for his later trial report. The creator blog’s date-only December 8 and
    midnight RSS placeholder are preserved separately and are not used as precise eligibility evidence.
  event: original_creator_announcement
  verified_at: '2026-12-09T16:29:55.558291Z'
sources:
- url: https://x.com/rjwittams/status/2130394749550924055
  title: Original Earshot browser-transcription announcement
  publisher: Robert Wittams
  published_at: '2026-12-08T20:11:03.000Z'
  kind: practitioner
- url: https://robert.wittams.com/posts/earshot/
  title: 'Earshot: speech to text that stays on your device'
  publisher: Robert Wittams
  published_at: '2026-12-08T00:00:00Z'
  date_precision: day
  original_date: '2026-12-08'
  kind: practitioner
  timestamp_evidence: Visible time is date-only December 8. Author RSS uses Tue, 08 Dec 2026 00:00:00
    GMT, a midnight placeholder; no precise first blog publication time is asserted or used for eligibility.
- url: https://simonwillison.net/2026/Dec/8/earshot/
  title: 'Earshot: speech to text that stays on your device'
  publisher: Simon Willison
  published_at: '2026-12-08T22:38:00Z'
  kind: practitioner
rank: 3
article_id: art_188e94f946b5deba
story_key: https://x.com/rjwittams/status/2130394749550924055
edition_date: '2026-12-09'
published_at: '2026-12-09T16:29:55.558291Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_e325cc05d350a4e5
feed_url: https://simonwillison.net/2026/Dec/8/earshot/
feed_title: 'Earshot: speech to text that stays on your device [ ~ ] [ ◻ ]'
feed_summary: 'Earshot: speech to text that stays on your device I wrote about Cohere Transcript 2 Nano
  yesterday, and how I was able to get it working for real time transcription on my Mac. That model is
  still 933MB though, so too big to comfortably run in WebAssembly in a browser... ... or so I thought.
  Robert Wittams used Opus 5.5 to help port the model to ONNX and quantiz it to 4 bits, reducing it in
  size to ~290 MB. They he got it working in a browser - here''s the Hugging Face Spaces demo, which loaded
  and successfully ran real time transcription through the model in Mobile Safari on my iPhone! Via @rjwittams
  Tags: ai, webassembly, generative-ai, llms, claude, cohere, coding-agents, speech-to-text'
feed_published_at: '2026-12-08T22:38:00Z'
feed_snapshot: docs/runs/2026-12-09-feed-snapshot.json
rating: Optional
technical_rating: Informational
---

Live transcription can run inside a phone’s browser. In [his Earshot announcement](https://x.com/rjwittams/status/2130394749550924055), developer Robert Wittams presents a browser port of Cohere’s Transcribe 2 Nano model. [Simon Willison subsequently reports](https://simonwillison.net/2026/Dec/8/earshot/) loading the demonstration in Mobile Safari and successfully running live transcription on his iPhone.

That is a reported trial on one phone. It leaves a team’s recording conditions, device mix and correction workload to be tested.

In [his technical account](https://robert.wittams.com/posts/earshot/), Wittams describes exporting the model to ONNX, a portable model format, and reducing its numerical precision to shrink the download to roughly 290 MB. Custom code using WebGPU, the browser’s graphics-processor interface, accelerates decoding on supported devices. He also describes bypassing a memory-loading path that had caused a tab to be killed on his iPhone 15 Pro.

The application supports microphones, prerecorded media and audio captured from another tab or window, according to its creator. It adds speaker labels using a separate model. Wittams says audio stays on the device. Willison’s short trial supplies another observation of browser execution; it does not audit data handling or establish speaker-label accuracy.

Wittams reports a small word-error difference between the full-precision and reduced-precision versions on the model card’s clips, and treats that difference as noise. Those clips cannot establish accuracy for a long meeting with unfamiliar names, interruptions or overlapping voices.

For a work trial, choose audio with a known transcript and the permission to use it. Compare names, missed words and speaker changes on the devices employees would actually use. Measure correction time and inspect the deployed page’s network behavior before relying on its local-processing claim.

Keep the original recording available to the reviewer. A transcript can make a conversation easier to search while still putting the wrong words beside a person’s name. The useful test is whether the person receiving it can find and correct those mistakes with reasonable effort.
