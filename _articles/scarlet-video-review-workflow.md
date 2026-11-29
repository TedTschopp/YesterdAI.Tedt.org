---
title: Scarlet’s new release keeps review beside the video
summary: Scarlet 0.1.694 makes a three-column workspace the default and holds dictated instructions for
  review. Editors still need to check the proposed cuts and provider context.
section: Vendors
topics:
- agents
- evaluation
- governance
reader_job: What review and data-handling decisions should an editor check when evaluating Scarlet 0.1.694?
takeaways:
- The new release makes the three-column workspace the default and keeps dictated requests unsent until
  reviewed.
- Before/After playback and versioned timelines support checking; safe-edit labels do not establish preservation
  of a speaker’s intent.
leader_action: Evaluate the editor’s review and repair time and approve the connected provider for the
  material being imported.
individual_action: Compare original audio with the joined result, including passages where a removed word
  or pause changes meaning.
rank: 3
article_id: art_ff49d7bf35b170fb
story_key: https://github.com/Forward-Future/scarlet/releases/tag/v0.1.694
edition_date: '2026-11-29'
published_at: '2026-11-29T13:04:27.454001Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
evidence_type: practitioner
sources:
- url: https://github.com/Forward-Future/scarlet/releases/tag/v0.1.694
  title: Scarlet 0.1.694 release
  publisher: Forward-Future/scarlet on GitHub
  published_at: '2026-11-28T01:22:55Z'
  kind: practitioner
- url: https://github.com/Forward-Future/scarlet/blob/v0.1.694/CHANGELOG.md
  title: Scarlet changelog pinned to v0.1.694
  publisher: Forward-Future/scarlet on GitHub
  published_at: '2026-11-28T01:22:55Z'
  kind: practitioner
- url: https://github.com/Forward-Future/scarlet/blob/v0.1.694/README.md
  title: Scarlet documentation pinned to v0.1.694
  publisher: Forward-Future/scarlet on GitHub
  published_at: '2026-11-28T01:22:55Z'
  kind: practitioner
eligibility:
  url: https://github.com/Forward-Future/scarlet/releases/tag/v0.1.694
  published_at: '2026-11-28T01:22:55Z'
  precision: second
  verification: publisher_api
  evidence: GitHub’s publisher release API reports published_at 2026-11-28T01:22:55Z for v0.1.694, distinct
    from created_at 01:01:17Z. Read the pinned changelog and README at this release. The comparison against
    v0.1.576 includes commit e09fb16a09738dd7b85842c7e8f7423f27f902b6, making the three-column layout
    default and always reviewing dictation; its earlier November 27 merge is preserved as context. This
    is coverage of the packaged release, not a new-project launch.
  verified_at: '2026-11-29T13:04:27.454001Z'
  event: original_release
  timestamp_url: https://api.github.com/repos/Forward-Future/scarlet/releases/tags/v0.1.694
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_b65cf3c5c574324c
feed_title: Scarlet launches as an open-source AI video editor for macOS, Windows, and Linux, automating
  routine editing tasks with support for multiple AI models [ ~ ] [ ◼ ]
feed_summary: Scarlet is an open-source AI-powered video editor available for macOS, Windows, and Linux
  that automates tedious editing tasks such as removing ums, dead air, retakes, and syncing captions while
  preserving original footage. It integrates with AI models like Claude Code, Codex, Gemini, and local
  providers, allowing users to make creative decisions while AI agents handle cut lists and partial rendering
  for efficient editing. The app supports natural language and voice commands, direct frame annotations,
  and multi-edit workflows, with a three-column review workspace for easy inspection of edits. Users can
  export final videos, captions, or handoff files for further editing, and customize AI models for specific
  tasks. Scarlet aims to streamline video editing by combining AI automation with user control over creative
  choices.
feed_published_at: '2026-11-29T10:39:40Z'
feed_snapshot: docs/runs/2026-11-29-feed-snapshot.json
rating: Optional
technical_rating: Important
---

An instruction to shorten a video can remove a pause or change the meaning of an answer. [Scarlet 0.1.694](https://github.com/Forward-Future/scarlet/releases/tag/v0.1.694), a new release of the open-source AI video editor, makes the conversation, review queue and video easier to keep in view together.

The [versioned changelog](https://github.com/Forward-Future/scarlet/blob/v0.1.694/CHANGELOG.md) says the three-column workspace is now the default. It also says voice dictation always waits in the message box for review before sending. Keep, Revise and Reject receive consistent presentation across edits needing judgment and edits the application classifies as safe.

These are workflow changes in a dated release, rather than a new launch of the project. They put two decisions where the editor can inspect them: what instruction will reach the agent, and what to do with the resulting cut.

The [release’s documentation](https://github.com/Forward-Future/scarlet/blob/v0.1.694/README.md) describes existing Before/After playback and versioned timelines that preserve the original footage. Those features support comparison and recovery. The safe-edit label remains the application’s classification; the release provides no independent measurement showing that every such cut preserves a speaker’s intent.

For an internal video trial, include a passage where a hesitation carries meaning and another where removing a word reverses a statement. Compare the original sound with the joined result. Count time spent reviewing and repairing cuts, as well as time spent generating them. A faster first pass can still leave substantial editorial work.

Data handling also deserves a concrete check before importing company footage. The documentation says project material is stored locally, while connected AI providers receive requests and the context an agent inspects, including transcript excerpts or frames. Choose the provider and material accordingly. Keeping the original recording makes recovery possible; keeping the proposed change in view helps the editor decide whether to accept it.
