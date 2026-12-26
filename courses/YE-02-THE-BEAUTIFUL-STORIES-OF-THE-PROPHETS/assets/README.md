# YE-02 — Visual Assets

Original non-depictive SVG learning aids for *The Beautiful Stories of the Prophets*.

- Chapter 01 — [Narrative sequence](./CHAPTER-01-ADAM-STORY-SEQUENCE.svg)
- Chapter 01 — [Qur'an, tafsir and paraphrase layers](./CHAPTER-01-QURAN-EVIDENCE-LAYERS.svg)

No Prophet, angel, Allah or unseen being is depicted. Final rendering, Urdu/RTL, contrast, reading-order, alt-text and accessibility inspection remain pending.


## Markdown embedding and website import

When a chapter uses one of these diagrams, embed it in the learner-facing Markdown with standard image syntax and descriptive alt text. For a Markdown file stored in `chapters/`, use a relative path such as:

```md
![Descriptive accessible alternative text](../assets/CHAPTER-XX-DIAGRAM.svg)
```

This relative path is resolved by GitHub from the Markdown file's directory. A Vercel website importer must also resolve the image URL relative to the source Markdown file's repository path (not merely the current browser route), copy or publish the SVG asset at a matching URL, and preserve SVG image support. Keep these diagrams as image assets; do not inline raw SVG markup into lesson prose. Test the rendered page after import because GitHub rendering does not prove the website renderer has configured the same asset resolution.
