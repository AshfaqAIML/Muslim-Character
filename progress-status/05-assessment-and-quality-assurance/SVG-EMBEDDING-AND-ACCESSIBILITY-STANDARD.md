# SVG Visual Assets — Repository Standard

**Applies to:** Parent courses A01–E04 and their learner-facing chapter manuscripts.  
**Effective:** 24 December 2026  
**Status:** Repository production standard; individual assets remain working drafts until reviewed.

## Storage and presentation

1. Keep each SVG as a separate source file in the course's established `assets/`, `visuals/`, or chapter package folder. Do not paste SVG XML source into a Markdown chapter.
2. Embed the visual in the relevant learner-facing Markdown manuscript with a relative Markdown image link. A link in a course README or package README is useful for navigation but does not replace an in-chapter embed.
3. Preserve the repository's existing folder convention. Do not move or duplicate an SVG merely to make the path look uniform.
4. Place a visual near the passage, activity, or explanation it supports where practical. If the manuscript structure makes that unsafe to do automatically, use a clearly labelled visual-learning-aids section near the end of the chapter.
5. Use a descriptive alt text and a short caption for every embedded visual. Alt text should explain the learning purpose, not merely repeat the filename.
6. Use relative paths. Avoid machine-specific paths and raw GitHub URLs in learner manuscripts.

## Accessibility and technical checks

- SVG source should be valid XML, include a usable `viewBox`, and have a sensible intrinsic size.
- Add an SVG `<title>` and `<desc>` where practical; expose the graphic as an image and keep text readable when scaled.
- Use sufficient contrast, legible type, simple grouping, and no colour-only distinctions.
- For Urdu or Arabic labels, check right-to-left ordering, shaping, and font fallback in an actual browser/rendering context.
- Provide equivalent explanation in surrounding prose; do not make the SVG the only carrier of essential teaching information.
- Check every relative link from the Markdown file's own directory. Confirm the file exists and renders on GitHub or in the intended reader.
- Review factual names, locations, chronology, diagrams, maps, and numerical relationships against the source register. A syntactically valid SVG is not automatically historically or scientifically accurate.

## Religious and editorial safeguards

- Do not depict Allah, Prophets, angels, or unseen realities. Use non-depictive diagrams and text-based explanatory layouts where needed.
- Do not turn a visual into a source of legal rulings, historical certainty, or scholarly approval.
- Keep unverified information and unresolved attributions clearly identified in the chapter's source and pending-work records.
- A visual remains a working asset until the relevant subject specialist, educator, language editor, accessibility reviewer, and publication reviewer have completed their checks.

## Authoring checklist

- [ ] The SVG is stored separately in the established course asset folder.
- [ ] The learner chapter embeds it with a working relative Markdown image link.
- [ ] Alt text and caption communicate its purpose.
- [ ] The SVG opens and renders at useful size.
- [ ] Labels, layout, contrast, and RTL text have been checked.
- [ ] Factual content and attribution have been reviewed.
- [ ] The visual is listed in the relevant asset register or chapter README.
- [ ] Review status is recorded accurately; asset existence is not described as approval.
