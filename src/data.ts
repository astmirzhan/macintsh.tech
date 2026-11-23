export type WinId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'stack'
  | 'hackathons'
  | 'background'
  | 'contact'
  | 'trash';

export interface WinConfig {
  title: string;
  /** Preferred width in px on desktop. */
  width: number;
  /** Initial position as a share of the free desktop area (0..1). */
  x: number;
  y: number;
  zoomable: boolean;
}

export const EMAIL = 'myssyrgaliyevm@gmail.com';
export const CV_URL = '/Mirzhan_Myssyrgaliyev_CV.pdf';
export const GITHUB_URL = 'https://github.com/astmirzhan';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mirzhan-myssyrgaliyev/';

export const WINDOWS: Record<WinId, WinConfig> = {
  about: { title: 'About.txt', width: 600, x: 0.04, y: 0.05, zoomable: true },
  projects: { title: 'Projects', width: 700, x: 0.3, y: 0.14, zoomable: true },
  experience: { title: 'Experience', width: 620, x: 0.12, y: 0.3, zoomable: true },
  stack: { title: 'Control Panel', width: 440, x: 0.52, y: 0.06, zoomable: true },
  hackathons: { title: 'Hackathons', width: 480, x: 0.44, y: 0.34, zoomable: true },
  background: { title: 'Background', width: 520, x: 0.22, y: 0.1, zoomable: true },
  contact: { title: 'Contact', width: 480, x: 0.36, y: 0.42, zoomable: false },
  trash: { title: 'Trash', width: 360, x: 0.58, y: 0.52, zoomable: true },
};

export const WIN_IDS = Object.keys(WINDOWS) as WinId[];

export const isWinId = (value: string): value is WinId => value in WINDOWS;

export const JOBS = [
  {
    when: 'Mar 2026 → Sep 2026 · Remote',
    title: 'IT Specialist, Smart Bus PV LLP',
    points: [
      'Developed and maintained web interfaces for a smart urban transportation platform with React and Next.js.',
      'Built RESTful backend services with Nest.js and managed PostgreSQL database interactions.',
      'Oversaw the full deployment pipeline and production maintenance on remote servers.',
    ],
  },
  {
    when: 'Nov 2025 → Feb 2026 · Astana',
    title: 'Software Engineer, AI Residence Kazakhstan LLP',
    points: [
      'Designed and shipped cross-platform mobile apps with React Native to the Apple App Store.',
      'Built full-stack web applications with React, Next.js and Nest.js, including a Python speech recognition module.',
      'Led the development lifecycle from concept to server deployment in a two-person team.',
    ],
  },
];

export const STACK = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Go (learning)'] },
  { group: 'Frameworks', items: ['React', 'Next.js', 'Nest.js', 'React Native'] },
  { group: 'Data and tools', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Git', 'Docker'] },
  { group: 'Spoken', items: ['Kazakh', 'Russian', 'English B2'] },
];

export const HACKATHONS = [
  { name: 'Business Cup 2.0', note: '24-hour product hackathon at Nazarbayev University, 14–15 Nov 2026, by AIESEC in NU and Zimran' },
  { name: 'Decentrathon 6.0', note: 'Grand Mobile case, Oct 2026' },
  { name: "Datathon'26", note: '17–18 Oct 2026, with ForteBank, DataSci and NU Impact Foundation' },
  { name: "Datasaur'26", note: '21–22 Feb 2026, with DataSci, Freedom Broker, NU Impact Foundation and Qazcode' },
  { name: 'Higgsfield.AI Prompt Engineering Competition', note: '2025' },
];

export const BACKGROUND = [
  {
    section: 'Education',
    tone: 'lime',
    items: [
      { name: 'Astana IT University', note: 'B.S. in Software Engineering, Sep 2024 – Jun 2027 (expected)' },
      { name: 'Schmalkalden University of Applied Sciences', note: 'Exchange semester in Software Engineering, Apr – Aug 2026' },
    ],
  },
  {
    section: 'Training',
    tone: 'lilac',
    items: [
      { name: 'EPAM Tech Orda, Java with AI Tools', note: 'Nov 2025 – Jun 2026' },
      { name: 'Tomorrow School, Astana Hub, Golang Development', note: 'Sep 2024 – present' },
    ],
  },
  {
    section: 'Certificates',
    tone: 'plain',
    items: [
      { name: 'AWS Academy Graduate, Cloud Foundations', note: 'Oct 2026' },
      { name: 'Cisco CCNA: Introduction to Networks', note: 'Nov 2026' },
    ],
  },
] as const;

export const TERMINAL_TEXT =
  '> ls ~/skills\nreact  next  nest  react-native\n\n> cat status.txt\nopen_to_work = true\n\n> ';
