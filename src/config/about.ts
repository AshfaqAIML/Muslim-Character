/**
 * About, Mission and Philosophy page content — The Muslim Generation.
 *
 * Editorial copy describing the platform itself. Grounded in the project
 * blueprint (five schools, five pathways, Urdu-first language policy,
 * scholarly verification, guardian involvement). Never invents curriculum
 * details, dates or people.
 */

export const aboutContent = {
  title: "About The Muslim Generation",
  eyebrow: "About the programme",
  lede: "A complete digital educational ecosystem for the Urdu-speaking community — structured, verified and designed for every age.",
  story: [
    "The Muslim Generation is a full learning platform, not a blog or a collection of downloads. It brings schools, courses, books, lessons, activities and assessments into one place, organised so that a child can begin at seven and continue, stage by stage, into adult study.",
    "The programme is written for the global Urdu-speaking community. Urdu is the primary language of learning, Arabic carries the original texts, and English supports where it helps. Every Quran and Hadith quotation carries its source, and qualified scholars review religious content before publication.",
  ],
  offerTitle: "What the platform offers",
  offers: [
    {
      title: "Five schools of learning",
      description:
        "Foundations of faith, character and spirituality, family life, the modern world, and Islamic civilisation and leadership — one complete curriculum.",
    },
    {
      title: "Five age-based pathways",
      description:
        "Young Explorers (7–10), Growing Muslims (11–13), Muslim Teens (14–17), Young Adult Muslims (18–24) and Adult and Family Education.",
    },
    {
      title: "A growing digital library",
      description:
        "Urdu books written for long-form reading, with immersive chapters, vocabulary and activities — built by authors and verified by scholars.",
    },
    {
      title: "Honest, verified content",
      description:
        "Nothing is published to fill a page. Entries in preparation are labelled as planned, and religious texts pass scholarly review first.",
    },
  ],
  governanceTitle: "How content is governed",
  governance: [
    "Authors draft courses, books and lessons in the content management system. Every Quranic verse, Hadith and dua block requires its source reference before review can begin.",
    "Qualified scholars of the Sunni Hanafi tradition, in the South Asian Ahl-e-Sunnat mould, verify religious content. Only after approval does an editor publish. The full workflow — with review records — is part of the platform itself.",
  ],
  statusNote:
    "The platform is in active development. The demonstration course Knowing Allah opens the catalogue; further courses are being authored through the CMS and will appear as clearly labelled planned entries until they are ready.",
  missionLink: { label: "Read our mission", href: "/about/mission" },
  philosophyLink: { label: "Our educational philosophy", href: "/about/philosophy" },
} as const;

export const missionContent = {
  title: "Our Mission",
  eyebrow: "Mission and vision",
  lede: "Why this platform exists, what it is building, and where it is going.",
  visionTitle: "Vision",
  vision:
    "A generation of Muslims grounded in authentic knowledge, strong character and quiet confidence — able to live their faith with understanding in any society they are part of.",
  missionTitle: "Mission",
  missionIntro:
    "The Muslim Generation exists to give the Urdu-speaking community a complete, trustworthy and beautiful home for Islamic education by:",
  missionPoints: [
    "Teaching Islamic knowledge in Urdu — the community's mother tongue — without asking families to trade depth for accessibility.",
    "Organising learning into five schools, so knowledge builds on knowledge instead of arriving in fragments.",
    "Serving every stage of life through five age-based pathways, from age seven to adulthood.",
    "Verifying every religious text before publication through a scholarly review workflow that is part of the platform itself.",
    "Keeping families involved: guardians guide children's learning, and young people study in a safe, closed environment.",
    "Preserving the Arabic sources with correct rendering and clear references, so learners always meet the original text.",
  ],
  goalsTitle: "Long-term goals",
  goals: [
    "Complete course catalogues in all five schools, from foundations to leadership.",
    "A digital library of Urdu books deep enough for years of family study.",
    "Progress tracking, assessments and certificates that make learning visible and motivating.",
    "A platform accessible to the global Urdu-speaking community, on phones as well as desktops.",
    "Scholarly standards that scale: review workflow, source references and audit trails for every published text.",
  ],
} as const;

export const philosophyContent = {
  title: "Educational Philosophy",
  eyebrow: "How we teach",
  lede: "The principles that shape every course, book and lesson on the platform.",
  principles: [
    {
      title: "Knowledge and character are one",
      description:
        "In the Islamic tradition, learning has always been tied to formation. Our lessons treat character as a learning outcome: every course aims to leave the student both better informed and better mannered.",
    },
    {
      title: "Age-appropriate by design",
      description:
        "A seven-year-old and a seventeen-year-old cannot learn the same way. Five pathways keep language, length and depth matched to the learner — the same knowledge, taught honestly at each stage.",
    },
    {
      title: "Urdu first, Arabic at the source, English in support",
      description:
        "Urdu is the medium of learning. Arabic quotations appear exactly as they are, correctly rendered, with translation and reference. English supports navigation and supplementary explanation.",
    },
    {
      title: "No text without a source",
      description:
        "Quranic verses, Hadith and duas are never written from memory or paraphrased. Each carries its reference, and each is verified by qualified scholars before publication.",
    },
    {
      title: "Reflection completes learning",
      description:
        "Every lesson ends by asking the student to think, feel and act — because education that never reaches the heart and the habits has not finished its work.",
    },
    {
      title: "A responsible tradition",
      description:
        "The programme follows the Sunni Hanafi tradition in the South Asian Ahl-e-Sunnat mould, presented with respect and without polemic — teaching the tradition faithfully while preparing students to live it thoughtfully.",
    },
  ],
  orientationNote:
    "The Muslim Generation is an educational platform. For personal rulings and specific religious questions, students are always encouraged to consult qualified scholars directly.",
} as const;
