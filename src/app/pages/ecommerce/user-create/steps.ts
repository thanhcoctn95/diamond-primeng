import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  viewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SliderModule } from 'primeng/slider';
import { TagModule } from 'primeng/tag';
import {
  ACCESS_TOGGLES,
  AUTHORIZATION_LEVELS,
  AUTHORIZATION_OPTIONS,
  CREATE_COUNTRY_OPTIONS,
  CREATE_DEPARTMENT_OPTIONS,
  CREATE_POSITION_OPTIONS,
  SALARY_RANGE,
} from '../../../mock/ecommerce/user-create.mock';
import { CustomButtonComponent } from '../../../shared/components/custom-button/custom-button.component';
import { CustomCheckboxComponent } from '../../../shared/components/custom-checkbox/custom-checkbox.component';
import { CustomDropdownComponent } from '../../../shared/components/custom-dropdown/custom-dropdown.component';
import { CustomInputComponent } from '../../../shared/components/custom-input/custom-input.component';
import { CustomRadioGroupComponent } from '../../../shared/components/custom-radio-group/custom-radio-group.component';
import { CustomToggleSwitchComponent } from '../../../shared/components/custom-toggle-switch/custom-toggle-switch.component';
import { UserStore } from './user.store';

/** Khung chung cho mỗi bước: tiêu đề + gạch đứt + vùng nội dung + nút Cancel/Continue. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-create-step',
  standalone: true,
  imports: [CustomButtonComponent],
  template: `
    <div
      class="flex-1 self-stretch xl:rounded-tr-3xl xl:rounded-br-3xl flex flex-col overflow-hidden"
    >
      <div
        class="self-stretch px-4 sm:px-6 xl:pl-8 xl:pr-6 pt-6 pb-4 flex items-center gap-4"
      >
        <div
          class="flex-1 text-surface-950 dark:text-surface-0 text-xl font-medium leading-7"
        >
          {{ title() }}
        </div>
      </div>
      <div class="self-stretch px-4 sm:px-6 flex flex-col gap-[9.14px]">
        <div
          class="self-stretch h-0 border-t border-dashed border-surface-200 dark:border-surface-700"
        ></div>
      </div>
      <div class="self-stretch p-4 sm:p-6 xl:p-8 flex flex-col items-end gap-6">
        <ng-content />
        <div
          class="flex flex-col sm:flex-row items-stretch sm:items-start gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <app-custom-button
            class="w-full sm:w-auto"
            label="Cancel"
            severity="secondary"
            [outlined]="true"
            styleClass="font-medium cursor-pointer rounded-xl! w-full"
            (clicked)="cancel()"
          />
          <app-custom-button
            class="w-full"
            [class]="last() ? 'sm:w-20' : 'sm:w-auto'"
            [label]="last() ? 'Save' : 'Continue'"
            styleClass="font-medium cursor-pointer rounded-xl! w-full"
            (clicked)="primary()"
          />
        </div>
      </div>
    </div>
  `,
})
export class CreateStep {
  private readonly router = inject(Router);
  private readonly store = inject(UserStore);
  private readonly messages = inject(MessageService, { optional: true });

  readonly title = input.required<string>();
  /** Đường dẫn bước kế tiếp; bỏ trống = bước cuối (Save). */
  readonly next = input<string>('');
  readonly last = computed(() => !this.next());

  cancel(): void {
    this.store.resetForm();
    this.router.navigate(['/profile/list']);
  }

  primary(): void {
    if (!this.last()) {
      this.router.navigate(['/profile/create', this.next()]);
      return;
    }
    if (!this.store.nameValid() || !this.store.emailValid()) {
      this.store.showErrors.set(true);
      this.messages?.add({
        severity: 'error',
        summary: 'Missing information',
        detail: 'Name and a valid email are required',
        life: 3000,
      });
      this.router.navigate(['/profile/create/basic-information']);
      return;
    }
    const user = this.store.createFromForm();
    this.store.resetForm();
    this.router
      .navigate(['/profile/list'])
      .then(() =>
        this.messages?.add({
          severity: 'success',
          summary: 'User created',
          detail: user.name,
          life: 3000,
        }),
      );
  }
}

/** Một dòng form: nhãn + mô tả bên trái, control bên phải. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-create-row',
  standalone: true,
  host: { class: 'contents' },
  template: `
    @if (divider()) {
      <div
        class="self-stretch h-0 border-t border-dashed border-surface-200 dark:border-surface-700"
      ></div>
    }
    <div
      class="self-stretch flex flex-col md:flex-row items-start gap-4 md:gap-8"
    >
      <div class="w-full md:w-[283px] flex flex-col gap-2">
        <div
          class="self-stretch text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
        >
          {{ label() }}
        </div>
        <div
          class="self-stretch text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
        >
          {{ description() }}
        </div>
      </div>
      <ng-content />
    </div>
  `,
})
export class CreateRow {
  readonly label = input.required<string>();
  readonly description = input<string>('');
  readonly divider = input(true);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-basic-information',
  standalone: true,
  imports: [FormsModule, CustomInputComponent, CreateStep, CreateRow],
  template: `
    <app-create-step title="Basic Information" next="business-information">
      <app-create-row
        label="Profile Photo"
        description="Upload your profile image"
        [divider]="false"
      >
        <div class="w-full md:w-[296px] flex items-center gap-4">
          <div
            class="w-[46px] h-[46px] bg-surface-0 dark:bg-surface-900 rounded-full border-[1.5px] border-surface-200 dark:border-surface-700 flex items-center justify-center overflow-hidden shrink-0"
          >
            @if (f().profilePhotoUrl) {
              <img
                [src]="f().profilePhotoUrl"
                alt="Profile photo"
                class="w-full h-full object-cover"
              />
            } @else {
              <i
                class="pi pi-user text-surface-500 dark:text-surface-400 text-sm"
              ></i>
            }
          </div>
          <div
            class="flex-1 flex flex-col justify-center gap-2"
            (dragover)="$event.preventDefault()"
            (drop)="onDrop($event)"
          >
            <div
              class="self-stretch text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
            >
              Drop or select a cover image
            </div>
            <button
              class="text-primary-600 dark:text-primary-400 text-sm font-medium underline leading-4 text-left cursor-pointer bg-transparent border-0 p-0"
              (click)="fileInput.click()"
            >
              Upload Image
            </button>
            <input
              #fileInput
              type="file"
              accept="image/*"
              class="hidden"
              (change)="onFile($event)"
            />
          </div>
        </div>
      </app-create-row>
      <app-create-row
        label="Name and Surname"
        description="Your full legal name and last name"
      >
        <app-custom-input
          class="flex-1 w-full"
          wrapperClass="flex flex-col gap-2"
          inputClass="rounded-[6px]!"
          [showClear]="false"
          [ngModel]="f().name"
          (ngModelChange)="store.update('name', $event)"
          [invalid]="store.showErrors() && !store.nameValid()"
          errorText="Name is required"
        />
      </app-create-row>
      <app-create-row label="Email Address" description="Provide a valid email">
        <app-custom-input
          class="flex-1 w-full"
          type="email"
          wrapperClass="flex flex-col gap-2"
          inputClass="rounded-[6px]!"
          [showClear]="false"
          [ngModel]="f().email"
          (ngModelChange)="store.update('email', $event)"
          [invalid]="store.showErrors() && !store.emailValid()"
          [errorText]="f().email ? 'Enter a valid email address' : 'Email is required'"
        />
      </app-create-row>
      <app-create-row label="Phone Number" description="Include country code">
        <app-custom-input
          class="flex-1 w-full"
          type="tel"
          wrapperClass="flex flex-col gap-2"
          inputClass="rounded-[6px]!"
          [showClear]="false"
          [ngModel]="f().phone"
          (ngModelChange)="store.update('phone', $event)"
        />
      </app-create-row>
      <app-create-row
        label="Biography"
        description="Short personal description"
      >
        <app-custom-input
          class="flex-1 w-full"
          type="textarea"
          [rows]="5"
          wrapperClass="flex flex-col gap-2"
          inputClass="rounded-[6px]!"
          [showClear]="false"
          [showTooltip]="false"
          [ngModel]="f().biography"
          (ngModelChange)="store.update('biography', $event)"
        />
      </app-create-row>
    </app-create-step>
  `,
})
export class BasicInformation {
  readonly store = inject(UserStore);
  readonly f = this.store.form;

  onFile(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.setPhoto(input.files?.[0]);
    input.value = '';
  }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.setPhoto(e.dataTransfer?.files?.[0]);
  }

  /** Upload giả lập: đọc ảnh thành data URL. */
  private setPhoto(file: File | undefined): void {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () =>
      this.store.update('profilePhotoUrl', reader.result as string);
    reader.readAsDataURL(file);
  }
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-business-information',
  standalone: true,
  imports: [
    FormsModule,
    CustomInputComponent,
    CustomDropdownComponent,
    CustomToggleSwitchComponent,
    SelectButtonModule,
    SliderModule,
    CreateStep,
    CreateRow,
  ],
  template: `
    <app-create-step title="Business Information" next="location-information">
      <app-create-row
        label="Department Selection"
        description="The department you work in"
        [divider]="false"
      >
        <app-custom-dropdown
          class="flex-1 w-full"
          wrapperClass="flex flex-col gap-2"
          [multiple]="true"
          display="comma"
          [options]="departments"
          labelField="name"
          valueField="code"
          placeholder=" "
          appendTo="body"
          [panelStyle]="null"
          [filter]="false"
          [showClear]="false"
          styleClass="rounded-[6px]!"
          [ngModel]="f().department"
          (ngModelChange)="store.update('department', $event)"
        />
      </app-create-row>
      <app-create-row
        label="Position/Role"
        description="Your current job title"
      >
        <div class="flex-1 w-full">
          <p-selectbutton
            class="w-full"
            [options]="positions"
            [allowEmpty]="false"
            [ngModel]="f().position"
            (ngModelChange)="store.update('position', $event)"
          />
        </div>
      </app-create-row>
      <app-create-row label="Employed" description="Your work status">
        <app-custom-toggle-switch
          class="flex-1 w-full"
          ariaLabel="Employed"
          [ngModel]="f().employed"
          (ngModelChange)="store.update('employed', $event)"
        />
      </app-create-row>
      <app-create-row
        label="Does the hybrid work?"
        description="Whether hybrid work is available"
      >
        <app-custom-toggle-switch
          class="flex-1 w-full"
          ariaLabel="Does the hybrid work?"
          [ngModel]="f().hybridWork"
          (ngModelChange)="store.update('hybridWork', $event)"
        />
      </app-create-row>
      <app-create-row
        label="Office Location"
        description="Office address or location"
      >
        <app-custom-input
          class="flex-1 w-full"
          wrapperClass="flex flex-col gap-2"
          inputClass="rounded-[6px]!"
          [showClear]="false"
          [ngModel]="f().officeLocation"
          (ngModelChange)="store.update('officeLocation', $event)"
        />
      </app-create-row>
      <app-create-row label="Salary Range" description="Your salary range">
        <div class="flex-1 w-full flex flex-col gap-4">
          <app-custom-input
            wrapperClass="flex flex-col"
            inputClass="rounded-[6px]!"
            [readonly]="true"
            [showClear]="false"
            [ngModel]="salaryDisplay()"
          />
          <p-slider
            ariaLabel="Salary Range"
            class="w-full"
            [range]="true"
            [min]="salary.min"
            [max]="salary.max"
            [step]="salary.step"
            [ngModel]="f().salaryRange"
            (ngModelChange)="store.update('salaryRange', $event)"
          />
        </div>
      </app-create-row>
    </app-create-step>
  `,
})
export class BusinessInformation {
  readonly store = inject(UserStore);
  readonly f = this.store.form;
  readonly departments = CREATE_DEPARTMENT_OPTIONS;
  readonly positions = CREATE_POSITION_OPTIONS;
  readonly salary = SALARY_RANGE;
  readonly salaryDisplay = computed(() => {
    const [a, b] = this.f().salaryRange;
    return `${a.toLocaleString()}-${b.toLocaleString()}`;
  });
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-location-information',
  standalone: true,
  imports: [FormsModule, CustomInputComponent, CustomDropdownComponent, CreateStep, CreateRow],
  template: `
    <app-create-step title="Location Information" next="authorization">
      <app-create-row
        label="Country"
        description="The country you are in"
        [divider]="false"
      >
        <app-custom-dropdown
          class="flex-1 w-full"
          wrapperClass="flex flex-col gap-2"
          placeholder=" "
          appendTo="body"
          [panelStyle]="null"
          [showClear]="false"
          styleClass="rounded-[6px]!"
          [options]="countries"
          labelField="label"
          valueField="value"
          [ngModel]="f().country"
          (ngModelChange)="store.update('country', $event)"
        />
      </app-create-row>
      <app-create-row label="City" description="The city you are in">
        <app-custom-input
          class="flex-1 w-full"
          wrapperClass="flex flex-col gap-2"
          inputClass="rounded-[6px]!"
          [showClear]="false"
          [ngModel]="f().city"
          (ngModelChange)="store.update('city', $event)"
        />
      </app-create-row>
      <app-create-row
        label="Region/Location"
        description="Your regional location"
      >
        <app-custom-input
          class="flex-1 w-full"
          wrapperClass="flex flex-col gap-2"
          inputClass="rounded-[6px]!"
          [showClear]="false"
          [ngModel]="f().region"
          (ngModelChange)="store.update('region', $event)"
        />
      </app-create-row>
    </app-create-step>
  `,
})
export class LocationInformation {
  readonly store = inject(UserStore);
  readonly f = this.store.form;
  readonly countries = CREATE_COUNTRY_OPTIONS.map((c) => ({ label: c, value: c }));
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-authorization',
  standalone: true,
  imports: [
    FormsModule,
    CustomCheckboxComponent,
    CustomRadioGroupComponent,
    CustomToggleSwitchComponent,
    CreateStep,
    CreateRow,
  ],
  template: `
    <app-create-step title="Authorization and Access" next="account-status">
      <app-create-row
        label="Authorization Level"
        description="Select user's access permission level"
        [divider]="false"
      >
        <app-custom-radio-group
          class="flex-1 w-full"
          name="authorization-level"
          layout="none"
          containerClass="flex flex-col sm:flex-row items-start gap-4"
          itemClass="gap-2"
          labelClass="text-surface-900 dark:text-surface-0 text-base font-normal"
          [options]="levels"
          [ngModel]="f().authorizationLevel"
          (ngModelChange)="store.update('authorizationLevel', $event)"
        />
      </app-create-row>
      <app-create-row
        label="Authorizations"
        description="Select specific permissions and capabilities"
      >
        <div class="flex-1 w-full flex flex-col gap-4">
          @for (a of options; track a) {
            <app-custom-checkbox
              [id]="a"
              [label]="a"
              [binary]="false"
              [checkboxValue]="a"
              labelClass="text-surface-900 dark:text-surface-0 text-base font-normal"
              [ngModel]="f().authorizations"
              (ngModelChange)="store.update('authorizations', $event)"
            />
          }
        </div>
      </app-create-row>
      @for (t of toggles; track t.key) {
        <app-create-row [label]="t.title" [description]="t.description">
          <app-custom-toggle-switch
            class="flex-1 w-full"
            [ariaLabel]="t.title"
            [ngModel]="f()[t.key]"
            (ngModelChange)="store.update(t.key, $event)"
          />
        </app-create-row>
      }
    </app-create-step>
  `,
})
export class Authorization {
  readonly store = inject(UserStore);
  readonly f = this.store.form;
  readonly levels = AUTHORIZATION_LEVELS;
  readonly options = AUTHORIZATION_OPTIONS;
  readonly toggles = ACCESS_TOGGLES;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-account-status',
  standalone: true,
  imports: [
    FormsModule,
    CustomCheckboxComponent,
    CustomInputComponent,
    TagModule,
    CreateStep,
    CreateRow,
  ],
  template: `
    <app-create-step title="Account Status">
      <app-create-row
        label="Account Status"
        description="Current status of the user account"
        [divider]="false"
      >
        <div class="flex-1 w-full">
          <p-tag
            [severity]="f().status === 'active' ? 'success' : 'danger'"
            class="rounded-[6px]! cursor-pointer select-none"
            [value]="f().status"
            (click)="toggleStatus()"
          />
        </div>
      </app-create-row>
      <app-create-row
        label="Send Invitation"
        description="Send invitation email to the user"
      >
        <app-custom-checkbox
          class="flex-1 w-full"
          id="send-invitation"
          label="Should an invitation be sent by e-mail?"
          labelClass="text-surface-900 dark:text-surface-0 text-base font-normal"
          [ngModel]="f().sendInvitation"
          (ngModelChange)="store.update('sendInvitation', $event)"
        />
      </app-create-row>
      <app-create-row
        label="User Notes"
        description="Additional notes or comments about the user"
      >
        <app-custom-input
          class="flex-1 w-full"
          type="textarea"
          [rows]="5"
          wrapperClass="flex flex-col gap-2"
          inputClass="rounded-[6px]!"
          [showClear]="false"
          [showTooltip]="false"
          [ngModel]="f().notes"
          (ngModelChange)="store.update('notes', $event)"
        />
      </app-create-row>
    </app-create-step>
  `,
})
export class AccountStatus {
  readonly store = inject(UserStore);
  readonly f = this.store.form;

  toggleStatus(): void {
    this.store.update(
      'status',
      this.f().status === 'active' ? 'inactive' : 'active',
    );
  }
}
