import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { LayoutService } from './layout.service';

/** Hộp tìm kiếm (nút kính lúp trên topbar). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule, DialogModule, InputTextModule],
  template: `
    <p-dialog
      [visible]="layout.state().searchVisible"
      (visibleChange)="layout.patch({ searchVisible: $event })"
      [modal]="true"
      [dismissableMask]="true"
      [showHeader]="false"
      [breakpoints]="{ '992px': '75vw', '576px': '90vw' }"
      styleClass="search-container w-1/2"
    >
      <div class="w-full relative">
        <i class="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-xl text-muted-color"></i>
        <input pInputText type="text" placeholder="Search" class="search-input w-full" [(ngModel)]="query" autofocus />
      </div>
    </p-dialog>
  `,
})
export class AppSearch {
  readonly layout = inject(LayoutService);
  readonly query = signal('');
}
