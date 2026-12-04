---
title: Gemini changes session rules while keeping earlier turns cached
summary: Google’s Gemini API preview adds instructions and changes function tools mid-conversation. Earlier
  turns remain cache-eligible; the application still has to authorize each action.
section: Enterprise Ops
topics:
- agents
- infrastructure
- security
reader_job: How can an agent change its rules and available tools during a session without losing the
  conversation cache?
takeaways:
- The Interactions API preview can append system-level instructions and add or remove function tools while
  preserving the earlier prompt prefix.
- The preview covers Gemini 4 models, excludes MCP server tool updates, and leaves backend authorization
  with the application.
leader_action: Assign ownership of session-rule changes and backend permissions before enabling dynamic
  tools in an agent.
individual_action: Exercise a refund-permission change mid-session and compare the recorded instructions,
  attempted function calls and backend decisions.
evidence_type: vendor
rank: 1
sources:
- url: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/
  title: Introducing mid-conversation instructions in the Gemini API
  publisher: Google
  published_at: '2026-12-03T18:00:00Z'
  kind: vendor
article_id: art_4346a676d698d15a
story_key: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates
edition_date: '2026-12-04'
published_at: '2026-12-04T13:06:31.103749Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/
  published_at: '2026-12-03T18:00:00Z'
  precision: second
  verification: jsonld
  evidence: The original Google NewsArticle JSON-LD datePublished and named published_time metadata both
    give 2026-12-03T18:00:00+00:00. dateModified is 2026-12-03T18:18:47.849701+00:00 and is not used to
    renew eligibility. Read the complete announcement, both code examples, persistence and conflict rules,
    function-tool restriction, authorization warning, pricing and preview availability. The linked AI
    Studio documentation returned a shell without readable technical detail, so no additional documentation
    claim is made.
  timestamp_url: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/
  verified_at: '2026-12-04T13:06:31.103749Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_fb6d03669d5d4571
feed_title: Introducing mid-conversation instructions in the Gemini API [ * ] [ ◼ ]
feed_summary: Update system instructions and tools mid-conversation while preserving your prompt cache.
feed_published_at: '2026-12-03T18:00:00Z'
feed_snapshot: docs/runs/2026-12-04-feed-snapshot.json
rating: Important
technical_rating: Important
---

A long-running agent may need to stop issuing refunds halfway through a conversation. [Google’s new Gemini API preview](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/) lets an application change its instructions and available functions at that point while preserving earlier cached conversation tokens.

The Interactions API accepts a `system_input` step immediately before the next user input. It carries system-level authority and becomes part of the continuing history. The application links the preceding interaction and keeps its top-level instruction unchanged. New instructions about different subjects coexist. Google says the model favors the later instruction when they conflict.

Function declarations can change through `added_tools` and `removed_tools` in the same step. Those changes persist until another update. Google currently supports function tools through this mechanism, excluding MCP server tool updates. A new instruction can therefore explain why an action disappeared while the tool list changes with it.

The public preview covers Gemini 4 models through the Interactions API’s v1beta endpoint. Support for Gemini Enterprise Agent Platform is forthcoming. There is no separate feature fee: new instruction tokens receive standard input pricing, and earlier turns remain eligible for cached-token rates. The announcement supplies no independent measurement of savings in a customer workflow.

Google explicitly says these controls steer the model. The backend must still authorize every function call, and untrusted user or external content must stay out of the system-level update. A changed instruction cannot establish that a caller has permission to refund an order.

For a pilot, start a hypothetical support session with refunds available, then pause that authority during billing review. Inspect the updated history, the model’s attempted calls and the backend’s decision. Also try a delayed request created before the change; removing a declaration from the conversation should not be the only obstacle to executing it.

Keep the person responsible for account permissions involved in that test. The useful result is a session that can explain a changed rule while the application enforces the current permission.
