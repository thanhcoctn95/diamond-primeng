import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { I18nService } from '@/shared/i18n/i18n.service';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly i18n = inject(I18nService);

  constructor(private messageService: MessageService) {}

  success(
    detail: string,
    summary: string = this.i18n.t('notification.success'),
    life = 3000,
  ) {
    this.show({ severity: 'success', summary, detail, life });
  }

  error(
    detail: string,
    summary: string = this.i18n.t('notification.error'),
    life = 4000,
  ) {
    this.show({ severity: 'error', summary, detail, life });
  }

  warn(
    detail: string,
    summary: string = this.i18n.t('notification.warning'),
    life = 4000,
  ) {
    this.show({ severity: 'warn', summary, detail, life });
  }

  info(
    detail: string,
    summary: string = this.i18n.t('notification.info'),
    life = 3000,
  ) {
    this.show({ severity: 'info', summary, detail, life });
  }

  show(message: any) {
    this.messageService.add(message);
  }

  clear(key?: string) {
    this.messageService.clear(key);
  }
}
