import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { FieldsetModule } from 'primeng/fieldset';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SplitterModule } from 'primeng/splitter';
import { TagModule } from 'primeng/tag';
import { ToolbarModule } from 'primeng/toolbar';
import { CommonTabPanelComponent, CommonTabsComponent } from '../../shared/components/common-tabs';
import { CustomPanelComponent } from '../../shared/components/custom-panel/custom-panel.component';
import {
  ACCORDION_ACTIVE,
  ACCORDION_ITEMS,
  DIVIDER_ITEMS,
  FIELDSET_INVOICE,
  PANEL_PROFILE,
  SPLITTER_SIZES,
  STORE_CARD,
  TAB_ITEMS,
  TOOLBAR_ACTIONS,
} from '../../mock/uikit/panel.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-panel',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    AccordionModule,
    AvatarModule,
    ButtonModule,
    CardModule,
    DividerModule,
    FieldsetModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    SplitterModule,
    TagModule,
    ToolbarModule,
    CommonTabsComponent,
    CommonTabPanelComponent,
    CustomPanelComponent,
  ],
  styles: `
    :host ::ng-deep .uikit-profile-panel .p-panel-header {
      padding: 1rem;
    }
    /* Diamond (PrimeNG 22) card subtitle token: 1.125rem */
    :host ::ng-deep .p-card-subtitle {
      font-size: 1.125rem;
    }
  `,
  template: `
    <div class="flex flex-col gap-8">
      <!-- Toolbar -->
      <div class="card">
        <div class="font-semibold text-xl mb-4">Toolbar</div>
        <p-toolbar>
          <ng-template #start>
            @for (a of toolbarActions; track a.icon; let last = $last) {
              <button pButton [icon]="a.icon" severity="secondary" [text]="true" [class.mr-2]="!last" [attr.aria-label]="a.ariaLabel"></button>
            }
          </ng-template>
          <ng-template #center>
            <p-iconfield class="min-w-0">
              <p-inputicon class="pi pi-search" />
              <input pInputText placeholder="Search" class="max-w-full" />
            </p-iconfield>
          </ng-template>
          <ng-template #end>
            <button pButton severity="secondary" [outlined]="true" size="small" label="Cancel"></button>
            <button pButton size="small" class="ml-2" label="Save"></button>
          </ng-template>
        </p-toolbar>
      </div>

      <div class="flex flex-col md:flex-row gap-8">
        <div class="md:w-1/2 flex flex-col gap-8">
          <!-- Accordion -->
          <div class="card">
            <div class="font-semibold text-xl mb-4">Accordion</div>
            <p-accordion [value]="accordionActive">
              @for (item of accordionItems; track item.value) {
                <p-accordion-panel [value]="item.value">
                  <p-accordion-header>{{ item.header }}</p-accordion-header>
                  <p-accordion-content>
                    <p class="m-0 text-sm">{{ item.content }}</p>
                  </p-accordion-content>
                </p-accordion-panel>
              }
            </p-accordion>
          </div>

          <!-- Tabs (shared common-tabs, PrimeNG default look) -->
          <div class="card">
            <div class="font-semibold text-xl mb-4">Tabs</div>
            <app-common-tabs appearance="default" [activeIndex]="0">
              @for (tab of tabItems; track tab.title) {
                <app-common-tab-panel [title]="tab.title" [icon]="tab.icon">
                  <h2 class="text-lg font-bold">{{ tab.title }}</h2>
                  <p class="text-surface-500 mt-1">{{ tab.content }}</p>
                </app-common-tab-panel>
              }
            </app-common-tabs>
          </div>

          <!-- Divider -->
          <div class="card">
            <div class="font-semibold text-xl mb-4">Divider</div>
            <div class="flex justify-center">
              <div class="max-w-md w-full">
                @for (item of dividerItems; track item.text) {
                  <p class="text-sm">{{ item.text }}</p>
                  @if (item.divider; as d) {
                    <p-divider [align]="d.align" [type]="d.type">
                      <code class="uppercase text-xs">{{ d.label }}</code>
                    </p-divider>
                  }
                }
              </div>
            </div>
          </div>

          <!-- Splitter -->
          <div class="card">
            <div class="font-semibold text-xl mb-4">Splitter</div>
            <p-splitter [panelSizes]="splitter.outer" [gutterSize]="1" class="h-80 w-full max-w-lg mx-auto">
              <ng-template #panel>
                <ng-container *ngTemplateOutlet="cell; context: { $implicit: 1 }" />
              </ng-template>
              <ng-template #panel>
                <p-splitter layout="vertical" [panelSizes]="splitter.vertical" [gutterSize]="1">
                  <ng-template #panel>
                    <ng-container *ngTemplateOutlet="cell; context: { $implicit: 2 }" />
                  </ng-template>
                  <ng-template #panel>
                    <p-splitter [panelSizes]="splitter.inner" [gutterSize]="1">
                      <ng-template #panel>
                        <ng-container *ngTemplateOutlet="cell; context: { $implicit: 3 }" />
                      </ng-template>
                      <ng-template #panel>
                        <ng-container *ngTemplateOutlet="cell; context: { $implicit: 4 }" />
                      </ng-template>
                    </p-splitter>
                  </ng-template>
                </p-splitter>
              </ng-template>
            </p-splitter>
            <ng-template #cell let-n>
              <div class="h-full w-full flex items-center justify-center">
                <span class="px-2.5 py-1 rounded-md font-mono font-bold bg-surface-100 dark:bg-surface-800 text-color">{{ n }}</span>
              </div>
            </ng-template>
          </div>
        </div>

        <div class="md:w-1/2 flex flex-col gap-8">
          <!-- Panel (shared custom-panel, PrimeNG default look) -->
          <div class="card">
            <div class="font-semibold text-xl mb-4">Panel</div>
            <div class="flex justify-center">
              <app-custom-panel
                appearance="default"
                [toggleable]="true"
                styleClass="max-w-xs w-full uikit-profile-panel"
                class="max-w-xs w-full"
              >
                <div header class="flex items-center gap-2">
                  <p-avatar [image]="profile.avatar" shape="circle" />
                  <span class="font-bold">{{ profile.name }}</span>
                </div>
                <ng-template #icons>
                  <button pButton icon="pi pi-cog" severity="secondary" [rounded]="true" [text]="true" aria-label="Settings"></button>
                </ng-template>
                <ng-template #toggleIcon let-collapsed>
                  <!-- Diamond: one chevron-down, rotated 180deg while expanded, transform 200ms -->
                  <i class="pi pi-chevron-down transition-transform duration-200" [class.rotate-180]="!collapsed"></i>
                </ng-template>
                <p class="m-0 text-sm">{{ profile.bio }}</p>
                <div footer class="flex flex-wrap items-center justify-between gap-4">
                  <div class="flex items-center gap-2">
                    <button pButton [rounded]="true" [text]="true" aria-label="Profile"><i class="pi pi-user"></i></button>
                    <button pButton severity="secondary" [rounded]="true" [text]="true" aria-label="Bookmark"><i class="pi pi-bookmark"></i></button>
                  </div>
                  <span class="text-surface-500 dark:text-surface-400 text-sm">{{ profile.updated }}</span>
                </div>
              </app-custom-panel>
            </div>
          </div>

          <!-- Fieldset -->
          <div class="card">
            <div class="font-semibold text-xl mb-4">Fieldset</div>
            <div class="flex justify-center">
              <p-fieldset [legend]="invoice.legend" [toggleable]="true" class="max-w-xs w-full">
                <div class="flex flex-col text-sm p-2">
                  @for (line of invoice.lines; track line.label; let first = $first) {
                    <div class="flex justify-between" [class.mt-3]="!first">
                      <span class="text-color">{{ line.label }}</span>
                      <span class="text-muted-color">{{ line.amount }}</span>
                    </div>
                  }
                  <p-divider />
                  <div class="flex justify-between">
                    <span class="text-color font-medium">Total</span>
                    <span class="text-color font-medium">{{ invoice.total }}</span>
                  </div>
                </div>
              </p-fieldset>
            </div>
          </div>

          <!-- Card -->
          <div class="card">
            <div class="font-semibold text-xl mb-4">Card</div>
            <div class="flex justify-center">
              <p-card class="max-w-sm w-full overflow-hidden" [pt]="{ body: { class: 'pt-16!' } }">
                <ng-template #header>
                  <div class="relative">
                    <img alt="user header" [src]="store.cover" class="w-full max-h-42 object-cover" />
                    <p-avatar
                      [image]="store.avatar"
                      shape="circle"
                      class="w-24! h-24! border-3 border-surface-0 dark:border-surface-900 absolute! -bottom-12! left-4!"
                    />
                  </div>
                </ng-template>
                <ng-template #title>
                  <span class="font-bold text-xl">{{ store.title }}</span>
                </ng-template>
                <ng-template #subtitle>
                  <div class="flex items-center gap-2">
                    @for (tag of store.tags; track tag) {
                      <p-tag severity="info" [value]="tag" />
                    }
                  </div>
                </ng-template>
                <div class="space-y-4">
                  <p class="mb-4!">{{ store.description }}</p>
                  <div class="flex items-center gap-2">
                    <i class="pi pi-star-fill"></i>
                    <span><b>{{ store.rating }}</b> {{ store.reviews }}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <i class="pi pi-map-marker"></i>
                    <span>{{ store.location }}</span>
                  </div>
                </div>
                <ng-template #footer>
                  <div class="flex items-center gap-2 mt-4">
                    <button pButton severity="secondary" [outlined]="true" class="flex-1" icon="pi pi-phone" label="Call Us"></button>
                    <button pButton class="flex-1" icon="pi pi-globe" label="Visit Site"></button>
                  </div>
                </ng-template>
              </p-card>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class PanelsDemo {
  readonly toolbarActions = TOOLBAR_ACTIONS;
  readonly accordionActive = ACCORDION_ACTIVE;
  readonly accordionItems = ACCORDION_ITEMS;
  readonly tabItems = TAB_ITEMS;
  readonly dividerItems = DIVIDER_ITEMS;
  readonly splitter = SPLITTER_SIZES;
  readonly profile = PANEL_PROFILE;
  readonly invoice = FIELDSET_INVOICE;
  readonly store = STORE_CARD;
}
