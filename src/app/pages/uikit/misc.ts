import { Component, OnDestroy, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocusModule } from 'primeng/autofocus';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';
import { InplaceModule } from 'primeng/inplace';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { MeterGroupModule } from 'primeng/metergroup';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ScrollTopModule } from 'primeng/scrolltop';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';
import { ScrollAreaComponent } from '../../shared/components/scroll-area/scroll-area.component';
import {
  AUTOMOBILES,
  AVATAR_BADGE,
  AVATAR_GROUP,
  AVATAR_GROUP_MORE,
  AVATAR_LABELS,
  BADGE_BUTTONS,
  BADGE_SIZES,
  BADGES,
  CHIP_GROUPS,
  INPLACE_PROFILE,
  METER_GROUP,
  OVERLAY_BADGES,
  PROGRESS_STATIC_VALUE,
  SCROLLTOP_TEXT,
  TAGS,
} from '../../mock/uikit/misc.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-misc',
  standalone: true,
  imports: [
    FormsModule,
    AutoFocusModule,
    AvatarModule,
    AvatarGroupModule,
    BadgeModule,
    ButtonModule,
    ChipModule,
    DividerModule,
    InplaceModule,
    InputGroupModule,
    InputGroupAddonModule,
    InputTextModule,
    MeterGroupModule,
    OverlayBadgeModule,
    ProgressBarModule,
    ProgressSpinnerModule,
    ScrollTopModule,
    SkeletonModule,
    TagModule,
    ScrollAreaComponent,
  ],
  template: `
    <div class="flex flex-col gap-8">
      <div class="card">
        <div class="font-semibold text-xl mb-4">ProgressBar</div>
        <div class="flex flex-col md:flex-row gap-4">
          <div class="md:w-1/2"><p-progressbar [value]="value()" aria-label="ProgressBar" /></div>
          <div class="md:w-1/2"><p-progressbar [value]="staticValue" [showValue]="false" aria-label="ProgressBar" /></div>
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-8">
        <!-- Cột trái -->
        <div class="md:w-1/2 flex flex-col gap-8">
          <div class="card">
            <div class="font-semibold text-xl mb-4">Badge</div>
            <div class="flex gap-2">
              @for (b of badges; track $index) {
                <p-badge [value]="b.value" [severity]="b.severity" />
              }
            </div>

            <div class="font-semibold my-4">Overlay</div>
            <div class="flex gap-6">
              @for (o of overlayBadges; track o.icon) {
                <p-overlaybadge [value]="o.value" [severity]="o.severity">
                  <i [class]="o.icon" style="font-size: 2rem"></i>
                </p-overlaybadge>
              }
            </div>

            <div class="font-semibold my-4">Button</div>
            <div class="flex gap-2">
              @for (btn of badgeButtons; track btn.label; let first = $first) {
                <button pButton [severity]="btn.severity" [class.mr-2]="first">
                  @if (btn.icon) {
                    <i [class]="btn.icon"></i>
                  }
                  {{ btn.label }}
                  <p-badge [value]="btn.badge" severity="secondary" />
                </button>
              }
            </div>

            <div class="font-semibold my-4">Sizes</div>
            <div class="flex items-start gap-2">
              @for (b of badgeSizes; track $index) {
                <p-badge [value]="b.value" [badgeSize]="b.size" [severity]="b.severity" />
              }
            </div>
          </div>

          <div class="card">
            <div class="font-semibold text-xl mb-4">Avatar</div>
            <div class="font-semibold mb-4">Group</div>
            <p-avatar-group styleClass="mb-4">
              @for (a of avatarGroup; track a.image) {
                <p-avatar [image]="a.image" size="large" shape="circle" [ariaLabel]="a.name" />
              }
              <p-avatar [label]="avatarMore" shape="circle" size="large" />
            </p-avatar-group>

            <div class="font-semibold my-4">Label - Circle</div>
            @for (a of avatarLabels; track a.label) {
              <p-avatar [label]="a.label" [size]="a.size" shape="circle" class="mr-2" [style]="a.style" />
            }

            <div class="font-semibold my-4">Icon - Badge</div>
            <p-overlaybadge [value]="avatarBadge.value" severity="danger" class="inline-flex">
              <p-avatar [label]="avatarBadge.label" size="xlarge" />
            </p-overlaybadge>
          </div>

          <div class="card">
            <div class="font-semibold text-xl mb-4">ScrollArea</div>
            <div class="max-w-56 w-full">
              <app-scroll-area class="h-72" [mask]="true" contentClass="space-y-2">
                @for (a of automobiles; track a.label) {
                  <span class="flex items-end gap-0.5">
                    <span class="text-sm hover:underline!">{{ a.label }}</span>
                    <span class="text-surface-500 text-[11px] font-mono mb-px tracking-tighter">({{ a.value }})</span>
                  </span>
                }
              </app-scroll-area>
            </div>
          </div>

          <div class="card">
            <div class="font-semibold text-xl mb-4">ScrollTop</div>
            <app-scroll-area style="height: 200px; width: 250px">
              <p>{{ scrollTopText }}</p>
              <p-scrolltop target="parent" [threshold]="100" icon="pi pi-arrow-up" />
            </app-scroll-area>
          </div>

          <div class="card">
            <div class="font-semibold text-xl mb-4">MeterGroup</div>
            <p-metergroup [value]="meterGroup" aria-label="Storage" />
          </div>
        </div>

        <!-- Cột phải -->
        <div class="md:w-1/2 flex flex-col gap-8">
          <div class="card">
            <div class="font-semibold text-xl mb-4">Tag</div>
            <div class="font-semibold mb-4">Default</div>
            <div class="flex flex-wrap gap-2">
              @for (t of tags; track t.label) {
                <p-tag [value]="t.label" [severity]="t.severity" />
              }
            </div>
            <div class="font-semibold my-4">Pills</div>
            <div class="flex flex-wrap gap-2">
              @for (t of tags; track t.label) {
                <p-tag [value]="t.label" [severity]="t.severity" [rounded]="true" />
              }
            </div>
            <div class="font-semibold my-4">Icons</div>
            <div class="flex flex-wrap gap-2">
              @for (t of tags; track t.label) {
                <p-tag [icon]="t.icon" [value]="t.label" [severity]="t.severity" />
              }
            </div>
          </div>

          <div class="card">
            <div class="font-semibold text-xl mb-4">Chip</div>
            @for (g of chipGroups; track g.title; let first = $first) {
              <div class="font-semibold" [class.mb-4]="first" [class.my-4]="!first">{{ g.title }}</div>
              <div class="flex items-center flex-col sm:flex-row flex-wrap gap-2">
                @for (c of g.chips; track c.label) {
                  <p-chip [label]="c.label" [icon]="c.icon" [image]="c.image" [removable]="!!c.removable" alt="" />
                }
              </div>
            }
          </div>

          <div class="card">
            <div class="font-semibold text-xl mb-4">Skeleton</div>
            <div class="rounded-border border border-surface p-6">
              <div class="flex mb-4">
                <p-skeleton shape="circle" size="4rem" styleClass="mr-2" />
                <div>
                  <p-skeleton width="10rem" styleClass="mb-2" />
                  <p-skeleton width="5rem" styleClass="mb-2" />
                  <p-skeleton height=".5rem" />
                </div>
              </div>
              <p-skeleton width="100%" height="150px" />
              <div class="flex justify-between mt-4">
                <p-skeleton width="4rem" height="2rem" />
                <p-skeleton width="4rem" height="2rem" />
              </div>
            </div>
          </div>

          <div class="card">
            <div class="font-semibold text-xl mb-4">ProgressSpinner</div>
            <div class="flex justify-center">
              <p-progress-spinner ariaLabel="loading" />
            </div>
          </div>

          <div class="card">
            <div class="font-semibold text-xl mb-4">Inplace</div>
            <div class="max-w-3xs w-full">
              <div class="text-sm font-medium pl-2">{{ profile.title }}</div>
              <p class="text-sm text-surface-500 mt-1 pl-2">{{ profile.subtitle }}</p>
              <p-divider />
              <div class="space-y-4">
                @for (f of profile.fields; track f.key) {
                  <div>
                    <div class="font-mono uppercase text-xs opacity-50 pl-2 mb-1">{{ f.label }}</div>
                    <p-inplace [pt]="{ display: { class: 'w-full' } }">
                      <ng-template #display>
                        <span class="w-full text-sm">{{ f.display }}</span>
                      </ng-template>
                      <ng-template #content let-closeCallback="closeCallback">
                        <p-inputgroup>
                          <input pInputText [type]="f.type" [placeholder]="f.placeholder" [fluid]="true" class="flex-1"
                            [pAutoFocus]="true" [(ngModel)]="form[f.key]" />
                          <p-inputgroup-addon>
                            <button pButton [text]="true" severity="success"><i class="pi pi-check"></i></button>
                          </p-inputgroup-addon>
                          <p-inputgroup-addon>
                            <button pButton [text]="true" severity="danger" (click)="closeCallback($event)"><i class="pi pi-times"></i></button>
                          </p-inputgroup-addon>
                        </p-inputgroup>
                      </ng-template>
                    </p-inplace>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    /* Token khác biệt so với preset Diamond (PrimeNG 22) */
    :host ::ng-deep .p-chip-label {
      font-size: 0.875rem;
    }

    /* ProgressSpinner giống Diamond: vòng r=48/100 nét 4px + vòng nền (track), dash theo chu vi mới */
    :host ::ng-deep .p-progressspinner::after {
      content: '';
      position: absolute;
      inset: 0;
      border: 4px solid var(--p-content-border-color);
      border-radius: 50%;
      box-sizing: border-box;
    }
    :host ::ng-deep .p-progressspinner-spin {
      z-index: 1;
    }
    :host ::ng-deep .p-progressspinner-circle {
      r: 24px;
      stroke-dasharray: 0.5, 151;
      animation:
        uikit-spinner-dash 1.5s ease-in-out infinite,
        p-progressspinner-color 6s ease-in-out infinite;
    }
    @keyframes uikit-spinner-dash {
      0% {
        stroke-dasharray: 0.5, 151;
        stroke-dashoffset: 0;
      }
      50% {
        stroke-dasharray: 68, 151;
        stroke-dashoffset: -27px;
      }
      100% {
        stroke-dasharray: 0.5, 151;
        stroke-dashoffset: -151px;
      }
    }

  `,
})
export class MiscDemo implements OnInit, OnDestroy {
  readonly value = signal(0);
  private interval?: ReturnType<typeof setInterval>;

  readonly staticValue = PROGRESS_STATIC_VALUE;
  readonly badges = BADGES;
  readonly overlayBadges = OVERLAY_BADGES;
  readonly badgeButtons = BADGE_BUTTONS;
  readonly badgeSizes = BADGE_SIZES;
  readonly avatarGroup = AVATAR_GROUP;
  readonly avatarMore = AVATAR_GROUP_MORE;
  readonly avatarLabels = AVATAR_LABELS;
  readonly avatarBadge = AVATAR_BADGE;
  readonly automobiles = AUTOMOBILES;
  readonly scrollTopText = SCROLLTOP_TEXT;
  readonly meterGroup = METER_GROUP;
  readonly tags = TAGS;
  readonly chipGroups = CHIP_GROUPS;
  readonly profile = INPLACE_PROFILE;

  form: Record<string, string> = { name: '', email: '', password: '' };

  ngOnInit(): void {
    // Giống Diamond: tăng ngẫu nhiên mỗi 2 giây đến 100%
    this.interval = setInterval(() => {
      this.value.update((v) => Math.min(v + Math.floor(Math.random() * 10) + 1, 100));
      if (this.value() === 100) clearInterval(this.interval);
    }, 2000);
  }

  ngOnDestroy(): void {
    clearInterval(this.interval);
  }
}
