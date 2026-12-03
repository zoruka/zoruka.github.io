export const links = {
  github: 'https://github.com/zoruka',
  twitter: 'https://twitter.com/_zoruka',
  linkedIn: 'https://www.linkedin.com/in/felipejmendes',
};

export const jobs = [
  {
    company: 'WalletConnect / Reown',
    role: 'Software Engineer',
    dates: 'JUL 2024 — PRESENT',
    location: 'Remote',
    url: 'https://walletconnect.com/',
    description: [
      'I joined WalletConnect primarily as a frontend developer working on AppKit.',
      'I later joined the Cloud team and helped build the Reown Dashboard.',
      'I now work on the Core team, building infrastructure for WalletConnect Pay.',
    ],
  },
  {
    company: 'Fleek',
    role: 'Lead Frontend Engineer',
    dates: 'OCT 2021 — MAY 2024',
    location: 'Remote',
    url: 'https://fleek.xyz',
    description: [
      'I led the redesign of the Fleek web application’s architecture.',
      'I built interfaces and smart contract integrations for decentralized products.',
    ],
  },
  {
    company: 'KeyMax',
    role: 'Software Engineer',
    dates: 'JUL 2019 — OCT 2021',
    location: 'On-site · Santa Rita do Sapucaí, Brazil',
    url: 'https://keymax.com.br',
    description: [
      'I developed software for IoT projects, with a focus on Smart EPI.',
      'I built its management dashboard and integrated it with IoT devices that controlled safety equipment distribution to factory workers.',
    ],
  },
  {
    company: 'ICC',
    role: 'Software Development Intern',
    dates: 'JUL 2017 — MAY 2019',
    location: 'On-site · Santa Rita do Sapucaí, Brazil',
    url: 'https://inatel.br/icc',
    description: [
      'I developed iOS and Android applications for client companies.',
      'I learned software development principles through practical work in a software development team.',
    ],
  },
] as const;

export type Project = {
  title: string;
  category: string;
  role: string;
  dates: string;
  lead: string;
  description: string;
  stack: string[];
  openSource?: boolean;
  contributions?: string[];
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    title: 'WalletConnect Pay',
    category: 'PAYMENTS / BACKEND INFRASTRUCTURE',
    role: 'Senior Software Engineer',
    dates: 'Since 2026',
    lead: 'Stablecoin and crypto payments for merchants and payment providers.',
    description:
      'I work with other engineers on the Core team to build backend infrastructure for secure payments across chains.',
    contributions: [
      'Developed a sanctions screening system with latency under 80 ms.',
      'Integrated multiple exchanges into the payment flow.',
      'Implemented the payment flow for the Solana network.',
    ],
    stack: ['Rust', 'DynamoDB', 'AWS deployments', 'Ethereum', 'Solana'],
    links: [
      { label: 'View product', url: 'https://walletconnect.com/payments' },
      {
        label: 'Documentation',
        url: 'https://docs.walletconnect.com/payments',
      },
    ],
  },
  {
    title: 'Reown Dashboard',
    category: 'PRODUCT / ANALYTICS',
    role: 'Senior Software Engineer',
    dates: '2025',
    lead: 'Analytics and user insights for Reown customers.',
    description:
      'I developed customer-facing analytics and user insight features for the Reown Dashboard.',
    stack: ['TypeScript', 'Next.js', 'Cloudflare', 'Supabase'],
    links: [{ label: 'View product', url: 'https://dashboard.reown.com/' }],
  },
  {
    title: 'Reown AppKit',
    category: 'SDK / INTEGRATIONS',
    role: 'Senior Software Engineer',
    dates: '2024–2025',
    lead: 'Wallet integrations for Solana and Bitcoin.',
    description:
      'I developed multi-chain adapters for AppKit, an SDK that connects web applications to wallets.',
    stack: ['TypeScript', 'Solana', 'Bitcoin', 'Web3'],
    openSource: true,
    links: [
      { label: 'View demo', url: 'https://demo.reown.com/' },
      { label: 'Source code', url: 'https://github.com/reown-com/appkit' },
    ],
  },
  {
    title: 'Fleek platform',
    category: 'PLATFORM / ARCHITECTURE',
    role: 'Lead Frontend Engineer',
    dates: '2023–2024',
    lead: 'A new frontend architecture for decentralized hosting.',
    description:
      'I led the redesign of the web application’s architecture. I also helped define the product and implement the team’s design system.',
    stack: ['Next.js', 'TypeScript', 'GraphQL', 'AWS'],
    links: [{ label: 'View product', url: 'https://app.fleek.xyz' }],
  },
  {
    title: 'Japanesefy',
    category: 'PERSONAL / EDUCATION',
    role: 'Personal Project',
    dates: 'Since 2024',
    lead: 'A daily game for learning Japanese vocabulary.',
    description:
      'I built a web application that uses spaced repetition to help people learn and remember Japanese vocabulary.',
    stack: ['Next.js', 'TypeScript', 'Tailwind'],
    links: [{ label: 'View project', url: 'https://japanesefy.com' }],
  },
];

export const additionalProjects = [
  {
    title: 'Non-fungible Apps',
    description: 'Solidity contracts and web integration',
    dates: '2022–2023',
    url: 'https://github.com/fleekxyz/non-fungible-apps',
    openSource: true,
  },
  {
    title: 'Sonic',
    description: 'Trading interface on the Internet Computer',
    dates: '2021–2022',
    url: 'https://app.sonic.ooo/swap',
    openSource: false,
  },
  {
    title: 'EthTracker',
    description: 'Ethereum balances and transactions',
    dates: '2024',
    url: 'https://ethtracker.zoruka.xyz/',
    openSource: false,
  },
] as const;
