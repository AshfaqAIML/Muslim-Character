/**
 * Privacy Policy and Terms of Use — The Muslim Generation.
 *
 * Written from the platform's actual commitments (blueprint §7: minimal
 * data collection, guardian involvement, child-safe design, no
 * unnecessary tracking). Where a capability is not yet live, the text says
 * so honestly instead of describing hypothetical systems.
 */

export interface PolicySection {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface Policy {
  title: string;
  updatedLabel: string;
  intro: readonly string[];
  sections: readonly PolicySection[];
}

export const privacyPolicy: Policy = {
  title: "Privacy Policy",
  updatedLabel: "Principles adopted at platform launch; this page is updated as features go live.",
  intro: [
    "The Muslim Generation is an educational platform that serves children and adults. Privacy is not a compliance exercise for us: the platform is designed to collect as little data as possible, and to treat the data of young learners with particular care.",
  ],
  sections: [
    {
      heading: "Our approach",
      paragraphs: [
        "We collect only what the platform needs to teach: accounts, learning progress and the minimum profile needed to serve each learner. If a feature can work without personal data, it is built that way.",
      ],
    },
    {
      heading: "Information we collect",
      paragraphs: [
        "Today, the public website collects no personal information. When learner accounts open, they will hold:",
      ],
      bullets: [
        "Account basics: your name and email address.",
        "Learning data: enrolments, lesson and reading progress, bookmarks, quiz results and certificates.",
        "Content you knowingly submit, such as contact messages.",
      ],
    },
    {
      heading: "Children's privacy",
      paragraphs: [
        "Young learners use the platform under linked guardian accounts. We do not create public profiles for children, we do not offer open child-to-child communication, and we do not track children beyond their own learning progress. Guardians can review their child's learning data.",
      ],
    },
    {
      heading: "How we use information",
      paragraphs: [
        "Learning data is used to teach: to remember where a student stopped, to mark assessments, to award certificates and to show guardians how children are progressing. We do not sell personal data, and we do not use children's data for advertising.",
      ],
    },
    {
      heading: "Cookies and local storage",
      paragraphs: [
        "The public website stores only your theme preference (light or dark) in your own browser. We do not use advertising or cross-site tracking cookies. If analytics are ever introduced, they will be privacy-preserving and documented here first.",
      ],
    },
    {
      heading: "Security and retention",
      paragraphs: [
        "Credentials are stored hashed, administrative actions follow least-privilege roles, and important operations are audited. Learning data is retained while the account is active; deleted accounts have their personal data removed.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "You may ask to see the personal data we hold about you, ask for corrections, or ask for deletion of your account and its data. Write to us and we will act on the request.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "As features go live — especially learner accounts — this policy will be updated to describe them truthfully before they open. Material changes will be highlighted on this page.",
      ],
    },
  ],
};

export const termsOfUse: Policy = {
  title: "Terms of Use",
  updatedLabel: "Principles adopted at platform launch; this page is updated as features go live.",
  intro: [
    "These terms describe the basic rules for using The Muslim Generation. By using the platform you accept them.",
  ],
  sections: [
    {
      heading: "The platform and its purpose",
      paragraphs: [
        "The Muslim Generation provides Islamic educational content — courses, books, lessons, activities and assessments — for learners from age seven to adulthood. The platform is a place of learning, and conduct on it should reflect that.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: ["When you use the platform, you agree to:"],
      bullets: [
        "Treat other learners, teachers and scholars with respect.",
        "Use the platform for personal and family learning, not for redistributing its content commercially.",
        "Not attempt to disrupt, scrape or gain unauthorised access to the platform.",
      ],
    },
    {
      heading: "Educational content and religious accuracy",
      paragraphs: [
        "All religious content on the platform carries source references and passes scholarly review before publication. Corrections are welcome and are routed through the same review workflow. The platform is educational: for personal rulings and specific religious questions, please consult qualified scholars directly.",
      ],
    },
    {
      heading: "Accounts",
      paragraphs: [
        "Learner accounts — with progress tracking, bookmarks and certificates — are part of the platform's development and will open later. When they do, you are responsible for keeping your credentials safe, and guardians are responsible for the accounts of young learners linked to them.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "The platform's courses, books, lessons and design are the property of The Muslim Generation and its authors. You may use them for personal and family learning. Republishing or commercial use requires written permission.",
      ],
    },
    {
      heading: "Availability",
      paragraphs: [
        "The platform is in active development and is provided as it stands. Features and content grow over time, and entries in preparation are always labelled honestly. We work to keep the service available and correct, and we welcome reports of any problem.",
      ],
    },
    {
      heading: "Changes to these terms",
      paragraphs: [
        "These terms may be updated as the platform develops. Continued use after a change means you accept the updated terms, which will always be available on this page.",
      ],
    },
  ],
};
