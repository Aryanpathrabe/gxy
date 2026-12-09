// Replace this sample content with your own information. Empty link values keep
// links hidden until you have a destination to share.
export const chapters = [
  { id: 'home', label: 'Home', number: '01' },
  { id: 'about', label: 'About', number: '02' },
  { id: 'skills', label: 'Skills', number: '03' },
  { id: 'experience', label: 'Experience', number: '04' },
  { id: 'education', label: 'Education', number: '05' },
  { id: 'certifications', label: 'Certifications', number: '06' },
  { id: 'projects', label: 'Projects', number: '07' },
  { id: 'achievements', label: 'Achievements', number: '08' },
  { id: 'contact', label: 'Contact', number: '09' },
];

export const profile = {
  name: 'Alex Morgan',
  role: 'Creative developer & designer',
  headline: 'Building things worth exploring.',
  intro: 'I’m Alex, a creative developer making thoughtful digital experiences with a little room for wonder.',
  about: [
    'I turn complicated ideas into approachable things people can use. My favorite projects make a small, everyday task feel clearer, faster, or a little more delightful.',
    'I work across design and code, from early sketches to the last accessibility pass. Away from the screen, I’m usually following a trail, making a playlist, or looking for an excuse to open a field guide.',
  ],
  location: 'Portland, Oregon',
  email: 'alex.morgan@example.com',
  socials: { github: '', linkedin: '' },
  resumeUrl: import.meta.env.BASE_URL + 'alex-morgan-resume.pdf',
};

export const skills = [
  {
    name: 'Frontend engineering',
    description: 'Fast, accessible interfaces that hold up across screens.',
    items: ['React', 'TypeScript', 'CSS', 'HTML', 'Vite'],
  },
  {
    name: 'Design & prototyping',
    description: 'From early sketches to systems that teams can use.',
    items: ['Figma', 'Design systems', 'Prototyping', 'Interaction design'],
  },
  {
    name: 'Quality & collaboration',
    description: 'Careful testing and clear decisions at every handoff.',
    items: ['Accessibility', 'Playwright', 'Performance', 'Git'],
  },
];

export const experience = [
  {
    role: 'Frontend developer',
    organization: 'Northline Studio',
    period: '2024–Present',
    description: 'Build interfaces for small teams working on education, travel, and sustainable retail.',
    details: [
      'Created a shared library of keyboard-friendly form and navigation components.',
      'Partnered with designers to simplify onboarding and keep the mobile experience fast.',
    ],
  },
  {
    role: 'Product design intern',
    organization: 'Fieldwork Digital',
    period: '2023',
    description: 'Prototyped and tested tools for a neighborhood volunteering platform.',
    details: [
      'Ran usability sessions and translated findings into clearer schedules and sign-up flows.',
      'Documented component states and interaction patterns for the engineering team.',
    ],
  },
];

export const education = [
  {
    title: 'B.S. in Interaction Design',
    organization: 'Cascadia Institute of Design',
    period: '2020–2024',
    description: 'Studied accessible interfaces, research methods, and creative coding. Capstone explored wayfinding for first-time visitors.',
  },
];

export const certifications = [
  {
    title: 'Accessible Web Foundations',
    organization: 'Open Workshop Academy',
    period: '2024',
    description: 'Training in semantic HTML, keyboard interaction, and manual accessibility testing.',
  },
  {
    title: 'Design Systems in Practice',
    organization: 'Interface Study Lab',
    period: '2023',
    description: 'A practical course on component APIs, design tokens, and maintaining shared libraries.',
  },
];

export const projects = [
  {
    id: 'trail-log',
    title: 'Trail Log',
    category: 'Web apps',
    description: 'A pocket-sized field journal for keeping track of hikes, favorite viewpoints, and the things you notice along the way.',
    tags: ['React', 'IndexedDB', 'PWA'],
    highlights: ['Save notes offline and find them by trail or date.', 'Install the journal on a phone for quick access in the field.'],
    githubUrl: '',
    demoUrl: '',
    accent: 'pine',
    sample: true,
  },
  {
    id: 'tide-table',
    title: 'Tide Table',
    category: 'Data tools',
    description: 'A small data explorer that turns coastal tide predictions into a legible daily chart for planning a visit to the shore.',
    tags: ['TypeScript', 'D3', 'Data visualization'],
    highlights: ['Compare two example days with a chart and a matching text table.', 'Read sample high and low tides on a phone without scrolling sideways.'],
    githubUrl: '',
    demoUrl: import.meta.env.BASE_URL + 'demos/tide-table/',
    accent: 'ocean',
    sample: true,
  },
  {
    id: 'common-ground',
    title: 'Common Ground',
    category: 'Design systems',
    description: 'A flexible component library for community spaces, with a focus on approachable forms and accessible event listings.',
    tags: ['Figma', 'Tokens', 'Storybook'],
    highlights: ['Share color, type, and spacing tokens between design and code.', 'Document loading, empty, and error states alongside the default examples.'],
    githubUrl: '',
    demoUrl: '',
    accent: 'sunflower',
    sample: true,
  },
  {
    id: 'soft-sounds',
    title: 'Soft Sounds',
    category: 'Web apps',
    description: 'An ambient sound mixer with a tactile interface for combining rain, wind, and other quiet background sounds.',
    tags: ['Web Audio', 'CSS', 'Accessibility'],
    highlights: ['Adjust individual sound layers with keyboard-friendly sliders.', 'Save a mix as a preset and return to it later.'],
    githubUrl: '',
    demoUrl: '',
    accent: 'plum',
    sample: true,
  },
];

export const achievements = [
  {
    title: 'Community Choice',
    organization: 'Cascadia Student Showcase',
    period: '2024',
    description: 'Audience recognition for an interactive wayfinding prototype.',
  },
  {
    title: 'Design Mentor',
    organization: 'Open Studio Nights',
    period: '2023–Present',
    description: 'Volunteer portfolio reviews and beginner-friendly frontend workshops.',
  },
];
