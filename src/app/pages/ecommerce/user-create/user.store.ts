import { Injectable, signal } from '@angular/core';
import {
  DEFAULT_USER_AVATAR,
  MANAGED_USERS,
  ManagedUser,
} from '../../../mock/ecommerce/user-list.mock';
import {
  CREATE_DEPARTMENT_OPTIONS,
  USER_FORM_DEFAULT,
  UserFormState,
} from '../../../mock/ecommerce/user-create.mock';

/** Danh sách user trong bộ nhớ (User List) + trạng thái form tạo user (giữ qua các bước). */
@Injectable({ providedIn: 'root' })
export class UserStore {
  readonly users = signal<ManagedUser[]>(MANAGED_USERS.map((u) => ({ ...u })));
  readonly form = signal<UserFormState>(structuredClone(USER_FORM_DEFAULT));
  /** Bật sau khi bấm Save mà thiếu trường bắt buộc → hiện lỗi ở bước Basic. */
  readonly showErrors = signal(false);

  update<K extends keyof UserFormState>(key: K, value: UserFormState[K]): void {
    this.form.update((f) => ({ ...f, [key]: value }));
  }

  resetForm(): void {
    this.form.set(structuredClone(USER_FORM_DEFAULT));
    this.showErrors.set(false);
  }

  nameValid(): boolean {
    return !!this.form().name.trim();
  }

  emailValid(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form().email.trim());
  }

  updateUser(id: number, patch: Partial<ManagedUser>): void {
    this.users.update((list) =>
      list.map((u) => (u.id === id ? { ...u, ...patch } : u)),
    );
  }

  deleteUser(id: number): void {
    this.users.update((list) => list.filter((u) => u.id !== id));
  }

  /** Tạo user từ form hiện tại và thêm vào đầu danh sách. */
  createFromForm(): ManagedUser {
    const f = this.form();
    const dept =
      CREATE_DEPARTMENT_OPTIONS.find((d) => d.code === f.department[0])?.name ??
      'Sales';
    const level =
      f.authorizationLevel === 'Restricted Access'
        ? 'Restricted'
        : f.authorizationLevel === 'member'
          ? 'Viewing Only'
          : f.authorizationLevel;
    const user: ManagedUser = {
      id: Math.max(0, ...this.users().map((u) => u.id)) + 1,
      name: f.name.trim(),
      avatar: f.profilePhotoUrl ?? DEFAULT_USER_AVATAR,
      role: f.position,
      department: dept,
      joinDate: formatJoinDate(new Date()),
      authorizationLevel: level,
      status: f.status === 'active' ? 'Active' : 'Deactive',
    };
    this.users.update((list) => [user, ...list]);
    return user;
  }
}

function formatJoinDate(d: Date): string {
  const month = d.toLocaleString('en-US', { month: 'short' });
  const day = d.getDate();
  const suffix =
    day % 10 === 1 && day !== 11
      ? 'st'
      : day % 10 === 2 && day !== 12
        ? 'nd'
        : day % 10 === 3 && day !== 13
          ? 'rd'
          : 'th';
  return `${month} ${day}${suffix}, ${d.getFullYear()}`;
}
