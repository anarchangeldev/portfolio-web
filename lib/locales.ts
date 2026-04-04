export type Locale = 'en' | 'cs';

export interface LocaleDefinition {
  id: Locale;
  label: string;
}

export const locales: LocaleDefinition[] = [
  { id: 'en', label: 'EN' },
  { id: 'cs', label: 'CS' },
];

export const defaultLocale: Locale = 'en';
