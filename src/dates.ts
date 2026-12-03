const VILNIUS_DAY = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Vilnius' });

export const vilniusDay = (iso: string): string => VILNIUS_DAY.format(new Date(iso));
