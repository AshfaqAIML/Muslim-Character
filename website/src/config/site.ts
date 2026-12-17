/**
 * Central site configuration for The Muslim Generation.
 *
 * Brand strings, educational structure constants and navigation must come
 * from here (or the database once the CMS is live) — never hardcoded into
 * individual page components.
 */

export const siteConfig = {
  name: "The Muslim Generation",
  shortName: "TMG",
  tagline:
    "A complete digital home for Islamic knowledge, character, learning and leadership.",
  description:
    "A premium Islamic educational platform offering structured learning through five schools, age-based pathways, Urdu-first books and a growing digital library.",

  /** Educational structure constants (source: project blueprint). */
  schools: [
    { code: "A", name: "Foundations of Islam and Muslim Identity" },
    { code: "B", name: "Character, Spirituality and Personal Development" },
    { code: "C", name: "Muslim Family and Relationships" },
    { code: "D", name: "Islam and the Modern World" },
    { code: "E", name: "Islamic Civilisation, Leadership and the Future" },
  ] as const,

  pathways: [
    { slug: "young-explorers", name: "Young Explorers", ages: "7–10" },
    { slug: "growing-muslims", name: "Growing Muslims", ages: "11–13" },
    { slug: "muslim-teens", name: "Muslim Teens", ages: "14–17" },
    { slug: "young-adult-muslims", name: "Young Adult Muslims", ages: "18–24" },
    { slug: "adult-and-family", name: "Adult and Family Education", ages: null },
  ] as const,

  /** Initial demonstration course (source: project blueprint). */
  demonstrationCourse: {
    code: "A01",
    name: "Knowing Allah",
    book: { code: "YE-01", titleUr: "میرا پہلا سفر: اللہ تعالیٰ کی معرفت" },
    pathway: "Young Explorers",
    targetAge: "7–10",
    primaryLanguage: "Urdu",
    supportingLanguage: "Arabic, with Urdu translations",
  },

  /** Language policy: Urdu is primary, Arabic for original texts, English supplementary. */
  languages: {
    primary: "ur",
    originalTexts: "ar",
    supplementary: "en",
  },

  /**
   * Contact channels.
   *
   * Deployment configuration: the email address is derived from the platform
   * domain and must be confirmed per environment before launch.
   */
  contact: {
    email: "info@themuslimgeneration.org",
    responseNote:
      "We read every message and reply as soon as we can, usually within a few days.",
    /** Topics the contact channel accepts (shown on /contact and in the footer). */
    topics: [
      {
        title: "General enquiries",
        description:
          "Questions about the programme, the schools, the pathways or working with us.",
      },
      {
        title: "Feedback on the platform",
        description:
          "Reports of technical problems, translation issues or suggestions for improvement.",
      },
      {
        title: "Religious content corrections",
        description:
          "Concerns about any Quran or Hadith quotation. Every report is routed to the scholarly review workflow before a change is published.",
      },
    ],
  },

  /** Primary navigation for the public website (order matters). */
  navigation: {
    primary: [
      { label: "About", href: "/about" },
      { label: "Schools", href: "/schools" },
      { label: "Pathways", href: "/pathways" },
      { label: "Courses", href: "/courses" },
      { label: "Library", href: "/library" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ] as ReadonlyArray<{ label: string; href: string }>,
    /** Header call to action. */
    cta: { label: "Start learning", href: "/courses" },
  },
} as const;

export type SiteConfig = typeof siteConfig;
