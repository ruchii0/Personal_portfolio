import elegantMoments1 from '../assets/projects/elegant-moments-1.jpg'
import elegantMoments2 from '../assets/projects/elegant-moments-2.jpg'
import elegantMoments3 from '../assets/projects/elegant-moments-3.jpg'
import elegantMoments4 from '../assets/projects/elegant-moments-4.png'

export interface SkillCategory {
  id: string
  index: string
  title: string
  subtitle: string
  description: string
  skills: string[]
  focusAreas: string[]
  relatedProjects?: string[]
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  category: string
  year: string
  summary: string
  description: string
  contribution: string
  technologies: string[]
  highlights: string[]
  liveUrl?: string
  githubUrl?: string
  previewType: 'elegant-moments' | 'digiro' | 'learnsphere'
  /**
   * Drop actual project screenshots in src/assets/projects/ and pass the imported URL here.
   * When omitted, a clean stylized architectural preview is shown instead of fabricated screenshots.
   */
  screenshot?: string
  screenshotAlt?: string
  gallery?: { src: string; alt: string }[]
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  periodEditableNote?: string
  location: string
  summary: string
  responsibilities: string[]

}

export interface EducationItem {
  id: string
  title: string
  institution: string
  period: string
  detail: string
  isPlaceholder?: boolean
}

export const PROFILE = {
  name: 'Ruchi Kumari',
  initials: 'RK',
  role: 'Full Stack Developer',
  availability: 'Open to Opportunities',
  location: 'India',
  headlineTop: 'Designing & engineering',
  headlineAccent: 'digital experiences',
  headlineBottom: 'built with clarity.',
  intro:
    'I build full-stack web applications and responsive interfaces—combining clean software architecture, practical problem-solving, and thoughtful user experience.',
  aboutStatement:
    'I approach web development where engineering structure meets visual restraint. From interactive React interfaces to reliable backend systems, I focus on creating digital products that feel purposeful, intuitive, and dependable.',
  github: 'https://github.com/ruchi0',
  /**
   * Editable placeholders — replace with your actual details before publishing.
   */
  email: 'rk3408330@gmail.com',
  emailIsPlaceholder: false,
  linkedinUrl: 'https://www.linkedin.com/in/ruchi-kumari01/',
  linkedinLabel: 'linkedin.com/in/ruchi-kumari01',
  /**
   * Optional: set a Formspree or backend API endpoint to deliver contact form submissions.
   * When empty, the form validates input and offers a pre-filled email fallback.
   */
  contactEndpoint: '',
} as const

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const

export const MARQUEE_ITEMS = [
  'Full Stack Development',
  'React & Modern UI',
  'Node.js & Laravel',
  'Database Architecture',
  'API Integration',
  'Responsive Web Design',
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    subtitle: 'Interfaces & Interaction',
    description:
      'Building semantic, responsive, and accessible user interfaces with modern component architecture and thoughtful visual rhythm.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    focusAreas: [
      'Responsive interfaces',
      'Component architecture',
      'Interactive UI',
      'Modern frontend development',
    ],
    relatedProjects: ['Elegant Moments', 'Digiro', 'LearnSphere'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend',
    subtitle: 'Server Logic & APIs',
    description:
      'Developing structured server-side applications, REST endpoints, authentication flows, and business logic supporting full-stack products.',
    skills: ['PHP', 'Laravel', 'Node.js', 'Express.js'],
    focusAreas: [
      'Server-side development',
      'API integration',
      'Authentication',
      'Application logic',
    ],
    relatedProjects: ['Elegant Moments', 'LearnSphere'],
  },
  {
    id: 'databases',
    index: '03',
    title: 'Databases',
    subtitle: 'Data Modeling & Persistence',
    description:
      'Working with relational and document-based databases to store, query, and organize application data reliably.',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
    focusAreas: [
      'Database design',
      'Data modeling',
      'CRUD operations',
      'Database integration',
    ],
    relatedProjects: ['Elegant Moments'],
  },
  {
    id: 'programming',
    index: '04',
    title: 'Programming',
    subtitle: 'Foundations & Problem Solving',
    description:
      'Strengthening algorithmic thinking and core software engineering concepts across statically and dynamically typed languages.',
    skills: ['Java', 'Python', 'C++'],
    focusAreas: [
      'Programming fundamentals',
      'Problem-solving',
      'Logic building',
      'Data structures & algorithms',
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools & Workflow',
    subtitle: 'Collaboration & Integration',
    description:
      'Maintaining clean version control history, working efficiently in modern editors, and connecting applications through APIs and deployment platforms.',
    skills: ['Git', 'GitHub', 'VS Code', 'API Integration', 'Vercel'],
    focusAreas: [
      'Version control',
      'Development workflow',
      'Debugging',
      'Integration and testing',
    ],
    relatedProjects: ['Elegant Moments', 'Digiro'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'elegant-moments',
    index: '01',
    title: 'Elegant Moments',
    category: 'Full Stack Platform',
    year: 'Featured',
    summary: 'Luxury wedding planning platform with role-based workflows and booking management.',
    description:
      'A refined wedding planning web platform crafted to bring together curated event services, structured booking flows, and tailored role-based access in an elevated editorial interface.',
    contribution:
      'Designed and built the responsive React + Vite frontend alongside the Node.js, Express, and PostgreSQL backend architecture—implementing role-based functionality and end-to-end booking workflows.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL'],
    highlights: [
      'Editorial, luxury-oriented user interface',
      'Role-based access & tailored workflows',
      'Structured booking request management',
    ],
    liveUrl: 'https://elegantmoments.vercel.app/',
    previewType: 'elegant-moments',
    screenshot: elegantMoments1,
    screenshotAlt: 'Elegant Moments hero landing page showing Where Every Moment Becomes a Memory',
    gallery: [
      {
        src: elegantMoments1,
        alt: 'Elegant Moments hero section with editorial serif typography and navigation',
      },
      {
        src: elegantMoments2,
        alt: 'Elegant Moments Real Celebrations storytelling section',
      },
      {
        src: elegantMoments3,
        alt: 'Elegant Moments Signature Collections showcase cards',
      },
      {
        src: elegantMoments4,
        alt: 'Elegant Moments editorial quote and Begin Your Story call to action',
      },
    ],
  },
  {
    id: 'digiro',
    index: '02',
    title: 'Digiro',
    category: 'Web Experience',
    year: 'Featured',
    summary: 'Digital marketing website focused on visual clarity and responsive brand presentation.',
    description:
      'A marketing-oriented digital presence designed to present services clearly, guide visitor attention through structured sections, and maintain crisp responsiveness across screen sizes.',
    contribution:
      'Contributed to the visual design implementation, responsive interface architecture, and marketing-focused layout presentation.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    highlights: [
      'Marketing-oriented visual presentation',
      'Clean section hierarchy & navigation',
      'Responsive across desktop & mobile',
    ],
    liveUrl: 'https://www.digiro.in/',
    previewType: 'digiro',
  },
  {
    id: 'learnsphere',
    index: '03',
    title: 'LearnSphere',
    category: 'Education Platform',
    year: 'Ongoing',
    summary: 'Student learning platform featuring authentication and educational progress tracking.',
    description:
      'An educational platform built to support structured student access—combining account authentication with organized learning progress management.',
    contribution:
      'Implemented core student authentication flows, progress management interfaces, and foundational educational functionality.',
    technologies: ['Full Stack Web', 'Authentication', 'Progress Management'],
    highlights: [
      'Student authentication workflows',
      'Learning progress tracking interface',
      'Organized educational module structure',
    ],
    previewType: 'learnsphere',
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'trendzup',
    role: 'Full Stack Developer Intern',
    company: 'Trendzup Media Creation',
    period: 'July 2026 — Present',
    location: 'New Delhi',
    summary:
      'Worked on web development tasks supporting client-facing websites and responsive digital interfaces.',
    responsibilities: [
      'Developed and updated responsive web pages using core frontend technologies.',
      'Translated layout and design requirements into functional, browser-compatible interfaces.',
      'Assisted with testing, debugging, and refining UI behavior across screen sizes.',
      'Collaborated with the team to maintain clean code organization and iterative updates.',
    ],

  },
]

export const EDUCATION: EducationItem[] = [
  {
    id: 'degree',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Indira Gandhi National Open University (IGNOU)',
    period: '2023 — 2026',
    detail:
      'Focused on computer science fundamentals, programming, database management, and modern web application development.',
    isPlaceholder: false,
  },
  {
    id: 'higher-secondary',
    title: 'Intermediate (Higher Secondary)',
    institution: 'Govt. Senior Secondary School',
    period: '2021 — 2022',
    detail: 'Completed senior secondary education with a strong academic foundation.',
    isPlaceholder: false,
  },
]

export const CERTIFICATIONS: EducationItem[] = [
  {
    id: 'cert-1',
    title: 'Master Diploma in Computer Applications',
    institution: 'IICS, Subhash Nagar',
    period: '2023 — 2026',
    detail:
      'Completed structured training in full-stack web development alongside practical programming and software development skills.',
    isPlaceholder: false,
  },
  {
    id: 'cert-2',
    title: 'Continuous Full-Stack Learning',
    institution: 'Self-directed Study & Projects',
    period: 'Ongoing',
    detail: 'Actively deepening knowledge in modern frontend architecture, backend APIs, databases, and software engineering fundamentals.',
  },
]
