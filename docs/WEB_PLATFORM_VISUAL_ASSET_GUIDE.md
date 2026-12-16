# Web Platform Visual Asset Guide

**Status:** Visual placement specification for the website.  
**Purpose:** Ensure that the imagery and interface references presented while planning this platform are carried into the design implementation in the correct places.

## 1. Existing repository assets

These files already exist in the repository. Do not create duplicate copies.

| Asset | Existing path | Intended use | Usage rule |
|---|---|---|---|
| Scholar-library hero artwork | `assets/images/hero-scholar-library-web.jpg` | Primary homepage hero / brand visual | Use as the homepage visual if its composition fits the approved layout. Preserve the existing attribution record. |
| Project overview infographic | `assets/images/project-overview-infographic-web.jpg` | Internal mood board and planning reference | Do not use as a live information graphic. Its embedded small text may be inaccurate or distorted. |

See `assets/image-attributions.md`. These are project concept artworks, not religious sources.

## 2. Visual references shown during website planning

The planning conversation displayed visual references for the following experiences. Treat them as design references for placement and art direction:

| Reference area | Website destination | Intended use |
|---|---|---|
| Premium Islamic learning homepage / scholar-library environment | Home page | Main hero visual and supporting institutional imagery |
| Modern education course catalogue | `/courses` | Course discovery layout, course thumbnails and editorial imagery |
| Digital library and Arabic/Urdu reading environment | `/library` and book reader | Book cover presentation and reader design direction |
| Student learning dashboard | `/learn/dashboard` | Dashboard visual language; implement as real UI, not a static screenshot |
| Content-management / administration dashboard | `/admin` | CMS and administration visual language; implement as real UI, not a static screenshot |
| School and pathway imagery | `/schools` and `/pathways` | Distinct visual identity for each school and learner pathway |

**Important availability note:** The image previews displayed in the chat are not present as original image files in this repository, and the conversation preview does not provide the coding workspace with a committed image file or stable source URL. Therefore, the exact preview images have not been copied into the repository. Do not claim that they have been added. To reproduce those exact images, the original image files must be supplied to the project workspace or repository.

## 3. Page-by-page image placement

### Home page
- Use `/images/hero-scholar-library-web.jpg` as the primary hero candidate, after verifying that the app serves the repository asset from that public path.
- Supporting sections may use carefully selected original imagery for the five schools and learner pathways.
- Keep the hero text as live HTML, not text baked into an image.

### Schools directory and school pages
Plan one distinct approved visual for each school:
- School A — Foundations of Islam and Muslim Identity.
- School B — Character, Spirituality and Personal Development.
- School C — The Muslim Family and Relationships.
- School D — Islam and the Modern World.
- School E — Islamic Civilisation, Leadership and the Future.

Do not use the same generic mosque or book image for every school. Each image should express the school's educational subject without making unsupported religious or historical claims.

### Learning pathways
Use a coherent family of age-appropriate illustrations or images for:
- Young Explorers.
- Growing Muslims.
- Muslim Teens.
- Young Adults.
- Adult and Family Learning.

Avoid stereotyped depictions. Where people are shown, use inclusive, dignified and age-appropriate artwork. Do not imply that a learner must fit one appearance or family structure.

### Course catalogue
Course cards should prefer actual, approved book covers or course-specific artwork. Do not display unrelated stock photography or use a screenshot of another website as a course thumbnail.

### Digital library
Use the actual cover of each book. The library listing, book detail page and related-course views should reuse the same canonical cover asset.

### Reader
The Arabic/Urdu reading experience must be rendered as real text and accessible interface components. Do not use a screenshot of Arabic or Urdu text as the reading content. Preserve text selection, screen-reader access, RTL direction and responsive typography.

### Student dashboard
Build the dashboard as a functional interface with real learner-specific data. Design references may guide spacing, cards and progress visualisation, but do not use a dashboard screenshot as the actual application.

### CMS and administration
Build forms, editors, tables, review states and navigation as live components. Do not place a static admin-dashboard picture behind fake controls.

## 4. Asset naming and organisation

Use descriptive filenames and keep visual assets organised:

```text
assets/
├── image-attributions.md
└── images/
    ├── hero-scholar-library-web.jpg
    ├── project-overview-infographic-web.jpg
    ├── schools/
    ├── pathways/
    ├── courses/
    ├── books/
    └── learning-resources/
```

When adding new image files:
- Prefer WebP or AVIF for production delivery, retaining an editable/original source when appropriate.
- Use responsive sizes and avoid shipping oversized originals to mobile devices.
- Record origin, creator, licence/usage permission and intended placement in `assets/image-attributions.md`.
- Provide meaningful alt text for informative images and empty alt text for purely decorative images.
- Do not place important text, Quranic verses, Hadith or detailed curriculum information inside an image.
- Do not use unlicensed copyrighted website screenshots or stock images.
- Do not invent attribution or claim that an image is original if its provenance is unknown.

## 5. Visual implementation acceptance criteria

- The homepage uses the existing hero artwork where appropriate.
- The infographic stays an internal mood-board reference unless its text is recreated as accessible HTML.
- Every school and pathway has an intentional visual treatment; missing files are reported, not silently replaced with random images.
- Book imagery comes from the relevant book record.
- Reader, dashboard and CMS experiences are real responsive UI, not screenshots.
- Every image has an appropriate responsive treatment, loading behaviour and accessible alternative.
- Image sources and permissions are recorded.
- Exact chat-preview images are only marked as incorporated after their source files are committed to the repository.
