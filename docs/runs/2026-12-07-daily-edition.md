# December 7 daily edition

Reader contract **2.0.3**, article metadata contract **2**. The current automation request governs sentence-style headlines for new publication content, overriding the checked-in title-case policy without changing policies or historical titles. Article prose uses `ted-writing-style` **1.0.0**, technology/strategy mode, with its editing pass. Presentation follows the existing approved brand and reader components.

## Timing and discovery

- Run clock first observed at **2026-12-07T12:56:59Z**. Fetched `origin/main` at **998274fa8560bfface609084cec5da39fe73b2cc** and created isolated worktree `/Users/tedtschopp/Developer/yesterdai-daily-20261207`, branch `codex/daily-2026-12-07`. The original user checkout is clean at **09cda671f74aeabaa26fcb65734d2b1909c204ff** and is not moved.
- Coverage cutoff: **December 7, 5 a.m. America/Los_Angeles / 13:00 UTC**. Exact 36-hour start: **December 6, 01:00 UTC**. The unchanged cutoff helper confirms the daylight-saving-aware calculation.
- Actual preparation: **2026-12-07T13:07:10.089664Z**, after cutoff. Publication is not backdated; the actual deployment outcome is recorded below after verification. No after-cutoff reporting is imported.
- Both required feeds succeeded at **12:58:15.098111 UTC** and **13:00:35.672987 UTC**: **250 curated / 80 ranked / 80 normalized URLs**, **zero malformed items**. Inputs were identical across those checks; one current snapshot is retained. No encoding repair was needed.
- Also used the existing successful **December 6 feed snapshot** to recover two displaced, still-eligible ranked-feed developments. Their unaltered feed records remain attached to that snapshot. No discovery date substitutes for an original publication timestamp.

Read the preceding seven editions, **November 29–December 6**, and all **21 complete articles**, including the preceding seven calendar days. No December 5 edition exists; no backfill is fabricated. Selected URLs and developments do not repeat that coverage. The new Nadella essay is distinct from the December 3 OpenAI usage study. No selected story needs `update_of`.

## Selection and source limits

Screened **15 distinct developments** from both feeds and the retained input. **Three selected; eight outside-window originals; one unavailable original; one incomplete original; one unresolved original time; one insufficiently corroborated allegation.** Stopped once three distinct reader jobs were supported; no claim of candidate exhaustion or quiet news. Article shortfall: **zero**. Quick Hits: **none**.

| Article | Format | Words | Original time and evidence |
| --- | --- | ---: | --- |
| Nadella puts AI’s value in the system around the model | Brief | 299 | Original X article `article:published_time`, **December 6 15:39:46 UTC**, with visible-date corroboration |
| Tidal’s coming AI music removals put appeals beside detection | Brief | 284 | WIRED NewsArticle JSON-LD and publication metadata, **December 6 12:00 UTC** |
| Reynolds links a UK AI slowdown law to model access | Brief | 311 | Original BBC NewsArticle JSON-LD and visible `datetime`, **December 6 11:14:41.339 UTC** |

**Nadella is the explicit editorial lead**, independent of section order. All TL;DR entries link to their articles. The narrow claims and operational questions merit briefs, with no analysis quota. **No new hero or generation attempt**; all **28 retained image files** and all **181 prior article/edition/image files** remain byte-identical. No substitute art or relabeling after an image failure.

Nadella’s Unilever comparison remains an unquantified supplier account. The hypothetical claims pilot and the cost of routing failures are editorial interpretation. No independent benchmark, deployment, or hands-on test is asserted.

Tidal’s prohibition was announced earlier; the December 6 WIRED interview is the new reporting. The December 9 cleanup is still ahead. The original company announcement visibly dates November 25. Its earlier 27-million estimate and WIRED’s 29-million estimate are not treated as comparable measurements of growth. The supporting policy’s official API gives creation **June 23 12:16:33 UTC** and last update **November 24 13:56:17 UTC**, so that supporting version precedes cutoff. Preserve the scope of wholly generated recordings, the separate treatment of compositions, and the appeal route. Do not generalize this into a prohibition on every use of AI in music.

The saved Guardian discovery leads to the same Sunday interview, but **BBC is the directly read original broadcaster/reporting source and controls eligibility**. BBC’s modification **December 6 14:43:37.990 UTC** is also before cutoff. The Guardian’s later **20:31:17 UTC** modification is retained in the audit and does not renew the event. Reynolds’ access prediction, Tallinn’s moratorium proposal, Byrne’s sales-conditions argument and the legislative stage remain distinct. No new obligation or supplier withdrawal is asserted. Direct BBC access supplied the complete original when the web reader could not open it; Yahoo’s BBC copy was corroboration only.

Exclusions and date evidence are in [the source audit](2026-12-07-source-audit.json). Older originals: Elad Gil **December 4**, MiniMax **December 4**, Qwen **December 4**, HBR design budgets **December 2**, Anthropic honeytokens **December 3**, JASCO **December 3**, learned-agent confinement **December 4**, and UI gist **October 18**, last content revision **November 13**. A current gist `updated_at` is neither original publication nor a verified substantive content revision. Reuters returned HTTP 401 and the web reader could not open it; Tencent supplied an incomplete application shell; the local-model essay has no evidenced timezone for its date-only original; the Claude Code allegation has only a single user post without verified product/billing scope. These are explicit exclusions, never a quiet-news claim.

## Editorial review and preflight

Reviewed every complete draft against its original sources, verified limits and reader jobs, and applied the full writing-style editing pass. Removed abstract phrasing and generic procurement advice, clarified Tidal’s future cleanup, and kept a specific consequence at each ending. Diagnostics are guidance; [the style record](2026-12-07-style-review.json) documents the actual editorial pass. Publication authorship and truthful footer/About AI disclosure remain intact, with no invented Ted experience, opinion or personal review.

The complete six-stage deterministic preflight passed: **44 Python tests**, editorial validation of **37 editions / 120 articles**, strict Jekyll build, Pagefind indexing of **120 articles**, **170 HTML pages** and links/feeds/sitemap checked, **four JavaScript tests** and publication smoke. [Command receipts](2026-12-07-preflight.json) retain complete outputs. Local readback passed **513 checks over 41 URLs**, including full article bodies, metadata/bylines/dates, explicit lead and fixed section order, linked TL;DR, feed-input identity, full feed content, search/archive/sitemap, disclosure, freshness and retained asset bytes.

Python **3.14.10**, Node **26.12.1**, locked Ruby **3.2.9**. Reused ignored dependency directories by copy-on-write from the December 6 worktree; no installation or tracked dependency change. Ruby shims and the existing `/tmp/yesterdai-20261203/gems` cache supply Bundler. Interactive browser/accessibility, approved visual baselines and analytics remain mandatory hosted deployment gates. No application code, design fixture, approved screenshot, policy, workflow, DNS, schedule or model changed.

## Publication outcome

**Published and publicly verified.** Content commit **dec12f402efa874bfba8bb7998dde2abc8dea526** shipped through unchanged `scripts/publish.py ship`, with a normal fast-forward, all six deterministic stages repeated, and no force push or concurrent rebase needed. [Build and publish run 47827683059](https://github.com/TedTschopp/YesterdAI.Tedt.org/actions/runs/47827683059), attempt **1**, passed the hosted build, reader/accessibility, approved visual and analytics gates. The exact commit received successful github-pages deployment **8348787771** at **2026-12-07T13:13:58Z**. Public readback at **2026-12-07T13:14:16.217289Z** passed **513 checks across 41 URLs**, including every new article and every retained image. No deployment retry or bypass.

Targets:

- https://yesterdai.tedt.org/editions/2026-12-07/
- https://yesterdai.tedt.org/articles/nadella-ai-cost-outcome-and-model-routing/
- https://yesterdai.tedt.org/articles/tidal-ai-music-removals-and-appeals/
- https://yesterdai.tedt.org/articles/reynolds-uk-ai-law-and-model-access/

**Required user action: None.** Three complete briefs are live, with zero target shortfall and no new heroes. Eight older developments, two unavailable/incomplete originals, one uncertain original time and one uncorroborated allegation were excluded. Both feeds succeeded with no malformed records. This final documentation record will also ship through the same guarded command; its exact-SHA Pages receipt and public verification are required before the task returns. Final post-documentation receipts remain in `/tmp/yesterdai-20261207/deployment-evidence.json`, `ship-evidence.json` and `public-evidence-verification.json`, and the automation memory records the final commit. This avoids another evidence-only deployment loop.
