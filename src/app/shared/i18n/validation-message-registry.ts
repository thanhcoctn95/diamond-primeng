import type { ValidationErrors } from '@angular/forms';
import {
  VALIDATION_ERROR_PRIORITY,
  type ValidationErrorKey,
} from '@/shared/i18n/validation-error-priority';

export type TranslationParams = Record<string, string | number>;

export type ValidationMessageDescriptor = {
  key: string;
  params?: TranslationParams;
};

type ValidationMessageResolver = (
  field: string,
  errorValue: unknown,
) => ValidationMessageDescriptor;

const VALIDATION_MESSAGE_REGISTRY: Record<
  ValidationErrorKey,
  ValidationMessageResolver
> = {
  server: (_field, errorValue) => ({
    key: typeof errorValue === 'string' ? errorValue : 'validation.invalid',
  }),
  required: (field) => ({
    key: 'validation.required',
    params: { field },
  }),
  minlength: (field, errorValue) => ({
    key: 'validation.minlength',
    params: {
      field,
      requiredLength: (errorValue as { requiredLength: number }).requiredLength,
    },
  }),
  maxlength: (field, errorValue) => ({
    key: 'validation.maxlength',
    params: {
      field,
      requiredLength: (errorValue as { requiredLength: number }).requiredLength,
    },
  }),
  email: (field) => ({
    key: 'validation.email',
    params: { field },
  }),
  phone: (field, errorValue) => ({
    key: 'validation.phone',
    params: {
      field,
      example: (errorValue as { example: string }).example,
    },
  }),
  pattern: (field) => ({
    key: 'validation.pattern',
    params: { field },
  }),
  weakPassword: (field) => ({
    key: 'validation.weakPassword',
    params: { field },
  }),
  mismatch: (field) => ({
    key: 'validation.mismatch',
    params: { field },
  }),
};

export function resolveValidationMessageDescriptor(
  errors: ValidationErrors | null | undefined,
  label: string = '',
): ValidationMessageDescriptor | null {
  if (!errors) return null;

  const errorBag = errors as Record<string, unknown>;
  const field = label || 'Field';

  for (const errorKey of VALIDATION_ERROR_PRIORITY) {
    if (!(errorKey in errorBag) || !errorBag[errorKey]) continue;

    return VALIDATION_MESSAGE_REGISTRY[errorKey](field, errorBag[errorKey]);
  }

  return {
    key: 'validation.invalid',
    params: { field },
  };
}
