import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CommonValidators {
  static readonly EMAIL_REGEX: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  static readonly PASSWORD_REGEX: RegExp =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;
  static readonly PHONE_REGEX: RegExp = /^0\d{9}$/;
  static readonly PHONE_EXAMPLE = '0912345678';

  static requiredTrim(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as string | null | undefined;
      if (value == null) return { required: true };
      return value.toString().trim().length ? null : { required: true };
    };
  }

  static minLengthTrim(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = (control.value ?? '').toString().trim();
      return value.length < min
        ? { minlength: { requiredLength: min, actualLength: value.length } }
        : null;
    };
  }

  static email(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = (control.value ?? '').toString().trim();
      if (!value) return null;
      return CommonValidators.EMAIL_REGEX.test(value) ? null : { email: true };
    };
  }

  static phone(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = (control.value ?? '').toString().trim();
      if (!value) return null;
      return CommonValidators.PHONE_REGEX.test(value)
        ? null
        : { phone: { example: CommonValidators.PHONE_EXAMPLE } };
    };
  }

  static passwordStrong(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = (control.value ?? '').toString();
      if (!value) return null;
      return CommonValidators.PASSWORD_REGEX.test(value)
        ? null
        : { weakPassword: true };
    };
  }

  static equalTo(
    getOtherControl: () => AbstractControl | null,
    errorKey: string = 'mismatch',
  ): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const other = getOtherControl();
      if (!other) return null;
      return control.value === other.value
        ? null
        : ({ [errorKey]: true } as ValidationErrors);
    };
  }
}
