/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA — AKHIL DWIVEDI
 * ============================================================================
 * Edit this single file to update personal info, skills, projects, education,
 * experience/certifications, resume path, and contact/social links.
 */

export const PERSONAL_INFO = {
  name: 'Akhil Dwivedi',
  initials: 'AD',
  eyebrow: "HEY, I'M AKHIL DWIVEDI",
  title: 'Aspiring Web Developer | Tech Enthusiast',
  location: 'Bhopal, Madhya Pradesh, India',
  educationSummary: 'Computer Science student associated with LNCT',
  heroHeading: 'Building Digital Experiences That Matter.',
  heroDescription:
    "I'm an aspiring web developer who loves creating modern websites, exploring new technologies and transforming ideas into reality.",
  shortIntro:
    "I'm Akhil Dwivedi, an aspiring Web Developer passionate about technology, creativity and building useful digital experiences. I enjoy turning ideas into practical projects and continuously improving my programming and development skills.",
  careerObjective:
    'To grow as a professional software developer, strengthen my technical abilities and create innovative digital solutions that make a meaningful difference.',
  rotatingRoles: [
    'Web Developer',
    'Tech Enthusiast',
    'Creative Thinker',
    'Problem Solver',
  ],
  profileImage: {
    src: '/images/profile-placeholder.svg',
    alt: 'Akhil Dwivedi — Profile Image Placeholder',
    isPlaceholder: true,
    note: 'Replace /images/profile-placeholder.svg with your own photo when ready.',
  },
  resume: {
    url: '/Akhil_Dwivedi_Resume.pdf',
    fileName: 'Akhil_Dwivedi_Resume.pdf',
  },
};

export const ABOUT_INFO = {
  heading: 'A Little About Me',
  paragraphs: [
    "I'm Akhil Dwivedi, a technology enthusiast and aspiring developer. I enjoy exploring the world of programming, web development and software technologies.",
    'I believe in learning by building. Instead of only studying concepts, I like experimenting with ideas and developing projects that solve practical problems.',
    'My interests include frontend development, UI/UX design, artificial intelligence and modern web applications.',
    "I'm always looking for opportunities to learn, collaborate and improve as a developer.",
  ],
  highlights: [
    {
      id: 'creative-thinker',
      title: 'Creative Thinker',
      description:
        'Approaches digital products with thoughtful UI/UX aesthetics and fresh problem-solving angles.',
      icon: 'Sparkles',
    },
    {
      id: 'continuous-learner',
      title: 'Continuous Learner',
      description:
        'Actively explores programming languages, web technologies, and emerging AI/ML concepts.',
      icon: 'BookOpen',
    },
    {
      id: 'project-builder',
      title: 'Project Builder',
      description:
        'Turns ideas into hands-on web applications and prototypes designed to solve practical problems.',
      icon: 'Hammer',
    },
  ],
};

/**
 * SKILLS SECTION
 * Note: Proficiency tags are editable labels (never invented percentages).
 */
export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Building responsive, accessible interfaces',
    icon: 'Layout',
    items: [
      { name: 'HTML', tag: 'Core Markup' },
      { name: 'CSS', tag: 'Styling & Layout' },
      { name: 'JavaScript', tag: 'Proficiency: Verify before publishing' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Problem solving & software fundamentals',
    icon: 'Code2',
    items: [
      { name: 'Python', tag: 'Editable Tag' },
      { name: 'Java', tag: 'Editable Tag' },
      { name: 'Scala', tag: 'Editable Tag' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured data & querying',
    icon: 'Database',
    items: [{ name: 'SQL', tag: 'Relational Queries' }],
  },
  {
    id: 'interests',
    title: 'Areas of Interest',
    subtitle: 'Domains I actively explore & build in',
    icon: 'Compass',
    items: [
      { name: 'Web Development', tag: 'Active Focus' },
      { name: 'UI/UX Design', tag: 'Active Focus' },
      { name: 'Artificial Intelligence', tag: 'Exploring' },
      { name: 'Machine Learning', tag: 'Exploring' },
    ],
  },
];

/**
 * FEATURED PROJECTS
 * To add a new project later, copy one of the objects below and append it to this array.
 */
export const PROJECTS = [
  {
    id: 'lnct-connect',
    title: 'LNCT Connect',
    category: 'Campus Community Platform',
    status: 'Tech Stack Pending Confirmation',
    description:
      'LNCT Connect is a campus community platform designed to bring college students together. It provides a digital space for students to connect, chat and organize meetups within their college community.',
    image: '/images/lnct-connect-preview.svg',
    imageAlt: 'LNCT Connect Emerald Fresh PWA interface concept preview',
    features: [
      'Student community',
      'Chat functionality',
      'Campus meetups',
      'Modern responsive PWA interface',
      'Emerald Fresh UI',
    ],
    // Replace with confirmed stack before publishing (e.g. ['React', 'Tailwind CSS', 'Firebase'])
    techStack: ['PWA Interface', 'Emerald Fresh UI', 'Stack: To Be Confirmed'],
    primaryAction: {
      label: 'Live Demo',
      url: '', // Add live URL when deployed, e.g. 'https://lnct-connect.example.com'
      placeholderNote: 'Live demo URL pending confirmation before publishing.',
    },
    githubUrl: '', // Add repo URL when public, e.g. 'https://github.com/username/lnct-connect'
    githubPlaceholderNote: 'GitHub repository link pending confirmation.',
  },
  {
    id: 'annolove',
    title: 'Annolove',
    category: 'Dating Application Concept',
    status: 'Concept & Branding',
    description:
      'Annolove is a dating application concept focused on creating meaningful connections through a modern and user-friendly interface.',
    image: '/images/annolove-preview.svg',
    imageAlt: 'Annolove modern dating application concept preview',
    features: [
      'Dating app concept',
      'Modern branding',
      'User-friendly design',
      'Promotional and marketing ideas',
    ],
    // Replace with confirmed stack before publishing
    techStack: ['UI/UX Concept', 'Product Branding', 'Tech: To Be Confirmed'],
    primaryAction: {
      label: 'View Project',
      url: '', // Add case study or live URL when ready
      placeholderNote: 'Project showcase link pending confirmation before publishing.',
    },
    githubUrl: '', // Add repo URL if applicable
    githubPlaceholderNote: 'GitHub repository link pending confirmation.',
  },
];

/**
 * EDUCATION TIMELINE
 * Confirm official LNCT institute name, degree, and year before publishing.
 */
export const EDUCATION = [
  {
    id: 'lnct-education',
    institution: 'LNCT (Official college name to be confirmed)',
    degree: 'Degree: To be confirmed',
    duration: 'Year: To be confirmed',
    location: 'Bhopal, Madhya Pradesh, India',
    status: 'Currently Studying',
    highlights: [
      'Focused on computer science fundamentals, programming, and building practical web projects.',
      'Confirm exact degree, branch, and academic year before publishing.',
    ],
  },
];

/**
 * EXPERIENCE, CERTIFICATIONS, WORKSHOPS & ACHIEVEMENTS
 * Keep arrays empty until verified entries are ready to display the clean empty state.
 * Example entry shape:
 * {
 *   id: 'unique-id',
 *   title: 'Role or Certificate Title',
 *   organization: 'Company / Issuer',
 *   date: 'Month Year',
 *   description: 'Short verified summary.',
 *   link: 'https://...'
 * }
 */
export const CREDENTIALS = {
  emptyStateTitle: 'Currently building my skills and exploring new opportunities.',
  emptyStateSubtitle:
    'This section is ready for verified internships, certifications, workshops, and achievements as I progress.',
  sections: [
    {
      id: 'internships',
      label: 'Internships',
      icon: 'Briefcase',
      emptyHint: 'Open to web development and software engineering internships.',
      items: [],
    },
    {
      id: 'certifications',
      label: 'Certifications',
      icon: 'Award',
      emptyHint: 'Verified course and technical certifications will be listed here.',
      items: [],
    },
    {
      id: 'workshops',
      label: 'Workshops',
      icon: 'Presentation',
      emptyHint: 'Hands-on developer workshops and bootcamps attended will appear here.',
      items: [],
    },
    {
      id: 'achievements',
      label: 'Achievements',
      icon: 'Trophy',
      emptyHint: 'Verified hackathons, coding milestones, and recognitions will be added here.',
      items: [],
    },
  ],
};

/**
 * CONTACT & SOCIAL LINKS
 * Replace placeholder links & email with verified contact details before publishing.
 */
export const CONTACT_INFO = {
  heading: "Let's Build Something Together.",
  description:
    "Have an idea, project or opportunity? I'd love to connect and discuss it.",
  email: 'akhildwivedi523@gmail.com',
  emailIsPlaceholder: false,
  phone: {
    display: '9303417674',
    href: 'tel:+919303417674',
    isPlaceholder: false,
  },
  github: {
    label: 'github.com/akhildwivedi523-source',
    url: 'https://github.com/akhildwivedi523-source',
    isPlaceholder: false,
  },
  linkedin: {
    label: 'linkedin.com/in/akhil-dwivedi-3b1386392',
    url: 'https://www.linkedin.com/in/akhil-dwivedi-3b1386392/',
    isPlaceholder: false,
  },
  // Defaults to the built-in /api/contact backend endpoint.
  // For static-only hosts without Node/Vercel functions, swap in a Formspree/Web3Forms URL.
  formEndpoint: '/api/contact',
};

export const FOOTER_INFO = {
  credit: 'Designed & Built by Akhil Dwivedi',
  tagline: 'Turning ideas into digital experiences.',
};
