export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department: 'Leadership' | 'Product & Engineering' | 'Content, SEO & QA' | 'Academic & Mentorship' | 'Placements & Operations';
  bio: string;
  photoUrl?: string;
  linkedinUrl?: string;
  location?: string;
  isLeadership: boolean;
  verificationStatus: 'verified' | 'partial' | 'placeholder';
  missingFieldsNote?: string;
  highlights?: string[];
}

/**
 * IMPORTANT DATA INTEGRITY NOTE:
 * Only verified public facts and project-assigned contributor details are listed as verified.
 * No employee identities have been invented. Placeholder entries clearly mark missing information
 * so the HR / BVG team can supply official headshots, names, bios, and LinkedIn URLs.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'leader-hrishikesh-mishra',
    name: 'Hrishikesh Mishra',
    designation: 'Founder & CEO, Belvo Ventures Group (BVG)',
    department: 'Leadership',
    bio: 'Founder of Belvo Ventures Group (BVG), established in Mumbai on February 14, 2022. Leads the multi-division ecosystem uniting 10 specialized ventures including Hridayam, with a focus on technology, design, entrepreneurship, and mentorship.',
    isLeadership: true,
    verificationStatus: 'verified',
    location: 'Mumbai, India',
    missingFieldsNote: 'Official high-resolution headshot and verified LinkedIn profile URL pending from BVG brand kit.',
    highlights: ['Founder & CEO — BVG', '10-Venture Ecosystem', 'Product & Design Strategy'],
  },
  {
    id: 'leader-academic-head',
    name: '[Placeholder — Full Name Pending]',
    designation: 'Head of Academics & Curriculum — Hridayam',
    department: 'Leadership',
    bio: 'Placeholder entry for Hridayam’s academic leadership role overseeing the 6 career schools, cohort pedagogy, industry capstones, and accreditation alignment. Official name, photograph, bio, and LinkedIn URL to be provided by management.',
    isLeadership: true,
    verificationStatus: 'placeholder',
    missingFieldsNote: 'Missing: Verified full name, official photograph, biography, and LinkedIn URL.',
    highlights: ['Curriculum Governance', '6 Career Schools'],
  },
  {
    id: 'leader-placements-head',
    name: '[Placeholder — Full Name Pending]',
    designation: 'Head of Placements & Industry Partnerships',
    department: 'Leadership',
    bio: 'Placeholder entry for the leadership role managing employer partnerships, hiring drives, mock interview panels, and alumni placement outcomes across India. Official details pending verification.',
    isLeadership: true,
    verificationStatus: 'placeholder',
    missingFieldsNote: 'Missing: Verified full name, official photograph, biography, and LinkedIn URL.',
    highlights: ['Hiring Drives', 'Employer Relations'],
  },
  {
    id: 'contrib-priyanshu-kumari',
    name: 'Priyanshu Kumari',
    designation: 'Web and Software Development',
    department: 'Product & Engineering',
    bio: 'Responsible for Hridayam blog content strategy, SEO metadata optimization, team & ownership documentation, website quality assurance testing, and Belvo Ventures Group (BVG) digital initiatives including cookie compliance, brochure cataloging, showcase dashboards, and daily Q&A workflows.',
    isLeadership: false,
    verificationStatus: 'verified',
    missingFieldsNote: 'Optional: Official headshot and verified LinkedIn profile URL pending upload.',
    highlights: ['SEO & Content', 'Website QA Testing', 'BVG Digital Initiatives'],
  },
  {
    id: 'dev-sanjana',
    name: 'Sanjana',
    designation: 'Web Developer',
    department: 'Product & Engineering',
    bio: '',
    isLeadership: false,
    verificationStatus: 'verified',
  },
  {
    id: 'dev-sai-sameeksha',
    name: 'Sai Sameeksha',
    designation: 'Web Developer',
    department: 'Product & Engineering',
    bio: '',
    isLeadership: false,
    verificationStatus: 'verified',
  },
  {
    id: 'dev-ayush-yadav',
    name: 'Ayush Yadav',
    designation: 'Web Development Team',
    department: 'Product & Engineering',
    bio: '',
    isLeadership: false,
    verificationStatus: 'verified',
    missingFieldsNote: 'Optional: Official headshot and personal details pending approval.',
  },
  {
    id: 'dev-sreyansh-bajpai',
    name: 'Sreyansh Bajpai',
    designation: 'Web Development Team',
    department: 'Product & Engineering',
    bio: '',
    isLeadership: false,
    verificationStatus: 'verified',
    missingFieldsNote: 'Optional: Official headshot and personal details pending approval.',
  },
  {
    id: 'contrib-nikunj',
    name: 'Nikunj [Last Name Pending]',
    designation: 'LMS & UI/UX Engineering Contributor',
    department: 'Product & Engineering',
    bio: 'Assigned to the Hridayam Learning Management System (LMS) and UI/UX experience. This entry preserves attribution for ongoing LMS and interface work; full name, official designation, photo, bio, and LinkedIn profile are awaiting confirmation.',
    isLeadership: false,
    verificationStatus: 'partial',
    missingFieldsNote: 'Missing: Full last name, confirmed designation, official photograph, bio, and LinkedIn URL.',
    highlights: ['Student LMS', 'UI/UX Design'],
  },
  {
    id: 'dept-tech-mentor',
    name: '[Placeholder — Full Name Pending]',
    designation: 'Lead Faculty — Tech, AI & Product Lab',
    department: 'Academic & Mentorship',
    bio: 'Placeholder for the lead instructor overseeing AI & Automation, Full Stack Web Development, App Development, Software Development, and Product Development cohorts.',
    isLeadership: false,
    verificationStatus: 'placeholder',
    missingFieldsNote: 'Missing: Verified faculty name, headshot, credentials, and LinkedIn URL.',
    highlights: ['AI & Automation', 'Full Stack Labs'],
  },
  {
    id: 'dept-design-lead',
    name: '[Placeholder — Full Name Pending]',
    designation: 'Lead Faculty — Design, Studio & Spatial Craft',
    department: 'Academic & Mentorship',
    bio: 'Placeholder for the lead mentor guiding Graphic Design, Interior Design, and Fashion Design studio projects and portfolio reviews.',
    isLeadership: false,
    verificationStatus: 'placeholder',
    missingFieldsNote: 'Missing: Verified faculty name, headshot, portfolio link, and LinkedIn URL.',
    highlights: ['Graphic & UI/UX', 'Interior & Fashion'],
  },
  {
    id: 'dept-growth-mentor',
    name: '[Placeholder — Full Name Pending]',
    designation: 'Lead Faculty — Growth, Marketing & Finance',
    department: 'Academic & Mentorship',
    bio: 'Placeholder for the lead mentor covering Digital Marketing, SEO, Social Media Management, Personal Branding, Entrepreneurship, and GST & Taxation tracks.',
    isLeadership: false,
    verificationStatus: 'placeholder',
    missingFieldsNote: 'Missing: Verified faculty name, headshot, verified credentials, and LinkedIn URL.',
    highlights: ['Growth & SEO', 'Finance & GST'],
  },
  {
    id: 'dept-admissions-ops',
    name: '[Placeholder — Full Name Pending]',
    designation: 'Admissions Counseling & Student Success Lead',
    department: 'Placements & Operations',
    bio: 'Placeholder for the team lead coordinating learner onboarding, campus tours, career guidance calls, and cohort student support across campuses.',
    isLeadership: false,
    verificationStatus: 'placeholder',
    missingFieldsNote: 'Missing: Verified full name, headshot, contact desk assignment, and LinkedIn URL.',
    highlights: ['Career Counseling', 'Student Support'],
  },
];
