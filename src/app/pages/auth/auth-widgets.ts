import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  computed,
  inject,
  input,
  signal,
  viewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DrawerModule } from 'primeng/drawer';
import { SelectButtonModule } from 'primeng/selectbutton';
import { AppLogo } from '../../layout/app.logo';
import { LayoutService, PRESETS, PRIMARY_COLORS, SURFACES, type LayoutConfig } from '../../layout/layout.service';
import { AUTH_COPYRIGHT_OWNER, AUTH_SIDE_IMAGE } from '../../mock/auth/auth.mock';

/** Dùng chung cho mọi component full-page trong pages/auth (kiểu chữ lp-*, nút, badge, animation). */
export const AUTH_STYLE_URLS = ['./auth-theme.scss'];

/**
 * Ảnh tải lười như "lazy-image" của Diamond: chỉ gán src khi ≥10% ảnh lọt vào viewport,
 * sau đó mờ dần từ opacity-0 → 1 (transition 700ms, delay 75ms) khi tải xong.
 * Host là `display: contents` nên class định vị (absolute, top-…) đặt thẳng trên <img>.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-lazy-image',
  standalone: true,
  host: { style: 'display: contents' },
  template: `<img
    #img
    class="transition-opacity duration-700 ease-out delay-75"
    [class]="imgClass()"
    [class.opacity-0]="!loaded()"
    [attr.src]="visible() ? src() : null"
    [attr.alt]="alt()"
    [attr.width]="width()"
    [attr.height]="height()"
    (load)="loaded.set(true)"
  />`,
})
export class LazyImage implements AfterViewInit {
  readonly src = input.required<string>();
  readonly alt = input('');
  readonly imgClass = input('');
  readonly width = input<number | null>(null);
  readonly height = input<number | null>(null);

  readonly visible = signal(false);
  readonly loaded = signal(false);
  private readonly img = viewChild.required<ElementRef<HTMLImageElement>>('img');
  private readonly destroyRef = inject(DestroyRef);

  ngAfterViewInit(): void {
    const el = this.img().nativeElement;
    if (typeof IntersectionObserver === 'undefined') {
      this.visible.set(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.1) {
          this.visible.set(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    this.destroyRef.onDestroy(() => io.disconnect());
  }
}

/** Nút bánh răng cố định + drawer "Settings" rút gọn (Primary / Surface / Presets / Color Scheme) như Diamond ở trang full-page. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-auth-configurator',
  standalone: true,
  imports: [FormsModule, DrawerModule, SelectButtonModule],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <button type="button" aria-label="Configurator" class="lp-config-button" (click)="visible.set(true)">
      <i class="pi pi-cog"></i>
    </button>
    <p-drawer [visible]="visible()" (visibleChange)="visible.set($event)" position="right" header="Settings" styleClass="layout-config-sidebar !w-80">
      <div class="flex flex-col gap-6">
        <div>
          <span class="config-label">Primary</span>
          <div class="flex flex-wrap gap-2 mt-2">
            @for (c of primaryColors; track c.name) {
              <button type="button" class="config-swatch" [title]="c.name" [style.background]="c.color" (click)="set({ primary: c.name })">
                @if (cfg().primary === c.name) {
                  <i class="pi pi-check"></i>
                }
              </button>
            }
          </div>
        </div>
        <div>
          <span class="config-label">Surface</span>
          <div class="flex flex-wrap gap-2 mt-2">
            @for (s of surfaces; track s.name) {
              <button type="button" class="config-swatch" [title]="s.name" [style.background]="s.palette['500']" (click)="set({ surface: s.name })">
                @if (cfg().surface === s.name) {
                  <i class="pi pi-check"></i>
                }
              </button>
            }
          </div>
        </div>
        <div>
          <span class="config-label">Presets</span>
          <p-selectbutton class="mt-2" [options]="presetOptions" [ngModel]="cfg().preset" (ngModelChange)="set({ preset: $event })" [allowEmpty]="false" size="small" />
        </div>
        <div>
          <span class="config-label">Color Scheme</span>
          <p-selectbutton
            class="mt-2"
            [options]="schemeOptions"
            optionLabel="label"
            optionValue="value"
            [ngModel]="cfg().darkTheme"
            (ngModelChange)="set({ darkTheme: $event })"
            [allowEmpty]="false"
            size="small"
          />
        </div>
      </div>
    </p-drawer>
  `,
})
export class AuthConfigurator {
  private readonly layout = inject(LayoutService);
  readonly visible = signal(false);
  readonly cfg = computed(() => this.layout.config());
  readonly primaryColors = PRIMARY_COLORS.map((name) => ({
    name,
    color: name === 'noir' ? 'var(--p-text-color)' : PRESETS.Aura.primitive[name]['500'],
  }));
  readonly surfaces = SURFACES;
  readonly presetOptions = Object.keys(PRESETS);
  readonly schemeOptions = [
    { label: 'Light', value: false },
    { label: 'Dark', value: true },
  ];

  set(p: Partial<LayoutConfig>): void {
    this.layout.update(p);
  }
}

/** Icon Google (nhiều màu) cho nút đăng nhập mạng xã hội. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-google-icon',
  standalone: true,
  host: { style: 'display: contents' },
  template: `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
    <path d="M6.3243 11.5646L5.80218 13.5138L3.89381 13.5542C3.32349 12.4964 3 11.2861 3 9.99995C3 8.75627 3.30246 7.58346 3.83859 6.55078H3.839L5.53798 6.86226L6.28223 8.55105C6.12646 9.00517 6.04156 9.49267 6.04156 9.99995C6.04162 10.5505 6.14134 11.078 6.3243 11.5646Z" fill="#FBBB00" />
    <path d="M17.8691 8.59863C17.9552 9.05232 18.0001 9.52087 18.0001 9.99972C18.0001 10.5367 17.9437 11.0604 17.8361 11.5657C17.471 13.2849 16.517 14.7861 15.1955 15.8485L15.1951 15.8481L13.0551 15.7389L12.7523 13.8482C13.6292 13.3339 14.3145 12.5291 14.6755 11.5657H10.665V8.59863H14.734H17.8691Z" fill="#518EF8" />
    <path d="M15.1946 15.8481L15.195 15.8485C13.9097 16.8816 12.277 17.4997 10.4997 17.4997C7.64354 17.4997 5.16032 15.9033 3.89355 13.554L6.32404 11.5645C6.95741 13.2548 8.58804 14.4581 10.4997 14.4581C11.3214 14.4581 12.0912 14.236 12.7517 13.8482L15.1946 15.8481Z" fill="#28B446" />
    <path d="M15.2865 4.22663L12.8568 6.21577C12.1732 5.78844 11.365 5.54159 10.4993 5.54159C8.54433 5.54159 6.8832 6.80009 6.28156 8.55107L3.8383 6.5508H3.83789C5.08611 4.14422 7.60065 2.5 10.4993 2.5C12.319 2.5 13.9876 3.14822 15.2865 4.22663Z" fill="#F14336" />
  </svg>`,
})
export class GoogleIcon {}

/** Icon Apple (đổi màu theo theme). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-apple-icon',
  standalone: true,
  host: { style: 'display: contents' },
  template: `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" class="fill-surface-950 dark:fill-surface-0">
    <path d="M14.8685 9.63602C14.8896 11.906 16.8599 12.6614 16.8817 12.671C16.865 12.7243 16.5669 13.7475 15.8437 14.8044C15.2184 15.7182 14.5696 16.6286 13.5474 16.6475C12.5431 16.666 12.2201 16.0519 11.0718 16.0519C9.92388 16.0519 9.56505 16.6286 8.6143 16.666C7.62765 16.7034 6.87631 15.6779 6.24594 14.7675C4.95782 12.9052 3.97343 9.50507 5.29522 7.20995C5.95186 6.07018 7.12532 5.34843 8.39901 5.32992C9.36787 5.31144 10.2823 5.98174 10.8746 5.98174C11.4666 5.98174 12.5778 5.17565 13.7461 5.29403C14.2352 5.31439 15.608 5.49159 16.4896 6.78194C16.4185 6.82597 14.8515 7.73824 14.8685 9.63602ZM12.9809 4.06197C13.5047 3.42791 13.8573 2.54524 13.7611 1.66699C13.006 1.69734 12.093 2.17013 11.5515 2.80384C11.0661 3.36502 10.641 4.26322 10.7557 5.12409C11.5973 5.1892 12.4571 4.69643 12.9809 4.06197Z" />
  </svg>`,
})
export class AppleIcon {}

/**
 * Khung 2 cột của các trang auth (Login, Register, Forgot/New password, Verification, Lock screen):
 * cột trái = logo + tiêu đề + nội dung (ng-content) + bản quyền; cột phải (≥lg) = ảnh minh hoạ.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-auth-split',
  standalone: true,
  imports: [RouterLink, AppLogo, AuthConfigurator],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <section class="min-h-screen flex items-center lg:items-start lg:py-20 justify-center animate-fadein animate-duration-300 animate-ease-in max-w-400 mx-auto px-6">
      <div class="flex w-full h-full justify-center gap-12">
        <div class="flex flex-col w-full lg:w-auto py-20 lg:min-w-120">
          <a routerLink="/" aria-label="Diamond PrimeNG" class="lp-logo flex items-center justify-center lg:justify-start mb-8">
            <app-logo />
          </a>
          <div class="flex flex-col justify-center grow">
            <div class="max-w-md mx-auto w-full">
              <h5 class="lp-title-h5 text-center lg:text-left">{{ title() }}</h5>
              <p class="lp-body-small mt-3.5 text-center lg:text-left">
                {{ subtitle() }}
                @if (subtitleHighlight()) {
                  <span class="text-primary">{{ subtitleHighlight() }}</span>
                }
              </p>
              <ng-content />
            </div>
          </div>
          <div class="mt-8 text-center lg:text-start block relative text-surface-400 dark:text-surface-500 text-sm">©{{ year }} {{ owner }}</div>
        </div>
        <div class="hidden lg:flex h-full py-20">
          <div
            class="h-full w-full lg:max-w-130 xl:max-w-242 mx-auto flex items-center justify-center shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)] rounded-3xl border border-surface overflow-hidden"
          >
            <img [src]="image.src" [alt]="image.alt" [width]="image.width" [height]="image.height" class="object-contain object-left" />
          </div>
        </div>
      </div>
    </section>
    <app-auth-configurator />
  `,
})
export class AuthSplit {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly subtitleHighlight = input('');
  readonly image = AUTH_SIDE_IMAGE;
  readonly owner = AUTH_COPYRIGHT_OWNER;
  readonly year = new Date().getFullYear();
}
