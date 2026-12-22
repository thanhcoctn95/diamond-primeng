import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, MessageService, type ToastMessageOptions } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { DrawerModule } from 'primeng/drawer';
import { InputTextModule } from 'primeng/inputtext';
import { type Popover, PopoverModule } from 'primeng/popover';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import { CustomDialogComponent } from '../../shared/components/custom-dialog/custom-dialog.component';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import {
  CONFIRM_DIALOG,
  CONFIRM_POPUP,
  CONFIRM_TOASTS,
  DIALOG_PROFILE,
  DRAWER_BUTTONS,
  DRAWER_CONTENT,
  POPOVER_WORKSPACE,
  TOOLTIP_INTERACTIVE,
  TOOLTIP_POSITIONS,
  TOOLTIP_RICH,
} from '../../mock/uikit/overlay.mock';

type DrawerPosition = (typeof DRAWER_BUTTONS)[number]['position'];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-overlay',
  standalone: true,
  imports: [
    FormsModule,
    AvatarModule,
    ButtonModule,
    ConfirmDialogModule,
    ConfirmPopupModule,
    DrawerModule,
    InputTextModule,
    PopoverModule,
    ToastModule,
    TooltipModule,
    CustomButtonComponent,
    CustomDialogComponent,
    CustomInputComponent,
  ],
  providers: [ConfirmationService, MessageService],
  template: `
    <div class="flex flex-col md:flex-row gap-8">
      <div class="md:w-1/2 flex flex-col gap-8">
        <!-- Dialog (shared custom-dialog) -->
        <div class="card">
          <div class="font-semibold text-xl mb-4">Dialog</div>
          <app-custom-dialog
            [(visible)]="dialogVisible"
            [header]="profile.header"
            [width]="profile.width"
            [maximizable]="false"
            [showFooter]="false"
          >
            <div class="flex flex-col gap-6">
              <div class="flex items-center gap-4">
                <p-avatar [image]="profile.avatar" shape="circle" size="xlarge" />
                <div>
                  <p class="font-semibold text-lg mt-0 mb-1">{{ profile.name }}</p>
                  <p class="text-surface-500 dark:text-surface-400 mt-0 mb-0 text-sm">{{ profile.email }}</p>
                </div>
              </div>
              <app-custom-input id="name" label="Name" labelClass="font-medium" [showClear]="false" [(ngModel)]="form.name" />
              <app-custom-input id="username" label="Username" labelClass="font-medium" [showClear]="false" [(ngModel)]="form.username" />
              <app-custom-input id="email" label="Email" labelClass="font-medium" [showClear]="false" [(ngModel)]="form.email" />
              <div class="flex justify-end gap-2">
                <app-custom-button severity="secondary" label="Cancel" (clicked)="dialogVisible.set(false)" />
                <app-custom-button label="Save Changes" (clicked)="dialogVisible.set(false)" />
              </div>
            </div>
          </app-custom-dialog>
          <button pButton label="Show" style="width: auto" (click)="dialogVisible.set(true)"></button>
        </div>

        <!-- Popover -->
        <div class="card">
          <div class="font-semibold text-xl mb-4">Popover</div>
          <div class="flex flex-wrap gap-2">
            <button pButton type="button" label="Show" (click)="op.toggle($event)"></button>
            <p-popover #op id="overlay_panel">
              <div class="max-w-72 w-full">
                <div class="flex items-center justify-between">
                  <span class="font-semibold">{{ workspace.title }}</span>
                </div>
                <p class="text-sm text-muted-color mt-2 mb-0!">{{ workspace.description }}</p>
                <input pInputText [placeholder]="workspace.placeholder" class="mt-3 w-full" [(ngModel)]="workspaceName" />
                <div class="flex items-center justify-between mt-4">
                  <span class="text-xs text-surface-500 dark:text-surface-400">{{ workspace.hint }}</span>
                  <div class="flex items-center gap-2">
                    <button pButton type="button" severity="secondary" [outlined]="true" size="small" label="Cancel" (click)="closePopover(op)"></button>
                    <button pButton type="button" size="small" label="Create" (click)="closePopover(op)"></button>
                  </div>
                </div>
              </div>
            </p-popover>
            <p-toast />
          </div>
        </div>

        <!-- Tooltip -->
        <div class="card">
          <div class="font-semibold text-xl mb-4">Tooltip</div>
          <div class="font-semibold mb-4">Position</div>
          <div class="flex flex-wrap gap-2">
            @for (pos of tooltipPositions; track pos) {
              <input pInputText [pTooltip]="label(pos)" [tooltipPosition]="pos" type="text" [placeholder]="label(pos)" class="w-28" />
            }
          </div>
          <div class="font-semibold my-4">Auto Hide</div>
          <div class="flex flex-wrap gap-2">
            <input
              pInputText
              [pTooltip]="interactive.text"
              [autoHide]="false"
              type="text"
              [placeholder]="interactive.placeholder"
              class="w-48"
            />
          </div>
          <div class="font-semibold my-4">Rich Content</div>
          <div class="inline-flex gap-4">
            <button pButton [pTooltip]="richTip" tooltipPosition="top" tooltipStyleClass="w-60!" type="button" [outlined]="true" severity="secondary" label="Hover me"></button>
            <ng-template #richTip>
              <div class="font-semibold text-sm">{{ rich.title }}</div>
              <div class="opacity-75 text-sm mt-1">{{ rich.text }}</div>
            </ng-template>
          </div>
        </div>
      </div>

      <div class="md:w-1/2 flex flex-col gap-8">
        <!-- Drawer -->
        <div class="card">
          <div class="font-semibold text-xl mb-4">Drawer</div>
          @for (d of drawerButtons; track d.position) {
            <p-drawer
              [visible]="openDrawer() === d.position"
              (visibleChange)="!$event && openDrawer.set(null)"
              header="Drawer"
              [position]="d.position"
            >
              <p>{{ drawerContent }}</p>
            </p-drawer>
          }
          @for (d of drawerButtons; track d.position; let last = $last) {
            <button pButton [icon]="d.icon" [attr.aria-label]="d.ariaLabel" [style.margin-right]="last ? null : '0.25em'" (click)="openDrawer.set(d.position)"></button>
          }
        </div>

        <!-- ConfirmPopup -->
        <div class="card">
          <div class="font-semibold text-xl mb-4">ConfirmPopup</div>
          <p-confirmpopup />
          <button pButton icon="pi pi-check" label="Confirm" class="mr-2" (click)="confirmPopup($event)"></button>
        </div>

        <!-- ConfirmDialog -->
        <div class="card">
          <div class="font-semibold text-xl mb-4">ConfirmDialog</div>
          <button pButton label="Save" (click)="confirmDialog()"></button>
          <p-confirmdialog key="templating" />
        </div>
      </div>
    </div>
  `,
})
export class OverlayDemo {
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  readonly profile = DIALOG_PROFILE;
  readonly workspace = POPOVER_WORKSPACE;
  readonly tooltipPositions = TOOLTIP_POSITIONS;
  readonly interactive = TOOLTIP_INTERACTIVE;
  readonly rich = TOOLTIP_RICH;
  readonly drawerButtons = DRAWER_BUTTONS;
  readonly drawerContent = DRAWER_CONTENT;

  dialogVisible = signal(false);
  openDrawer = signal<DrawerPosition | null>(null);
  form = { name: DIALOG_PROFILE.name, username: DIALOG_PROFILE.username, email: DIALOG_PROFILE.email };
  workspaceName = '';

  label(pos: string): string {
    return pos.charAt(0).toUpperCase() + pos.slice(1);
  }

  closePopover(op: Popover): void {
    op.hide();
    this.workspaceName = '';
  }

  confirmPopup(event: Event): void {
    this.confirmationService.confirm({
      target: event.currentTarget as EventTarget,
      message: CONFIRM_POPUP.message,
      icon: CONFIRM_POPUP.icon,
      acceptLabel: 'Save',
      rejectLabel: 'Cancel',
      rejectButtonProps: { label: 'Cancel', severity: 'secondary', outlined: true, size: 'small' },
      acceptButtonProps: { label: 'Save', size: 'small' },
      accept: () => this.toast(CONFIRM_TOASTS.accepted),
      reject: () => this.toast(CONFIRM_TOASTS.rejected),
    });
  }

  confirmDialog(): void {
    this.confirmationService.confirm({
      key: 'templating',
      header: CONFIRM_DIALOG.header,
      message: CONFIRM_DIALOG.message,
      icon: CONFIRM_DIALOG.icon,
      rejectButtonProps: { label: 'Cancel', severity: 'secondary', outlined: true },
      acceptButtonProps: { label: 'Save' },
      accept: () => this.toast(CONFIRM_TOASTS.accepted),
      reject: () => this.toast(CONFIRM_TOASTS.rejected),
    });
  }

  private toast(msg: ToastMessageOptions): void {
    this.messageService.add({ ...msg });
  }
}
