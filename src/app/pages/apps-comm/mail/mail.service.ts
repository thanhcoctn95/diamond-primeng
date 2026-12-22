import { Injectable, signal } from '@angular/core';
import { MAIL_AVATAR_COLORS, MAIL_CURRENT_USER, MAIL_EMAILS, MailItem } from '../../../mock/apps-comm/mail.mock';

/** Kho thư trong bộ nhớ, dùng chung giữa Inbox và Detail (giữ trạng thái khi chuyển trang). */
@Injectable({ providedIn: 'root' })
export class MailService {
  private readonly _emails = signal<MailItem[]>(structuredClone(MAIL_EMAILS));
  readonly emails = this._emails.asReadonly();

  getById(id: number): MailItem | null {
    return this._emails().find((e) => e.id === id) ?? null;
  }

  update(id: number, patch: Partial<MailItem>): void {
    this._emails.update((list) => list.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  }

  markAsRead(id: number): void {
    this.update(id, { read: true });
  }
  markAsUnread(id: number): void {
    this.update(id, { read: false });
  }
  toggleStar(id: number): void {
    const e = this.getById(id);
    if (e) this.update(id, { starred: !e.starred });
  }
  toggleImportant(id: number): void {
    const e = this.getById(id);
    if (e) this.update(id, { important: !e.important });
  }
  archive(id: number): void {
    this.update(id, { archived: true });
  }
  unarchive(id: number): void {
    this.update(id, { archived: false });
  }
  markAsSpam(id: number): void {
    this.update(id, { spam: true });
  }
  delete(id: number): void {
    this.update(id, { deleted: true });
  }
  recover(id: number): void {
    this.update(id, { deleted: false, spam: false });
  }

  /** Thêm thư mới (Compose → Send) – không có mục "Sent" thật trong Diamond, lưu để không mất dữ liệu. */
  send(data: { to: string; subject: string; message: string }): void {
    const list = this._emails();
    const id = Math.max(0, ...list.map((e) => e.id)) + 1;
    const now = new Date();
    const mail: MailItem = {
      id,
      sender: MAIL_CURRENT_USER.name,
      email: MAIL_CURRENT_USER.email,
      avatar: MAIL_CURRENT_USER.avatar,
      time: now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      subject: data.subject || '(no subject)',
      preview: data.message,
      tag: null,
      read: true,
      starred: false,
      important: false,
      archived: false,
      spam: false,
      deleted: false,
      category: 'Sent',
      sent: true,
      to: data.to,
      fullContent: `<p>${escapeHtml(data.message).replace(/\n/g, '<br>')}</p>`,
      thread: [],
    };
    mail.thread = [
      {
        id: 1,
        sender: mail.sender,
        email: mail.email,
        avatar: mail.avatar,
        time: now.toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).replace(',', ''),
        subject: mail.subject,
        content: mail.fullContent,
      },
    ];
    this._emails.set([mail, ...list]);
  }
}

export function mailInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function mailAvatarColor(name: string): string {
  return MAIL_AVATAR_COLORS[name.charCodeAt(0) % MAIL_AVATAR_COLORS.length];
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
