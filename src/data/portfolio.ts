export const NAV_LINKS = [
  { label: 'ABOUT', href: '#about', active: false },
  { label: 'EXPERIENCE', href: '#experience', active: true },
  { label: 'PROJECTS', href: '#work', active: false },
  { label: 'EXPERTISE', href: '#expertise', active: false },
] as const;

export const ASK_CHIPS = [
  {
    question: 'Are you open to junior roles right now?',
    answer:
      "Yes — I'm actively looking for entry-level or junior Web Developer and Data Analyst roles in 2026, both remote and open to relocation.",
  },
  {
    question: 'How do physics and front-end work connect?',
    answer:
      'Computational physics trains me to model complex systems cleanly; front-end engineering turns those models and datasets into fast, clear interfaces.',
  },
  {
    question: 'What did you build at USM Malaysia?',
    answer:
      'USM PhysX Lab — an interactive browser-based physics simulation engine and signal analysis tool built during my research internship at Universiti Sains Malaysia.',
  },
  {
    question: 'Can you speak at my community?',
    answer:
      'Definitely! I regularly lead digital literacy and engineering sessions through Webtizen.id and Indonesian Youth Diplomacy West Java.',
  },
] as const;

export const CAPABILITIES_DESKTOP = [
  'INFORMATION SYSTEMS',
  'COMPUTATIONAL PHYSICS',
  'YOUTH DIPLOMACY',
  'WEB ENGINEERING',
  'DATA ANALYSIS',
  'DIGITAL LITERACY',
  'COMPUTER VISION',
] as const;

export const CAPABILITIES_MOBILE = [
  'TYPESCRIPT',
  'NEXT.JS',
  'PYTHON',
  'OPENCV',
  'POSTGRESQL',
] as const;

export const PROJECTS = [
  {
    num: '001',
    year: '2025',
    title: 'Kandang Kang Iky',
    subtitle: 'LIVESTOCK BUSINESS PLATFORM',
    desc: 'Responsive platform for a local livestock business, tuned for speed, trust and conversion.',
    overview:
      'Built a clean, fast-loading landing and catalog experience for a modern sheep farm in Parung, Bogor — highlighting science-backed feed, sharia-compliant qurban/aqiqah programs, and direct WhatsApp consultation.',
    highlights: [
      'Structured catalog & savings program section with clear conversion CTAs',
      'Direct sheep tracking entry point ("Pantau Dombamu") for customer transparency',
      'Responsive mobile-first layout tuned with Next.js, TypeScript, and Tailwind CSS',
    ],
    image: '/images/project1.jpg',
    theme: 'olive',
    windowMode: 'light',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    href: 'https://github.com/workhendry20-creator',
  },
  {
    num: '002',
    year: '2026',
    title: 'Kang Iky Farm System',
    subtitle: 'POS & LIVESTOCK OPERATIONS DASHBOARD',
    desc: 'Internal operations dashboard for qurban deposits, pen inventory, receivables and cashflow analytics.',
    overview:
      'Designed and built an integrated farm command center so staff can monitor active qurban sheep deposits, breeding pen stock, installment receivables, and monthly cashflow in one place.',
    highlights: [
      'Real-time KPI cards for active deposits, pen inventory, receivables, and total population',
      'Donut charts comparing sheep population distribution and deal settlement status',
      'Monthly cashflow filterable by year and period for rapid financial review',
    ],
    image: '/images/project2.jpg',
    theme: 'emerald',
    windowMode: 'light',
    tags: ['Next.js', 'TypeScript', 'Analytics'],
    href: 'https://github.com/workhendry20-creator',
  },
  {
    num: '003',
    year: '2026',
    title: 'USM PhysX Lab',
    subtitle: 'COMPUTATIONAL PHYSICS & SIMULATION ENGINE',
    desc: 'Interactive web physics laboratory built at Universiti Sains Malaysia — 13 real-time browser simulations.',
    overview:
      'Created an interactive virtual physics laboratory during my research internship at Universiti Sains Malaysia, translating 13 high-school physics models into real-time browser simulations.',
    highlights: [
      '13 interactive modules spanning Mechanics, Electricity & Magnetism, Optics, Thermodynamics, and Fluids',
      'Real-time parameter sliders rendered directly on HTML5 Canvas',
      'Searchable & filterable experiment catalog with guided theory notes',
    ],
    image: '/images/project3.jpg',
    theme: 'indigo',
    windowMode: 'light',
    tags: ['JavaScript', 'Python', 'Canvas'],
    href: 'https://github.com/workhendry20-creator',
  },
  {
    num: '004',
    year: '2025',
    title: 'SITKA Frontend',
    subtitle: 'MULTI-ROLE SCHOOL DASHBOARD',
    desc: 'Multi-role monitoring app with student attendance, developmental analytics and class reporting.',
    overview:
      'Engineered a multi-role school monitoring frontend supporting admins, teachers, and parents with clear visual summaries of student attendance, daily activity journals, and developmental milestones.',
    highlights: [
      'Role-aware dashboard views for attendance, grading, activity journals, and messaging',
      'Class-average developmental charts across motor, speech, and social categories',
      'Integrated REST API layer with TypeScript types for reliable data flow',
    ],
    image: '/images/project4.jpg',
    theme: 'ocean',
    windowMode: 'light',
    tags: ['Next.js', 'TypeScript', 'REST API'],
    href: 'https://github.com/workhendry20-creator',
  },
] as const;

export const WORK_EXPERIENCE = [
  {
    title: 'International Research Intern',
    date: 'JUL – AUG 2026',
    org: 'Universiti Sains Malaysia',
    desc: 'Computational physics modelling and signal analysis, plus interactive simulation tools.',
  },
  {
    title: 'Community Leader Intern',
    date: 'APR – JUL 2025',
    org: 'Gojek Bandung',
    desc: 'Community digital engagement and merchant platform initiatives.',
  },
  {
    title: 'Data Analyst Intern',
    date: 'OCT 2024 – MAR 2025',
    org: 'Ditjen Pajak Kanwil Jabar II',
    desc: 'Taxpayer compliance datasets and executive reporting dashboards.',
  },
  {
    title: 'Laboratory Assistant',
    date: 'AUG – DEC 2024',
    org: 'UIN Sunan Gunung Djati',
    desc: 'Physics labs, student mentoring and computational simulation modules.',
  },
] as const;

export const EDUCATION = [
  {
    school: 'Universitas Informatika dan Bisnis Indonesia',
    years: '2022 — 2026',
    degree: 'Information Systems · S.Kom',
  },
  {
    school: 'UIN Sunan Gunung Djati',
    years: '2023 — NOW',
    degree: 'Computational Physics · S.Si',
  },
  {
    school: 'Universiti Sains Malaysia',
    years: '2026',
    degree: 'Physics · Study Abroad',
  },
] as const;

export const ORGANISATIONS = [
  {
    years: '2024 — NOW',
    role: 'Deputy Chair',
    org: 'Indonesian Youth Diplomacy — West Java',
  },
  {
    years: '2023 — NOW',
    role: 'Founder',
    org: 'Webtizen.id',
  },
  {
    years: '2023 — 2024',
    role: 'Public Relations',
    org: 'Jabar Bergerak Zillenial',
  },
] as const;

export const EXPERTISE = [
  {
    index: 'A',
    icon: 'code',
    title: 'Software & Web Engineering',
    desc: 'Engineering responsive, high-performance applications with modern full-stack tooling.',
    tags: 'TypeScript · Next.js · React · Tailwind · Node · PostgreSQL · REST',
    bordered: true,
  },
  {
    index: 'B',
    icon: 'scan-eye',
    title: 'Computational Physics & Vision',
    desc: 'Modelling physical systems and processing imagery to turn raw signals into usable insight.',
    tags: 'Python · OpenCV · Computer Vision · NumPy · Signal Processing',
    bordered: true,
  },
  {
    index: 'C',
    icon: 'network',
    title: 'Systems & Architecture',
    desc: 'Designing scalable architecture with automated delivery and edge distribution.',
    tags: 'Systems Design · Git · CI/CD · CDN & Serverless Edge',
    bordered: false,
  },
  {
    index: 'D',
    icon: 'megaphone',
    title: 'Leadership & Communication',
    desc: 'Directing public communications, youth advocacy and strategic diplomacy initiatives.',
    tags: 'Youth Diplomacy · Public Relations · Policy · Literacy',
    bordered: true,
  },
] as const;

export const CV_URL = '/cv-hendry-bambang.pdf';
export const GITHUB_USERNAME = 'workhendry20-creator';
export const GITHUB_CONTRIBUTIONS_TOTAL = '444';

// 7 rows (Sun..Sat) from https://github.com/users/workhendry20-creator/contributions (0..4 intensity)
export const HEATMAP_WEEKS: number[][] = [
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,0,0,3,2,0,0,0,0,0,1,0,0,0,1,2,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,1,0,1,0,1,0,0,0,0,1,0,1,0,0,0,1,1,1,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,2,0,0,0,1,0,0,0,1,0,1,1,1,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,1,1,0,0,0,0,4,0,0,0,0,0,0,0,2,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,1,1,1,1,0,1,2,1,0,0,0,0,0,0,0,1,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,1,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0],
];

export const SOCIAL_LINKS = [
  { label: 'Email', icon: 'mail', href: 'mailto:workhendry20@gmail.com', tip: 'workhendry20@gmail.com' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/hendrybambang', tip: 'in/hendrybambang' },
  { label: 'Threads', icon: 'threads', href: 'https://www.threads.com/@hendry.b_', tip: '@hendry.b_' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/hendry.b_/', tip: '@hendry.b_' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/workhendry20-creator', tip: '@workhendry20-creator' },
] as const;
