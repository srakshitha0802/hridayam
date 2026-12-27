export interface BvgVenture {
  id: string;
  name: string;
  slug: string;
  focus: string;
  description: string;
  isCurrentBrand?: boolean;
}

export const BVG_OWNERSHIP_INFO = {
  ownershipStatement: 'Hridayam is a venture owned by Belvo Ventures Group (BVG).',
  groupName: 'Belvo Ventures Group',
  shortName: 'BVG',
  officialWebsiteUrl: 'https://belvoventuresgroup.buzz',
  officialWebsiteLabel: 'belvoventuresgroup.buzz',
  contactEmail: 'contact@belvoventures.com',
  founderName: 'Hrishikesh Mishra',
  foundedDate: 'February 14, 2022',
  headquarters: 'Mumbai, India',
  venturesCount: 10,
  ecosystemSummary:
    'Belvo Ventures Group (BVG) is a Mumbai-based, founder-led business ecosystem founded on February 14, 2022 by Hrishikesh Mishra. It brings together 10 specialized divisions spanning digital growth, software engineering, hardware, design, finance, legal advisory, gifting, personal coaching, and social impact.',
  domainVerificationNote:
    'Official public website referenced as belvoventuresgroup.buzz (contact email uses belvoventures.com). Confirm canonical production domain before final launch.',
} as const;

export const BVG_VENTURES: BvgVenture[] = [
  {
    id: 'belvo-digital',
    name: 'Belvo Digital',
    slug: 'belvo-digital',
    focus: 'Digital Marketing & Web Solutions',
    description: 'Brand positioning, web solutions, social media management, and performance marketing.',
  },
  {
    id: 'capvanta',
    name: 'Capvanta',
    slug: 'capvanta',
    focus: 'Funding & Investment Readiness',
    description: 'Capital readiness support, pitch architecture, and financial modeling advisory for founders.',
  },
  {
    id: 'fyndra',
    name: 'Fyndra',
    slug: 'fyndra',
    focus: 'CA & Financial Compliance',
    description: 'Chartered accountancy coordination, bookkeeping, and taxation compliance support.',
  },
  {
    id: 'verdict',
    name: 'Verdict',
    slug: 'verdict',
    focus: 'Legal Support & Compliance',
    description: 'Foundational contracts, legal documentation guidance, and compliance hygiene for startups.',
  },
  {
    id: 'tatva',
    name: 'Tatva',
    slug: 'tatva',
    focus: 'Interior Design & Spaces',
    description: 'Architectural styling, workspace planning, and tailored interior space solutions.',
  },
  {
    id: 'belqora',
    name: 'Belqora',
    slug: 'belqora',
    focus: 'Software & Cloud Engineering',
    description: 'Custom software development, cloud platforms, digital products, and workflow automation.',
  },
  {
    id: 'klyro',
    name: 'Klyro',
    slug: 'klyro',
    focus: 'Hardware Solutions',
    description: 'Technology hardware sourcing, deployment, and business infrastructure solutions.',
  },
  {
    id: 'hridayam',
    name: 'Hridayam',
    slug: 'hridayam',
    focus: 'EdTech, Coaching & Personal Development',
    description:
      'Career education, mentorship, practical cohort learning, and personal development owned by Belvo Ventures Group (BVG).',
    isCurrentBrand: true,
  },
  {
    id: 'amora',
    name: 'Amora',
    slug: 'amora',
    focus: 'Personalised & Corporate Gifting',
    description: 'Custom merchandise, personalized gifts, and curated corporate gifting kits.',
  },
  {
    id: 'sahay',
    name: 'Sahay',
    slug: 'sahay',
    focus: 'Social Impact & NGO Division',
    description: 'Community outreach, education access, and social impact initiatives.',
  },
];
