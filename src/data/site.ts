export interface Publication {
  id: string;
  title: string;
  authors: { name: string; isSelf?: boolean }[];
  venue: string;
  year: string;
  doi?: string;
  arxiv?: string;
  code?: string;
  tag: string;
  published?: boolean;
  bibtex: string;
}

export interface Project {
  name: string;
  description: string;
  role: string;
  stack: string;
  href?: string;
  badge?: string;
  secondaryHref?: { label: string; href: string };
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  orgHref?: string;
  location?: string;
  summary?: string;
  highlights?: string[];
}

export const SITE = {
  name: 'Xiaotian Jin',
  chineseName: '金啸天',
  title: 'Xiaotian Jin — AI Agent Engineer & Ph.D. in Statistics',
  description:
    'AI Agent Engineer at Ainvest (Ainvest AIME financial AI agent architecture) and Ph.D. in Statistics from KAUST. Building production agent harnesses, sandboxed execution runtimes, memory systems, and probabilistic computing tools.',
  url: 'https://mugglejinx.github.io',
  email: 'jin.xiaotian.kim@gmail.com',
  github: 'https://github.com/MuggleJinx',
  linkedin: 'https://www.linkedin.com/in/xiaotian-jin-ba7786134',
  cvEn: '/pdf/resume-xiaotian-en.pdf',
  cvZh: '/pdf/resume-xiaotian-zh.pdf',
  portrait: '/img/prof_pic.jpg',
  location: 'China',
  company: 'Ainvest',
  companyUrl: 'https://www.ainvest.com/',
  affiliation: 'KAUST',
  affiliationUrl: 'https://www.kaust.edu.sa/en/',
  group: 'Stochastic Processes and Applied Statistics',
  groupUrl: 'https://cemse.kaust.edu.sa/stochproc',
  advisor: 'David Bolin',
  advisorUrl: 'https://www.kaust.edu.sa/en/study/faculty/david-bolin',
  focusTags: [
    'Agent Systems & Harness',
    'Sandboxed Execution',
    'Multi-Agent Orchestration',
    'Memory & Context Engineering',
    'Agent Observability',
    'Probabilistic Modeling',
  ],
};

export const PUBLICATIONS: Publication[] = [
  {
    id: 'saduakhas2026nugget',
    title:
      'Incorporating Correlated Nugget Effects in Multivariate Spatial Models: An Application to Argo Ocean Data',
    authors: [
      { name: 'D. Saduakhas' },
      { name: 'D. Bolin' },
      { name: 'X. Jin', isSelf: true },
      { name: 'A. B. Simas' },
      { name: 'J. Wallin' },
    ],
    venue: 'The Annals of Applied Statistics, 20(2), 1187–1207',
    year: '2026',
    doi: 'https://doi.org/10.1214/26-AOAS2194',
    arxiv: 'https://arxiv.org/abs/2506.03042',
    tag: 'AOAS',
    published: true,
    bibtex: `@article{saduakhas2026nugget,
  title   = {Incorporating Correlated Nugget Effects in Multivariate Spatial Models: An Application to Argo Ocean Data},
  author  = {Saduakhas, D. and Bolin, D. and Jin, X. and Simas, A. B. and Wallin, J.},
  journal = {The Annals of Applied Statistics},
  volume  = {20},
  number  = {2},
  pages   = {1187--1207},
  year    = {2026},
  doi     = {10.1214/26-AOAS2194}
}`,
  },
  {
    id: 'bolin2026unified',
    title:
      'A Unified and Computationally Efficient Non-Gaussian Statistical Modeling Framework',
    authors: [
      { name: 'D. Bolin' },
      { name: 'X. Jin', isSelf: true },
      { name: 'A. B. Simas' },
      { name: 'J. Wallin' },
    ],
    venue: 'arXiv preprint arXiv:2602.23987',
    year: '2026',
    arxiv: 'https://arxiv.org/abs/2602.23987',
    code: 'https://github.com/MuggleJinx/LLNGM-code',
    tag: 'Preprint',
    bibtex: `@article{bolin2026unified,
  title   = {A Unified and Computationally Efficient Non-Gaussian Statistical Modeling Framework},
  author  = {Bolin, D. and Jin, X. and Simas, A. B. and Wallin, J.},
  journal = {arXiv preprint arXiv:2602.23987},
  year    = {2026}
}`,
  },
  {
    id: 'awadelkarim2026geometric',
    title:
      'Geometric ergodicity of Gibbs samplers for linear latent models with GIG variance mixtures',
    authors: [
      { name: 'E. Awadelkarim' },
      { name: 'D. Bolin' },
      { name: 'X. Jin', isSelf: true },
      { name: 'A. Simas' },
      { name: 'J. Wallin' },
    ],
    venue: 'arXiv preprint arXiv:2602.07944',
    year: '2026',
    arxiv: 'https://arxiv.org/abs/2602.07944',
    code: 'https://github.com/MuggleJinx/Gibbs-LLNGM-Simulation',
    tag: 'Preprint',
    bibtex: `@article{awadelkarim2026geometric,
  title   = {Geometric ergodicity of Gibbs samplers for linear latent models with GIG variance mixtures},
  author  = {Awadelkarim, E. and Bolin, D. and Jin, X. and Simas, A. and Wallin, J.},
  journal = {arXiv preprint arXiv:2602.07944},
  year    = {2026}
}`,
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'Ainvest AIME',
    role: 'Lead Architect · Ainvest',
    badge: 'Production System',
    description:
      'End-to-end financial AI agent platform architecture spanning agent harness, isolated cloud/local sandbox execution, durable event streaming, unified memory service, and real-time execution observability.',
    stack: 'TypeScript · Python',
  },
  {
    name: 'CAMEL',
    role: 'Core Contributor · Top 5%',
    description:
      'Open-source multi-agent framework. Contributed to ChatAgent, Workforce orchestration, MCP client/server runtime support, and agent workflow memory.',
    stack: 'Python',
    href: 'https://github.com/camel-ai/camel',
    secondaryHref: {
      label: 'Docs',
      href: 'https://docs.camel-ai.org/',
    },
  },
  {
    name: 'ngme2',
    role: 'Main Developer · Open Source',
    description:
      'High-performance R/C++ statistical modeling package for latent non-Gaussian processes, featuring a clean modeling interface and custom numerical optimization backends.',
    stack: 'R · C++',
    href: 'https://davidbolin.github.io/ngme2',
    secondaryHref: {
      label: 'GitHub',
      href: 'https://github.com/davidbolin/ngme2',
    },
  },
  {
    name: 'MCPify',
    role: 'Creator · CAMEL-AI',
    description:
      'Open-source developer tool that wraps existing APIs into Model Context Protocol servers, enabling rapid tool integration across agent ecosystems.',
    stack: 'Python',
    href: 'https://github.com/camel-ai/mcpify',
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    period: '2026.06 – Present',
    title: 'AI Agent Engineer',
    org: 'Ainvest',
    orgHref: 'https://www.ainvest.com/',
    summary:
      'Leading the backend and runtime architecture of Ainvest AIME, a production financial AI agent platform supporting both isolated cloud sandboxes and local device execution.',
    highlights: [
      'Architected the modular agent backend separating interaction gateways, streaming orchestration, unified personal memory, and execution runtimes.',
      'Designed the agent harness, durable cloud execution runtime, and cross-device session recovery for reliable long-running agent tasks.',
      'Built local execution observability consoles and scoped automated verification workflows to coordinate parallel multi-service engineering.',
    ],
  },
  {
    period: '2024.12 – 2025.11',
    title: 'AI Agent Engineering Intern',
    org: 'CAMEL-AI',
    orgHref: 'https://github.com/camel-ai/camel',
    summary:
      'Core contributor to the open-source CAMEL multi-agent framework, focusing on agent runtime orchestration, tool protocols, and workflow memory.',
    highlights: [
      'Top 5% contributor across core multi-agent modules including ChatAgent and Workforce.',
      'Researched and implemented workflow memory mechanisms for autonomous CLI agents to improve context retention and self-correction.',
      'Built MCP client/server runtime support and created the open-source MCPify tool.',
    ],
  },
  {
    period: '2021 – 2026',
    title: 'Main Developer',
    org: 'ngme2 R/C++ Package',
    orgHref: 'https://davidbolin.github.io/ngme2',
    summary:
      'Architected the R modeling interface and C++ numerical optimization backend (SGD, MCMC, sparse linear algebra) for latent non-Gaussian processes.',
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    period: '2022.01 – 2026.04',
    title: 'Ph.D. in Statistics',
    org: 'King Abdullah University of Science and Technology (KAUST)',
    orgHref: 'https://www.kaust.edu.sa/en/',
    location: 'Thuwal, Saudi Arabia',
    summary: 'Advised by David Bolin · Stochastic Processes and Applied Statistics group.',
  },
  {
    period: '2020.09 – 2021.12',
    title: 'M.S. in Statistics',
    org: 'King Abdullah University of Science and Technology (KAUST)',
    orgHref: 'https://www.kaust.edu.sa/en/',
    location: 'Thuwal, Saudi Arabia',
    summary: 'Advised by David Bolin.',
  },
  {
    period: '2016.09 – 2020.06',
    title: 'B.S. in Computer Science (Minor in Mathematics)',
    org: 'Wenzhou-Kean University',
    orgHref: 'https://www.wku.edu.cn/en',
    location: 'Wenzhou, China',
  },
];
