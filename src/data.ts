export type WinId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'stack'
  | 'hackathons'
  | 'background'
  | 'contact'
  | 'trash'
  | 'app';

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
  /** One window that shows the live site of whichever project was opened. */
  app: { title: 'App', width: 1100, x: 0.16, y: 0.02, zoomable: true },
};

export const WIN_IDS = Object.keys(WINDOWS) as WinId[];

/** Windows that have a desktop icon (the app window opens from a project card). */
export type IconId = Exclude<WinId, 'app'>;
export const ICON_IDS = WIN_IDS.filter((id): id is IconId => id !== 'app');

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

export type ArtTone = 'lime' | 'lilac' | 'violet' | 'ink' | 'paper' | 'screen';

export interface Project {
  title: string;
  about: string;
  tech: string;
  /** Cover: a custom one by key, or a generic pixel card with a label and chips. */
  art: { custom: 'k7' | 'arb' } | { tone: ArtTone; label: string; chips: string[] };
  links: Array<{ label: string; href: string }>;
  /** Live site shown inside the app window; only for deployed projects that allow embedding. */
  embed?: { name: string; url: string };
}

export const PROJECTS: Project[] = [
  {
    title: 'Ayeka',
    about:
      'Face unlock and a Dynamic Island for the Mac notch: music, clipboard, shelf and calendar. Runs fully on-device. A live macOS app with its own site.',
    tech: 'Swift · SwiftUI · macOS',
    art: { tone: 'ink', label: 'Ayeka', chips: ['face unlock', 'notch', 'on-device'] },
    links: [{ label: 'ayeka.app ↗', href: 'https://ayeka.app/' }],
  },
  {
    title: 'TripDrip',
    about:
      'A travel PWA for tourists in Kazakhstan. Ask a verified local for help, show Kazakh phrases, use an SOS guide in airplane mode, and collect coins on routes for partner discounts.',
    tech: 'Órleu Hack 2026 · team of 3 · Go · PostgreSQL · React 19 · TypeScript · PWA · EN / RU / KZ',
    art: { tone: 'violet', label: 'TripDrip', chips: ['Qonaq', 'offline SOS', 'EN·RU·KZ'] },
    embed: { name: 'TripDrip', url: 'https://tripdrip.macintsh.tech' },
    links: [
      { label: 'Live app ↗', href: 'https://tripdrip.macintsh.tech' },
      { label: 'Source ↗', href: 'https://github.com/astmirzhan/TripDrip' },
    ],
  },
  {
    title: 'BCC Requirements Validator',
    about:
      'An AI agent that reviews a requirements document before development starts. It checks every requirement against ISO/IEC/IEEE 29148 and IEEE 830 and ties each defect to a line.',
    tech: 'BCC-HUB × MNU FinTech Hackathon · Python · Gemini · local Ollama',
    art: { tone: 'paper', label: 'Req ✓', chips: ['ISO 29148', '73 defects', 'verdict'] },
    links: [{ label: 'Source & demo ↗', href: 'https://github.com/astmirzhan/BCC-Requirements-Validator' }],
  },
  {
    title: 'CashGuard',
    about:
      'Finds cash-discipline violations in checkout camera video. A vision-language model answers yes/no questions per rule, and each finding comes with a timecode, evidence frames and the National Bank rule.',
    tech: "ForteBank Datathon'26 · team Farmers · Python · FastAPI · Qwen2.5-VL · vLLM · Next.js",
    art: { tone: 'ink', label: 'CashGuard', chips: ['10 rules', 'timecodes', 'on-premise'] },
    links: [{ label: 'Source ↗', href: 'https://github.com/astmirzhan/CashGuard' }],
  },
  {
    title: 'K7 — your goal is a quest',
    about:
      'Turns a personal goal into a short quest. Pick three goals, get a quest map for your city, and meet people nearby starting the same thing. Co-op stages need a second person, so every badge is earned together.',
    tech: 'Business Cup 2.0 · 24h · Next.js 16 · React 19 · TypeScript · Supabase (RLS) · Stripe · Gemini · Vitest · Playwright',
    art: { custom: 'k7' },
    embed: { name: 'K7', url: 'https://k7-indol.vercel.app' },
    links: [
      { label: 'Live app ↗', href: 'https://k7-indol.vercel.app' },
      { label: 'Source ↗', href: 'https://github.com/astmirzhan/K7' },
    ],
  },
  {
    title: 'Bloom',
    about: 'Convert, crop, compress and share files on a Mac from a glass wheel. Free, offline and open source.',
    tech: 'Swift · macOS · open source',
    art: { tone: 'lilac', label: 'Bloom', chips: ['convert', 'crop', 'share'] },
    links: [{ label: 'Source ↗', href: 'https://github.com/astmirzhan/Bloom' }],
  },
  {
    title: 'Qazaq Loc QA',
    about: 'A localization QA tool for Kazakh ARB files, built by our team for the Grand Mobile case at Decentrathon 6.0.',
    tech: 'Decentrathon 6.0 · Oct 2026 · team project · Python',
    art: { custom: 'arb' },
    links: [{ label: 'Source ↗', href: 'https://github.com/astmirzhan/Grand-Mobile-Decentrathon-6.0' }],
  },
  {
    title: 'E-Prescription Platform',
    about:
      'Diploma project: EDS-signed electronic prescriptions for prescription-only medicines in Kazakhstan. A rotating QR at the pharmacy, and a prescription can never be dispensed twice.',
    tech: 'Diploma · Astana IT University · team project · in progress',
    art: { tone: 'screen', label: 'Rx', chips: ['EDS', 'QR', 'no reuse'] },
    links: [
      {
        label: 'Source ↗',
        href: 'https://github.com/astmirzhan/Development-of-centralized-electronic-medical-prescription-platform',
      },
    ],
  },
  {
    title: 'Chill Pub',
    about: 'Table booking and an AI administrator in WhatsApp for a restaurant.',
    tech: 'TypeScript · Fastify · Prisma · React · PostgreSQL · private repo',
    art: { tone: 'lime', label: 'Chill Pub', chips: ['booking', 'WhatsApp AI'] },
    links: [],
  },
  {
    title: 'Library Management System',
    about: 'A full-stack library app with three roles: readers borrow and review books, librarians run loans, admins see the numbers.',
    tech: 'Java · Spring MVC · Spring Security · PostgreSQL · Thymeleaf · JUnit 5',
    art: { tone: 'paper', label: 'Library', chips: ['reader', 'librarian', 'admin'] },
    links: [{ label: 'Source ↗', href: 'https://github.com/astmirzhan/Library-Management-System' }],
  },
  {
    title: 'Catastrophic forgetting: full fine-tuning vs LoRA',
    about: 'A research experiment on how much small LLMs forget after fine-tuning, comparing full fine-tuning with LoRA.',
    tech: 'Research · Python · small LLMs',
    art: { tone: 'lilac', label: 'FFT vs LoRA', chips: ['LLM', 'research'] },
    links: [{ label: 'Source ↗', href: 'https://github.com/astmirzhan/Catastrophic-Forgetting-Fft-vs-Lora' }],
  },
  {
    title: 'Onion Taxi',
    about: 'A decentralized crowdfunding dApp with ERC-20 reward tokens, escrow, refunds, platform fees and DAO governance.',
    tech: 'Team project · JavaScript · Solidity',
    art: { tone: 'ink', label: 'Onion Taxi', chips: ['ERC-20', 'escrow', 'DAO'] },
    links: [{ label: 'Source ↗', href: 'https://github.com/astmirzhan/Onion-Taxi' }],
  },
  {
    title: 'CityFlow',
    about: 'An offline walking-route planner for Android that fits the walk into your time and interests.',
    tech: 'Kotlin · Android · offline',
    art: { tone: 'lime', label: 'CityFlow', chips: ['offline', 'routes'] },
    links: [{ label: 'Source ↗', href: 'https://github.com/astmirzhan/CityFlow' }],
  },
  {
    title: 'FinPilot',
    about: 'An Android portfolio tracker: assets, risk, diversification and allocation in one place.',
    tech: 'Kotlin · Android',
    art: { tone: 'screen', label: 'FinPilot', chips: ['assets', 'risk'] },
    links: [{ label: 'Source ↗', href: 'https://github.com/astmirzhan/FinPilot' }],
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
  { name: "Datathon'26", note: '17–18 Oct 2026, with ForteBank, DataSci and NU Impact Foundation · built CashGuard' },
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
