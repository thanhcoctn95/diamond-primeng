import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { TimelineModule } from 'primeng/timeline';
import { TIMELINE_EVENTS, TIMELINE_RICH_EVENTS, TIMELINE_TRACK_LABEL, TIMELINE_YEARS } from '../../mock/uikit/timeline.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-timeline',
  standalone: true,
  imports: [AvatarModule, ButtonModule, TimelineModule],
  template: `
    <div class="grid grid-cols-12 gap-y-8 lg:gap-x-8">
      <div class="col-span-full lg:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Left Align</div>
          <p-timeline [value]="events">
            <ng-template #content let-event>{{ event.status }}</ng-template>
          </p-timeline>
        </div>
      </div>
      <div class="col-span-full lg:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Right Align</div>
          <p-timeline [value]="events" align="right">
            <ng-template #content let-event>{{ event.status }}</ng-template>
          </p-timeline>
        </div>
      </div>
      <div class="col-span-full lg:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Alternate Align</div>
          <p-timeline [value]="events" align="alternate">
            <ng-template #content let-event>{{ event.status }}</ng-template>
          </p-timeline>
        </div>
      </div>
      <div class="col-span-full lg:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Opposite Content</div>
          <p-timeline [value]="events">
            <ng-template #opposite let-event><small class="text-muted-color">{{ event.date }}</small></ng-template>
            <ng-template #content let-event>{{ event.status }}</ng-template>
          </p-timeline>
        </div>
      </div>

      <div class="col-span-full">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Templating</div>
          <div class="max-w-200 mx-auto">
            <p-timeline [value]="richEvents" align="alternate" class="w-full @container rich-timeline">
              <ng-template #opposite let-event>
                <div class="font-medium text-surface-700 dark:text-surface-200">{{ event.date }}</div>
                <div class="text-sm text-surface-500 dark:text-surface-400">{{ event.time }}</div>
              </ng-template>
              <ng-template #marker let-event>
                <span class="flex w-12 h-12 items-center justify-center text-white rounded-full shadow-lg {{ event.color }}">
                  <i [class]="event.icon" style="font-size: 1.125rem" aria-hidden="true"></i>
                </span>
              </ng-template>
              <ng-template #content let-event>
                <div class="p-5 rounded-xl bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 shadow-sm mb-4 text-left">
                  <div class="hidden @max-[480px]:block mb-2 text-sm text-surface-500 dark:text-surface-400">{{ event.date }} · {{ event.time }}</div>
                  <div class="flex items-center gap-3 mb-3">
                    <p-avatar [label]="event.initials" shape="circle" styleClass="bg-primary/10! text-primary! font-semibold!" />
                    <span class="font-bold text-surface-900 dark:text-surface-0">{{ event.status }}</span>
                  </div>
                  <span class="text-surface-600 dark:text-surface-300 text-sm leading-relaxed">{{ event.description }}</span>
                  @if (event.items) {
                    <ul class="mt-3 space-y-1">
                      @for (item of event.items; track item) {
                        <li class="text-sm text-surface-500 dark:text-surface-400 flex items-center gap-2">
                          <i class="pi pi-box" style="font-size: 12px" aria-hidden="true"></i> {{ item }}
                        </li>
                      }
                    </ul>
                  }
                  @if (event.tracking) {
                    <div class="mt-4 p-3 rounded-lg bg-surface-100 dark:bg-surface-700 flex flex-wrap items-center justify-between gap-2">
                      <span class="text-sm text-surface-600 dark:text-surface-300 flex items-center">
                        <i class="pi pi-map-marker mr-2 shrink-0" style="font-size: 14px" aria-hidden="true"></i> Tracking: {{ event.tracking }}
                      </span>
                      <button pButton variant="text" size="small">{{ trackLabel }}</button>
                    </div>
                  }
                </div>
              </ng-template>
            </p-timeline>
          </div>
        </div>
      </div>

      <div class="col-span-full">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Horizontal</div>
          <div class="font-semibold mb-2">Top Align</div>
          <p-timeline [value]="years" layout="horizontal" align="top">
            <ng-template #content let-year>{{ year }}</ng-template>
          </p-timeline>

          <div class="font-semibold mt-4 mb-2">Bottom Align</div>
          <p-timeline [value]="years" layout="horizontal" align="bottom">
            <ng-template #content let-year>{{ year }}</ng-template>
          </p-timeline>

          <div class="font-semibold mt-4 mb-2">Alternate Align</div>
          <p-timeline [value]="years" layout="horizontal" align="alternate">
            <ng-template #opposite> &nbsp; </ng-template>
            <ng-template #content let-year>{{ year }}</ng-template>
          </p-timeline>
        </div>
      </div>
    </div>
  `,
  styles: `
    /* Templating: màn hẹp (<480px) dồn về 1 cột, ẩn cột opposite (giống Diamond) */
    @container (max-width: 480px) {
      :host ::ng-deep .rich-timeline .p-timeline-event {
        flex-direction: row !important;
      }
      :host ::ng-deep .rich-timeline .p-timeline-event-opposite {
        display: none;
      }
      :host ::ng-deep .rich-timeline .p-timeline-event-content {
        text-align: left !important;
      }
    }
    :host ::ng-deep .rich-timeline .p-timeline-event-connector {
      margin-bottom: 1rem;
    }
  `,
})
export class TimelineDemo {
  readonly events = TIMELINE_EVENTS;
  readonly richEvents = TIMELINE_RICH_EVENTS;
  readonly years = TIMELINE_YEARS;
  readonly trackLabel = TIMELINE_TRACK_LABEL;
}
