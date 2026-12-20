/**
 * Identity and contact details, used by the header, footer, home page, CV and
 * meta tags. The site URL is not here: it lives in astro.config.mjs (`site`).
 */
interface Site {
  name: string;
  /** Shown as the home page headline and the default meta description. */
  oneLiner: string;
  /** Two sentences on experience, under the headline. */
  intro: string;
  email: string;
  github: string;
  linkedin: string;
}

export const site: Site = {
  name: 'Itamar Badash',
  oneLiner: 'I build web apps that are fast, accessible and easy to change.',
  intro:
    "I'm a senior front-end developer with 6+ years across the stack. At Elastic I led the core product's migration from Angular to React, from architecture to production rollout.",
  email: 'itamar.badash@gmail.com',
  github: 'https://github.com/jafuli',
  linkedin: 'https://www.linkedin.com/in/itamar-badash-6456951ab/',
};
