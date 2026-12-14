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
  headline: '{{CV_HEADLINE}}',
  location: '{{LOCATION}}',
  summary: '{{CV_SUMMARY}}',
  experience: [
    {
      organisation: '{{ORGANISATION}}',
      title: '{{TITLE}}',
      start: '{{START}}',
      highlights: ['{{HIGHLIGHT}}', '{{HIGHLIGHT}}'],
    },
    {
      organisation: '{{ORGANISATION}}',
      title: '{{TITLE}}',
      start: '{{START}}',
      end: '{{END}}',
      highlights: ['{{HIGHLIGHT}}', '{{HIGHLIGHT}}'],
    },
  ],
  education: [
    { institution: '{{INSTITUTION}}', qualification: '{{QUALIFICATION}}', end: '{{END}}' },
  ],
  skills: [
    { group: '{{SKILL_GROUP}}', items: ['{{SKILL}}', '{{SKILL}}'] },
    { group: '{{SKILL_GROUP}}', items: ['{{SKILL}}', '{{SKILL}}'] },
  ],
};
