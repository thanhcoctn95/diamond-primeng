export type LocaleCode = 'vi' | 'en';

export const SUPPORTED_LOCALES: LocaleCode[] = ['vi', 'en'];

let currentLocale: LocaleCode = 'vi';

export function getCurrentLocale(): LocaleCode {
  return currentLocale;
}

export function setCurrentLocale(locale: LocaleCode): void {
  currentLocale = locale;
}

export function isSupportedLocale(
  locale: string | null | undefined,
): locale is LocaleCode {
  return !!locale && SUPPORTED_LOCALES.includes(locale as LocaleCode);
}
