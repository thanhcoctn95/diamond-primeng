import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { DrawerModule } from 'primeng/drawer';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { LayoutService } from './layout.service';
import { MOCK_ACTIVITIES, MOCK_SHIPMENT, MOCK_WITHDRAW_CARDS } from '../mock/layout.mock';

/** Panel bên phải (nút cuối topbar). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-rightmenu',
  standalone: true,
  imports: [FormsModule, ButtonModule, DividerModule, DrawerModule, InputTextModule, SelectModule],
  template: `
    <p-drawer
      [visible]="layout.state().rightMenuVisible"
      (visibleChange)="layout.patch({ rightMenuVisible: $event })"
      position="right"
      header="Menu"
      styleClass="layout-rightmenu sm:!w-xl !w-full"
    >
      <div>
        <h2 class="title-h7 text-left">Activity</h2>
        <div class="flex flex-col mt-7">
          @for (a of activities; track a.title; let last = $last) {
            <div class="flex gap-6">
              <div class="flex flex-col items-center">
                <span class="w-14 h-14 shrink-0 flex items-center justify-center border border-surface rounded-xl shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)]">
                  <i [class]="a.icon + ' ' + a.color + ' !text-2xl'"></i>
                </span>
                @if (!last) {
                  <span class="min-h-14 w-px bg-(--p-content-border-color)"></span>
                }
              </div>
              <div class="mt-2">
                <h5 class="label-large">{{ a.title }}</h5>
                <p class="md:label-small mt-1">
                  {{ a.before }}<b class="body-small text-surface-950 dark:text-surface-0">{{ a.strong }}</b>{{ a.after }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
      <p-divider styleClass="!my-10" />
      <div>
        <h2 class="title-h7 text-left">Quick Withdraw</h2>
        <div class="flex flex-col gap-3.5 mt-7 mb-6">
          <input pInputText type="text" placeholder="Amount" [(ngModel)]="amount" />
          <p-select [options]="cards" [(ngModel)]="card" optionLabel="label" optionValue="value" placeholder="Select a Card" styleClass="w-full" appendTo="body" />
        </div>
        <p-button label="Confirm" severity="success" styleClass="!w-full" (onClick)="confirm()" />
      </div>
      <p-divider styleClass="!my-10" />
      <div>
        <h2 class="title-h7 text-left">{{ shipment.title }}</h2>
        <p class="body-small mt-1 text-left">{{ shipment.description }}</p>
        <img [src]="shipment.image" alt="map" class="w-full h-full max-h-60 object-cover border border-surface rounded-2xl mt-4" />
      </div>
    </p-drawer>
  `,
})
export class AppRightMenu {
  readonly layout = inject(LayoutService);
  readonly activities = MOCK_ACTIVITIES;
  readonly cards = MOCK_WITHDRAW_CARDS;
  readonly shipment = MOCK_SHIPMENT;
  amount = '';
  card: unknown = null;

  confirm(): void {
    this.amount = '';
    this.card = null;
  }
}
