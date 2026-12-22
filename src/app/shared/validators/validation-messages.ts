import type { ValidationErrors } from '@angular/forms';
import {
  resolveValidationMessageDescriptor,
  type TranslationParams,
} from '@/shared/i18n/validation-message-registry';

type TranslateFn = (key: string, params?: TranslationParams) => string;

const fallbackTranslate: TranslateFn = (key, params) => {
  if (!params) return key;

  return Object.entries(params).reduce(
    (message, [paramKey, value]) =>
      message.replaceAll(`{${paramKey}}`, String(value)),
    key,
  );
};

export function getValidationMessage(
  errors: ValidationErrors | null | undefined,
  label: string = '',
  translate: TranslateFn = fallbackTranslate,
): string | null {
  const descriptor = resolveValidationMessageDescriptor(errors, label);
  if (!descriptor) return null;
  return translate(descriptor.key, descriptor.params);
}
