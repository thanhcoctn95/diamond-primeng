export const VALIDATION_ERROR_PRIORITY = [
  'server',
  'required',
  'minlength',
  'maxlength',
  'email',
  'phone',
  'pattern',
  'weakPassword',
  'mismatch',
] as const;

export type ValidationErrorKey = (typeof VALIDATION_ERROR_PRIORITY)[number];
