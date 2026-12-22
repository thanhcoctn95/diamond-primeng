import { Component, ViewEncapsulation, inject, input, signal, ChangeDetectionStrategy } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { AccordionModule } from 'primeng/accordion';
import { AvatarModule } from 'primeng/avatar';
import { AppLogo } from '../../layout/app.logo';
import {
  CUSTOMER_LOGOS,
  FAQ_HEADER,
  FAQ_ITEMS,
  GRID_IMAGES,
  LANDING_CTA,
  LANDING_COPYRIGHT_OWNER,
  LANDING_FOOTER_LINKS,
  LANDING_NAV,
  LANDING_SOCIALS,
  TESTIMONIALS_CENTER,
  TESTIMONIALS_LEFT,
  TESTIMONIALS_RIGHT,
  TESTIMONIAL_FEATURED,
  TESTIMONIAL_HEADER,
  landingImg,
  type Testimonial,
} from '../../mock/auth/landing.mock';
import { AUTH_STYLE_URLS, LazyImage } from './auth-widgets';
import { LayoutService } from '../../layout/layout.service';

const NAV_LINK = 'flex items-center justify-center text-surface-500 font-medium px-3.5 py-2 leading-normal border rounded-lg transition-all';
const NAV_IDLE = 'border-transparent dark:hover:bg-surface-950 dark:hover:border-surface-800 hover:bg-surface-50 hover:border-surface-200';
const NAV_ACTIVE = 'bg-surface-50 border-surface-200 dark:bg-surface-950 dark:border-surface-800 shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)]';

/**
 * Lưới nền ở đỉnh trang + thanh điều hướng nổi (fixed, cách đỉnh 1rem) của landing.
 * Màn hình < md: nút ☰ mở/đóng menu dọc (trượt max-height + mờ dần như Diamond).
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-landing-topbar',
  standalone: true,
  imports: [RouterLink, AppLogo],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <section>
      <div
        class="lp-grid-mask absolute top-0 left-0 w-full -z-10 min-h-20 aspect-[1440/257] bg-[linear-gradient(180deg,var(--p-surface-200)_0%,var(--p-surface-0)_74.1%)] dark:bg-[linear-gradient(180deg,var(--p-surface-800)_0%,var(--p-surface-950)_74.1%)]"
        [style.mask-image]="topGrid"
      ></div>
      <nav class="lp-container fixed top-4 left-1/2 -translate-x-1/2 w-full z-1000">
        <div class="py-4 pl-4 md:pl-7 pr-4 rounded-2xl border border-surface-200 dark:border-surface-800 bg-surface-0 dark:bg-surface-950 transition-all">
          <div class="flex items-center justify-between">
            <div class="flex-1 flex">
              <a routerLink="/landing" aria-label="Diamond PrimeNG" class="lp-logo w-fit"><app-logo /></a>
            </div>
            <ul class="flex-none hidden md:flex items-center gap-2">
              @for (l of nav; track l.url) {
                <li>
                  <a [routerLink]="l.url" [class]="linkClass(l.url)">{{ l.label }}</a>
                </li>
              }
            </ul>
            <div class="flex-1 hidden md:flex items-center justify-end gap-4">
              <a routerLink="/auth/login" class="w-24" [class]="loginClass">Login</a>
              <a routerLink="/auth/register" class="w-24" [class]="registerClass">Register</a>
            </div>
            <button
              type="button"
              aria-label="Toggle menu"
              class="flex md:hidden items-center justify-center rounded-lg text-surface-950 dark:text-surface-0 w-9 h-9 border border-surface-200 dark:border-surface-800 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
              (click)="menuOpen.set(!menuOpen())"
            >
              <i class="leading-none pi" [class.pi-bars]="!menuOpen()" [class.pi-times]="menuOpen()"></i>
            </button>
          </div>
          <div
            #menu
            class="md:hidden block transition-all duration-300 ease-out overflow-hidden"
            [class.mt-8]="menuOpen()"
            [class.opacity-100]="menuOpen()"
            [class.opacity-0]="!menuOpen()"
            [style.max-height.px]="menuOpen() ? menu.scrollHeight : 0"
          >
            <div class="flex flex-col gap-8 transition-all">
              <ul class="flex flex-col gap-2">
                @for (l of nav; track l.url) {
                  <li>
                    <a [routerLink]="l.url" [class]="linkClass(l.url)">{{ l.label }}</a>
                  </li>
                }
              </ul>
              <div class="flex flex-col items-center gap-4">
                <a routerLink="/auth/login" class="w-full" [class]="loginClass">Login</a>
                <a routerLink="/auth/register" class="w-full" [class]="registerClass">Register</a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  `,
})
export class LandingTopbar {
  private readonly router = inject(Router);
  readonly nav = LANDING_NAV;
  readonly topGrid = `url('${GRID_IMAGES.topbar}')`;
  readonly menuOpen = signal(false);
  readonly loginClass =
    'flex items-center justify-center rounded-lg leading-normal font-medium py-2 border border-surface-200 dark:border-surface-800 text-surface-900 dark:text-surface-0 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all';
  readonly registerClass =
    'flex items-center justify-center rounded-lg leading-normal font-medium py-2 border border-primary-600 hover:border-primary-500 bg-primary-600 hover:bg-primary-500 text-surface-0 transition-all';

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  linkClass(url: string): string {
    return `${NAV_LINK} ${this.url().split(/[?#]/)[0] === url ? NAV_ACTIVE : NAV_IDLE}`;
  }
}

/** Lưới ngang mờ phía sau hero (SVG gốc dùng làm mask, gradient theo theme). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-horizontal-grid',
  standalone: true,
  host: { style: 'display: contents' },
  template: `<div
    class="lp-grid-mask absolute left-0 w-full aspect-[1440/140] min-h-20 -z-10 opacity-80 bg-[linear-gradient(180deg,var(--p-surface-0)_25.9%,var(--p-surface-200)_77%,transparent_98.6%)] dark:bg-[linear-gradient(180deg,var(--p-surface-950)_25.9%,var(--p-surface-800)_77%,transparent_98.6%)]"
    [class]="topClass()"
    [style.mask-image]="mask"
  ></div>`,
})
export class HorizontalGrid {
  readonly topClass = input('top-108 lg:top-104');
  readonly mask = `url('${GRID_IMAGES.horizontal}')`;
}

/** Dải logo khách hàng chạy vô tận (2 bản sao nối đuôi, mờ 2 mép). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-customers-logo',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <div
      class="w-full mx-auto flex flex-nowrap overflow-hidden mask-[linear-gradient(to_right,transparent_0,var(--p-surface-0)_72px,var(--p-surface-0)_calc(100%-100px),transparent_100%)] lg:mask-[linear-gradient(to_right,transparent_0,var(--p-surface-0)_128px,var(--p-surface-0)_calc(100%-200px),transparent_100%)]"
    >
      @for (copy of copies; track copy) {
        <ul class="flex items-center justify-center md:justify-start [&_li]:mx-4 md:[&_li]:mx-6 lp-animate-infinite-scroll" [attr.aria-hidden]="copy > 0">
          @for (logo of logos; track logo.src) {
            <li>
              <span class="lp-logo-mask h-7 md:h-9" [style.aspect-ratio]="logo.width + ' / 32'" [style.mask-image]="'url(' + logo.src + ')'"></span>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class CustomersLogo {
  readonly logos = CUSTOMER_LOGOS;
  readonly copies = [0, 1];
}

/** Một thẻ nhận xét khách hàng. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-testimonial-card',
  standalone: true,
  imports: [AvatarModule],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <div class="p-5 lg:p-6 border border-surface-200 dark:border-surface-800 rounded-2xl" [class]="cardClass()">
      <p class="lp-body-medium text-left">{{ item().text }}</p>
      <div class="flex items-center gap-3 mt-6">
        <p-avatar [image]="item().avatar" shape="circle" size="large" [ariaLabel]="item().name" class="w-14! h-14! border border-surface-200 dark:border-surface-700" />
        <div class="flex-1">
          <div class="text-xl font-semibold text-surface-950 dark:text-surface-0">{{ item().name }}</div>
          <span class="text-lg text-surface-500 mt-2">{{ item().role }}</span>
        </div>
      </div>
    </div>
  `,
})
export class TestimonialCard {
  readonly item = input.required<Testimonial>();
  readonly cardClass = input('');
}

/** Khối "Customer Reviews": 3 cột (≥lg), lớp phủ gradient + nút "All Customers Reviews" ở đáy. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-testimonials',
  standalone: true,
  imports: [TestimonialCard],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <section class="relative lp-container mx-auto py-10 lg:py-28">
      <div class="lp-badge">{{ h.badge }}</div>
      <h2 class="lp-title-h5 lg:lp-title-h2 mt-4">{{ h.title }}</h2>
      <p class="lp-body-small lg:lp-body-large mt-4 max-w-md lg:max-w-none mx-auto">{{ h.description }}</p>
      <div class="lg:overflow-hidden transition-all duration-500 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-[26.5%_1fr_26.5%] items-start gap-4 xl:gap-6 mt-16 lg:pt-32 lg:-mt-16 max-w-3xl lg:max-w-none mx-auto">
          <div class="hidden lg:grid grid-cols-1 gap-4 xl:gap-6 order-2 lg:order-1">
            @for (t of left; track $index) {
              <div><app-testimonial-card [item]="t" /></div>
            }
          </div>
          <div class="grid grid-cols-1 gap-4 xl:gap-6 order-1 lg:order-2">
            <div class="border border-dashed rounded-2xl border-surface-200 dark:border-surface-800">
              <app-testimonial-card
                [item]="featured"
                cardClass="-rotate-3 -translate-y-4 [&>p]:leading-relaxed bg-surface-0 dark:bg-surface-950 translate-x-1"
              />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 items-start gap-4 xl:gap-6">
              @for (col of center; track $index) {
                <div class="grid grid-cols-1 gap-4 xl:gap-6">
                  @for (t of col; track $index) {
                    <div><app-testimonial-card [item]="t" /></div>
                  }
                </div>
              }
            </div>
          </div>
          <div class="hidden lg:grid grid-cols-1 gap-4 xl:gap-6 order-3">
            @for (t of right; track $index) {
              <div><app-testimonial-card [item]="t" /></div>
            }
          </div>
        </div>
      </div>
      <div class="mx-auto sm:max-w-sm mt-12 lg:hidden">
        <button type="button" class="py-3 px-7 w-full rounded-xl bg-surface-950 dark:bg-surface-0 text-surface-0 dark:text-surface-950 hover:opacity-75 transition-all">
          {{ h.button }}
        </button>
      </div>
      <div
        class="opacity-100 z-20 hidden lg:block absolute transition-all duration-500 bottom-0 left-0 w-full h-168 [background:linear-gradient(0deg,#FFF_18.86%,rgba(255,255,255,0.76)_52.08%,rgba(255,255,255,0.36)_67.51%,rgba(255,255,255,0.10)_89.4%,rgba(255,255,255,0.00)_99.94%)] dark:[background:linear-gradient(0deg,var(--p-surface-950)_18.86%,color-mix(in_srgb,var(--p-surface-950)_95%,transparent_5%)_52.08%,color-mix(in_srgb,var(--p-surface-950)_60%,transparent_40%)_65.88%,color-mix(in_srgb,var(--p-surface-950)_30%,transparent_70%)_89.4%,rgba(9,9,11,0.00)_99.94%)]"
      >
        <button
          type="button"
          class="py-3 px-7 hover:cursor-pointer rounded-xl bg-surface-950 dark:bg-surface-0 text-surface-0 dark:text-surface-950 hover:opacity-75 transition-all absolute left-1/2 -translate-x-1/2 bottom-1/3"
        >
          {{ h.button }}
        </button>
      </div>
    </section>
  `,
})
export class Testimonials {
  readonly h = TESTIMONIAL_HEADER;
  readonly left = TESTIMONIALS_LEFT;
  readonly featured = TESTIMONIAL_FEATURED;
  readonly center = TESTIMONIALS_CENTER;
  readonly right = TESTIMONIALS_RIGHT;
}

/** Câu hỏi thường gặp (accordion, mục đầu mở sẵn, icon +/−). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-landing-faq',
  standalone: true,
  imports: [AccordionModule],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <section class="py-10 lg:py-28 lp-container mx-auto">
      <div class="w-full">
        <h3 class="lp-title-h5 lg:lp-title-h3">{{ h.title }}</h3>
        <p class="mt-6 lp-label-small lg:lp-body-large max-w-md lg:max-w-none mx-auto">{{ h.description }}</p>
        <div class="lp-faq max-w-3xl lg:max-w-6xl mx-auto mt-10 p-4 lg:p-6 rounded-2xl border border-surface-200 dark:border-surface-800">
          <p-accordion [value]="active()" (valueChange)="active.set($any($event))" expandIcon="pi pi-plus" collapseIcon="pi pi-minus">
            @for (q of items; track $index) {
              <p-accordion-panel [value]="$index" class="border-surface-200! dark:border-surface-800! last:border-0">
                <p-accordion-header [class.lp-faq-active]="active() === $index">
                  <h5 class="lp-label-medium">{{ q.question }}</h5>
                </p-accordion-header>
                <p-accordion-content>
                  <p class="m-0 lp-body-small text-left">{{ q.answer }}</p>
                </p-accordion-content>
              </p-accordion-panel>
            }
          </p-accordion>
        </div>
      </div>
    </section>
  `,
})
export class LandingFaq {
  readonly h = FAQ_HEADER;
  readonly items = FAQ_ITEMS;
  readonly active = signal<number | null>(0);
}

/** Chân trang landing: logo + liên kết + mạng xã hội + bản quyền. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-landing-footer',
  standalone: true,
  imports: [RouterLink, AppLogo],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <section class="relative border-t border-surface-200 dark:border-surface-800">
      <div class="relative z-20 lp-container mx-auto md:pt-20 md:pb-14 py-8">
        <footer class="flex items-center justify-between md:flex-row flex-col gap-8 md:gap-0">
          <div class="flex items-center md:flex-row flex-col gap-8 md:gap-0">
            <a routerLink="/" aria-label="Diamond PrimeNG" class="lp-logo"><app-logo /></a>
            <div class="h-4 w-px bg-surface-200 dark:bg-surface-800 mx-4 md:block hidden"></div>
            <ul class="flex items-center gap-4">
              @for (l of links; track l.label) {
                <li><a [routerLink]="l.url" class="lp-body-small hover:underline">{{ l.label }}</a></li>
              }
            </ul>
          </div>
          <ul class="flex items-center gap-2">
            @for (s of socials; track s.label) {
              <li>
                <a
                  href="#"
                  target="_blank"
                  [attr.aria-label]="s.label"
                  class="px-4 py-2 rounded-full border border-surface-200 dark:border-surface-800 text-surface-950 dark:text-surface-0 flex items-center justify-center hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
                  (click)="$event.preventDefault()"
                  ><i class="text-md leading-none" [class]="s.icon"></i
                ></a>
              </li>
            }
          </ul>
        </footer>
        <div class="w-full h-px bg-surface-200 dark:bg-surface-800 my-7 md:my-4"></div>
        <div class="text-center lp-body-small">© {{ year }} {{ owner }}</div>
      </div>
    </section>
  `,
})
export class LandingFooter {
  readonly links = LANDING_FOOTER_LINKS;
  readonly socials = LANDING_SOCIALS;
  readonly owner = LANDING_COPYRIGHT_OWNER;
  readonly year = new Date().getFullYear();
}

/** Khối CTA "Now, It's Time to Take Action!" (nền hoạ tiết đường chéo + ảnh dashboard) — dùng ở landing, features, pricing. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-landing-cta',
  standalone: true,
  imports: [RouterLink, LazyImage],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
  <section class="py-10 lg:py-28 lp-container mx-auto">
    <div
      class="relative overflow-hidden pr-8 sm:pr-0 pt-8 sm:pt-16 xl:pt-20 pb-8 sm:pb-20 xl:pb-24 pl-8 sm:pl-12 xl:pl-20 w-full bg-surface-50 dark:bg-surface-900 rounded-2xl flex items-start sm:flex-row flex-col gap-16 sm:gap-8 lg:gap-14"
    >
      <div class="relative z-10 sm:flex-1 lg:max-w-md xl:max-w-140">
        <h3 class="lp-title-h5 lg:lp-title-h3 max-w-60 sm:max-w-72 lg:max-w-md text-left!">{{ cta.title }}</h3>
        <p class="mt-4 lp-body-small lg:lp-body-large text-left! max-w-sm md:max-w-none">{{ cta.description }}</p>
        <div class="mt-9 flex items-center gap-4">
          <a
            routerLink="/"
            class="w-full sm:w-fit px-4 py-2 bg-surface-950 hover:bg-surface-700 dark:bg-surface-0 dark:hover:bg-surface-200 rounded-lg lp-body-small text-surface-0! dark:text-surface-950! transition-all"
            >{{ cta.primary }}</a
          >
          <a
            routerLink="/"
            class="w-full sm:w-fit flex items-center justify-center gap-2 px-4 py-2 rounded-lg lp-body-small text-surface-950! dark:text-surface-0! border border-surface-200 dark:border-surface-800 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
          >
            {{ cta.secondary }} <i class="pi pi-arrow-right text-sm"></i>
          </a>
        </div>
      </div>
      <div class="relative sm:flex-1 h-56 ml-6">
        <svg width="561" height="391" viewBox="0 0 561 391" fill="none" xmlns="http://www.w3.org/2000/svg" class="absolute -top-6 -left-6">
          <defs>
            <clipPath id="lp-cta-clip0"><rect x="1" y="1" width="725" height="721" rx="24" fill="white" /></clipPath>
            <clipPath id="lp-cta-clip1"><rect width="1176" height="1566.51" fill="white" transform="translate(-505 204.808) rotate(-39.6125)" /></clipPath>
          </defs>
          <g clip-path="url(#lp-cta-clip0)">
            <g clip-path="url(#lp-cta-clip1)">
              @for (d of ctaLines; track $index) {
                <path [attr.d]="d" class="stroke-surface-200 dark:stroke-surface-800" />
              }
            </g>
          </g>
          <rect x="0.5" y="0.5" width="726" height="722" rx="24.5" class="stroke-surface-200 dark:stroke-surface-800" />
        </svg>
        <app-lazy-image
          [src]="img(cta.image)"
          alt="CTA Image"
          imgClass="absolute top-0 left-0 w-160 lg:w-3xl h-auto rounded-2xl dark:shadow-[0px_2.668px_10.673px_0px_rgba(18,18,23,0.08),0px_0px_0px_0.817px_#27272A]"
        />
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="152"
        height="165"
        viewBox="0 0 152 165"
        fill="none"
        class="w-28 absolute -top-6 right-0 rotate-180 sm:rotate-0 sm:top-auto sm:bottom-0 sm:left-0"
      >
        <path
          d="M135.034 84.176L69.4652 121.968M-89.9079 213.824V194.664V103.336L-74.4765 112.222M-89.9079 213.824L-74.4765 204.944V204.847L5.9441 158.534M-89.9079 213.824L5.94447 269.07V251.307M22.5633 149V278.648V260.888V149ZM22.5633 149L69.4652 121.968M22.5633 149L62.1262 126.192M119.603 93.056L62.1262 126.192M22.5006 1L5.94447 10.5392L-105.933 75M22.5006 1L39.0568 10.5392L150.934 75M22.5006 1V1.07641M150.934 75L150.901 75.0192M150.934 75V75.0755M22.5006 297L5.94447 287.461L-105.933 223V222.962M22.5006 297L39.0568 287.461L150.934 223V222.962M22.5006 297V296.924M-105.933 75L-105.9 75.0188M-105.933 75V75.0384M22.5006 149L-105.9 75.0188M22.5006 149L23.4608 148.447M22.5006 149V152.654M151 74.9999L134.44 65.4681L22.5332 1.05694M151 74.9999L150.996 94.071L150.967 222.943L150.934 222.962M151 74.9999L23.4608 148.447M22.5332 1.05694L22.5 1.07604M22.5332 1.05694L22.5332 1.09514M22.5328 296.943L134.439 232.532L151 223L150.995 203.929L150.967 75.0569M22.5328 296.943L22.5328 296.905M22.5328 296.943L22.5 296.924M-106 74.9999L-105.967 222.943L-105.933 222.962M-106 74.9999L22.4668 1.05693L22.5 1.07604M-106 74.9999L-105.933 75.0384M150.967 75.0569L150.901 75.0192M150.967 75.0569L150.934 75.0755M22.4998 149L23.4608 148.447M22.4998 149L22.5006 152.654M22.4998 149L-105.933 75.0384M103.077 83.5288L39.0568 46.6206V120.397M103.077 83.5288L39.0568 120.397M103.077 83.5288L118.501 74.6467L22.5633 19.352L22.5291 19.3717M39.0568 120.397L22.5048 129.929M-58.014 83.5653L5.94447 46.6929V120.397M-58.014 83.5653L5.94447 120.397M-58.014 83.5653L-73.4376 74.6832L22.5006 19.3881M5.94447 120.397L22.5 129.931L22.5006 129.931M-74.4765 112.222V185.778L-10.6123 149M-74.4765 112.222L-10.6123 149M-10.6123 149L5.9441 158.534M5.94447 251.307L-58.014 214.435L5.94447 177.603M5.94447 251.307V177.603M5.94447 177.603L5.9441 158.534M39.0568 251.379L103.077 214.471L39.0568 177.603M39.0568 251.379V177.603M39.0568 251.379V269.142L135.034 213.824V213.772M39.0568 177.603L39.0607 158.532M119.603 112.149V185.851L55.6124 149M119.603 112.149L55.6124 149M119.603 112.149L135.034 103.263V194.737V213.772M55.6124 149L39.0607 158.532M22.5006 19.3881V129.931M22.5006 19.3881L22.5291 19.3717M22.5006 19.3881V1.07641M22.5006 129.931L22.5048 129.929M22.5291 19.3717L22.5048 129.929M22.5291 19.3717L22.5332 1.09514M39.0607 158.532L135.034 213.772M23.4608 148.447L150.901 75.0192M23.4608 148.447L62.1262 126.192M150.901 75.0192L22.5332 1.09514M22.5332 1.09514L22.5006 1.07641M22.5006 1.07641L22.5 1.07604M22.5 1.07604L-105.9 75.0188M-105.9 75.0188L-105.967 75.0569L-106 223L22.4671 296.943L22.5 296.924M69.4652 121.968L150.934 75.0755M69.4652 121.968L62.1262 126.192M22.5006 152.654L22.5328 296.905M22.5006 152.654V296.924M22.5328 296.905L150.934 222.962M22.5328 296.905L22.5006 296.924M150.934 222.962V75.0755M-105.933 75.0384V222.962M-105.933 222.962L22.5 296.924M22.5 296.924L22.5006 296.924"
          stroke-width="0.5"
          stroke-linejoin="round"
          class="stroke-surface-200 dark:stroke-surface-700"
        />
      </svg>
    </div>
  </section>

  `,
})
export class LandingCta {
  private readonly layout = inject(LayoutService);
  readonly cta = LANDING_CTA;

  /** 57 đường chéo song song của hoạ tiết nền CTA (bước 16.178 / -13.389). */
  readonly ctaLines = Array.from({ length: 57 }, (_, i) => {
    const dx = 16.1778 * i;
    const dy = -13.3894 * i;
    return `M${(-505 + dx).toFixed(3)} ${(204.808 + dy).toFixed(3)}L${(493.796 + dx).toFixed(3)} ${(1411.61 + dy).toFixed(3)}`;
  });

  img(name: string): string {
    return landingImg(name, this.layout.isDark());
  }
}
