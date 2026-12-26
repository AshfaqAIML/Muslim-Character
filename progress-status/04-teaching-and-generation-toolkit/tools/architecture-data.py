"""Architecture structural data — volume allocations, course parts, pathway editions.

Every value here is either (a) taken verbatim from the authoritative planning
documents (progress-status/02-books-and-learning-content/books/README.md §2 and
§3, and the Master Curriculum Catalogue v1.0), or (b) a clearly-labelled NEW
EDITORIAL PROPOSAL (chapter-to-volume allocation, parts/units grouping) that
requires curriculum-owner approval before manuscript commissioning.

Volume themes for multi-volume courses are quoted from the Books & Manuscript
Catalogue §2 "Multi-volume breakdown explicitly named in the Master Curriculum
Catalogue". Chapter-to-volume allocation and parts/units are proposals.
"""

# ---------------------------------------------------------------------------
# Volume architecture per course.
#   volumes[course] = [ (volume_roman, theme, [chapter numbers]) ]
# Themes for multi-volume courses come from the Books & Manuscript Catalogue §2.
# Chapter allocation is a PROPOSED editorial split (decision D-03).
# Single-volume courses list all chapters in Volume I.
# A02 is excluded: its manuscript workspace already exists and is reconciled
# separately (the catalogue's 12 chapters = the existing 12 manuscripts).
# ---------------------------------------------------------------------------
VOLUMES: dict[str, list[tuple[str, str, list[int]]]] = {
    "A01": [("I", "Complete single-volume core textbook", list(range(1, 11)))],
    "A03": [("I", "Complete single-volume core textbook", list(range(1, 13)))],
    "A04": [("I", "Complete single-volume core textbook", list(range(1, 14)))],
    "A05": [
        ("I", "Foundational Surahs and Qur'anic worldview", [1, 2, 3, 4]),
        ("II", "Prophets, communities, ethics and society", [5, 6, 7, 8]),
        ("III", "Thematic Tafsir and contemporary application", [9, 10, 11, 12, 13]),
    ],
    "A06": [
        ("I", "Introduction to Hadith and Sunnah", [1, 2, 3, 4, 5, 6]),
        ("II", "Hadith methodology, authentication and research", [7, 8, 9, 10, 11, 12, 13, 14]),
    ],
    "A07": [
        ("I", "Before Revelation to Hijrah", [1, 2, 3, 4, 5, 6, 7, 8, 9]),
        ("II", "Madinah, Leadership and the Prophetic Mission", [10, 11, 12, 13, 14]),
        ("III", "Shama'il, Character and Prophetic Guidance", [15, 16]),
    ],
    "A08": [
        ("I", "Taharah and Salah", [1, 2, 3, 4, 5, 6, 7, 8]),
        ("II", "Fasting, Zakat and Hajj", [9, 10, 11]),
        ("III", "Everyday Fiqh and applied questions", [12, 13, 14, 15]),
    ],
    "B01": [("I", "Complete single-volume core textbook", list(range(1, 15)))],
    "B02": [("I", "Complete single-volume core textbook", list(range(1, 14)))],
    "B03": [("I", "Complete single-volume core textbook", list(range(1, 15)))],
    "B04": [("I", "Complete single-volume core textbook", list(range(1, 13)))],
    "B05": [("I", "Complete single-volume core textbook", list(range(1, 13)))],
    "B06": [("I", "Complete single-volume core textbook", list(range(1, 13)))],
    "C01": [("I", "Complete single-volume core textbook", list(range(1, 13)))],
    "C02": [("I", "Complete single-volume core textbook", list(range(1, 14)))],
    "C03": [
        ("I", "Pregnancy, Infancy and Early Childhood", [1, 2, 3, 4, 5, 6]),
        ("II", "Childhood, Education and Moral Development", [7, 8, 9, 10, 11, 12]),
        ("III", "Adolescence, Independence and Responsible Adulthood", [13, 14, 15, 16, 17]),
    ],
    "C04": [("I", "Complete single-volume core textbook", list(range(1, 13)))],
    "C05": [("I", "Complete single-volume core textbook", list(range(1, 13)))],
    "C06": [
        ("I", "Women's Foundations, Rights and Religious Education", [1, 2, 3, 4, 5, 6, 7, 8]),
        ("II", "Women Scholars, Intellectual Heritage and Contemporary Contribution", [9, 10, 11, 12, 13, 14]),
    ],
    "C07": [("I", "Complete single-volume core textbook", list(range(1, 14)))],
    "D01": [("I", "Complete single-volume core textbook", list(range(1, 13)))],
    "D02": [
        ("I", "Islamic Knowledge and the History of Science", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
        ("II", "Scientific Method, Modern Discoveries and Contemporary Questions", [12, 13, 14, 15]),
    ],
    "D03": [
        ("I", "Introduction to Reasoning, Logic and Islamic Philosophy", [1, 2, 3, 4, 5, 6, 7, 8, 9]),
        ("II", "Classical Debates and Contemporary Philosophical Questions", [10, 11, 12, 13, 14, 15, 16, 17]),
    ],
    "D04": [
        ("I", "Questions About Allah, Revelation and Prophethood", [1, 2, 3, 4, 5, 6, 7, 8, 9]),
        ("II", "Modern Philosophies, Ideologies and Religious Discussion", [10, 11, 12, 13, 14, 15, 16]),
    ],
    "D05": [("I", "Complete single-volume core textbook", list(range(1, 16)))],
    "D06": [("I", "Complete single-volume core textbook", list(range(1, 16)))],
    "D07": [("I", "Complete single-volume core textbook", list(range(1, 15)))],
    "D08": [("I", "Complete single-volume core textbook", list(range(1, 15)))],
    "E01": [
        ("I", "The Prophetic Community", [1, 2, 3, 4, 5, 6, 7]),
        ("II", "The Rashidun Caliphate and Early Institutions", [8, 9, 10, 11, 12, 13, 14]),
    ],
    "E02": [
        ("I", "Umayyads and Abbasids", [1, 2, 3]),
        ("II", "Regional Muslim Civilisations", [4, 5, 6, 7, 8, 9]),
        ("III", "Ottoman, Safavid and Mughal Developments", [10, 11, 12, 13, 14, 15]),
    ],
    "E03": [
        ("I", "Early Muslim History and the Sultanate/Mughal Periods", [1, 2, 3, 4]),
        ("II", "Scholarship, Colonial Transformation and Modern South Asia", [5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
    ],
    "E04": [
        ("I", "Science, Mathematics and Medicine", [1, 2, 3, 4, 5, 6, 7]),
        ("II", "Engineering, Technology and Institutions", [8, 9, 10, 11, 12]),
        ("III", "Arts, Architecture, Literature and Global Knowledge Exchange", [13, 14, 15, 16, 17, 18]),
    ],
    "E05": [
        ("I", "Classical Sunni Scholars and Schools", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
        ("II", "Women Scholars and Islamic Educational Heritage", [11, 12, 13]),
        ("III", "South Asian Scholars, Spiritual Traditions and Modern Scholarship", [14, 15, 16, 17, 18, 19]),
    ],
    "E06": [("I", "Complete single-volume core textbook", list(range(1, 17)))],
    "E07": [("I", "Complete single-volume core textbook", list(range(1, 17)))],
}

# ---------------------------------------------------------------------------
# Proposed parts/units per course (NEW editorial proposal — decision D-04).
#   PARTS[course] = [(part number, part title, purpose, [chapter numbers])]
# For multi-volume courses the parts mirror the volume themes.
# ---------------------------------------------------------------------------
PARTS: dict[str, list[tuple[int, str, str, list[int]]]] = {
    "A01": [
        (1, "Meeting Our Creator", "Establish who Allah is and how He makes Himself known.", [1, 2]),
        (2, "Tawheed, Names and Attributes", "Build the core understanding of Allah's Oneness and His beautiful Names and Attributes.", [3, 4, 5]),
        (3, "Signs, Purpose and Response", "Connect creation and human purpose to gratitude, trust and awareness of Allah.", [6, 7, 8, 9, 10]),
    ],
    "A03": [
        (1, "The Three Dimensions of Religion", "Introduce Islam, Iman and Ihsan as one complete way of life.", [1, 2, 3, 4, 5]),
        (2, "Shariah and Fiqh", "Explain divine guidance, human understanding and the madhhab system.", [6, 7, 8, 9, 10]),
        (3, "Living the Religion", "Show how worship, ethics and social responsibility unite in daily Muslim life.", [11, 12]),
    ],
    "A04": [
        (1, "Understanding Revelation", "Establish what the Qur'an is and how it was revealed and preserved.", [1, 2, 3, 4]),
        (2, "Structure and Recitation", "Introduce the Qur'an's arrangement, recitation and Tajwid.", [5, 6, 7]),
        (3, "Sciences and Daily Relationship", "Open the Qur'anic sciences and build a living reading practice.", [8, 9, 10, 11, 12, 13]),
    ],
    "A05": [
        (1, "Foundational Surahs and Qur'anic worldview", "Learn how to approach Tafsir and study the foundational Surahs.", [1, 2, 3, 4]),
        (2, "Prophets, communities, ethics and society", "Study extended Surahs carrying social and family guidance.", [5, 6, 7, 8]),
        (3, "Thematic Tafsir and contemporary application", "Draw Qur'anic themes together and apply them to contemporary life.", [9, 10, 11, 12, 13]),
    ],
    "A06": [
        (1, "Introduction to Hadith and Sunnah", "Establish the Sunnah's authority, its relationship with the Qur'an and its early preservation.", [1, 2, 3, 4, 5, 6]),
        (2, "Hadith methodology, authentication and research", "Master the tools of authentication, the major collections and responsible application.", [7, 8, 9, 10, 11, 12, 13, 14]),
    ],
    "A07": [
        (1, "Before Revelation to Hijrah", "Follow the Prophet's ﷺ life from pre-Islamic Arabia to the migration to Madinah.", [1, 2, 3, 4, 5, 6, 7, 8, 9]),
        (2, "Madinah, Leadership and the Prophetic Mission", "Study the Madinan community, its challenges, victories and completion of the mission.", [10, 11, 12, 13, 14]),
        (3, "Shama'il, Character and Prophetic Guidance", "Draw the Prophetic character into lessons for personal life.", [15, 16]),
    ],
    "A08": [
        (1, "Taharah and Salah", "Foundations of Hanafi fiqh and the rules of purity and prayer.", [1, 2, 3, 4, 5, 6, 7, 8]),
        (2, "Fasting, Zakat and Hajj", "The remaining pillars of worship in Hanafi practice.", [9, 10, 11]),
        (3, "Everyday Fiqh and applied questions", "Halal and haram, adab of cleanliness, recognised differences and finding answers.", [12, 13, 14, 15]),
    ],
    "B01": [
        (1, "The Science of Character", "Establish Akhlaq as an Islamic discipline and its Qur'anic and Prophetic foundation.", [1, 2, 3, 4]),
        (2, "Core Virtues", "Study truthfulness, trustworthiness, humility, patience, mercy and justice.", [5, 6, 7, 8, 9, 10]),
        (3, "Character in Daily Life", "Apply character to speech, anger, wealth, repentance and lifelong habit-building.", [11, 12, 13, 14]),
    ],
    "B02": [
        (1, "Understanding Adab", "Define Adab and its place in Islamic learning and civilisation.", [1, 2, 3]),
        (2, "Adab With Allah, the Qur'an and Knowledge", "Order the learner's conduct toward revelation, worship and study.", [4, 5, 6]),
        (3, "Adab With People and Places", "Practise Islamic manners in family, social, digital and public settings.", [7, 8, 9, 10, 11, 12, 13]),
    ],
    "B03": [
        (1, "The Heart and Its Purification", "Introduce Tazkiyah, the soul's states and the journey to Allah.", [1, 2, 3, 4]),
        (2, "Diseases of the Heart and Their Cures", "Identify pride, envy, anger, greed, attachment and heedlessness with their remedies.", [5, 6, 7, 8, 9]),
        (3, "The Purified Life", "Build sincerity, gratitude, presence and a sustainable spiritual routine.", [10, 11, 12, 13, 14]),
    ],
    "B04": [
        (1, "The Meaning of Worship", "Deepen the purpose and inner life of the five daily prayers.", [1, 2, 3, 4]),
        (2, "The Wider Landscape of Devotion", "Extend devotion through Sunnah prayers, Fridays, Eid, du'a, dhikr and the night prayer.", [5, 6, 7, 8, 9]),
        (3, "A Living Relationship With Allah", "Grasp worship's goals: khushu', consistency, and connection through life's stages.", [10, 11, 12]),
    ],
    "B05": [
        (1, "Identity Foundations", "Anchor identity in fitrah, purpose and belonging to the Ummah.", [1, 2, 3]),
        (2, "Youth and Its Challenges", "Face peer pressure, identity confusion and modern influences with confidence.", [4, 5, 6]),
        (3, "Growing Into Responsible Adulthood", "Take on worship, knowledge, character and lifelong purpose.", [7, 8, 9, 10, 11, 12]),
    ],
    "B06": [
        (1, "Understanding the Self", "Introduce emotional intelligence and the Islamic view of the self.", [1, 2, 3]),
        (2, "Emotions in Balance", "Manage anger, anxiety, sadness and stress with prophetic and practical tools.", [4, 5, 6, 7]),
        (3, "Resilience and Healthy Relationships", "Build patience, forgiveness, communication and support networks.", [8, 9, 10, 11, 12]),
    ],
    "C01": [
        (1, "The Meaning and Purpose of Marriage", "Establish marriage's purpose, foundations and spouse selection in Islam.", [1, 2, 3, 4]),
        (2, "Preparing for Marriage", "Guide pre-marriage education, the contract, mahr and realistic preparation.", [5, 6, 7, 8]),
        (3, "Building the Partnership", "Set communication, conflict resolution and the first years of marriage.", [9, 10, 11, 12]),
    ],
    "C02": [
        (1, "The Marriage Partnership", "Define rights, responsibilities and mutual respect in the Muslim marriage.", [1, 2, 3, 4]),
        (2, "Daily Married Life", "Organise finance, extended family, intimacy with dignity and shared worship.", [5, 6, 7, 8]),
        (3, "Protecting the Relationship", "Resolve conflict, meet challenges and build a legacy of mercy.", [9, 10, 11, 12, 13]),
    ],
    "C03": [
        (1, "Pregnancy, Infancy and Early Childhood", "Found parenthood as a trust and the child's earliest years.", [1, 2, 3, 4, 5, 6]),
        (2, "Childhood, Education and Moral Development", "Faith, manners, education, discipline and safety in the middle years.", [7, 8, 9, 10, 11, 12]),
        (3, "Adolescence, Independence and Responsible Adulthood", "Guide teenagers, special needs, modelling, partnership and letting go.", [13, 14, 15, 16, 17]),
    ],
    "C04": [
        (1, "Divine Design of Motherhood and Fatherhood", "Establish the Islamic vision, distinct roles and shared responsibility of parents.", [1, 2, 3]),
        (2, "The Mother's Road", "Motherhood's stages, spiritual life, wellbeing and lifelong influence.", [4, 5, 6]),
        (3, "The Father's Road", "Fatherhood's presence, teaching, financial duty and community responsibility.", [7, 8, 9, 10, 11, 12]),
    ],
    "C05": [
        (1, "Foundations of Tarbiyah", "Understand the child, the parental duty and today's environment.", [1, 2, 3]),
        (2, "The Journey Through Childhood", "Faith, worship, character, play, screens and school in the early and middle years.", [4, 5, 6, 7, 8]),
        (3, "Adolescence and Beyond", "Puberty, identity, communication and the handover to responsible adulthood.", [9, 10, 11, 12]),
    ],
    "C06": [
        (1, "Women's Foundations, Rights and Religious Education", "Establish the Qur'anic worldview, spiritual equality, educational rights and worship.", [1, 2, 3, 4, 5, 6, 7, 8]),
        (2, "Women Scholars, Intellectual Heritage and Contemporary Contribution", "Family responsibilities, work, community, modesty, leadership and today's questions.", [9, 10, 11, 12, 13, 14]),
    ],
    "C07": [
        (1, "The Muslim Man's Foundation", "Define manhood, responsibility and character in the Islamic vision.", [1, 2, 3]),
        (2, "Responsibility in Family and Work", "Duties as son, husband and father; earning with integrity and service.", [4, 5, 6, 7, 8]),
        (3, "Contribution to Community and the Future", "Brotherhood, community service, accountability and a life of contribution.", [9, 10, 11, 12, 13]),
    ],
    "D01": [
        (1, "Worldview Foundations", "Explain what a worldview is and the Islamic answers to life's big questions.", [1, 2, 3, 4]),
        (2, "Knowledge, History and Progress", "Contrast Islamic and modern views of knowledge, history and development.", [5, 6, 7, 8]),
        (3, "Living Islam Today", "Practise faith with confidence amid pluralism, media and modern institutions.", [9, 10, 11, 12]),
    ],
    "D02": [
        (1, "Islamic Knowledge and the History of Science", "Ground science in the Islamic worldview and survey its history in Muslim civilisation.", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
        (2, "Scientific Method, Modern Discoveries and Contemporary Questions", "Assess method history, contemporary science, weak arguments and responsibility.", [12, 13, 14, 15]),
    ],
    "D03": [
        (1, "Introduction to Reasoning, Logic and Islamic Philosophy", "Build the tools of knowledge, logic and metaphysics before the classical debates.", [1, 2, 3, 4, 5, 6, 7, 8, 9]),
        (2, "Classical Debates and Contemporary Philosophical Questions", "Study the philosophers, kalam, mysticism and modern thought.", [10, 11, 12, 13, 14, 15, 16, 17]),
    ],
    "D04": [
        (1, "Questions About Allah, Revelation and Prophethood", "Face the core doubts about existence, evil, purpose and revelation honestly.", [1, 2, 3, 4, 5, 6, 7, 8, 9]),
        (2, "Modern Philosophies, Ideologies and Religious Discussion", "Understand atheism, secularism and ideologies; learn respectful discussion.", [10, 11, 12, 13, 14, 15, 16]),
    ],
    "D05": [
        (1, "Digital Foundations", "Establish the digital world, identity and attention from an Islamic view.", [1, 2, 3]),
        (2, "Digital Environments", "Navigate social media, gaming, misinformation, privacy and AI.", [4, 5, 6, 7, 8, 9]),
        (3, "The Responsible Digital Muslim", "Practise online ethics, family digital life and future readiness.", [10, 11, 12, 13, 14, 15]),
    ],
    "D06": [
        (1, "Foundations of Islamic Ethics", "Introduce ethical reasoning, maqasid and responsible engagement with change.", [1, 2, 3]),
        (2, "Technology and Human Life", "Bioethics, medicine, technology and artificial intelligence questions.", [4, 5, 6, 7, 8]),
        (3, "Environment and Society", "Environmental responsibility, consumption, poverty and future generations.", [9, 10, 11, 12, 13, 14, 15]),
    ],
    "D07": [
        (1, "Work and Earning in Islam", "Establish the dignity of work, halal earning and professional ethics.", [1, 2, 3, 4]),
        (2, "Wealth and Finance", "Zakat, sadaqah, spending, debt and Islamic finance fundamentals.", [5, 6, 7, 8, 9]),
        (3, "Economic Justice and Social Responsibility", "Riba, justice, poverty, community development and ethical consumption.", [10, 11, 12, 13, 14]),
    ],
    "D08": [
        (1, "Foundations of Religious Diversity", "Introduce religious diversity, the Islamic basis for dialogue and a survey of faiths.", [1, 2, 3, 4, 5]),
        (2, "Islam and Other Traditions", "Compare Islam with Judaism, Christianity, Hinduism, Buddhism and new movements.", [6, 7, 8, 9, 10]),
        (3, "Dialogue and Coexistence", "Practise respectful dialogue, handle objections and live as reliable neighbours.", [11, 12, 13, 14]),
    ],
    "E01": [
        (1, "The Prophetic Community", "Arabia, the mission, the Madinan constitution and the Prophet's ﷺ legacy.", [1, 2, 3, 4, 5, 6, 7]),
        (2, "The Rashidun Caliphate and Early Institutions", "The four caliphs, early governance, Ahl al-Bayt, Sahabah and historical method.", [8, 9, 10, 11, 12, 13, 14]),
    ],
    "E02": [
        (1, "Umayyads and Abbasids", "The first dynasties, the Abbasid revolution and Baghdad's institutions.", [1, 2, 3]),
        (2, "Regional Muslim Civilisations", "Al-Andalus, North Africa, Fatimids, Ayyubids, Mamluks, Seljuks and regional powers.", [4, 5, 6, 7, 8, 9]),
        (3, "Ottoman, Safavid and Mughal Developments", "The gunpowder empires, knowledge networks, scholarship and modern transformation.", [10, 11, 12, 13, 14, 15]),
    ],
    "E03": [
        (1, "Early Muslim History and the Sultanate/Mughal Periods", "Contacts, networks, the Delhi Sultanate and the Mughal Empire.", [1, 2, 3, 4]),
        (2, "Scholarship, Colonial Transformation and Modern South Asia", "Institutions, Sufi traditions, Hanafi scholarship, renewal, colonialism and modern debates.", [5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
    ],
    "E04": [
        (1, "Science, Mathematics and Medicine", "Civilisation, translation, libraries and the scientific achievements.", [1, 2, 3, 4, 5, 6, 7]),
        (2, "Engineering, Technology and Institutions", "Optics, chemistry, geography, agriculture, engineering and architecture.", [8, 9, 10, 11, 12]),
        (3, "Arts, Architecture, Literature and Global Knowledge Exchange", "Calligraphy, literature, commerce, education, exchange and legacy.", [13, 14, 15, 16, 17, 18]),
    ],
    "E05": [
        (1, "Classical Sunni Scholars and Schools", "Transmission, the four Imams, Hanafi scholarship, Tafsir, Hadith, theology, law, philosophy and Sufism.", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
        (2, "Women Scholars and Islamic Educational Heritage", "Women companions, hadith scholars and jurist-educators.", [11, 12, 13]),
        (3, "South Asian Scholars, Spiritual Traditions and Modern Scholarship", "Shah Waliullah, Imam Rabbani, Imam Ahmad Raza Khan, institutions and contemporary responsibility.", [14, 15, 16, 17, 18, 19]),
    ],
    "E06": [
        (1, "Foundations of Islamic Governance", "Leadership in Qur'an and Sunnah, shura, justice and accountability.", [1, 2, 3, 4, 5]),
        (2, "Institutions of Good Governance", "Rule of law, public finance, welfare and civil society.", [6, 7, 8, 9, 10]),
        (3, "Contemporary Leadership and the Muslim's Public Role", "Modern challenges, community leadership, service and civic responsibility.", [11, 12, 13, 14, 15, 16]),
    ],
    "E07": [
        (1, "Vision and Foundations for the Future", "Why the future matters in Islam; change, ethics and purpose.", [1, 2, 3, 4]),
        (2, "Tools for Building", "Knowledge, innovation, technology, creativity and institutions.", [5, 6, 7, 8, 9]),
        (3, "The Muslim as a Builder of the Future", "Service, environment, economy, education and the next generation's responsibility.", [10, 11, 12, 13, 14, 15, 16]),
    ],
}

# ---------------------------------------------------------------------------
# Pathway editions (from the Books & Manuscript Catalogue §3, Prompt 4 tables).
#   (book id, title, pathway, focus/source courses, placement)
# Existing manuscript editions YE-01, YE-03 and YE-04 are excluded from spec
# generation — their workspaces already hold real specifications.
# ---------------------------------------------------------------------------
PATHWAY_EDITIONS: list[tuple[str, str, str, str, str]] = [
    ("YE-02", "The Beautiful Stories of the Prophets", "Young Explorers (7–10)", "Prophetic stories and lessons", "Year One · Term Two"),
    # YE-05 is EXCLUDED: the owner opened its manuscript workspace
    # (courses/YE-05-THE-GOOD-MUSLIM-MANNERS-AND-BEAUTIFUL-CHARACTER/)
    # on 18 December 2026 with a specification and first-draft chapters.
    # Its edition documents live in that workspace, like YE-01/03/04.
    ("YE-06", "My First Salah and Worship Workbook", "Young Explorers (7–10)", "Prayer and worship", "Year Two · Term One"),
    ("YE-07", "My Family, My Responsibilities", "Young Explorers (7–10)", "Family relationships", "Year Two · Term Two"),
    ("YE-08", "Little Deeds, Big Rewards", "Young Explorers (7–10)", "Good deeds and community responsibility", "Year Two · Term Three"),
    ("GM-01", "Understanding My Muslim Identity", "Growing Muslims (11–13)", "B05", "Growing Muslims sequence"),
    ("GM-02", "The Foundations of Muslim Belief", "Growing Muslims (11–13)", "A02", "Growing Muslims sequence"),
    ("GM-03", "Introduction to the Qur'an", "Growing Muslims (11–13)", "A04", "Growing Muslims sequence"),
    ("GM-04", "Learning From the Sunnah", "Growing Muslims (11–13)", "A06 (introductory edition)", "Growing Muslims sequence"),
    ("GM-05", "Salah, Taharah and Everyday Fiqh", "Growing Muslims (11–13)", "A08", "Growing Muslims sequence"),
    ("GM-06", "The Companions of the Prophet ﷺ", "Growing Muslims (11–13)", "E01 (age-specific edition)", "Growing Muslims sequence"),
    ("GM-07", "Truthfulness, Friendship and Responsibility", "Growing Muslims (11–13)", "B01, B02", "Growing Muslims sequence"),
    ("GM-08", "Growing Up: Body, Privacy and Responsibility", "Growing Muslims (11–13)", "C05", "Growing Muslims sequence"),
    ("GM-09", "My Digital Life and Islamic Manners", "Growing Muslims (11–13)", "D05 (introductory edition)", "Growing Muslims sequence"),
    ("MT-01", "Understanding Faith and Aqeedah", "Muslim Teens (14–17)", "A01, A02", "Muslim Teens three-year sequence"),
    ("MT-02", "Understanding the Qur'an and Its Guidance", "Muslim Teens (14–17)", "A04, A05", "Muslim Teens three-year sequence"),
    ("MT-03", "The Sunnah and the Prophetic Example", "Muslim Teens (14–17)", "A06, A07", "Muslim Teens three-year sequence"),
    ("MT-04", "Islamic Worship and Hanafi Fiqh", "Muslim Teens (14–17)", "A08", "Muslim Teens three-year sequence"),
    ("MT-05", "The Muslim Personality: Akhlaq and Tazkiyah", "Muslim Teens (14–17)", "B01, B03", "Muslim Teens three-year sequence"),
    ("MT-06", "Identity, Purpose and the Challenges of Youth", "Muslim Teens (14–17)", "B05", "Muslim Teens three-year sequence"),
    ("MT-07", "Emotional Maturity and Relationships", "Muslim Teens (14–17)", "B06", "Muslim Teens three-year sequence"),
    ("MT-08", "Islam, Science and Modern Knowledge", "Muslim Teens (14–17)", "D01, D02", "Muslim Teens three-year sequence"),
    ("MT-09", "Questions of Faith and Contemporary Ideas", "Muslim Teens (14–17)", "D03, D04", "Muslim Teens three-year sequence"),
    ("MT-10", "Social Media, Gaming and Artificial Intelligence", "Muslim Teens (14–17)", "D05", "Muslim Teens three-year sequence"),
    ("MT-11", "Islamic History and Civilisation", "Muslim Teens (14–17)", "E01, E04", "Muslim Teens three-year sequence"),
    ("MT-12", "Friendship, Modesty and Responsible Relationships", "Muslim Teens (14–17)", "B02, C05", "Muslim Teens three-year sequence"),
    ("MT-13", "Muslim Women and Men: Rights and Responsibilities", "Muslim Teens (14–17)", "C06, C07", "Muslim Teens three-year sequence"),
    ("YA-01", "Advanced Aqeedah and Sunni Theology", "Young Adult Muslims (18–24)", "A01, A02", "Young Adult three-year sequence"),
    ("YA-02", "Qur'anic Sciences and Thematic Tafsir", "Young Adult Muslims (18–24)", "A04, A05", "Young Adult three-year sequence"),
    ("YA-03", "Hadith Studies and Sunnah Methodology", "Young Adult Muslims (18–24)", "A06", "Young Adult three-year sequence"),
    ("YA-04", "Hanafi Fiqh and Legal Reasoning", "Young Adult Muslims (18–24)", "A08", "Young Adult three-year sequence"),
    ("YA-05", "Seerah, Shama'il and Prophetic Leadership", "Young Adult Muslims (18–24)", "A07", "Young Adult three-year sequence"),
    ("YA-06", "Tazkiyah and Spiritual Development", "Young Adult Muslims (18–24)", "B03, B04", "Young Adult three-year sequence"),
    ("YA-07", "Islamic Philosophy and Critical Thinking", "Young Adult Muslims (18–24)", "D03", "Young Adult three-year sequence"),
    ("YA-08", "Islam, Science and Modern Civilisation", "Young Adult Muslims (18–24)", "D01, D02, E04", "Young Adult three-year sequence"),
    ("YA-09", "Contemporary Questions and Intellectual Challenges", "Young Adult Muslims (18–24)", "D04, D05, D06", "Young Adult three-year sequence"),
    ("YA-10", "Muslim Marriage and Family Education", "Young Adult Muslims (18–24)", "C01, C02", "Young Adult three-year sequence"),
    ("YA-11", "Parenting and Family Tarbiyah", "Young Adult Muslims (18–24)", "C03, C04, C05", "Young Adult three-year sequence"),
    ("YA-12", "Muslim Women's and Men's Responsibilities", "Young Adult Muslims (18–24)", "C06, C07", "Young Adult three-year sequence"),
    ("YA-13", "Halal Livelihood and Professional Ethics", "Young Adult Muslims (18–24)", "D07", "Young Adult three-year sequence"),
    ("YA-14", "Islamic History and Scholarly Heritage", "Young Adult Muslims (18–24)", "E01–E05", "Young Adult three-year sequence"),
    ("YA-15", "Islamic Leadership and Community Development", "Young Adult Muslims (18–24)", "E06, E07", "Young Adult three-year sequence"),
    ("AF-01", "Reconnecting With Allah and Islamic Foundations", "Adult and Family Education (25+)", "A01–A03", "Adult and Family two-year core"),
    ("AF-02", "Qur'an and Sunnah in Everyday Life", "Adult and Family Education (25+)", "A04–A06", "Adult and Family two-year core"),
    ("AF-03", "The Prophetic Home and Family Character", "Adult and Family Education (25+)", "A07, B01, B02", "Adult and Family two-year core"),
    ("AF-04", "Tazkiyah and Spiritual Growth for Adults", "Adult and Family Education (25+)", "B03, B04", "Adult and Family two-year core"),
    ("AF-05", "Preparing for a Healthy Muslim Marriage", "Adult and Family Education (25+)", "C01", "Adult and Family two-year core"),
    ("AF-06", "Marriage, Mutual Rights and Responsibilities", "Adult and Family Education (25+)", "C02", "Adult and Family two-year core"),
    ("AF-07", "Raising the Muslim Generation", "Adult and Family Education (25+)", "C03", "Adult and Family two-year core"),
    ("AF-08", "Motherhood and Fatherhood", "Adult and Family Education (25+)", "C04", "Adult and Family two-year core"),
    ("AF-09", "Understanding Children and Adolescents", "Adult and Family Education (25+)", "C05", "Adult and Family two-year core"),
    ("AF-10", "Women's Islamic Education", "Adult and Family Education (25+)", "C06", "Adult and Family two-year core"),
    ("AF-11", "Men's Responsibilities and Family Leadership", "Adult and Family Education (25+)", "C07", "Adult and Family two-year core"),
    ("AF-12", "Family Fiqh and Everyday Questions", "Adult and Family Education (25+)", "A08, C01, C02", "Adult and Family two-year core"),
    ("AF-13", "Digital Parenting and Modern Family Challenges", "Adult and Family Education (25+)", "D05, B06", "Adult and Family two-year core"),
    ("AF-14", "Community Education and Mentorship", "Adult and Family Education (25+)", "E06, E07", "Adult and Family two-year core"),
]

# Course workspace directory names (existing convention: ID-UPPERCASE-TITLE).
COURSE_DIRS: dict[str, str] = {
    "A01": "A01-KNOWING-ALLAH",
    "A02": "A02-FOUNDATIONS-OF-IMAN",
    "A03": "A03-UNDERSTANDING-ISLAM",
    "A04": "A04-THE-QURAN-REVELATION-RECITATION-AND-SCIENCES",
    "A05": "A05-UNDERSTANDING-THE-QURAN-TAFSIR-AND-THEMATIC-STUDY",
    "A06": "A06-UNDERSTANDING-HADITH-AND-THE-SUNNAH",
    "A07": "A07-THE-LIFE-OF-PROPHET-MUHAMMAD-SEERAH-AND-SHAMAIL",
    "A08": "A08-HANAFI-FIQH-WORSHIP-AND-EVERYDAY-MUSLIM-PRACTICE",
    "B01": "B01-AKHLAQ-THE-ISLAMIC-SCIENCE-OF-GOOD-CHARACTER",
    "B02": "B02-ADAB-MANNERS-ETIQUETTE-AND-ISLAMIC-SOCIAL-CONDUCT",
    "B03": "B03-TAZKIYAH-PURIFICATION-OF-THE-HEART-AND-SOUL",
    "B04": "B04-WORSHIP-AND-SPIRITUAL-DISCIPLINE",
    "B05": "B05-DEVELOPING-A-MUSLIM-IDENTITY-YOUTH-PURPOSE-AND-ADULTHOOD",
    "B06": "B06-EMOTIONAL-MATURITY-RESILIENCE-AND-RELATIONSHIPS",
    "C01": "C01-MARRIAGE-IN-ISLAM-PURPOSE-PREPARATION-AND-PARTNERSHIP",
    "C02": "C02-MARRIED-LIFE-RIGHTS-RESPONSIBILITIES-AND-MUTUAL-RESPECT",
    "C03": "C03-PARENTING-IN-ISLAM-RAISING-CHILDREN-WITH-KNOWLEDGE-AND-MERCY",
    "C04": "C04-MOTHERS-FATHERS-AND-THEIR-RESPONSIBILITIES",
    "C05": "C05-CHILDREN-ADOLESCENTS-AND-FAMILY-TARBIYAH",
    "C06": "C06-MUSLIM-WOMEN-KNOWLEDGE-FAITH-SCHOLARSHIP-AND-SOCIETY",
    "C07": "C07-MUSLIM-MEN-CHARACTER-RESPONSIBILITY-AND-CONTRIBUTION",
    "D01": "D01-THE-ISLAMIC-WORLDVIEW-AND-MODERN-LIFE",
    "D02": "D02-ISLAM-SCIENCE-AND-THE-PURSUIT-OF-KNOWLEDGE",
    "D03": "D03-ISLAMIC-PHILOSOPHY-LOGIC-AND-CRITICAL-THINKING",
    "D04": "D04-QUESTIONS-OF-FAITH-DOUBTS-ATHEISM-SECULARISM-AND-MODERN-IDEOLOGIES",
    "D05": "D05-THE-DIGITAL-MUSLIM-SOCIAL-MEDIA-AI-GAMING-AND-ONLINE-ETHICS",
    "D06": "D06-CONTEMPORARY-ETHICAL-QUESTIONS-TECHNOLOGY-ENVIRONMENT-AND-HUMAN-LIFE",
    "D07": "D07-WORK-WEALTH-ECONOMICS-AND-SOCIAL-JUSTICE-IN-ISLAM",
    "D08": "D08-COMPARATIVE-RELIGION-AND-RESPECTFUL-DIALOGUE",
    "E01": "E01-ISLAMIC-HISTORY-THE-PROPHETIC-ERA-AND-THE-RASHIDUN-CALIPHATE",
    "E02": "E02-ISLAMIC-HISTORY-DYNASTIES-REGIONS-AND-THE-DEVELOPMENT-OF-MUSLIM-SOCIETIES",
    "E03": "E03-ISLAMIC-HISTORY-IN-SOUTH-ASIA-SCHOLARS-SOCIETIES-AND-INSTITUTIONS",
    "E04": "E04-ISLAMIC-CIVILISATION-KNOWLEDGE-INSTITUTIONS-ARTS-AND-ACHIEVEMENTS",
    "E05": "E05-MUSLIM-SCHOLARS-AND-INTELLECTUAL-HERITAGE-MEN-AND-WOMEN-OF-KNOWLEDGE",
    "E06": "E06-ISLAMIC-LEADERSHIP-GOVERNANCE-JUSTICE-AND-PUBLIC-RESPONSIBILITY",
    "E07": "E07-BUILDING-THE-FUTURE-SERVICE-INNOVATION-AND-RESPONSIBILITY",
}

# Manuscript-edition crosswalks documented in the repository (working rules).
EDITION_LINKS: dict[str, list[tuple[str, str]]] = {
    "A01": [("YE-01", "My First Journey to Knowing Allah (child edition, 12/12 editorial drafts)")],
    "A02": [
        ("YE-04", "Discovering Islam: My First Islamic Beliefs (child-level pathway edition, 12/12 first drafts; library editorial draft)"),
    ],
    "A07": [("YE-03", "My Beloved Prophet Muhammad ﷺ (child edition, 12/12 first drafts; detailed Urdu proofread 9/12, next Chapter 10)")],
    "B01": [("YE-05", "The Good Muslim: Manners and Beautiful Character (child-level pathway edition, active production — see the workspace)")],
    "B02": [("YE-05", "The Good Muslim: Manners and Beautiful Character (child-level pathway edition, active production — see the workspace)")],
}

# Cross-course overlap register (Stage F). Courses, shared topic, difference in
# purpose, recommended treatment. Editorial proposals following the catalogue's
# rule against duplication.
OVERLAPS: list[tuple[str, str, str, str, str]] = [
    ("A01", "A02", "Allah, Tawheed and belief", "A01 develops love and knowledge of Allah; A02 systematises the six articles of Iman", "A01 owns the Creator's names/attributes devotional treatment; A02 owns the creedal structure; cross-reference between them"),
    ("A03", "A08", "Five pillars and worship", "A03 explains the conceptual map of Islam; A08 teaches Hanafi legal practice", "A03 keeps the overview chapter; A08 owns all rulings; A03 links forward to A08"),
    ("A03", "B04", "Worship and its meaning", "A03 maps the dimensions of religion; B04 deepens khushu' and devotion", "B04 owns the spiritual interior of worship; A03 summarises with cross-reference"),
    ("A04", "A05", "The Qur'an", "A04 covers revelation and sciences; A05 teaches thematic Tafsir", "A04 owns preservation, structure and recitation; A05 owns meaning and themes"),
    ("A05", "A04", "Qur'anic sciences vocabulary", "A05 applies Tafsir method; A04 defines the sciences", "A05 reviews briefly and links back to A04's definitions"),
    ("A07", "E01", "The Prophet ﷺ and early community", "A07 is Prophetic biography and character; E01 is the community and caliphate history", "A07 owns the Makkan/Madinan life; E01 starts from the community perspective and links to A07"),
    ("B01", "B02", "Character and manners", "B01 builds the inner science of character; B02 teaches outward conduct", "B01 owns virtues and their definition; B02 owns situations and etiquette; mutual cross-references"),
    ("B01", "C05", "Teaching character to children", "B01 educates the learner's own character; C05 trains parents to tarbiyah", "C05 owns the parenting application; B01 links to it"),
    ("B03", "B04", "Spiritual growth", "B03 purifies the heart; B04 disciplines worship", "B03 owns diseases of the heart; B04 owns devotional practice; each links to the other"),
    ("C01", "C02", "Marriage", "C01 prepares for marriage; C02 builds married life", "C01 owns selection, contract and preparation; C02 owns the ongoing partnership"),
    ("C03", "C04", "Parents' roles", "C03 is the parenting journey of the child; C04 is motherhood and fatherhood as vocations", "C03 owns development stages; C04 owns the parental roles; shared sources centrally registered"),
    ("D02", "E04", "Science in Muslim civilisation", "D02 discusses epistemology and method; E04 surveys civilisation's achievements", "E04 owns the historical survey; D02 owns the worldview and method discussion; D02 links to E04"),
    ("D05", "D06", "Technology ethics", "D05 guides personal digital conduct; D06 analyses broader ethical questions", "D05 owns the believer's online life; D06 owns AI, environment and bioethics analysis"),
    ("D04", "D03", "Doubt and philosophy", "D04 answers doubts pastorally; D03 teaches reasoning and philosophy", "D03 owns logic and philosophers; D04 owns doubt-resolution pathways; cross-reference on ideologies"),
    ("E03", "E05", "South Asian scholarship", "E03 narrates the history; E05 profiles the scholars", "E05 vol. III owns the biographies; E03 owns the social history; mutual links"),
    ("E06", "E07", "Leadership and the future", "E06 treats governance and justice; E07 builds future service", "E06 owns institutions; E07 owns forward-looking application"),
]
