---
title: Nano Banana 3 puts individual image edits inside a larger workflow
summary: Google’s Nano Banana 3 introduces object isolation, layers and transparent backgrounds, with
  SVG editing in selected tools. Its preservation claims still need checking on the assets a team uses.
section: Vendors
topics:
- infrastructure
- evaluation
evidence_type: vendor
reader_job: What should a creative team verify before adopting Nano Banana 3 for repeated changes to approved
  visual assets?
takeaways:
- Google says Nano Banana 3 can isolate objects, separate layers and produce transparent backgrounds,
  with features varying by product.
- Filling hidden areas creates new pixels; a review must check both the requested change and the surrounding
  approved content.
leader_action: Choose an editing surface by its available features and the review work needed to preserve
  approved assets.
individual_action: Compare each revision with the accepted original, inspecting text, product details
  and areas meant to stay unchanged.
eligibility:
  url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/
  published_at: '2026-12-08T17:00:00Z'
  precision: second
  verification: jsonld
  evidence: The canonical original Google NewsArticle JSON-LD datePublished and published_time metadata
    both give 2026-12-08T17:00:00+00:00. dateModified is 2026-12-08T18:57:28.179257+00:00, before cutoff.
    The discovered DeepMind URL resolves to this article. The ranked feed’s 14:20:38 discovery time does
    not control eligibility.
  event: original_publication
  verified_at: '2026-12-09T16:29:55.558291Z'
sources:
- url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/
  title: Nano Banana 3 brings precise creative control to your images
  publisher: Google
  published_at: '2026-12-08T17:00:00Z'
  kind: vendor
rank: 2
article_id: art_7bf182a7c57873d1
story_key: https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3
edition_date: '2026-12-09'
published_at: '2026-12-09T16:29:55.558291Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_25a98d051a83f59f
feed_url: https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/
feed_title: Google DeepMind launches Nano Banana 3 image model with precise object isolation, editable
  layers, transparent backgrounds, and improved multi-turn consistency [ ~ ] [ ◼ ]
feed_summary: Google DeepMind has introduced Nano Banana 3, its most advanced image model designed to
  provide precise creative control by isolating objects, splitting images into editable layers, and enabling
  detailed edits without affecting the rest of the scene. The model supports transparent backgrounds,
  consistent character rendering, and high-quality multi-turn edits, and is available today in the Gemini
  app, Google AI Studio, and tools like Adobe and Figma. Nano Banana 3 improves on previous versions by
  recognizing individual objects and separating them into distinct layers, allowing users to recolor assets
  with exact hex codes, restyle text, and create scene-aware effects such as dynamic shadows and reflections.
  It also enhances subject consistency across multiple edits, supports image upscaling up to 8K, and offers
  live editable text within vector files for more flexible design workflows.
feed_published_at: '2026-12-08T14:20:38Z'
feed_snapshot: docs/runs/2026-12-09-feed-snapshot.json
rating: Optional
technical_rating: Important
---

An approved image becomes harder to maintain when every small revision changes something else. [Google’s new Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) aims to make the individual object, layer or text element the unit of an edit.

Google says the model can isolate an object using a tap or prompt, separate a flat image into background, objects and text, and export transparent backgrounds. It also offers color requests using hex codes and improved consistency across successive edits. These are the supplier’s capabilities and examples, with no independent preservation test in the announcement.

The layer feature reveals a useful limit. Google says the model fills areas hidden behind separated objects. Those pixels are newly generated visual proposals. A team changing a product image therefore needs to inspect the reconstructed background as well as the object it intended to move.

For editable text and scene-aware effects, Google describes editable vector output in SVG format through the API or Google Flow. The wider rollout includes the Gemini app and several creative and business products, but features vary by surface. Access to the model in one product does not establish that its layer controls or export options are present there.

A creative pilot can make the preservation claim concrete. Take one approved asset, request a color change, revise its wording and move an object. After each step, compare the output with the accepted original. Check product shape, required wording, layout and the parts of the scene meant to remain unchanged. Include an export into the actual publishing tool.

Count the work needed to discover and repair unwanted changes. A successful demonstration leaves the asset owner able to accept one revision without reopening every earlier decision. That is the practical test for turning a picture generator into an editing workflow.
