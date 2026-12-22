import { Component, ViewEncapsulation, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { RadioButtonModule } from 'primeng/radiobutton';
import { TextareaModule } from 'primeng/textarea';
import { LayoutService } from '../../layout/layout.service';
import {
  CONTACT_ADDRESSES,
  CONTACT_FORM,
  CONTACT_HERO,
  CONTACT_INFO,
  CONTACT_SUBJECTS,
  LANDING_HERO,
  LANDING_SOCIALS,
  SECTION_ONE,
  SECTION_THREE,
  SECTION_THREE_FEATURES,
  SECTION_TWO,
  FEATURES_HERO,
  FEATURES_SECTION_ONE,
  FEATURES_SECTION_TWO,
  PRICING_COMPARE,
  PRICING_HERO,
  PRICING_PLANS,
  PRICING_YEARLY_FACTOR,
  landingImg,
  type PricingPlan,
} from '../../mock/auth/landing.mock';
import { AUTH_STYLE_URLS, AuthConfigurator, LazyImage } from './auth-widgets';
import { CustomersLogo, HorizontalGrid, LandingCta, LandingFaq, LandingFooter, LandingTopbar, Testimonials } from './landing-widgets';

/** Bóng đổ nhiều lớp của các "box" ảnh trong section 1/2/3 (lấy nguyên từ Diamond). */
const SH_A =
  'shadow-[0px_200.426px_55.957px_0px_rgba(0,0,0,0.00),0px_128.191px_50.87px_0px_rgba(0,0,0,0.00),0px_72.235px_42.73px_0px_rgba(0,0,0,0.01),0px_31.539px_31.539px_0px_rgba(0,0,0,0.02),0px_8.139px_17.296px_0px_rgba(0,0,0,0.02)]';
const SH_B =
  'shadow-[0px_112px_31px_0px_rgba(0,0,0,0.00),0px_72px_29px_0px_rgba(0,0,0,0.01),0px_40px_24px_0px_rgba(0,0,0,0.03),0px_18px_18px_0px_rgba(0,0,0,0.05),0px_4px_10px_0px_rgba(0,0,0,0.06),0px_0.697px_1.394px_0px_rgba(18,18,23,0.05),0px_0.569px_1.139px_0px_rgba(18,18,23,0.05)]';

/** /landing — hero, 3 section tính năng, CTA, nhận xét khách hàng, FAQ, footer. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-landing-page',
  standalone: true,
  host: { class: 'block' },
  imports: [RouterLink, LazyImage, AuthConfigurator, LandingTopbar, HorizontalGrid, CustomersLogo, LandingCta, Testimonials, LandingFaq, LandingFooter],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-landing-topbar />
    <main class="overflow-x-clip">
      <!-- Hero -->
      <section class="animate-fadein animate-duration-300 animate-ease-in relative lg:pb-14 lg:pt-52 pt-36 pb-10">
        <app-horizontal-grid topClass="top-108 lg:top-104" />
        <div class="relative z-10 mx-auto lp-container overflow-hidden">
          <div class="flex flex-col items-center">
            <h1 class="lp-title-h4 lg:lp-title-h1">
              {{ hero.title }} <br /><span class="text-primary-600">{{ hero.highlight }}</span>
            </h1>
            <p class="lp-body-small lg:lp-body-medium mt-4 lg:mt-6 max-w-lg">{{ hero.description }}</p>
            <a routerLink="/" class="lp-body-button mt-6 lg:mt-8">{{ hero.button }}</a>
          </div>
          <div class="mb-20 lg:mb-28">
            <app-lazy-image
              [src]="img(hero.image)"
              alt="Hero Image"
              [width]="2008"
              [height]="1400"
              imgClass="mt-16 min-w-2xl max-w-284! w-full h-auto mx-auto rounded-xl lg:rounded-3xl shadow-[0px_4px_16px_0px_rgba(18,18,23,0.08),0px_0px_0px_8px_#E3E8EF] dark:shadow-[0px_4px_16px_0px_rgba(18,18,23,0.08),0px_0px_0px_8px_#27272A]"
            />
          </div>
          <app-customers-logo />
        </div>
      </section>

      <!-- Section 1 -->
      <section class="max-w-308 lp-container mx-auto relative py-12 lg:py-24">
        <div class="flex lg:flex-row flex-col items-center gap-14 lg:gap-4 xl:gap-9">
          <div class="relative lg:flex-1 h-[26.2rem] lg:h-168 w-full max-w-100 lg:max-w-2xl">
            <app-lazy-image [src]="img('landing-section-pattern.png')" alt="Features Section One Box Image" imgClass="lg:block hidden rounded-xl absolute h-full w-auto top-0 left-0" />
            <app-lazy-image
              [src]="img('boxes/social-media-users.png')"
              alt="Features Section One Box Image"
              [imgClass]="'rounded-xl absolute rotate-[-22.6deg] lg:rotate-0 left-[3.28rem] lg:left-10 top-10 lg:top-56 w-[15.8rem] lg:w-[16.7rem] ' + shA"
            />
            <app-lazy-image
              [src]="img('boxes/credit-score.png')"
              alt="Features Section One Box Image"
              [imgClass]="'rounded-xl absolute right-0 lg:right-auto lg:left-84 bottom-0 lg:bottom-auto lg:top-72 w-[17.3rem] lg:w-[14.6rem] ' + shA"
            />
            <app-lazy-image [src]="img('boxes/new-customer.png')" alt="Features Section One Box Image" [imgClass]="'lg:block hidden rounded-xl absolute left-24 top-3.5 w-60 ' + shA" />
            <app-lazy-image
              [src]="img('boxes/sales-rate.png')"
              alt="Features Section One Box Image"
              imgClass="lg:block hidden rounded-xl absolute left-96 top-24 w-56 shadow-[0px_179.87px_50.217px_0px_rgba(0,0,0,0.00),0px_115.043px_45.652px_0px_rgba(0,0,0,0.00),0px_64.826px_38.348px_0px_rgba(0,0,0,0.01),0px_28.304px_28.304px_0px_rgba(0,0,0,0.02),0px_7.304px_15.522px_0px_rgba(0,0,0,0.02)]"
            />
          </div>
          <div class="max-w-126 lg:max-w-md mx-auto w-full flex flex-col items-center lg:items-start">
            <div class="lp-badge mx-0">{{ s1.badge }}</div>
            <h4 class="lp-title-h5 md:lp-title-h4 text-center lg:text-left mt-4 max-w-xs md:max-w-lg">{{ s1.title }}</h4>
            <p class="lp-body-small md:lp-body-medium text-center lg:text-left mt-6">{{ s1.description }}</p>
            <a routerLink="/landing" class="lp-body-button mt-8">{{ s1.button }}</a>
          </div>
        </div>
      </section>

      <!-- Section 2 -->
      <section class="max-w-6xl mx-auto lp-container relative py-12 lg:py-24">
        <div class="flex lg:flex-row-reverse flex-col items-center gap-14 lg:gap-4 xl:gap-10">
          <div class="relative lg:flex-1 h-92 lg:h-168 w-full max-w-100 lg:max-w-2xl">
            <app-lazy-image
              [src]="img('landing-section-pattern.png')"
              alt="Features Section One Box Image"
              imgClass="lg:block hidden rounded-xl absolute h-full w-auto top-0 left-0 scale-x-[-1]"
            />
            <app-lazy-image
              [src]="img('boxes/spending-limit.png')"
              alt="Features Section One Box Image"
              [imgClass]="'rounded-2xl absolute left-0 lg:left-14 top-0 lg:top-[16.6rem] w-[20rem] ' + shA"
            />
            <app-lazy-image
              [src]="img('boxes/try-chart.png')"
              alt="Features Section One Box Image"
              imgClass="lg:block hidden rounded-xl absolute left-100 top-104 w-[10.7rem] shadow-[0px_0.581px_1.163px_0px_rgba(18,18,23,0.05)]"
            />
            <app-lazy-image
              [src]="img('boxes/eur-chart.png')"
              alt="Features Section One Box Image"
              imgClass="rounded-xl absolute left-48 lg:left-104 top-20 lg:top-60 w-[12.8rem] shadow-[0px_179.091px_50px_0px_rgba(0,0,0,0.00),0px_114.545px_45.455px_0px_rgba(0,0,0,0.00),0px_64.545px_38.182px_0px_rgba(0,0,0,0.01),0px_28.182px_28.182px_0px_rgba(0,0,0,0.02),0px_7.273px_15.455px_0px_rgba(0,0,0,0.02),0px_0.698px_1.395px_0px_rgba(18,18,23,0.05)]"
            />
            <app-lazy-image
              [src]="img('boxes/gbp-chart.png')"
              alt="Features Section One Box Image"
              imgClass="lg:block hidden rounded-xl absolute left-86 top-22 w-50 shadow-[0px_179.557px_50.13px_0px_rgba(0,0,0,0.00),0px_114.844px_45.573px_0px_rgba(0,0,0,0.00),0px_64.714px_38.281px_0px_rgba(0,0,0,0.01),0px_28.255px_28.255px_0px_rgba(0,0,0,0.02),0px_7.292px_15.495px_0px_rgba(0,0,0,0.02),0px_0.678px_1.357px_0px_rgba(18,18,23,0.05)]"
            />
            <app-lazy-image
              [src]="img('boxes/usd-chart.png')"
              alt="Features Section One Box Image"
              imgClass="rounded-xl absolute left-51 lg:left-30 bottom-0 lg:bottom-auto lg:top-28 w-[11.6rem] shadow-[0px_167.245px_46.693px_0px_rgba(0,0,0,0.00),0px_106.969px_42.448px_0px_rgba(0,0,0,0.00),0px_60.276px_35.656px_0px_rgba(0,0,0,0.01),0px_26.318px_26.318px_0px_rgba(0,0,0,0.02),0px_6.792px_14.432px_0px_rgba(0,0,0,0.02),0px_0.632px_1.264px_0px_rgba(18,18,23,0.05)]"
            />
          </div>
          <div class="max-w-126 lg:max-w-md mx-auto w-full flex flex-col items-center lg:items-start">
            <div class="lp-badge mx-0">{{ s2.badge }}</div>
            <h4 class="lp-title-h5 md:lp-title-h4 text-center lg:text-left mt-4">{{ s2.title }}</h4>
            <p class="lp-body-small md:lp-body-medium text-center lg:text-left mt-6">{{ s2.description }}</p>
            <ul class="list-disc list-inside lp-body-small lg:lp-body-medium text-center lg:text-left mt-8 space-y-3.5">
              @for (b of s2.bullets; track b) {
                <li>{{ b }}</li>
              }
            </ul>
            <a routerLink="/landing" class="lp-body-button mt-8">{{ s2.button }}</a>
          </div>
        </div>
      </section>

      <!-- Section 3: cụm ảnh trôi nổi + 6 tính năng -->
      <section class="relative py-12 lg:py-24">
        <div class="lp-container mx-auto w-full flex flex-col items-center">
          <div class="lp-badge mx-0">{{ s3.badge }}</div>
          <h4 class="lp-title-h4 lg:lp-title-h2 text-center mt-6">
            {{ s3.title }} <span class="text-primary-600">{{ s3.highlight }}</span>
          </h4>
          <p class="lp-body-small md:lp-body-large text-center mt-6 max-w-4xl">{{ s3.description }}</p>
        </div>
        <div class="scale-50 md:scale-75 lg:scale-100 w-full h-200 md:h-272 lg:h-auto -mt-48 md:-mt-32 lg:mt-0">
          <div class="w-full h-[71.6rem] relative mt-1">
            <div class="absolute scale-100 top-0 left-1/2 -translate-x-1/2 h-full w-408 mx-auto flex items-end justify-end overflow-hidden">
              <div
                class="z-10 absolute top-0 w-full h-64 lg:h-72 [background:linear-gradient(0deg,rgba(255,255,255,0.00)_0%,var(--p-surface-0)_84.42%,var(--p-surface-0)_100%)] dark:[background:linear-gradient(0deg,rgba(255,255,255,0.00)_0%,var(--p-surface-950)_84.42%,var(--p-surface-950)_100%)] transition-all"
              ></div>
              <div
                class="z-10 absolute bottom-0 w-full h-128 lg:h-144 [background:linear-gradient(180deg,rgba(255,255,255,0.00)_0%,var(--p-surface-0)_39.73%,var(--p-surface-0)_100%)] dark:[background:linear-gradient(180deg,rgba(255,255,255,0.00)_0%,var(--p-surface-950)_39.73%,var(--p-surface-950)_100%)] transition-all"
              ></div>
              <div class="z-2 absolute top-40 left-60 lp-animate-float">
                <app-lazy-image [src]="img('boxes/credit-score.png')" alt="Features Section One Box Image" [imgClass]="'rounded-3xl w-100 rotate-[-16deg] ' + shB" />
              </div>
              <div class="z-3 absolute top-28 left-128">
                <app-lazy-image [src]="img('boxes/sales-rate.png')" alt="Features Section One Box Image" [imgClass]="'rounded-2xl w-100 rotate-[-8deg] ' + shB" />
              </div>
              <div class="z-4 absolute top-34 left-166 lp-animate-float animate-delay-1000">
                <app-lazy-image [src]="img('boxes/social-media-users.png')" alt="Features Section One Box Image" [imgClass]="'rounded-3xl w-100 rotate-[5deg] ' + shB" />
              </div>
              <div class="z-3 absolute top-[10.3rem] left-264 lp-animate-float animate-delay-300">
                <app-lazy-image [src]="img('boxes/new-customer.png')" alt="Features Section One Box Image" [imgClass]="'rounded-2xl w-100 rotate-22 ' + shB" />
              </div>
              <div class="z-4 absolute top-120 left-284 lp-animate-float animate-delay-300 [animation-duration:8s]">
                <app-lazy-image [src]="img('boxes/spending-limit.png')" alt="Features Section One Box Image" [imgClass]="'rounded-3xl w-100 rotate-[-8.5deg] ' + shB" />
              </div>
              <div class="z-1 absolute top-98 left-[3.8rem] lp-animate-wiggle">
                <app-lazy-image [src]="img('boxes/try-chart.png')" alt="Features Section One Box Image" [imgClass]="'rounded-2xl w-74 ' + shB" />
              </div>
              <div class="z-3 absolute top-122 left-118">
                <app-lazy-image [src]="img('boxes/eur-chart.png')" alt="Features Section One Box Image" [imgClass]="'rounded-3xl w-74 rotate-[2.5deg] ' + shB" />
              </div>
              <div class="z-5 absolute top-[41.3rem] left-[51.3rem]">
                <app-lazy-image
                  [src]="img('boxes/usd-chart.png')"
                  alt="Features Section One Box Image"
                  imgClass="rounded-2xl w-74 rotate-[-14.5deg] shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)]"
                />
              </div>
              <div class="z-1 absolute top-[28.8rem] left-260 lp-animate-wiggle [animation-delay:5s]">
                <app-lazy-image [src]="img('boxes/gbp-chart.png')" alt="Features Section One Box Image" [imgClass]="'rounded-3xl w-74 rotate-22 ' + shB" />
              </div>
              <div class="z-3 absolute top-[36.6rem] left-4 lp-animate-float [animation-duration:5s] [animation-delay:4s]">
                <app-lazy-image
                  [src]="img('boxes/income.png')"
                  alt="Features Section One Box Image"
                  imgClass="rounded-3xl w-208 rotate-[9.3deg] shadow-[0px_112px_31px_0px_rgba(0,0,0,0.00),0px_72px_29px_0px_rgba(0,0,0,0.01),0px_-40px_24px_0px_rgba(0,0,0,0.02),0px_-4px_18px_0px_rgba(0,0,0,0.03),0px_-4px_10px_0px_rgba(0,0,0,0.04),0px_0.697px_1.394px_0px_rgba(18,18,23,0.03),0px_0.569px_1.139px_0px_rgba(18,18,23,0.03),0px_-1px_2px_0px_rgba(18,18,23,0.03)]"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="-mt-32 md:-mt-56 lg:-mt-64 max-w-md px-6 md:lp-container w-full mx-auto relative z-50 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-7">
          @for (f of features; track f.title) {
            <div class="p-2.5 lg:p-3.5 flex items-start gap-3.5">
              <div class="bg-primary w-12 h-10" [style.mask]="'url(' + f.icon + ') center center no-repeat'"></div>
              <div class="flex-1">
                <span class="lp-title-h7">{{ f.title }}</span>
                <p class="lp-body-small mt-2 text-left text-surface-700! dark:text-surface-400!">{{ f.description }}</p>
              </div>
            </div>
          }
        </div>
      </section>

      <app-landing-cta />

      <app-testimonials />
      <app-landing-faq />
    </main>
    <app-landing-footer />
    <app-auth-configurator />
  `,
})
export class LandingPage {
  private readonly layout = inject(LayoutService);
  readonly hero = LANDING_HERO;
  readonly s1 = SECTION_ONE;
  readonly s2 = SECTION_TWO;
  readonly s3 = SECTION_THREE;
  readonly features = SECTION_THREE_FEATURES;
  readonly shA = SH_A;
  readonly shB = SH_B;


  img(name: string): string {
    return landingImg(name, this.layout.isDark());
  }
}

/** /landing/contact — hero + thẻ liên hệ & form, 2 văn phòng, nhận xét, FAQ, footer. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-contact-page',
  standalone: true,
  host: { class: 'block' },
  imports: [
    FormsModule,
    InputTextModule,
    RadioButtonModule,
    TextareaModule,
    LazyImage,
    AuthConfigurator,
    LandingTopbar,
    HorizontalGrid,
    CustomersLogo,
    Testimonials,
    LandingFaq,
    LandingFooter,
  ],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-landing-topbar />
    <main class="overflow-x-clip">
      <section class="animate-fadein animate-duration-300 animate-ease-in relative lg:pb-14 lg:pt-52 pt-36 pb-10">
        <app-horizontal-grid topClass="top-96 lg:top-104" />
        <div class="lp-container mx-auto relative z-10">
          <h1 class="lp-title-h4 lg:lp-title-h1">
            {{ hero.title }}<br /><span class="text-primary-600">{{ hero.highlight }}</span>
          </h1>
          <p class="lp-body-small lg:lp-body-medium mt-4 lg:mt-6 max-w-xs sm:max-w-lg lg:max-w-xl mx-auto">{{ hero.description }}</p>
          <div
            class="mt-12 lg:mt-28 mb-16 lg:mb-24 max-w-xl lg:max-w-6xl mx-auto flex lg:flex-row flex-col-reverse rounded-2xl overflow-hidden border border-surface-200 dark:border-surface-800 shadow-[0px_12px_24px_0px_rgba(0,0,0,0.04),0px_1px_2px_0px_rgba(18,18,23,0.05)]"
          >
            <div class="overflow-hidden relative min-h-120 lg:max-w-md w-full flex flex-col justify-between bg-primary-600 px-10 lg:px-11 py-10">
              <img [src]="info.pattern" alt="" class="absolute top-80 lg:top-104 -left-64 lg:-left-64 w-2xl max-w-none rotate-180 z-0 select-none" />
              <img [src]="info.pattern" alt="" class="absolute rotate-45 -top-112 lg:-top-72 left-72 w-2xl max-w-none z-0 select-none" />
              <div class="relative z-10">
                <h6 class="lp-title-h6 text-left text-surface-0!">{{ info.title }}</h6>
                <p class="mt-2 lp-body-large text-left text-surface-0/80!">{{ info.subtitle }}</p>
                <div class="mt-10 flex flex-col gap-6">
                  @for (it of info.items; track it.icon) {
                    <div class="flex items-center gap-3 text-surface-0">
                      <i class="text-lg! leading-none!" [class]="it.icon"></i>
                      <span class="lp-body-small text-surface-0!">{{ it.text }}</span>
                    </div>
                  }
                </div>
              </div>
              <div class="relative z-10 flex items-center gap-2">
                @for (s of socials; track s.label) {
                  <a
                    href="#"
                    [attr.aria-label]="s.label"
                    class="flex items-center justify-center px-4 py-1 rounded-full border border-surface-0/50 text-surface-0 hover:bg-surface-0/15 transition-all"
                    (click)="$event.preventDefault()"
                    ><i class="leading-none!" [class]="s.icon"></i
                  ></a>
                }
              </div>
            </div>
            <div class="flex-1 p-6 lg:p-14 bg-surface-0 dark:bg-surface-950">
              <form class="flex flex-col gap-10" (ngSubmit)="submit()">
                <div class="grid grid-cols-2 gap-3.5 lg:gap-7">
                  <input type="text" pInputText name="firstName" [(ngModel)]="model.firstName" [placeholder]="f.firstName" required />
                  <input type="text" pInputText name="lastName" [(ngModel)]="model.lastName" [placeholder]="f.lastName" required />
                  <input type="email" pInputText name="email" [(ngModel)]="model.email" [placeholder]="f.email" required />
                  <input type="text" pInputText name="phone" [(ngModel)]="model.phone" [placeholder]="f.phone" required />
                </div>
                <div>
                  <label class="lp-label-medium">{{ f.subjectLabel }}</label>
                  <div class="flex items-center flex-wrap gap-4 mt-4">
                    @for (s of subjects; track s.key) {
                      <div class="flex items-center">
                        <p-radiobutton name="subject" [inputId]="s.key" [value]="s.key" [(ngModel)]="model.subject" />
                        <label class="ml-2 flex-1 text-sm text-surface-950 dark:text-surface-0 cursor-pointer" [for]="s.key">{{ s.label }}</label>
                      </div>
                    }
                  </div>
                </div>
                <textarea pTextarea name="message" [(ngModel)]="model.message" [placeholder]="f.message" rows="5" cols="30" class="resize-none" required></textarea>
                <button type="submit" class="lp-body-button w-full">{{ f.submit }}</button>
              </form>
            </div>
          </div>
          <app-customers-logo />
        </div>
      </section>

      <section class="lp-container mx-auto py-10 lg:py-20">
        <div class="max-w-xl lg:max-w-6xl mx-auto flex lg:flex-row flex-col gap-7">
          @for (a of addresses; track a.title) {
            <div class="flex-1 p-3.5 rounded-3xl border border-surface-200 dark:border-surface-800">
              <app-lazy-image [src]="a.image" alt="Contact Address Image" imgClass="max-h-96 w-full h-full object-cover rounded-2xl" />
              <div class="py-6 px-3.5 lg:p-7">
                <span class="lp-title-h7">{{ a.title }}</span>
                <p class="lp-body-medium text-left mt-4">{{ a.address }}</p>
                <p class="lp-body-medium text-left mt-2">{{ a.phone }}</p>
              </div>
            </div>
          }
        </div>
      </section>

      <app-testimonials />
      <app-landing-faq />
    </main>
    <app-landing-footer />
    <app-auth-configurator />
  `,
})
export class ContactPage {
  readonly hero = CONTACT_HERO;
  readonly info = CONTACT_INFO;
  readonly f = CONTACT_FORM;
  readonly subjects = CONTACT_SUBJECTS;
  readonly addresses = CONTACT_ADDRESSES;
  readonly socials = LANDING_SOCIALS;
  readonly model = { firstName: '', lastName: '', email: '', phone: '', subject: CONTACT_SUBJECTS[0].key, message: '' };
  readonly sent = signal(false);

  /** Giả lập gửi form: chỉ xoá nội dung (không có backend). */
  submit(): void {
    Object.assign(this.model, { firstName: '', lastName: '', email: '', phone: '', message: '' });
    this.sent.set(true);
  }
}

const FEATURE_SH_HERO_A =
  'shadow-[0px_5px_20px_0px_rgba(0,0,0,0.03),0px_117.091px_32.409px_0px_rgba(0,0,0,0.00),0px_75.273px_30.318px_0px_rgba(0,0,0,0.01)]';
const FEATURE_SH_HERO_B =
  'shadow-[0px_10px_40px_0px_rgba(0,0,0,0.06),0px_117.091px_32.409px_0px_rgba(0,0,0,0.00),0px_75.273px_30.318px_0px_rgba(0,0,0,0.01)]';
const FEATURE_SH_BOX = 'shadow-[0px_20px_52px_0px_rgba(0,0,0,0.04),0px_112px_31px_0px_rgba(0,0,0,0.00),0px_72px_29px_0px_rgba(0,0,0,0.01)]';

/** /landing/features — hero 3 box + logo, 2 section tính năng, CTA, nhận xét, FAQ, footer. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-features-page',
  standalone: true,
  host: { class: 'block' },
  imports: [NgTemplateOutlet, RouterLink, LazyImage, AuthConfigurator, LandingTopbar, HorizontalGrid, CustomersLogo, LandingCta, Testimonials, LandingFaq, LandingFooter],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-landing-topbar />
    <main class="overflow-x-clip">
      <section class="animate-fadein animate-duration-300 animate-ease-in relative lg:pb-14 lg:pt-52 pt-36 pb-10">
        <app-horizontal-grid topClass="top-104 lg:top-120" />
        <div class="relative z-10 mx-auto lp-container overflow-hidden">
          <div class="flex flex-col items-center">
            <h1 class="lp-title-h4 lg:lp-title-h1">
              {{ hero.title }} <br /><span class="text-primary-600">{{ hero.highlight }}</span>
            </h1>
            <p class="lp-body-small lg:lp-body-medium mt-4 lg:mt-6 max-w-xs md:max-w-xl">{{ hero.description }}</p>
            <a routerLink="/" class="lp-body-button mt-6 lg:mt-8">{{ hero.button }}</a>
          </div>
          <div class="relative mb-16 md:mb-20 lg:mb-28 mt-14 xl:-mt-1 md:h-108 w-fit mx-auto md:w-full">
            <app-lazy-image
              [src]="img('boxes/new-customer.png')"
              alt="Features Hero Box Image"
              [imgClass]="'md:block hidden w-104 rounded-2xl h-auto absolute top-0 md:left-[15%] lg:left-0 transition-all ' + shHeroA"
            />
            <app-lazy-image
              [src]="img('boxes/avg-monthly-order.png')"
              alt="Features Hero Box Image"
              [imgClass]="'w-100 md:w-104 rounded-2xl h-auto md:absolute bottom-0 left-1/2 md:left-[65%] lg:left-1/2 md:-translate-x-1/2 transition-all ' + shHeroB"
            />
            <app-lazy-image
              [src]="img('boxes/sales-rate.png')"
              alt="Features Hero Box Image"
              [imgClass]="'lg:block hidden w-104 rounded-2xl h-auto absolute top-11 right-0 transition-all ' + shHeroA"
            />
          </div>
          <app-customers-logo />
        </div>
      </section>

      <section class="lp-container relative py-12 lg:py-24">
        <div class="max-w-272 mx-auto flex lg:flex-row flex-col items-center gap-14 xl:gap-20">
          <div class="relative lg:flex-1 h-108 lg:h-[34.6rem] w-full max-w-100 lg:max-w-lg">
            <app-lazy-image
              [src]="img('boxes/spending-limit.png')"
              alt="Features Section One Box Image"
              [imgClass]="'w-76 lg:w-[24rem] z-0 rounded-2xl delay-300 h-auto absolute rotate-[-22deg] bottom-10 lg:bottom-12 left-12 lg:left-16 ' + shBox"
            />
            <app-lazy-image
              [src]="img('boxes/credit-score.png')"
              alt="Features Section One Box Image"
              [imgClass]="'w-[18rem] lg:w-92 rounded-2xl z-10 h-auto absolute top-0 right-0 ' + shBox"
            />
          </div>
          <div class="max-w-100 lg:max-w-md mx-auto w-full flex flex-col items-center lg:items-start">
            <ng-container *ngTemplateOutlet="featureText; context: { $implicit: one }" />
          </div>
        </div>
      </section>

      <section class="lp-container relative py-12 lg:py-24">
        <div class="max-w-272 mx-auto flex items-center flex-col lg:flex-row-reverse gap-14 xl:gap-20">
          <div class="relative lg:flex-1 w-full h-112 lg:h-160 max-w-100 lg:max-w-xl">
            <app-lazy-image
              [src]="img('boxes/social-media-users.png')"
              alt="Features Section One Box Image"
              [imgClass]="'w-70 lg:w-100 z-0 rounded-2xl delay-300 h-auto absolute rotate-20 bottom-10 lg:bottom-16 left-18 lg:left-24 ' + shBox"
            />
            <app-lazy-image
              [src]="img('boxes/social-media-revenue.png')"
              alt="Features Section One Box Image"
              [imgClass]="'w-70 lg:w-100 rounded-2xl z-10 h-auto absolute bottom-0 left-0 ' + shBox"
            />
          </div>
          <div class="max-w-100 mx-auto lg:max-w-md w-full flex flex-col items-center lg:items-start">
            <ng-container *ngTemplateOutlet="featureText; context: { $implicit: two }" />
          </div>
        </div>
      </section>

      <ng-template #featureText let-f>
        <div class="lp-badge mx-0">{{ f.badge }}</div>
        <h4 class="lp-title-h5 lg:lp-title-h4 text-center lg:text-left mt-4">{{ f.title }}</h4>
        <p class="lp-body-medium text-center lg:text-left mt-6">{{ f.description }}</p>
        <ul class="list-disc mt-8 lp-body-medium text-center lg:text-left list-inside space-y-3.5">
          @for (b of f.bullets; track b) {
            <li>{{ b }}</li>
          }
        </ul>
      </ng-template>

      <app-landing-cta />
      <app-testimonials />
      <app-landing-faq />
    </main>
    <app-landing-footer />
    <app-auth-configurator />
  `,
})
export class FeaturesPage {
  private readonly layout = inject(LayoutService);
  readonly hero = FEATURES_HERO;
  readonly one = FEATURES_SECTION_ONE;
  readonly two = FEATURES_SECTION_TWO;
  readonly shHeroA = FEATURE_SH_HERO_A;
  readonly shHeroB = FEATURE_SH_HERO_B;
  readonly shBox = FEATURE_SH_BOX;

  img(name: string): string {
    return landingImg(name, this.layout.isDark());
  }
}

/** /landing/pricing — công tắc Monthly/Yearly, 3 gói, bảng so sánh (header dính), CTA, nhận xét, footer. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-pricing-page',
  standalone: true,
  host: { class: 'block' },
  imports: [AuthConfigurator, LandingTopbar, LandingCta, Testimonials, LandingFooter],
  encapsulation: ViewEncapsulation.None,
  styleUrls: AUTH_STYLE_URLS,
  template: `
    <app-landing-topbar />
    <main class="overflow-x-clip">
      <section class="animate-fadein animate-duration-300 animate-ease-in lp-container mx-auto relative lg:pb-14 lg:pt-52 pt-36 pb-10">
        <h1 class="lp-title-h4 lg:lp-title-h1">
          {{ hero.title }}<br /><span class="text-primary-600">{{ hero.highlight }}</span>
        </h1>
        <p class="lp-body-small lg:lp-body-medium mt-4 lg:mt-6 max-w-xs sm:max-w-lg lg:max-w-xl mx-auto">{{ hero.description }}</p>
        <div class="mb-14 mt-12 lg:mt-14 flex items-center gap-6 justify-center">
          <div class="cursor-pointer text-surface-900 dark:text-surface-0 text-xl" (click)="yearly.set(false)">{{ hero.monthly }}</div>
          <button
            type="button"
            aria-label="Toggle yearly pricing"
            class="w-18 h-9 rounded-full relative bg-surface-100 hover:bg-surface-50 dark:bg-surface-900 dark:hover:bg-surface-800 border border-surface-200 dark:border-surface-800 transition-all"
            (click)="yearly.set(!yearly())"
          >
            <span
              class="w-7 h-7 rounded-full bg-primary-500 absolute top-[0.2rem] transition-all ease-in-out duration-200"
              [class.left-1]="!yearly()"
              [class.left-[calc(100%-2rem)]]="yearly()"
            ></span>
          </button>
          <div class="cursor-pointer text-surface-900 dark:text-surface-0 text-xl" (click)="yearly.set(true)">{{ hero.yearly }}</div>
        </div>
        <div class="flex flex-wrap gap-7 mx-auto max-w-lg md:max-w-4xl xl:max-w-full">
          @for (p of plans; track p.name) {
            <div class="w-full min-w-full sm:min-w-100 flex-1 p-6 border border-surface-200 dark:border-surface-800 rounded-3xl">
              <div class="w-fit py-1 px-4 rounded-full bg-surface-200 dark:bg-surface-800 font-medium uppercase text-surface-950 dark:text-surface-0">{{ p.name }}</div>
              <div class="mt-9">
                <span class="lp-title-h2 mr-3">\${{ price(p) }}</span><span class="lp-title-h7">/ {{ yearly() ? hero.yearly : hero.monthly }}</span>
              </div>
              <p class="mt-7 lp-body-medium text-left">{{ p.description }}</p>
              <button type="button" class="mt-8 w-full py-3 rounded-xl bg-primary-500 hover:bg-primary-400 text-surface-0 transition-all">{{ hero.button }}</button>
              <div class="w-full h-px bg-surface-200 dark:bg-surface-800 my-8"></div>
              <div class="flex flex-col gap-3">
                @for (f of p.features; track f) {
                  <div class="flex items-center gap-3">
                    <i class="pi pi-check text-surface-950 dark:text-surface-0 leading-none"></i>
                    <span class="flex-1 lp-body-medium text-left text-surface-950! dark:text-surface-0!">{{ f }}</span>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </section>

      <section class="lp-container mx-auto py-10 lg:py-20">
        <div class="max-w-lg md:max-w-4xl xl:max-w-full mx-auto p-7 border border-surface-200 dark:border-surface-800 rounded-3xl">
          <div
            class="sticky top-24 text-surface-950 dark:text-surface-0 lp-label-medium leading-normal! hidden md:flex rounded-xl bg-surface-100 dark:bg-surface-900 border border-surface-200 dark:border-surface-800"
          >
            <span class="flex-[1.15] px-6 py-3 text-left">Plan</span>
            <div class="flex flex-3">
              @for (p of plans; track p.name) {
                <span class="flex-1 px-6 py-3 text-center capitalize">{{ p.name }}</span>
              }
            </div>
          </div>
          <div class="md:mt-7">
            @for (row of compare; track row.label; let last = $last) {
              <div>
                <div class="flex md:flex-row flex-col">
                  <div
                    class="md:bg-transparent! bg-surface-100 dark:bg-surface-900 border md:border-0 rounded-xl border-surface-200 dark:border-surface-800 flex-[1.15] px-6 py-4 text-left lp-body-medium leading-normal! text-surface-950! dark:text-surface-0!"
                  >
                    {{ row.label }}
                  </div>
                  <div class="flex md:flex-3">
                    @for (v of row.values; track $index) {
                      <div class="flex-1 md:px-6 md:py-4 text-surface-950 dark:text-surface-0 text-center">
                        <span class="md:hidden block flex-1 py-4 text-center capitalize lp-body-medium leading-normal! text-surface-950! dark:text-surface-0!">{{ plans[$index].name }}</span>
                        <div class="w-full h-px bg-surface-200 dark:bg-surface-800 md:hidden block"></div>
                        <div class="py-4 md:py-0">
                          @if (v === true) {
                            <i class="pi pi-check text-center text-sm! text-surface-950 font-bold dark:text-surface-0"></i>
                          } @else if (v === false) {
                            <i class="pi pi-minus text-center text-sm! text-surface-500"></i>
                          } @else {
                            <span class="text-surface-950! dark:text-surface-0! lp-body-medium leading-normal!">{{ v }}</span>
                          }
                        </div>
                      </div>
                    }
                  </div>
                </div>
                @if (!last) {
                  <div class="w-full md:block hidden h-px bg-surface-200 dark:bg-surface-800"></div>
                }
              </div>
            }
          </div>
        </div>
      </section>

      <app-landing-cta />
      <app-testimonials />
    </main>
    <app-landing-footer />
    <app-auth-configurator />
  `,
})
export class PricingPage {
  readonly hero = PRICING_HERO;
  readonly plans = PRICING_PLANS;
  readonly compare = PRICING_COMPARE;
  readonly yearly = signal(false);

  price(p: PricingPlan): number {
    return this.yearly() ? p.monthly * PRICING_YEARLY_FACTOR : p.monthly;
  }
}
