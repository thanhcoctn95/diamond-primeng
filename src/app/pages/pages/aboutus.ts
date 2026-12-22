import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ABOUT_US, TEAM, TEAM_SOCIALS } from '../../mock/pages/pages.mock';

/** Pages / About Us (1:1 với Diamond): ảnh bìa hiện dần khi tải xong, đoạn giới thiệu, lưới thành viên (hover hiện lớp phủ). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-about-us',
  standalone: true,
  styles: [
    `
      @keyframes about-fadein {
        0% { opacity: 0; }
        100% { opacity: 1; }
      }
      .animate-fadein { animation: about-fadein 0.3s linear; }
    `,
  ],
  template: `
    <div>
      <img
        alt=""
        [src]="about.image"
        class="transition-opacity duration-700 ease-out delay-75 h-full max-h-[32rem] max-w-[80rem] mx-auto object-cover rounded-2xl w-full"
        [class.opacity-0]="!imageLoaded()"
        (load)="imageLoaded.set(true)"
      />
      <div class="mt-12 max-w-[52rem] mx-auto pb-12">
        <h3 class="title-h4 text-left">{{ about.title }}</h3>
        <p class="body-large text-left font-normal mt-6">
          @for (p of about.paragraphs; track $index; let last = $last) {
            {{ p }}
            @if (!last) {
              <br />
            }
          }
        </p>
      </div>
      <div class="mt-4 md:mt-20">
        <span class="block text-surface-900 dark:text-surface-0 font-bold text-3xl mb-4 text-center">{{ about.teamTitle }}</span>
        <div class="text-center text-lg leading-normal mb-12">{{ about.teamSubtitle }}</div>
        <div class="grid grid-cols-12 gap-4">
          @for (m of team; track m.name; let i = $index) {
            <div class="col-span-12 lg:col-span-6 xl:col-span-3 p-4">
              <div class="relative overflow-hidden" (mouseenter)="visibleMember.set(i)" (mouseleave)="visibleMember.set(-1)">
                <img class="w-full block" [src]="m.image" [alt]="'Team ' + (i + 1)" />
                @if (visibleMember() === i) {
                  <div class="absolute top-0 left-0 h-full w-full rounded animate-fadein select-none" style="background-color: rgba(0, 0, 0, 0.7)">
                    <div class="flex flex-col p-8 h-full">
                      <span class="block font-medium text-white text-xl mb-4">{{ m.name }}</span>
                      <span class="font-medium text-surface-400 dark:text-surface-400">{{ m.role }}</span>
                      <div class="mt-auto">
                        @for (icon of socials; track icon; let last = $last) {
                          <a tabindex="0" class="cursor-pointer text-white">
                            <i [class]="icon + ' text-surface-200 dark:text-surface-200 text-xl' + (last ? '' : ' mr-4')"></i>
                          </a>
                        }
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class AboutUsPage {
  readonly about = ABOUT_US;
  readonly team = TEAM;
  readonly socials = TEAM_SOCIALS;
  readonly visibleMember = signal<number | null>(null);
  readonly imageLoaded = signal(false);
}
