# Web Platform Visual Asset Guide

**Status:** Visual asset placement specification.  
**Purpose:** Make sure the visual references from the project-planning conversation are used in the corresponding website sections.

## 1. Confirmed image assets

The two original visual artworks were found in the user's Library. The repository already contains optimized JPG versions of the same two project visuals. To make their use obvious to the coding agent, stable reference paths have been added:

| Reference image | Canonical project asset | Use |
|---|---|---|
| Sunlit Islamic Scholars' Library | `progress-status/06-publishing-and-production/assets/images/reference-previews/homepage-hero.jpg` | Homepage hero, about/mission visual and selected section banners |
| Muslim-Character project overview | `progress-status/06-publishing-and-production/assets/images/reference-previews/project-overview.jpg` | Internal design reference for curriculum structure and platform architecture |

The canonical reference paths reuse existing repository image blobs; they do not create another, differently compressed copy. The original PNG files remain available in the user's Library. The website-ready JPG assets are also retained at `progress-status/06-publishing-and-production/assets/images/hero-scholar-library-web.jpg` and `progress-status/06-publishing-and-production/assets/images/project-overview-infographic-web.jpg`.

## 2. Page-by-page visual placement

### Homepage
Use the Sunlit Islamic Scholars' Library image as the main hero artwork. Keep heading, buttons and supporting text as live accessible page content, not baked into the image. Use a responsive crop that preserves the Qur'an stand, library and illuminated arch.

### About, mission and learning philosophy
Use the same visual language and, where suitable, the hero image as a supporting banner. Do not repeat it in every section; introduce distinct artwork only when the content warrants it.

### Five schools
Prepare distinct, subject-appropriate imagery for:
- School A — Foundations of Islam and Muslim Identity.
- School B — Character, Spirituality and Personal Development.
- School C — The Muslim Family and Relationships.
- School D — Islam and the Modern World.
- School E — Islamic Civilisation, Leadership and the Future.

Do not use one generic mosque image for every school. Use original, licensed or project-generated images with accurate alt text.

### Learner pathways
Prepare a consistent visual family for Young Explorers, Growing Muslims, Muslim Teens, Young Adults, and Adult and Family Learning. Keep depictions dignified, age-appropriate and inclusive.

### Course catalogue and course details
Use actual approved course artwork or book covers. Do not use unrelated stock photos or screenshots of other websites as thumbnails.

### Digital library
Display the real cover associated with each book record. Reuse the same cover on the library card, book detail page and related-course section.

### Arabic/Urdu reader
Render Arabic and Urdu passages as real selectable, accessible text with correct RTL direction, Arabic shaping and mixed-direction handling. Never use a screenshot as the text itself.

### Learner dashboard and CMS
Build functional, responsive interfaces with live data and accessible controls. Reference screenshots may guide visual design, but must never replace actual dashboard or CMS components.

## 3. Project overview infographic

The project overview image is an internal mood-board/reference only. It contains small text that may be distorted or out of date. Do not present it as the authoritative live curriculum, a final sitemap, or a substitute for accessible HTML. Rebuild any approved information from current curriculum documents and structured data.

## 4. Asset conventions

Keep image files in descriptive folders:
```text
progress-status/06-publishing-and-production/assets/images/
  reference-previews/
    homepage-hero.jpg
    project-overview.jpg
  schools/
  pathways/
  courses/
  books/
  learning-resources/
```

For every new image, record creator/source, licence or usage permission, intended placement and alt text in `progress-status/06-publishing-and-production/assets/image-attributions.md`. Do not invent attribution. Prefer modern responsive formats for future additions while retaining source originals when appropriate.

## 5. Implementation acceptance criteria

- The homepage uses the confirmed hero artwork.
- The project overview image remains a planning reference unless its content is independently verified and rebuilt accessibly.
- School and pathway pages receive distinct intentional visuals, not random placeholders.
- Course and book cards use their own approved cover/artwork.
- Reader text is real text, not screenshots.
- Dashboard and CMS are real working UI.
- Images have responsive sizing, appropriate crop, loading behaviour and accessible alternatives.
- Missing image assets are reported clearly; do not silently substitute unrelated images.

## 6. Availability and provenance note

The two planning artworks are present in the user's Library and their corresponding optimized JPG assets are already in this repository. The new `reference-previews` paths point to those existing Git blobs. This documentation and path mapping do not claim that the full set of every screenshot or design mockup shown in the chat has been exported; only the two identified project artworks are mapped here.
