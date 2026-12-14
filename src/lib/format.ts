const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "14 Dec 2026": unambiguous in every locale a reviewer might read from. */
export const formatDate = (date: Date): string => dateFormat.format(date);

/** ISO date for <time datetime>. */
export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);
