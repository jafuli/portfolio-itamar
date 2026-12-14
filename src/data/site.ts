/**
 * Identity and contact details, used by the header, footer, home page, CV and
 * meta tags. The site URL is not here: it lives in astro.config.mjs (`site`).
 */
import experienceDiagram from '../assets/placeholders/diagram.svg';
import type { Figure } from './types';

interface Site {
  name: string;
  /** Shown as the home page headline and the default meta description. */
  oneLiner: string;
  /** Two sentences on experience, under the headline. */
  intro: string;
  email: string;
  github: string;
  linkedin: string;
  /** The one diagram in the home page's Experience block. */
  experienceDiagram?: Figure;
}

export const site: Site = {
  name: 'Itamar Badash',
  oneLiner: '{{ONE_LINER}}',
  intro: '{{TWO_SENTENCES_ON_EXPERIENCE}}',
  email: '{{EMAIL}}',
  github: 'https://github.com/jafuli',
  linkedin: '{{LINKEDIN_URL}}',
  experienceDiagram: {
    src: experienceDiagram,
    alt: '{{EXPERIENCE_DIAGRAM_ALT}}',
  },
};
