# Muslim Character — The Muslim Generation

<p align="center">
  <img src="assets/images/hero-scholar-library-web.jpg" alt="Illustrative Islamic learning space with books, an open book stand, and a mosque garden" width="100%" />
</p>

<p align="center">
  <strong>Knowing Allah · Living Islam · Building the Future</strong><br/>
  A source-conscious Islamic education, tarbiyah, character and family-learning programme for Gen Z, Gen Alpha and the wider Muslim community.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-foundation%20and%20planning-blue" alt="Project status: foundation and planning" />
  <img src="https://img.shields.io/badge/content-Urdu%20%7C%20Arabic%20%7C%20English-0f766e" alt="Languages" />
  <img src="https://img.shields.io/badge/review-human%20scholarly%20review%20required-gold" alt="Human scholarly review required" />
</p>

> **Project status:** This repository establishes the project charter, curriculum architecture, production rules, prompt library and initial visual identity. It does not yet contain completed textbooks. No manuscript is to be described as religiously verified or scholar-approved until the documented review process has been completed by qualified people.

## Why this project exists

Young Muslims need more than isolated facts or instructions. They need a coherent path to understand their Creator, the purpose of life, the Qur'an, the Messenger of Allah ﷺ, the lives of the Sahabah and Ahl al-Bayt, the Islamic scholarly tradition, their own character, their family responsibilities and their place in the world.

**Muslim Character** is planned as a connected library of age-aware books, courses, workbooks, role-model biographies and learning activities. The programme aims to nurture faith, knowledge, sound judgement, excellent character, responsibility, service and hope. It should make space for sincere questions and teach with wisdom, mercy, evidence and intellectual honesty.

## The learning philosophy

The programme is built around a progressive journey:

**Understanding → Reflection → Knowledge → Belief → Character → Practice → Responsibility → Service and leadership**

The goal is not to pressure or shame learners. The goal is to help them understand the wisdom and meaning of Islamic teachings, build a sincere relationship with Allah, learn from the Prophet's example ﷺ, and translate knowledge into ethical action.

## Project at a glance

| Area | Planned approach |
|---|---|
| Main audience | Gen Alpha, Gen Z, young adults, parents and families |
| Learning languages | Accessible Urdu; Arabic for original source texts; simple English support |
| Curriculum model | Five connected schools of learning |
| Core sources | Qur'an, verified Sunnah, recognised tafsir, fiqh, Seerah and scholarship |
| Teaching methods | Explanation, stories, reflection, discussion, case studies, projects and practice |
| Publication formats | Markdown source, editable DOCX and accessible PDF |
| Review | Qualified human scholarly review, educational review, language review and safeguarding review |
| Initial scope | Curriculum foundation and approximately 50 proposed book titles, subject to curriculum review |

## The five schools of learning

1. **Foundations of Islam and Muslim Identity** — purpose, knowing Allah, Islam/Iman/Ihsan, Qur'an, Prophets, Seerah and the Hereafter.
2. **Character, Spirituality and Personal Development** — akhlaq, adab, tazkiyah, worship, self-discipline, sincerity and learning how to learn.
3. **The Muslim Family and Relationships** — daughters, sons, siblings, women, men, marriage, parenting, motherhood, fatherhood and family rights.
4. **Islam and the Modern World** — youth questions, science, reason, digital life, social media, work, relationships and living with others.
5. **Islamic Civilisation, Leadership and the Future** — Muslim history, scholarship, science, justice, service, technology and future responsibility.

The detailed book register is in [`curriculum/catalogue/book-catalogue.md`](curriculum/catalogue/book-catalogue.md).

## Learner pathways

| Pathway | Suggested ages | Main focus |
|---|---:|---|
| Young Explorers | 7–10 | Love of Allah, gratitude, stories, kindness and basic worship |
| Growing Muslims | 11–13 | Belief, identity, worship, adab and relationships |
| Muslim Teens | 14–17 | Questions, reasoning, peer pressure, digital life and responsibility |
| Young Adults | 18–24 | Deeper study, career ethics, marriage, community and leadership |
| Adult & Family Learning | 25+ | Parenting, marriage, family learning and community education |

Age bands are planning guides, not rigid rules. Adapt for developmental readiness, literacy, learning needs and local context. See [`docs/LEARNER_PATHWAYS.md`](docs/LEARNER_PATHWAYS.md).

## The family and parenting series

A major strand of the curriculum is the Muslim family. It will examine the rights and responsibilities of daughters, sons, sisters, brothers, women, men, husbands, wives, mothers and fathers, as well as marriage, parenting and extended family relationships.

These books must be balanced and evidence-based. They must distinguish religious obligations, recommended virtues, mutual rights, madhhab-specific rulings and cultural expectations. They must not normalise abuse, coercion, humiliation, neglect or violations of rights. Women must not be reduced to domestic service or motherhood; men must not be taught that family leadership means domination. Both parents have meaningful responsibilities in a child's upbringing.

See [`family-series/README.md`](family-series/README.md).

## Scholarly integrity and source standards

Religious source accuracy is a release-critical requirement.

- Qur'anic references must include surah and ayah and identify the translation and tafsir used.
- Hadith references must include collection, book/chapter, numbering system or edition where needed, narrator when available, grading and the scholar/source of that grading.
- A narration's presence in a collection must not be treated as a substitute for checking its wording, context and grading.
- Scholarly quotations must be traceable to an identifiable work and edition. Missing page details must not be invented.
- Differences in recognised theology, jurisprudence, interpretation and hadith grading must be recorded fairly.
- The programme may adopt a clearly declared Sunni Hanafi orientation and include South Asian Barelvi scholarship where approved by the project owner and qualified reviewers. It must not present a school-specific position as universal consensus.
- AI-generated content is a draft, not a religious authority. AI review cannot replace qualified human scholarly review.

Read [`docs/SCHOLARLY_FRAMEWORK.md`](docs/SCHOLARLY_FRAMEWORK.md) and [`docs/SOURCE_VERIFICATION_POLICY.md`](docs/SOURCE_VERIFICATION_POLICY.md).

## Repository map

```text
Muslim-Character/
├── README.md
├── CONTRIBUTING.md
├── GOVERNANCE.md
├── CHANGELOG.md
├── docs/                  # Charter, architecture, policy and roadmap
├── curriculum/            # Book catalogue, outcomes and learning pathways
├── books/                 # Future textbook manuscripts, organised by course ID
├── family-series/         # Family and parenting programme architecture
├── role-models/           # Prophets, Sahabah, women and scholars collections
├── references/            # Source policy and central reference register
├── templates/             # Reusable book, chapter, source and audit templates
├── prompts/               # Ten copy-ready project-generation prompts
├── assessments/           # Future question banks, cases and examinations
├── assets/                # Original project images and attribution notes
├── translations/          # Future Urdu, Arabic and English source content
├── publishing/            # Future DOCX/PDF outputs and release checklists
└── project-management/    # Roadmap, milestones, risks and status reporting
```

The folders marked “future” are planned workstreams, not evidence that their content already exists.

## Development sequence

1. Approve the project charter and governance.
2. Approve the curriculum map, book IDs and age pathways.
3. Establish the source register and scholarly review process.
4. Pilot a small set of foundational books.
5. Review and improve the pilot with scholars, educators, language editors and safeguarding reviewers.
6. Produce the remaining books in controlled batches.
7. Create workbooks, lesson plans and assessments.
8. Publish versioned DOCX/PDF editions with an errata and revision process.

The roadmap and release gates are described in [`docs/PROJECT_ROADMAP.md`](docs/PROJECT_ROADMAP.md) and [`docs/PRODUCTION_WORKFLOW.md`](docs/PRODUCTION_WORKFLOW.md).

## Visual assets

- [`hero-scholar-library-web.jpg`](assets/images/hero-scholar-library-web.jpg) — original illustrative project hero image.
- [`project-overview-infographic-web.jpg`](assets/images/project-overview-infographic-web.jpg) — AI-generated visual concept board. Its small embedded text may contain rendering errors; treat it as decorative inspiration only, never as an authoritative curriculum, religious quotation or source.

See [`assets/image-attributions.md`](assets/image-attributions.md).

## How to begin

Start with:

1. [`docs/PROJECT_CHARTER.md`](docs/PROJECT_CHARTER.md)
2. [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
3. [`curriculum/catalogue/book-catalogue.md`](curriculum/catalogue/book-catalogue.md)
4. [`docs/SCHOLARLY_FRAMEWORK.md`](docs/SCHOLARLY_FRAMEWORK.md)
5. [`prompts/README.md`](prompts/README.md)

Contributions must follow [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`GOVERNANCE.md`](GOVERNANCE.md). See [`docs/PUBLISHING_TO_GITHUB.md`](docs/PUBLISHING_TO_GITHUB.md) for secure first-push instructions.

## Important notice

This is an educational planning project, not a fatwa service. Legal, theological and sensitive pastoral issues must be reviewed by appropriately qualified scholars and, where appropriate, local professionals. Always consult qualified people for personal religious rulings, safeguarding concerns and high-stakes family matters.
