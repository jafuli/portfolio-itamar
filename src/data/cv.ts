/**
 * The CV: the single source for /cv (screen and print) and for the
 * Experience block on the home page. Contact details come from site.ts.
 */

export interface Role {
  organisation: string;
  title: string;
  location?: string;
  /** Display strings, e.g. "2022". `end` omitted means "Present". */
  start: string;
  end?: string;
  /** One line each, outcome first. */
  highlights: string[];
}

export interface Education {
  institution: string;
  qualification: string;
  start?: string;
  end: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface CV {
  headline: string;
  location: string;
  summary: string;
  experience: Role[];
  education: Education[];
  skills: SkillGroup[];
}

export const cv: CV = {
  headline: 'Senior Front End Developer',
  location: 'Tel Aviv, Israel',
  summary:
    'Versatile developer with 6+ years of experience building scalable web applications across the full stack. Strong cross-functional collaboration, clear communication, ownership, and a focus on shipping quality products.',
  experience: [
    {
      organisation: 'Elastic',
      title: 'Senior Front End Developer',
      start: '2023',
      end: '2026',
      highlights: [
        'Led the end-to-end migration of the core product from Angular to React: architecture, choice of tech stack, UX/UI decisions, testing strategy and production rollout.',
        'Worked with product, design and backend on cross-team projects, from design to production, including code reviews, architecture discussions and shared API definitions.',
        'Worked extensively with the EUI design library and Elastic Charts, and designed complex custom components where EUI fell short.',
        'Code quality: strict TypeScript, unit and integration testing, TDD, and E2E testing with Synthetics.',
        'Tech: React, Angular, Zustand, LaunchDarkly feature gating, RBAC, EBT, APM-RUM, Synthetics.',
      ],
    },
    {
      organisation: 'Opster (acquired by Elastic in 2023)',
      title: 'Front End Developer',
      start: '2021',
      end: '2023',
      highlights: [
        "Built and owned Opster's OpenSearch & Elasticsearch observability dashboards and tools end to end, from scratch.",
        'Shipped major releases on schedule with product, design and backend.',
        'Tech: Angular, NgRx, Highcharts, PrimeNG, Service Workers, EBT, APM-RUM, Synthetics, FullStory.',
      ],
    },
    {
      organisation: 'Bank Hapoalim',
      title: 'Junior Java / Fullstack Developer',
      start: '2020',
      end: '2021',
      highlights: [
        'Contributed to internal client- and server-side microservices used by employees.',
        'Built Angular front-end modules integrated with secure REST APIs.',
        'Agile sprints, code reviews, bi-weekly production deployments.',
      ],
    },
  ],
  education: [
    {
      institution: 'John Bryce, Tel Aviv',
      qualification: 'Java Full Stack Developer Course',
      start: '2019',
      end: '2020',
    },
    {
      institution: 'Tel Aviv University',
      qualification: 'B.Sc. Biology and Life Sciences',
      start: '2012',
      end: '2016',
    },
  ],
  skills: [
    {
      group: 'Client side',
      items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    },
    { group: 'Server side', items: ['Java', 'Spring Boot', 'MySQL', 'MongoDB', 'Microservices'] },
    { group: 'Tools & AI-assisted', items: ['GitHub', 'Claude Code'] },
    { group: 'Languages', items: ['Hebrew (native)', 'English (fluent)', 'French (basic)'] },
  ],
};
