/**
 * Frequently Asked Questions — The Muslim Generation.
 *
 * Platform facts only, grounded in the project blueprint. No invented
 * policies (pricing, dates) — where a feature is not yet live, the answer
 * says so honestly.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqContent = {
  title: "Frequently Asked Questions",
  eyebrow: "Questions and answers",
  lede: "What the platform is, whom it serves, and how its content is kept trustworthy.",
  items: [
    {
      question: "What is The Muslim Generation?",
      answer:
        "A complete Islamic educational platform: five schools of learning, five age-based pathways, a growing digital library of Urdu books, lessons, activities and assessments — all in one place, and all verified by qualified scholars before publication.",
    },
    {
      question: "Who is it for?",
      answer:
        "Urdu-speaking learners and families worldwide. Pathways run from Young Explorers (ages 7–10) through Growing Muslims (11–13), Muslim Teens (14–17) and Young Adult Muslims (18–24) to Adult and Family Education.",
    },
    {
      question: "What can I learn here?",
      answer:
        "The programme is organised into five schools: Foundations of Islam and Muslim Identity; Character, Spirituality and Personal Development; Muslim Family and Relationships; Islam and the Modern World; and Islamic Civilisation, Leadership and the Future.",
    },
    {
      question: "Which languages does the platform use?",
      answer:
        "Urdu is the primary language of learning. Arabic carries the original texts — Quran, Hadith and duas — rendered correctly with translations and references. English provides supplementary support.",
    },
    {
      question: "How is religious content verified?",
      answer:
        "Every Quranic verse, Hadith and dua must carry its source reference. Religious content is then reviewed by qualified scholars of the Sunni Hanafi tradition before it can be published. Nothing religious is published without this review.",
    },
    {
      question: "Why do some courses and books show as “Planned”?",
      answer:
        "Honesty is a design principle here. We never publish unfinished material or invent content to fill a page — entries in preparation are shown as clearly labelled planned entries until they are complete and reviewed.",
    },
    {
      question: "Do I need an account?",
      answer:
        "Not to read. Browsing the catalogue and reading published content is open to everyone. Learner accounts — with progress tracking, bookmarks and certificates — are part of the platform's development and will open later.",
    },
    {
      question: "How are children kept safe on the platform?",
      answer:
        "Young pathways are designed for guided learning with guardians involved, children's data collection is kept to a minimum, and there is no open child-to-child communication. Privacy and safety rules follow child-protective principles throughout.",
    },
    {
      question: "How do I start learning?",
      answer:
        "Explore the learning catalogue or meet the five schools to see how the programme is organised. The demonstration course Knowing Allah opens the catalogue for Young Explorers.",
    },
  ] satisfies FaqItem[],
  moreHelp: {
    question: "Still have a question?",
    answer: "Write to us — see the contact page for the topics we can help with.",
    href: "/contact",
    linkLabel: "Go to contact",
  },
} as const;
