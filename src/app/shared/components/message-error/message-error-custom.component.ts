import { CommonModule } from '@angular/common';
import { Component, inject, Input, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';
import { MessageModule } from 'primeng/message';
import { I18nService } from '@/shared/i18n/i18n.service';
import { getValidationMessage } from '@/shared/validators/validation-messages';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-message-error-custom',
  standalone: true,
  imports: [CommonModule, MessageModule],
  templateUrl: './message-error-custom.component.html',
  styleUrls: ['./message-error-custom.component.scss'],
})
export class MessageErrorCustomComponent {
  private readonly i18n = inject(I18nService);

  @Input() form?: FormGroup;
  @Input() controlName?: string;
  @Input() serverError?: string | null;
  @Input() label: string = '';

  get control(): AbstractControl | null {
    return this.form && this.controlName
      ? this.form.get(this.controlName)
      : null;
  }

  get show(): boolean {
    const c = this.control;
    if (!c) return false;
    return !!(c.invalid && (c.touched || c.dirty));
  }

  get message(): string | null {
    if (this.serverError) return this.serverError;
    const c = this.control;
    return getValidationMessage(
      c?.errors,
      this.label || this.i18n.t('common.fieldFallback'),
      (key, params) => this.i18n.t(key, params),
    );
  }
}
