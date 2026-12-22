import { Component, ViewEncapsulation, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CheckboxModule } from 'primeng/checkbox';
import { InputOtpModule } from 'primeng/inputotp';
import { InputTextModule } from 'primeng/inputtext';
import { LayoutService } from '../../layout/layout.service';
import {
  AUTH_HELP_TEXT,
  FORGOT_PASSWORD_TEXT,
  LOCK_SCREEN_TEXT,
  LOGIN_DEFAULTS,
  LOGIN_TEXT,
  NEW_PASSWORD_TEXT,
  NOT_FOUND_PAGE,
  REGISTER_TEXT,
  VERIFICATION_TEXT,
  type ErrorPageData,
} from '../../mock/auth/auth.mock';
import { AUTH_STYLE_URLS, AppleIcon, AuthConfigurator, AuthSplit, GoogleIcon, LazyImage } from './auth-widgets';

/** Class nút phụ "Cancel" (viền, nền trong suốt) dùng cạnh nút chính. */
const OUTLINE_BUTTON =
  'lp-body-button border border-surface-200 dark:border-surface-800 bg-transparent hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-950 dark:text-surface-0 flex-1';

/** /auth/login — đăng nhập giả lập: submit là vào dashboard. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CheckboxModule, InputTextModule, AuthSplit, GoogleIcon, AppleIcon],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-auth-split [title]="t.title" [subtitle]="t.subtitle">
      <button type="button" class="lp-social-button mt-8"><app-google-icon /> {{ t.google }}</button>
      <button type="button" class="lp-social-button mt-4"><app-apple-icon /> {{ t.apple }}</button>
      <div class="flex items-center gap-3.5 my-7">
        <span class="flex-1 h-px bg-surface-200 dark:bg-surface-800"></span>
        <span class="lp-body-small text-surface-400 dark:text-surface-600">or</span>
        <span class="flex-1 h-px bg-surface-200 dark:bg-surface-800"></span>
      </div>
      <form (ngSubmit)="login()">
        <input type="text" pInputText name="email" [(ngModel)]="model.email" [placeholder]="t.emailPlaceholder" class="w-full" />
        <input type="password" pInputText name="password" [(ngModel)]="model.password" [placeholder]="t.passwordPlaceholder" class="w-full mt-4" />
        <div class="my-8 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <p-checkbox inputId="remember" name="remember" [(ngModel)]="model.remember" [binary]="true" />
            <label for="remember" class="lp-body-small">{{ t.remember }}</label>
          </div>
          <a routerLink="/auth/forgot-password" class="lp-body-small text-primary-500 hover:underline">{{ t.forgot }}</a>
        </div>
        <button type="submit" class="lp-body-button w-full">{{ t.submit }}</button>
      </form>
      <div class="mt-8 lp-body-small text-center lg:text-left">
        {{ t.footer }} <a routerLink="/auth/register" class="text-primary-500 underline!">{{ t.footerLink }}</a>
      </div>
    </app-auth-split>
  `,
})
export class Login {
  private readonly router = inject(Router);
  readonly t = LOGIN_TEXT;
  readonly model = { ...LOGIN_DEFAULTS };

  login(): void {
    this.router.navigate(['/']);
  }
}

/** /auth/register — submit chuyển sang trang xác minh (như Diamond). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, CheckboxModule, InputTextModule, AuthSplit, GoogleIcon, AppleIcon],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-auth-split [title]="t.title" [subtitle]="t.subtitle">
      <button type="button" class="lp-social-button mt-8"><app-google-icon /> {{ t.google }}</button>
      <button type="button" class="lp-social-button mt-4"><app-apple-icon /> {{ t.apple }}</button>
      <div class="flex items-center gap-3.5 my-7">
        <span class="flex-1 h-px bg-surface-200 dark:bg-surface-800"></span>
        <span class="lp-body-small text-surface-400 dark:text-surface-600">or</span>
        <span class="flex-1 h-px bg-surface-200 dark:bg-surface-800"></span>
      </div>
      <form (ngSubmit)="submit()">
        <input type="text" pInputText name="username" [(ngModel)]="model.username" [placeholder]="t.usernamePlaceholder" class="w-full" />
        <input type="text" pInputText name="email" [(ngModel)]="model.email" [placeholder]="t.emailPlaceholder" class="w-full mt-4" />
        <input type="password" pInputText name="password" [(ngModel)]="model.password" [placeholder]="t.passwordPlaceholder" class="w-full mt-4" />
        <div class="my-8 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <p-checkbox inputId="remember" name="remember" [(ngModel)]="model.remember" [binary]="true" />
            <label for="remember" class="lp-body-small"><span class="lp-label-small text-surface-950 dark:text-surface-0">{{ t.termsPrefix }}</span>{{ t.terms }}</label>
          </div>
        </div>
        <button type="submit" class="lp-body-button w-full">{{ t.submit }}</button>
      </form>
      <div class="mt-8 lp-body-small text-center lg:text-left">
        {{ t.footer }} <a routerLink="/auth/login" class="text-primary-500 underline!">{{ t.footerLink }}</a>
      </div>
    </app-auth-split>
  `,
})
export class Register {
  private readonly router = inject(Router);
  readonly t = REGISTER_TEXT;
  readonly model = { username: '', email: '', password: '', remember: false };

  submit(): void {
    this.router.navigate(['/auth/register/verification']);
  }
}

/** /auth/forgot-password — Submit → tạo mật khẩu mới, Cancel → đăng nhập (giả lập). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, InputTextModule, AuthSplit],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-auth-split [title]="t.title" [subtitle]="t.subtitle">
      <form (ngSubmit)="go('/auth/new-password')">
        <input pInputText type="text" name="email" [(ngModel)]="email" [placeholder]="t.emailPlaceholder" class="w-full mt-7" />
        <div class="flex items-center gap-4 mt-8">
          <button type="button" [class]="outline" (click)="go('/auth/login')">{{ t.cancel }}</button>
          <button type="submit" class="lp-body-button flex-1">{{ t.submit }}</button>
        </div>
      </form>
      <div class="mt-8 lp-body-small text-center lg:text-left">
        {{ help.prefix }}<a class="underline! cursor-pointer hover:opacity-75 transition-all">{{ help.link }}</a>{{ help.suffix }}
      </div>
    </app-auth-split>
  `,
})
export class ForgotPassword {
  private readonly router = inject(Router);
  readonly t = FORGOT_PASSWORD_TEXT;
  readonly help = AUTH_HELP_TEXT;
  readonly outline = OUTLINE_BUTTON;
  email = '';

  go(url: string): void {
    this.router.navigateByUrl(url);
  }
}

/** /auth/new-password — Submit / Cancel → đăng nhập (giả lập). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-new-password',
  standalone: true,
  imports: [FormsModule, InputTextModule, AuthSplit],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-auth-split [title]="t.title" [subtitle]="t.subtitle">
      <form (ngSubmit)="go('/auth/login')">
        <input pInputText type="password" name="password" [(ngModel)]="model.password" [placeholder]="t.passwordPlaceholder" class="w-full mt-7" />
        <input pInputText type="password" name="repeatPassword" [(ngModel)]="model.repeatPassword" [placeholder]="t.repeatPlaceholder" class="w-full mt-4" />
        <div class="flex items-center gap-4 mt-8">
          <button type="button" [class]="outline" (click)="go('/auth/login')">{{ t.cancel }}</button>
          <button type="submit" class="lp-body-button flex-1">{{ t.submit }}</button>
        </div>
      </form>
      <div class="mt-8 lp-body-small text-center lg:text-left">
        {{ help.prefix }}<a class="underline! cursor-pointer hover:opacity-75 transition-all">{{ help.link }}</a>{{ help.suffix }}
      </div>
    </app-auth-split>
  `,
})
export class NewPassword {
  private readonly router = inject(Router);
  readonly t = NEW_PASSWORD_TEXT;
  readonly help = AUTH_HELP_TEXT;
  readonly outline = OUTLINE_BUTTON;
  readonly model = { password: '', repeatPassword: '' };

  go(url: string): void {
    this.router.navigateByUrl(url);
  }
}

/** /auth/register/verification — Cancel → Register (như Diamond), Verify → dashboard (giả lập). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-verification',
  standalone: true,
  imports: [FormsModule, InputOtpModule, AuthSplit],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-auth-split [title]="t.title" [subtitle]="t.subtitle" [subtitleHighlight]="t.email">
      <div class="mt-8">
        <p-inputotp [(ngModel)]="code" [length]="t.length" class="w-full!" />
        <div class="flex items-center gap-4 mt-8">
          <button type="button" [class]="outline" (click)="go('/auth/register')">{{ t.cancel }}</button>
          <button type="submit" class="lp-body-button flex-1" (click)="go('/')">{{ t.submit }}</button>
        </div>
      </div>
    </app-auth-split>
  `,
})
export class Verification {
  private readonly router = inject(Router);
  readonly t = VERIFICATION_TEXT;
  readonly outline = OUTLINE_BUTTON;
  code = '';

  go(url: string): void {
    this.router.navigateByUrl(url);
  }
}

/** /auth/lock-screen — Unlock → dashboard (giả lập). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-lock-screen',
  standalone: true,
  imports: [FormsModule, InputTextModule, AuthSplit],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-auth-split [title]="t.title" [subtitle]="t.subtitle">
      <form class="mt-8" (ngSubmit)="unlock()">
        <input pInputText type="password" name="password" [(ngModel)]="password" [placeholder]="t.passwordPlaceholder" class="w-full" />
        <div class="flex items-center gap-4 mt-6">
          <button type="submit" class="lp-body-button w-full">{{ t.submit }}</button>
        </div>
      </form>
      <div class="mt-8 lp-body-small text-center lg:text-left">
        {{ help.prefix }}<a class="text-primary-500 underline! cursor-pointer">{{ help.link }}</a>{{ help.suffix }}
      </div>
    </app-auth-split>
  `,
})
export class LockScreen {
  private readonly router = inject(Router);
  readonly t = LOCK_SCREEN_TEXT;
  readonly help = AUTH_HELP_TEXT;
  password = '';

  unlock(): void {
    this.router.navigate(['/']);
  }
}

/** Trang lỗi (404 / Error, Access Denied, Oops) — nội dung lấy từ route data `page` (mặc định 404). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-error-page',
  standalone: true,
  imports: [RouterLink, LazyImage, AuthConfigurator],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <section
      class="animate-fadein animate-duration-300 animate-ease-in lp-container mx-auto min-h-[75vh] lg:min-h-screen flex flex-col items-center justify-center"
    >
      <app-lazy-image [src]="image()" alt="404 Image" [imgClass]="page.imageClass" />
      <h1 class="lp-title-h5 lg:lp-title-h1 mt-8">{{ page.title }}</h1>
      <p class="lp-body-small lg:lp-body-large mt-2 lg:mt-4">{{ page.description }}</p>
      <a routerLink="/" class="lp-body-button w-fit mt-8 px-4" [class]="page.buttonClass">{{ page.button }}</a>
    </section>
    <app-auth-configurator />
  `,
})
export class ErrorPage {
  private readonly layout = inject(LayoutService);
  readonly page: ErrorPageData = (inject(ActivatedRoute).snapshot.data['page'] as ErrorPageData) ?? NOT_FOUND_PAGE;
  readonly image = computed(() => (this.layout.isDark() && this.page.imageDark ? this.page.imageDark : this.page.image));
}
