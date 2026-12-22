import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { CREATE_STEPS } from '../../../mock/ecommerce/user-create.mock';
import { NotificationToastComponent } from '../../../shared/components/notification-toast/notification-toast.component';

/** Khung trang Create User: menu bước bên trái (xl) / thanh ngang (mobile) + router-outlet cho từng bước. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-create-layout',
  standalone: true,
  imports: [RouterOutlet, NotificationToastComponent],
  template: `
    <app-notification-toast />
    <div class="flex flex-col xl:flex-row h-full card overflow-hidden p-0!">
      <div
        class="hidden xl:flex w-80 bg-surface-0 dark:bg-surface-900 rounded-tl-3xl rounded-bl-3xl flex-col overflow-hidden border-r border-surface-200 dark:border-surface-700"
      >
        <div
          class="px-6 py-5 border-b border-surface-200 dark:border-surface-700"
        >
          <h1
            class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
          >
            Create User
          </h1>
        </div>
        <div class="p-6 flex flex-col gap-4">
          <span
            class="text-surface-500 dark:text-surface-400 text-sm font-medium leading-tight"
            >Menu</span
          >
          @for (s of steps; track s.path) {
            <button
              class="pl-3 pr-2 py-2 rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
              [class]="
                isActive(s.path)
                  ? 'bg-primary text-surface-0 dark:text-surface-900 shadow-sm'
                  : 'text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700'
              "
              (click)="go(s.path)"
            >
              <i class="text-base" [class]="s.icon"></i>
              <span
                class="flex-1 text-left text-base"
                [class]="isActive(s.path) ? 'font-medium' : 'font-normal'"
                >{{ s.label }}</span
              >
            </button>
          }
        </div>
      </div>
      <div
        class="xl:hidden bg-surface-0 dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700"
      >
        <div
          class="px-4 py-3 border-b border-surface-200 dark:border-surface-700"
        >
          <h1
            class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
          >
            Create User
          </h1>
        </div>
        <div class="overflow-x-auto">
          <div class="flex gap-2 p-4 min-w-max">
            @for (s of steps; track s.path) {
              <button
                class="px-4 py-2 rounded-xl flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                [class]="
                  isActive(s.path)
                    ? 'bg-primary text-surface-0 dark:text-surface-900 shadow-sm'
                    : 'bg-surface-100 dark:bg-surface-800 text-surface-500 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                "
                (click)="go(s.path)"
              >
                <i class="text-sm" [class]="s.icon"></i>
                <span
                  class="text-sm"
                  [class]="isActive(s.path) ? 'font-medium' : 'font-normal'"
                  >{{ s.shortLabel }}</span
                >
              </button>
            }
          </div>
        </div>
      </div>
      <div
        class="flex-1 rounded-tr-3xl rounded-br-3xl bg-surface-0 dark:bg-surface-900 overflow-auto"
      >
        <router-outlet />
      </div>
    </div>
  `,
})
export class CreateLayout {
  private readonly router = inject(Router);
  readonly steps = CREATE_STEPS;
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  isActive(path: string): boolean {
    return this.url().split('?')[0] === '/profile/create/' + path;
  }

  go(path: string): void {
    this.router.navigate(['/profile/create', path]);
  }
}
