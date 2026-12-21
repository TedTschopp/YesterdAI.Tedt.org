---
title: UpDive Brings Windows Desktop Actions Into Antigravity
summary: A newly published Windows plugin connects Antigravity to desktop actions and visual overlays.
  Its documented stop controls need task-level verification before wider access.
section: Enterprise Ops
topics:
- agents
- security
evidence_type: practitioner
reader_job: What should a team verify before letting UpDive control a Windows desktop?
takeaways:
- UpDive exposes Windows inspection and input tools through a local MCP server using the active Antigravity
  model.
- The pinned input guard conditions its mouse override on movement and engine state; published controls
  still need testing in the intended environment.
leader_action: Limit an initial desktop-control trial to disposable files and verify interruption, recovery
  and action authorization.
individual_action: Record the visible application state when stopping a command and confirm what changes
  actually completed.
sources:
- url: https://github.com/DrCarmine/UpDive
  title: UpDive project, now UpDive-Skydive-Antigravity
  publisher: DrCarmine
  published_at: '2026-12-20T08:28:35Z'
  kind: practitioner
- url: https://github.com/DrCarmine/UpDive-Skydive-Antigravity/blob/82d6e67874fff322b5501950eedb429a267d655b/README.md
  title: UpDive README at revision 82d6e67
  publisher: DrCarmine
  published_at: '2026-12-20T09:49:44Z'
  kind: practitioner
- url: https://github.com/DrCarmine/UpDive-Skydive-Antigravity/blob/82d6e67874fff322b5501950eedb429a267d655b/input_guard.py
  title: UpDive input guard at revision 82d6e67
  publisher: DrCarmine
  published_at: '2026-12-20T09:49:44Z'
  kind: practitioner
rank: 3
article_id: art_3f9a7d1004fd9bbb
story_key: https://github.com/DrCarmine/UpDive
edition_date: '2026-12-20'
published_at: '2026-12-20T13:06:16.371817Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://github.com/DrCarmine/UpDive
  published_at: '2026-12-20T08:28:35Z'
  precision: second
  verification: publisher_api
  evidence: GitHub’s original repository API gives created_at 2026-12-20T08:28:35Z. Initial release d0b232dbd51d6ec64a3095125c2b31af44cfbc28
    has author and committer time 08:28:25Z, ten seconds earlier. All nine visible commits precede cutoff;
    the README and input guard were read at current immutable revision 82d6e67874fff322b5501950eedb429a267d655b,
    committed 09:49:44Z. The feed’s /UpDive URL redirects to /UpDive-Skydive-Antigravity; preserve the
    discovered URL as stable identity and record the redirect. No installation, hands-on trial or independent
    reliability claim.
  timestamp_url: https://api.github.com/repos/DrCarmine/UpDive-Skydive-Antigravity
  verified_at: '2026-12-20T13:06:16.371817Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_f112386f88173c2f
feed_url: https://github.com/DrCarmine/UpDive
feed_title: UpDive launches open-source Antigravity IDE plugin for AI control of Windows desktop apps
  [ ~ ] [ ◼ ]
feed_summary: UpDive is an open-source plugin for Antigravity IDE that lets its AI model view and control
  Windows desktops, including native apps such as PowerPoint, Word, Excel, and browsers. It offers screen
  inspection, mouse and keyboard automation, visual annotations, and hands-free voice chat through a local
  MCP server, without external API keys in Antigravity mode. The plugin includes safety controls such
  as an immediate stop button, Esc shortcut, physical-mouse override, and a failsafe that halts input
  automation. An optional standalone app supports Gemini Live mode, which requires a Gemini API key.
feed_published_at: '2026-12-20T09:39:21Z'
feed_snapshot: docs/runs/2026-12-20-feed-snapshot.json
rating: Optional
technical_rating: Important
---

An editor-connected agent can gain control of the applications beside it. [UpDive’s newly published Windows project](https://github.com/DrCarmine/UpDive) connects Antigravity IDE to desktop inspection, mouse and keyboard actions, visual annotations and voice interaction through a local Model Context Protocol server.

The [pinned README](https://github.com/DrCarmine/UpDive-Skydive-Antigravity/blob/82d6e67874fff322b5501950eedb429a267d655b/README.md) describes thirteen tools for examining windows, taking screenshots, inspecting interface elements and controlling applications. In its Antigravity mode, the plugin uses the editor’s active model without a separate external API key. The optional standalone Gemini Live mode requires a Gemini key. A local server describes where the tool connection runs; it does not establish that the complete model workflow stays on the device.

The project advertises a stop button, Escape shortcut, physical-mouse override and corner failsafe. Its [input guard](https://github.com/DrCarmine/UpDive-Skydive-Antigravity/blob/82d6e67874fff322b5501950eedb429a267d655b/input_guard.py) makes part of that promise more specific. Escape requests a stop while the engine is acting, or after a quick repeated press. Mouse movement requests a stop when the engine is acting and movement exceeds 55 pixels, outside the period marked as synthetic movement.

Those conditions matter when designing a trial. Moving a mouse slightly is different from satisfying the code’s movement threshold. Reading the implementation establishes the intended trigger; it leaves the timing and behavior of the complete Windows application to be tested.

Start with a disposable document and a short, observable task. Interrupt while the agent moves between windows, then inspect which edits already happened and which actions remain pending. Try resuming after a person changes the document. Preserve enough state for a reviewer to distinguish a completed edit from a spoken acknowledgement.

The README also describes confirmation rules for consequential actions. Have the pilot owner establish where those rules are enforced and which applications the agent can reach. A stop control supports recovery after an action begins; the deployment also needs a clear decision about which actions may begin at all.
