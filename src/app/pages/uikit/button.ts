import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ButtonGroupModule } from 'primeng/buttongroup';
import { SplitButtonModule } from 'primeng/splitbutton';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import {
  BUTTON_GROUP,
  BUTTON_OUTLINED,
  BUTTON_ROUNDED_ICONS,
  BUTTON_SEVERITIES,
  LOADING_BUTTONS,
  SPLIT_BUTTON_ITEMS,
} from '../../mock/uikit/button.mock';

/** UI Kit / Button – 1:1 với diamond.primeng.dev/uikit/button, dựng bằng app-custom-button. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-button',
  standalone: true,
  imports: [NgTemplateOutlet, ButtonGroupModule, SplitButtonModule, CustomButtonComponent],
  template: `
    <div class="flex flex-col md:flex-row gap-8">
      <div class="md:w-1/2">
        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Default</div>
          <div class="flex flex-wrap gap-2">
            <app-custom-button label="Submit" />
            <app-custom-button label="Disabled" [disabled]="true" />
            <app-custom-button label="Link" [link]="true" />
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Severities</div>
          <div class="flex flex-wrap gap-2">
            @for (b of severities; track b.severity) {
              <app-custom-button [label]="b.label" [severity]="b.severity" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Text</div>
          <div class="flex flex-wrap gap-2">
            @for (b of severities; track b.severity) {
              <app-custom-button [label]="b.label" [severity]="b.severity" [text]="true" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Outlined</div>
          <div class="flex flex-wrap gap-2">
            @for (b of outlined; track b.severity) {
              <app-custom-button [label]="b.label" [severity]="b.severity" [outlined]="true" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Group</div>
          <div class="flex flex-wrap gap-2">
            <p-buttongroup>
              @for (b of group; track b.label) {
                <app-custom-button [label]="b.label" [icon]="b.icon" />
              }
            </p-buttongroup>
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">SplitButton</div>
          <div class="flex flex-wrap gap-2">
            @for (b of severities; track b.severity) {
              <p-splitbutton label="Save" [model]="splitItems" [severity]="b.severity === 'primary' ? undefined : b.severity" expandAriaLabel="More save options" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Templating</div>
          <div class="flex flex-wrap gap-2">
            <app-custom-button>
              <ng-container *ngTemplateOutlet="logo" />
            </app-custom-button>
            <app-custom-button severity="success" [outlined]="true">
              <ng-container *ngTemplateOutlet="logo" />
              <span class="ml-2 text-bold">PrimeUI</span>
            </app-custom-button>
          </div>
        </div>
      </div>

      <div class="md:w-1/2">
        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Icons</div>
          <div class="flex flex-wrap gap-2">
            <app-custom-button icon="pi pi-star-fill" styleClass="mr-2 mb-2" />
            <app-custom-button label="Bookmark" icon="pi pi-bookmark" styleClass="mr-2 mb-2" />
            <app-custom-button label="Bookmark" icon="pi pi-bookmark" iconPos="right" styleClass="mr-2 mb-2" />
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Raised</div>
          <div class="flex flex-wrap gap-2">
            @for (b of severities; track b.severity) {
              <app-custom-button [label]="b.label" [severity]="b.severity" [raised]="true" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Rounded</div>
          <div class="flex flex-wrap gap-2">
            @for (b of severities; track b.severity) {
              <app-custom-button [label]="b.label" [severity]="b.severity" [rounded]="true" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Rounded Icons</div>
          <div class="flex flex-wrap gap-2">
            @for (b of roundedIcons; track b.icon) {
              <app-custom-button [icon]="b.icon" [severity]="b.severity" [rounded]="true" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Rounded Text</div>
          <div class="flex flex-wrap gap-2">
            @for (b of roundedIcons; track b.icon) {
              <app-custom-button [icon]="b.icon" [severity]="b.severity" [rounded]="true" [text]="true" [raised]="true" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Rounded Outlined</div>
          <div class="flex flex-wrap gap-2">
            @for (b of roundedIcons; track b.icon) {
              <app-custom-button [icon]="b.icon" [severity]="b.severity" [rounded]="true" [outlined]="true" />
            }
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Loading</div>
          <div class="flex flex-wrap gap-2">
            @for (b of loadingButtons; track $index) {
              <app-custom-button
                [label]="b.label"
                [icon]="b.icon"
                [iconPos]="b.iconPos"
                [loading]="loading()[$index]"
                styleClass="mr-2 mb-2"
                (clicked)="load($index)"
              />
            }
          </div>
        </div>
      </div>
    </div>

    <ng-template #logo>
      <svg width="1.75rem" height="1.75rem" viewBox="0 0 56 62" fill="var(--surface-overlay)" xmlns="http://www.w3.org/2000/svg">
        <path d="M37.5272 33.0366V51.954L34.9745 55.6541L32.0288 58.5H23.5292L20.5838 55.6541L18.0307 51.954V33.0366L21.2842 28.3216L23.1778 29.4195L23.2682 29.4717H32.2897L32.3801 29.4195L34.2742 28.3216L37.5272 33.0366Z" fill="var(--surface-overlay)" />
        <path d="M44.5784 47.6511L39.6242 52.4374V47.1472L44.5784 43.0971V47.6511Z" fill="var(--surface-overlay)" />
        <path d="M15.9324 47.1472V52.4369L10.9781 47.6506V43.0967L15.9324 47.1472Z" fill="var(--surface-overlay)" />
        <path d="M10.3835 24.3101L15.1698 28.9352L15.3187 29.0787L15.5207 29.0356L18.4991 28.396L15.9333 31.9373V44.452L6.13145 36.5606V22.8168L10.3835 24.3101Z" fill="var(--surface-overlay)" />
        <path d="M49.4265 36.5606L39.6246 44.452V31.9373L37.0592 28.396L40.2392 29.0787L40.3881 28.9352L45.1753 24.3101L49.4265 22.8168V36.5606Z" fill="var(--surface-overlay)" />
        <path d="M26.5112 26.9939H24.3217L5.6308 20.2732L3.16617 10.352L18.7851 11.5757L22.3046 3.50045H26.5112V26.9939Z" fill="var(--surface-overlay)" />
        <path d="M36.776 11.5757L52.8338 10.3506L50.3687 20.2732L31.677 26.9926L29.0467 26.9935V3.50045H33.2565L36.776 11.5757Z" fill="var(--surface-overlay)" />
        <path d="M17.4052 9.51363L9.26648 8.7647L14.7164 3.5H20.1281L17.4052 9.51363Z" fill="var(--surface-overlay)" />
        <path d="M46.2932 8.7647L38.1545 9.51363L35.4311 3.5H40.8429L46.2932 8.7647Z" fill="var(--surface-overlay)" />
      </svg>
    </ng-template>
  `,
  styles: `
    /* Diamond: .card { margin-bottom: 2rem } .card:last-child { margin-bottom: 0 } */
    :host .card {
      margin-bottom: 2rem;
    }
    :host .card:last-child {
      margin-bottom: 0;
    }
    /* p-buttongroup chỉ nhận p-button; bổ sung luật tương đương cho app-custom-button */
    :host ::ng-deep .p-buttongroup app-custom-button:not(:last-child) .p-button {
      border-inline-end: 0 none;
    }
    :host ::ng-deep .p-buttongroup app-custom-button:not(:first-of-type):not(:last-of-type) .p-button {
      border-radius: 0;
    }
    :host ::ng-deep .p-buttongroup app-custom-button:first-of-type:not(:only-of-type) .p-button {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }
    :host ::ng-deep .p-buttongroup app-custom-button:last-of-type:not(:only-of-type) .p-button {
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }
  `,
})
export class ButtonDemo {
  readonly severities = BUTTON_SEVERITIES;
  readonly outlined = BUTTON_OUTLINED;
  readonly roundedIcons = BUTTON_ROUNDED_ICONS;
  readonly group = BUTTON_GROUP;
  readonly splitItems = SPLIT_BUTTON_ITEMS;
  readonly loadingButtons = LOADING_BUTTONS;

  readonly loading = signal<boolean[]>(LOADING_BUTTONS.map(() => false));

  load(index: number) {
    this.loading.update((l) => l.map((v, i) => (i === index ? true : v)));
    setTimeout(() => this.loading.update((l) => l.map((v, i) => (i === index ? false : v))), 2000);
  }
}
