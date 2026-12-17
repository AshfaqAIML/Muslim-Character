/**
 * Homepage content — The Muslim Generation.
 *
 * Structured data for the nine homepage sections (Prompt 5). Schools,
 * pathways, courses and books are NOT defined here — they come from the
 * database via the catalogue and library services. This file holds only
 * editorial copy that describes the platform itself.
 */

export const heroContent = {
  eyebrow: "A complete Islamic educational platform",
  headline: "Knowledge, faith and character — a complete Islamic education for every age.",
  /** Platform promise in Urdu (mother-tongue of the community we serve). */
  headlineUrdu: "علم، ایمان اور کردار — ایک جامع تعلیمی سفر",
  description:
    "The Muslim Generation offers structured Islamic education through five schools and five age-based pathways — taught in Urdu, rooted in the Arabic sources, and verified by qualified scholars before anything is published.",
  primaryCta: { label: "Explore courses", href: "/courses" },
  secondaryCta: { label: "Discover our schools", href: "/schools" },
  /** Honest status line under the calls to action. */
  statusNote:
    "The first courses are in preparation — the catalogue shows every entry honestly, including what is still to come.",
  /** Caption for the hero visual panel. */
  panelCaption:
    "YE-01 — the programme's first Urdu book for Young Explorers (ages 7–10). All twelve chapters are open as clearly-labelled editorial drafts while scholarly review continues.",
} as const;

export const missionContent = {
  eyebrow: "Why we exist",
  title: "A single, trustworthy home for Islamic learning",
  paragraphs: [
    "Urdu-speaking families around the world want their children to grow up with a deep, correct and beautiful understanding of Islam. Yet the material available to them is scattered: a video here, a PDF there, a workbook in one language and an explanation in another. Serious, structured education in Urdu is hard to find.",
    "The Muslim Generation exists to change that. It brings the whole journey — from a seven-year-old's first book to an adult's advanced study — into one carefully organised platform, with qualified scholars verifying religious content before it reaches learners.",
  ],
  /** Verified platform facts (structure, not marketing invention). */
  facts: [
    {
      value: "5",
      label: "Schools of learning",
      detail: "From the foundations of faith to civilisation and leadership",
    },
    {
      value: "5",
      label: "Age-based pathways",
      detail: "Ages 7–10 through to adults and families",
    },
    {
      value: "36",
      label: "Courses in the catalogue",
      detail: "The approved curriculum — every entry shown honestly, planned first",
    },
    {
      value: "3",
      label: "Working languages",
      detail: "Urdu-first, Arabic for original texts, English support",
    },
  ],
} as const;

export const pathwaysSectionContent = {
  eyebrow: "Learning pathways",
  title: "Five pathways, one journey",
  description:
    "Every pathway is designed for a specific stage of life, so learning is never too simple, never too hard, and always age-appropriate.",
} as const;

export const schoolsSectionContent = {
  eyebrow: "Our schools",
  title: "Five schools of learning",
  description:
    "The programme is organised into five schools, each covering one area of Islamic learning. Together they form a complete education.",
} as const;

export const featuredSectionContent = {
  eyebrow: "Featured learning",
  title: "Begin with Knowing Allah",
  description:
    "The programme starts where every Muslim's education starts: knowing Allah. This demonstration course opens the way for the full catalogue.",
  honestyNote:
    "We only ever show real entries. Courses and books in preparation are clearly labelled — we never publish unfinished content or invent material to fill a page.",
} as const;

/** How students learn — exactly the five elements named in the blueprint. */
export const experienceSectionContent = {
  eyebrow: "The learning experience",
  title: "How students learn",
  description:
    "Learning on the platform is designed as a rhythm, not a feed: read, learn, practise, assess, reflect — then begin again, a little further along.",
  /** `key` maps to an icon in the section component. */
  steps: [
    {
      key: "read",
      title: "Read",
      description:
        "Beautiful Urdu books, designed for long, comfortable reading — with Arabic originals and English support.",
    },
    {
      key: "learn",
      title: "Learn",
      description:
        "Structured lessons carry each chapter forward in small, clear steps.",
    },
    {
      key: "practise",
      title: "Practise",
      description:
        "Activities turn every lesson into something the student does, not only reads.",
    },
    {
      key: "assess",
      title: "Assess",
      description:
        "Quizzes and assessments check understanding honestly and show what to revisit.",
    },
    {
      key: "reflect",
      title: "Reflect",
      description:
        "Reflection prompts connect each lesson to daily life, character and worship.",
    },
  ],
} as const;

export const philosophySectionContent = {
  eyebrow: "Educational philosophy",
  title: "The principles behind everything we publish",
  description:
    "These principles decide how every course, book and lesson on the platform is written and reviewed.",
  values: [
    {
      title: "Verified knowledge",
      description:
        "Every Quran and Hadith quotation carries its source reference, and qualified scholars review religious content before it is published.",
    },
    {
      title: "Knowledge with character",
      description:
        "Learning is measured not only by what students know, but by who they are becoming. Character is a learning outcome, not a side effect.",
    },
    {
      title: "Urdu as a language of learning",
      description:
        "The community's mother tongue is treated as a serious language of education — not a decoration, but the medium of study.",
    },
    {
      title: "Arabic at the source",
      description:
        "Original Arabic texts are preserved and correctly rendered; translations serve the original, never replace it.",
    },
    {
      title: "Progression by design",
      description:
        "Five age-based pathways keep learning appropriate at every stage, from age seven to adulthood.",
    },
    {
      title: "Families at the centre",
      description:
        "Guardians can see and guide children's learning. Young pathways are designed for guided, safe study.",
    },
  ],
} as const;

export const finalCtaContent = {
  title: "The catalogue is growing. Begin the journey.",
  description:
    "Explore the schools, meet the pathways, and see the demonstration course that opens the programme — every entry labelled honestly, so you always know what is ready today and what is coming tomorrow.",
  primaryCta: { label: "Explore the learning catalogue", href: "/courses" },
  secondaryCta: { label: "Read our mission", href: "/about/mission" },
} as const;
