import { Component, HostListener, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BadgeModule } from 'primeng/badge';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ButtonModule } from 'primeng/button';
import { ContextMenuModule } from 'primeng/contextmenu';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { MegaMenuModule } from 'primeng/megamenu';
import { MenubarModule } from 'primeng/menubar';
import { StepperModule } from 'primeng/stepper';
import { TabsModule } from 'primeng/tabs';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { CommandMenuComponent } from '../../shared/components/command-menu/command-menu.component';
import { CustomDialogComponent } from '../../shared/components/custom-dialog/custom-dialog.component';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import {
  BREADCRUMB_HOME,
  BREADCRUMB_ITEMS,
  COMMAND_MENU_GROUPS,
  CONTEXT_MENU_ITEMS,
  MEGA_MENU_ITEMS,
  MENUBAR_ITEMS,
  OVERLAY_MENU_ITEMS,
  PLAIN_MENU_ITEMS,
  STEPPER_STEPS,
  TABS,
  TIERED_MENU_ITEMS,
} from '../../mock/uikit/menu.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-menu',
  standalone: true,
  imports: [
    NgClass,
    FormsModule,
    BadgeModule,
    BreadcrumbModule,
    ButtonModule,
    ContextMenuModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MenuModule,
    MegaMenuModule,
    MenubarModule,
    StepperModule,
    TabsModule,
    TieredMenuModule,
    CustomButtonComponent,
    CommandMenuComponent,
    CustomDialogComponent,
  ],
  template: `
    <div class="card mb-8!">
      <div class="font-semibold text-xl mb-4">Menubar</div>
      <p-menubar [model]="menubarItems" styleClass="uikit-menu">
        <ng-template #end>
          <p-iconfield class="min-w-0">
            <p-inputicon class="pi pi-search" />
            <input type="text" pInputText placeholder="Search" class="max-w-full" />
          </p-iconfield>
        </ng-template>
      </p-menubar>
    </div>

    <div class="card mb-8!">
      <div class="font-semibold text-xl mb-4">Breadcrumb</div>
      <p-breadcrumb [home]="breadcrumbHome" [model]="breadcrumbItems" />
    </div>

    <div class="flex flex-col md:flex-row gap-8">
      <div class="md:w-1/2">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Stepper</div>
          <p-stepper [(value)]="activeStep" class="w-full">
            <p-step-list>
              @for (s of steps; track s.value; let last = $last) {
                <p-step [value]="s.value" class="flex flex-row items-center" [ngClass]="{ 'flex-auto gap-2': !last }">
                  <ng-template #content let-activateCallback="activateCallback">
                    <button type="button" class="bg-transparent border-0 inline-flex flex-col gap-2 cursor-pointer" (click)="activateCallback()">
                      <span
                        class="rounded-full border-2 w-12 h-12 inline-flex items-center justify-center"
                        [ngClass]="s.value <= activeStep ? 'bg-primary border-primary text-primary-contrast' : 'border-surface-200 dark:border-surface-700'"
                      >
                        <i [class]="s.icon"></i>
                      </span>
                    </button>
                  </ng-template>
                </p-step>
              }
            </p-step-list>
            <p-step-panels>
              @for (s of steps; track s.value) {
                <p-step-panel [value]="s.value">
                  <ng-template #content let-activateCallback="activateCallback">
                    <div class="flex flex-col gap-2">
                      <span class="text-muted-color">{{ s.text }}</span>
                      @if (s.input) {
                        <input type="text" pInputText [placeholder]="s.input" class="w-full!" />
                      }
                    </div>
                    <div class="flex pt-6" [ngClass]="s.back && s.next ? 'justify-between' : s.back ? 'justify-start' : 'justify-end'">
                      @if (s.back) {
                        <button pButton type="button" severity="secondary" (click)="activateCallback(s.value - 1)">
                          <i class="pi pi-arrow-left" pButtonIcon></i>
                          <span pButtonLabel>Back</span>
                        </button>
                      }
                      @if (s.next) {
                        <button pButton type="button" iconPos="right" (click)="activateCallback(s.value + 1)">
                          <span pButtonLabel>Next</span>
                          <i class="pi pi-arrow-right" pButtonIcon></i>
                        </button>
                      }
                    </div>
                  </ng-template>
                </p-step-panel>
              }
            </p-step-panels>
          </p-stepper>
        </div>
      </div>
      <div class="md:w-1/2">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Tabs</div>
          <p-tabs value="0">
            <p-tablist>
              @for (t of tabs; track t.value) {
                <p-tab [value]="t.value" class="flex items-center gap-2!">
                  <i [class]="t.icon"></i>
                  {{ t.label }}
                  @if (t.badge) {
                    <p-badge [value]="t.badge" severity="info" />
                  }
                </p-tab>
              }
            </p-tablist>
            <p-tabpanels>
              @for (t of tabs; track t.value) {
                <p-tabpanel [value]="t.value">
                  @if (t.list) {
                    <ul class="list-none p-0 m-0 flex flex-col gap-3">
                      @for (n of t.list; track n.text) {
                        <li class="flex items-center gap-2">
                          <i [class]="n.icon + ' text-primary'"></i>
                          <span>{{ n.text }}</span>
                        </li>
                      }
                    </ul>
                  } @else {
                    <p class="text-muted-color leading-relaxed">{{ t.text }}</p>
                  }
                </p-tabpanel>
              }
            </p-tabpanels>
          </p-tabs>
        </div>
      </div>
    </div>

    <div class="flex flex-col md:flex-row gap-8 mt-6">
      <div class="md:w-1/3">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Tiered Menu</div>
          <p-tieredmenu [model]="tieredMenuItems" styleClass="uikit-menu" />
        </div>
      </div>
      <div class="md:w-1/3">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Menu</div>
          <p-menu [model]="plainMenuItems" styleClass="uikit-menu" />
        </div>
      </div>
      <div class="md:w-1/3">
        <div class="card mb-8!">
          <div class="font-semibold text-xl mb-4">Overlay Menu</div>
          <p-menu #overlayMenu [popup]="true" [model]="overlayMenuItems" styleClass="uikit-menu" />
          <app-custom-button label="Options" icon="pi pi-angle-down" (clicked)="overlayMenu.toggle($event)" />
        </div>
        <div class="card" #contextAnchor>
          <div class="font-semibold text-xl mb-4">Context Menu</div>
          Right click to display.
          <p-contextmenu [target]="contextAnchor" [model]="contextMenuItems" styleClass="uikit-menu" />
        </div>
      </div>
    </div>

    <div class="flex flex-col md:flex-row gap-8 mt-8">
      <div class="md:w-1/2">
        <div class="card">
          <div class="font-semibold text-xl mb-4">MegaMenu | Horizontal</div>
          <p-megamenu [model]="megaMenuItems" styleClass="uikit-menu" />
          <div class="font-semibold text-xl mb-4 mt-8">MegaMenu | Vertical</div>
          <p-megamenu [model]="megaMenuItems" orientation="vertical" styleClass="uikit-menu" />
        </div>
      </div>
      <div class="md:w-1/2">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Command Menu</div>
          <span class="cursor-pointer" (click)="openCommand()">
            Press
            <kbd class="bg-surface-100 dark:bg-surface-950 px-2 py-1 rounded-md border border-surface-200 dark:border-surface-700/50 text-sm ml-2">CTRL/⌘ + K</kbd>
            to open the command menu.
          </span>
          <app-custom-dialog
            [(visible)]="commandVisible"
            width="28rem"
            [showHeader]="false"
            [dismissableMask]="true"
            [maximizable]="false"
            [showFooter]="false"
            styleClass="overflow-hidden"
            contentStyleClass="p-0!"
            (show)="commandMenu.focusInput()"
          >
            <app-command-menu #commandMenu class="w-full rounded-none border-none" [model]="commandGroups" (itemSelect)="closeCommand()" />
          </app-custom-dialog>
        </div>
      </div>
    </div>
  `,
  styles: `
    /* Diamond (PrimeNG 22): label menu line-height normal (item cao 30px), icon 14px */
    ::ng-deep .uikit-menu [class$='-item-label'],
    ::ng-deep .uikit-menu [class*='-item-label '] { line-height: normal; }
    ::ng-deep .uikit-menu [class*='-item-icon'].pi-fw { width: 1em; }
    /* Diamond: submenu menubar + overlay megamenu mở bằng hiệu ứng anchored-overlay (scale .93 + fade, 300ms) */
    ::ng-deep .uikit-menu .p-menubar-item-active > .p-menubar-submenu,
    ::ng-deep .uikit-menu .p-megamenu-item-active > .p-megamenu-overlay {
      animation: uikit-anchored-enter 300ms cubic-bezier(0.19, 1, 0.22, 1);
    }
    @keyframes uikit-anchored-enter {
      from { opacity: 0; transform: scale(0.93); }
    }
  `,
})
export class MenuDemo {
  readonly menubarItems = MENUBAR_ITEMS;
  readonly breadcrumbHome = BREADCRUMB_HOME;
  readonly breadcrumbItems = BREADCRUMB_ITEMS;
  readonly steps = STEPPER_STEPS;
  readonly tabs = TABS;
  readonly tieredMenuItems = TIERED_MENU_ITEMS;
  readonly plainMenuItems = PLAIN_MENU_ITEMS;
  readonly overlayMenuItems = OVERLAY_MENU_ITEMS;
  readonly contextMenuItems = CONTEXT_MENU_ITEMS;
  readonly megaMenuItems = MEGA_MENU_ITEMS;

  activeStep = 1;
  commandVisible = false;
  readonly commandGroups = COMMAND_MENU_GROUPS;

  private readonly commandMenu = viewChild<CommandMenuComponent>('commandMenu');

  @HostListener('document:keydown', ['$event'])
  onGlobalKey(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.commandVisible ? this.closeCommand() : this.openCommand();
    }
  }

  openCommand(): void {
    this.commandMenu()?.reset();
    this.commandVisible = true;
  }

  closeCommand(): void {
    this.commandVisible = false;
  }
}
