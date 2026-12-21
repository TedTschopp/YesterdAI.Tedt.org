# December 2 daily edition

Reader contract **2.0.3**; article contract **2**. Isolated worktree `/Users/tedtschopp/Developer/yesterdai-daily-20261202`, branch `codex/daily-2026-12-02`, from fetched main `83b6b92831b1ae78466a8fe45c125d4f5db900ee`. Original user checkout remains clean and unmoved at `09cda671f74aeabaa26fcb65734d2b1909c204ff`.

Cutoff **December 2, 2026, 05:00 PST / 13:00 UTC**; exact 36-hour start **December 1, 01:00 UTC**. Actual preparation **2026-12-02T13:07:12.585504Z**. Public deployment was observed at **2026-12-02T13:13:08Z** and verified by direct readback at **2026-12-02T13:13:32.033419Z**. Original article/source dates and historical cutoffs are preserved.

Both discovery feeds succeeded at **2026-12-02T13:00:16.995666Z**: **244 curated / 200 ranked / 200 normalized URLs**, with zero malformed-record exclusions. Investigated **11 distinct developments** from both feeds: **3 selected, 6 outside-window, 1 uncertain boundary time, 1 reserved**. Three of the outside-window developments also overlap earlier coverage. Stopped at three supported distinct articles; viable candidates were not exhausted. Read seven November 25–December 1 editions and all 21 complete associated articles, including the three saved unpublished November 25 articles. No backfill or recycled development.

## Editorial decisions

Three complete briefs, no analyses or Quick Hits, **zero shortfall**. Format decisions preceded drafting and follow bounded reader jobs. No new heroes or image-generation attempts. All existing attached heroes and completed editions are preserved.

- **art_0cc8ad6c16bce674**, **283 words**: [Amazon releases Ergo with open weights and a licensing condition](https://yesterdai.tedt.org/articles/amazon-ergo-open-weights-and-service-license/).
- **art_0578a492dd719d53**, **282 words**: [OpenAI and AWS expand cyber access with expiring credits](https://yesterdai.tedt.org/articles/openai-aws-cyber-access-and-credits/).
- **art_aefb1c9234289f7f**, **297 words**: [CellGemma’s cancer-cell tests show why context still matters](https://yesterdai.tedt.org/articles/cellgemma-cell-context-and-lab-validation/).

Explicit lead: Amazon Ergo. Article-linked TL;DR entries distinguish model-deployment costs and licensing, current versus forthcoming cyber access, and model-guided laboratory prioritization. The established section jobs/order are preserved; empty sections are omitted.

Amazon’s original JSON-LD, metadata and main visible time agree at December 1 17:45:05.191 UTC. The model card and license are pinned to a verified pre-cutoff repository revision. Snapshot modification time does not renew the launch. The license condition concerns aggregate licensee/affiliate revenue for a model-service operator, with internal-use and non-model-service product exemptions retained. Download size is not equated with serving memory, and vendor speed claims are not completed-task measurements.

OpenAI’s official XML RSS entry establishes December 1 16:30 UTC, separately from unrelated story time elements. Current eligible access is distinguished from forthcoming GPT-6.2 Cyber and the planned Continuum connection. Credit eligibility, amount and March 31 expiry remain explicit. No independent remediation benefit is claimed.

Google’s original NewsArticle JSON-LD and named published_time establish December 1 17:00 UTC. Read the original CellGemma announcement and the linked 92-page preprint’s abstract, laboratory section, discussion/limitations and relevant figures; Figure 6 was rendered and visually inspected. Improved CAR T activity in selected cell lines is kept beside the resistant TPC-1 result, unresolved healthy-tissue effects and limited generalization. This is a laboratory proof of concept, without a patient-treatment claim. The PDF’s day-only original date remains day-only; no exact independent PDF release instant is invented.

Exclusions retain original dates: Quick Docs and Stratechery November 30; Netflix October 16; Mistral November 30; Forbes November 13; Amodei’s already-covered essay November 30. Later reporting does not renew the Mistral release. The cache-cost post supplies publisher metadata at December 1 00:00 UTC, one hour before the window, and a visible day-only date without a verified later original time/timezone or substantive update. Ars cryptography reporting was read but its technical paper was not fully investigated; it remains reserved after three other stories were supported. Source 403s for Netflix and Forbes were resolved through the web reader. No source failure is called quiet news.

Applied `ted-writing-style` **1.0.0**, technology/strategy mode and complete editing pass, with separate body diagnostics. AP sentence-style headlines follow the current explicit user instruction; checked-in policies and prior headlines remain unchanged. Publication byline, article/publication metadata roles and truthful footer/About AI disclosure are preserved. No invented personal experience, opinion, hands-on testing or Ted review.

## Validation and publication outcome

Initial unit tests and article validation passed, but strict Jekyll found literal U+0080/U+0099 in an upstream Economist summary. Escaped four control characters in each editorial JSON file. Parsed JSON equality was asserted before/after: source strings, order, ratings and identities are unchanged. The initial failure and repair are retained in separate run receipts. No application code changed.

All six required deterministic stages then passed: **44 Python tests**, **33 editions / 108 complete articles** validated, strict Jekyll, **108 Pagefind articles**, **154 HTML pages** checked, four JavaScript tests and publication smoke. Local readback passed **321 checks**, including all **165** prior article/edition/image blobs and **28** retained hero/share images. The unchanged `scripts/publish.py ship` reran all six stages and pushed **8f611714697080860adc9eee4c2bef1bf94a94af** without force or a concurrent rebase. [Pages run 46888623369](https://github.com/TedTschopp/YesterdAI.Tedt.org/actions/runs/46888623369) deployed that exact commit at **2026-12-02T13:13:08Z**. Hosted reader-job, accessibility, responsive, approved visual-baseline and shared analytics gates passed. The github-pages deployment receipt reports success for the same SHA.

Direct public readback at **2026-12-02T13:13:32.033419Z** passed **324 checks across 39 URLs**, including the edition, complete article bodies, metadata, bylines, dates, article-linked TL;DR, stable JSON/RSS identities and original article-publication timestamps, full feed bodies, archive, disclosure, a fresh live-feed check and all 28 retained image hashes.

The edition is live with **three briefs and zero shortfall**. The GitHub connector supplied exact-SHA Actions evidence in structured output; the Pages receipt endpoint required the authorized CLI fallback. Final documentation-only ship/deployment/public receipts are kept in automation memory and scratch after the final verification, avoiding another evidence-only deployment loop.

**Required action:** None for the verified daily edition. Scheduled reports three briefs live, zero shortfall, six outside-window originals, one uncertain original-time boundary, one reserved development and zero malformed feed records.  A separate application/upstream repair is needed to prevent the importer from writing the same literal control characters again: the unchanged refresh path serializes non-ASCII characters literally, and the independent refresh workflow uses it. This daily run cannot modify that code or workflow. The current editorial repair is complete and preserves feed semantics.
