import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DrawerModule } from 'primeng/drawer';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectButtonModule } from 'primeng/selectbutton';
import { LayoutService, PRESETS, PRIMARY_COLORS, SURFACES, type LayoutConfig, type MenuMode } from './layout.service';

/** Panel "Settings" (nút bánh răng trên topbar) — giống configurator của Diamond. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-configurator',
  standalone: true,
  imports: [FormsModule, DrawerModule, RadioButtonModule, SelectButtonModule],
  template: `
    <p-drawer
      [visible]="layout.state().configSidebarVisible"
      (visibleChange)="layout.patch({ configSidebarVisible: $event })"
      position="right"
      header="Settings"
      styleClass="layout-config-sidebar !w-80"
    >
      <div class="flex flex-col gap-6">
        <div>
          <span class="text-lg text-muted-color font-semibold">Primary</span>
          <div class="pt-2 flex gap-2 flex-wrap">
            @for (c of primaryColors; track c.name) {
              <button type="button" [title]="c.name" [style.background-color]="c.color" (click)="set({ primary: c.name })"
                      class="w-6 h-6 cursor-pointer hover:shadow-lg rounded duration-150 flex items-center justify-center">
                @if (cfg().primary === c.name) {
                  <i class="pi pi-check text-white"></i>
                }
              </button>
            }
          </div>
        </div>
        <div>
          <span class="text-lg text-muted-color font-semibold">Surface</span>
          <div class="pt-2 flex gap-2 flex-wrap">
            @for (sf of surfaces; track sf.name) {
              <button type="button" [title]="sf.name" [style.background-color]="sf.palette['500']" (click)="set({ surface: sf.name })"
                      class="w-6 h-6 cursor-pointer hover:shadow-lg rounded duration-150 flex items-center justify-center">
                @if (cfg().surface === sf.name) {
                  <i class="pi pi-check text-white"></i>
                }
              </button>
            }
          </div>
        </div>
        <div>
          <div class="flex flex-col gap-2">
            <span class="text-lg text-muted-color font-semibold">Presets</span>
            <p-selectbutton [options]="presetOptions" [ngModel]="cfg().preset" (ngModelChange)="set({ preset: $event })" [allowEmpty]="false" />
          </div>
        </div>
        <div>
          <div class="flex flex-col gap-2">
            <span class="text-lg text-muted-color font-semibold">Color Scheme</span>
            <p-selectbutton [options]="schemeOptions" optionLabel="label" optionValue="value"
                            [ngModel]="cfg().darkTheme" (ngModelChange)="set({ darkTheme: $event })" [allowEmpty]="false" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-lg text-muted-color font-semibold">Card Style</span>
          <p-selectbutton [options]="cardOptions" optionLabel="label" optionValue="value"
                          [ngModel]="cfg().cardStyle" (ngModelChange)="set({ cardStyle: $event })" [allowEmpty]="false" />
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-lg text-muted-color font-semibold">Menu Theme</span>
          <p-selectbutton [options]="menuThemeOptions" optionLabel="label" optionValue="value"
                          [ngModel]="cfg().menuTheme" (ngModelChange)="set({ menuTheme: $event })" [allowEmpty]="false" />
        </div>
        <div>
          <div class="flex flex-col gap-2">
            <span class="text-lg text-muted-color font-semibold">Menu Type</span>
            <div class="flex flex-wrap flex-col gap-3">
              @for (row of menuModeRows; track $index) {
                <div class="flex">
                  @for (m of row; track m.value) {
                    <div class="flex items-center gap-2 w-6/12">
                      <p-radiobutton name="menuMode" [inputId]="m.value" [value]="m.value"
                                     [ngModel]="cfg().menuMode" (ngModelChange)="setMode($event)" />
                      <label [for]="m.value">{{ m.label }}</label>
                    </div>
                  }
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </p-drawer>
  `,
})
export class AppConfigurator {
  readonly layout = inject(LayoutService);
  readonly cfg = computed(() => this.layout.config());

  readonly primaryColors = PRIMARY_COLORS.map((name) => ({
    name,
    color: name === 'noir' ? 'var(--text-color)' : PRESETS.Aura.primitive[name]['500'],
  }));
  readonly surfaces = SURFACES;
  readonly presetOptions = Object.keys(PRESETS);
  readonly schemeOptions = [
    { label: 'Light', value: false },
    { label: 'Dark', value: true },
  ];
  readonly cardOptions = [
    { label: 'Transparent', value: 'transparent' },
    { label: 'Filled', value: 'filled' },
  ];
  readonly menuThemeOptions = [
    { label: 'Light', value: 'light' },
    { label: 'Dark', value: 'dark' },
    { label: 'Primary', value: 'primary' },
  ];
  readonly menuModes: { label: string; value: MenuMode }[] = [
    { label: 'Static', value: 'static' },
    { label: 'Overlay', value: 'overlay' },
    { label: 'Slim', value: 'slim' },
    { label: 'Compact', value: 'compact' },
    { label: 'Reveal', value: 'reveal' },
    { label: 'Drawer', value: 'drawer' },
    { label: 'Horizontal', value: 'horizontal' },
  ];

  /** Diamond xếp 2 kiểu menu mỗi hàng. */
  readonly menuModeRows = [0, 2, 4, 6].map((i) => this.menuModes.slice(i, i + 2));

  set(p: Partial<LayoutConfig>): void {
    this.layout.update(p);
  }

  setMode(mode: MenuMode): void {
    this.layout.update({ menuMode: mode });
  }
}
