---
title: Mistral’s watermark test shows why model and length matter
summary: Mistral’s Keyrings watermark and TextOrca detector show strong results in selected tests, with
  much lower detection on another model. Keys, text length and false-positive assumptions remain part
  of the decision.
section: Vendors
topics:
- evaluation
- governance
- infrastructure
reader_job: What must a text-watermark trial establish before a detector result is used as provenance
  evidence?
takeaways:
- At a nominal 0.1% false-positive target, selected methods detected 91.3%–95.1% of 256-token ML4 outputs
  in the vendor’s autoregressive test.
- The corresponding Qwen3.6-27B result was 24.4%–33.2%. A keyed watermark test does not establish general
  detection of all AI-written text.
leader_action: Require provenance evidence to retain the watermark method, model, text length, key handling
  and decision threshold.
individual_action: Test marked and unmarked text from the intended workflow, including shortened and edited
  copies, and retain misses and false alarms.
evidence_type: vendor
rank: 3
sources:
- url: https://mistral.ai/news/keyrings-textorca-watermark/
  title: 'Keyrings and TextOrca: a diversity-preserving, distortion-free watermark and a stronger detector,
    served under speculative decoding'
  publisher: Mistral
  published_at: '2026-12-02T10:46:44.258Z'
  kind: vendor
article_id: art_f428fd236726746d
story_key: https://mistral.ai/news/keyrings-textorca-watermark
edition_date: '2026-12-03'
published_at: '2026-12-04T03:52:30.576957Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://mistral.ai/news/keyrings-textorca-watermark/
  published_at: '2026-12-02T10:46:44.258Z'
  precision: second
  verification: jsonld
  evidence: Original Mistral BlogPosting JSON-LD datePublished is 2026-12-02T10:46:44.258Z. dateModified
    is 2026-12-02T16:29:49.182Z and is not used to renew eligibility. The visible date is December 2.
    Read sampler and detector definitions, null assumptions, Section 7 results, serving/quality qualifications
    and model-specific comparisons.
  timestamp_url: https://mistral.ai/news/keyrings-textorca-watermark/
  verified_at: '2026-12-04T03:52:30.576957Z'
  event: original_publication
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_d4a88a2a376e0447
feed_title: Mistral introduces Keyrings, a distortion-free LLM watermarking method with secret PRF keys
  and TextOrca detector achieving 91-95% detection at 0.1% FPR while preserving output diversity [ ~ ]
  [ ◼ ]
feed_summary: Mistral has developed Keyrings, a watermarking technique for large language models that
  uses Gumbel-max sampling with secret pseudorandom function keys to produce undistorted token distributions
  and maintain text diversity. Its detector, TextOrca, provides exact conservative p-values and outperforms
  existing detectors in identifying watermarked text without requiring calibration. The system supports
  speculative decoding and preserves output quality, validated by machine-checked proofs. Keyrings samples
  from multiple hidden keyrings per request to restore diversity and optionally mixes keyed Gaussian noise
  with private noise to balance detection power and diversity. TextOrca scores both Keyrings and other
  watermarking outputs, detecting 91-95% of watermarked responses at a 0.1% false positive rate on various
  models and benchmarks. The approach avoids logit bias and reweighting, ensuring the generated text remains
  natural while embedding detectable watermarks.
feed_published_at: '2026-12-03T00:48:14Z'
feed_snapshot: docs/runs/2026-12-03-cutoff-feed-snapshot.json
rating: Optional
technical_rating: Important
---

A statistical signature in generated text is useful only when the reader knows which signature was tested. [Mistral’s new Keyrings watermark and TextOrca detector](https://mistral.ai/news/keyrings-textorca-watermark/) make that dependence on the model, keys and amount of text visible.

Keyrings changes the randomness used to select the next token, using secret keys and the preceding text. Mistral says this preserves the model’s token probabilities while leaving a pattern a key holder can test. Choosing among several hidden key sets helps repeated requests produce different answers.

TextOrca checks for that pattern using the response, compatible tokenization, verification keys and a proxy model. It does not need the original prompt. This is a test for a known watermarking scheme, rather than a universal judgment about whether any AI wrote a passage.

The vendor reports detection of 91.3%–95.1% of 256-token ML4 responses for its selected methods under ordinary autoregressive generation, at a nominal 0.1% false-positive target. On Qwen3.6-27B, the corresponding detection range was 24.4%–33.2%. Extending that model’s text to 400 tokens raised detection to 63.0%–72.2%. All are the authors’ measurements on English question-answering prompts.

Those differences matter when a detector becomes part of a review process. Its false-positive control assumes that unmarked text is independent of the secret keys. A nominal rate also does not describe the chance that a particular flagged document came from a model. Mistral’s audit reports variation across individual key banks and finite test corpora.

Before using such a signal for provenance, preserve the method, model, key version, text length and threshold with the result. Test marked and unmarked material from the intended workflow. Include shortened and edited copies as checks still to be performed, rather than assuming the published results establish their behavior.

Give a reviewer the original record and a route to challenge a flag. A useful statistical signal remains one piece of evidence about a document’s origin, with its conditions attached.
