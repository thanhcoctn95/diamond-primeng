import { Injectable, signal } from '@angular/core';
import { enLocale } from '@/shared/i18n/locales/en';
import { viLocale } from '@/shared/i18n/locales/vi';
import { setCurrentLocale, type LocaleCode } from '@/shared/i18n/locale-state';

interface LocaleDictionary {
  [key: string]: string | LocaleDictionary;
}

const LOCALES: Record<LocaleCode, LocaleDictionary> = {
  vi: viLocale,
  en: enLocale,
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly locale = signal<LocaleCode>('vi');

  setLocale(locale: LocaleCode): void {
    setCurrentLocale(locale);
    this.locale.set(locale);
  }

  t(key: string, params?: Record<string, string | number>): string {
    const template = this.resolveKey(LOCALES[this.locale()], key) ?? key;

    if (!params) return template;

    return Object.entries(params).reduce(
      (message, [paramKey, value]) =>
        message.replaceAll(`{${paramKey}}`, String(value)),
      template,
    );
  }

  private resolveKey(
    dictionary: LocaleDictionary,
    key: string,
  ): string | undefined {
    return key.split('.').reduce<unknown>((acc, part) => {
      if (acc && typeof acc === 'object' && part in acc) {
        return (acc as Record<string, unknown>)[part];
      }
      return undefined;
    }, dictionary) as string | undefined;
  }
}
