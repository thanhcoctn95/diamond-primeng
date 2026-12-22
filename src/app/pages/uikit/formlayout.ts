import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FluidModule } from 'primeng/fluid';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import { CustomDropdownComponent } from '../../shared/components/custom-dropdown/custom-dropdown.component';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import { FORM_LAYOUT_STATES } from '../../mock/uikit/formlayout.mock';

/** UI Kit / Form Layout – 1:1 với diamond.primeng.dev/uikit/formlayout, dựng bằng shared components. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-formlayout',
  standalone: true,
  imports: [FormsModule, FluidModule, CustomInputComponent, CustomDropdownComponent, CustomButtonComponent],
  template: `
    <p-fluid>
      <div class="flex flex-col md:flex-row gap-8">
        <div class="md:w-1/2">
          <div class="card flex flex-col gap-4">
            <div class="font-semibold text-xl">Vertical</div>
            <app-custom-input id="name1" label="Name" labelClass="" wrapperClass="flex flex-col gap-2" [(ngModel)]="form.name1" />
            <app-custom-input id="email1" label="Email" labelClass="" wrapperClass="flex flex-col gap-2" [(ngModel)]="form.email1" />
            <app-custom-input id="age1" label="Age" labelClass="" wrapperClass="flex flex-col gap-2" [(ngModel)]="form.age1" />
          </div>

          <div class="card flex flex-col gap-4">
            <div class="font-semibold text-xl">Vertical Grid</div>
            <div class="flex flex-wrap gap-4">
              <app-custom-input class="grow basis-0" id="name2" label="Name" labelClass="" wrapperClass="flex flex-col gap-2" [(ngModel)]="form.name2" />
              <app-custom-input class="grow basis-0" id="email2" label="Email" labelClass="" wrapperClass="flex flex-col gap-2" [(ngModel)]="form.email2" />
            </div>
          </div>
        </div>

        <div class="md:w-1/2">
          <div class="card flex flex-col gap-4">
            <div class="font-semibold text-xl">Horizontal</div>
            <app-custom-input id="name3" label="Name" labelClass="" layout="horizontal" [(ngModel)]="form.name3" />
            <app-custom-input id="email3" label="Email" labelClass="" layout="horizontal" [(ngModel)]="form.email3" />
          </div>

          <div class="card flex flex-col gap-4">
            <div class="font-semibold text-xl">Inline</div>
            <div class="flex flex-wrap items-start gap-4">
              <app-custom-input id="firstname1" label="Firstname" placeholder="Firstname" wrapperClass="" [srOnlyLabel]="true" [(ngModel)]="form.firstname1" />
              <app-custom-input id="lastname1" label="Lastname" placeholder="Lastname" wrapperClass="" [srOnlyLabel]="true" [(ngModel)]="form.lastname1" />
              <app-custom-button label="Submit" [fluid]="false" />
            </div>
          </div>

          <div class="card flex flex-col gap-4">
            <div class="font-semibold text-xl">Help Text</div>
            <app-custom-input
              id="username"
              label="Username"
              labelClass=""
              wrapperClass="flex flex-wrap gap-2"
              helpText="Enter your username to reset your password."
              [(ngModel)]="form.username"
            />
          </div>
        </div>
      </div>

      <div class="flex mt-8">
        <div class="card flex flex-col gap-4 w-full">
          <div class="font-semibold text-xl">Advanced</div>
          <div class="flex flex-col md:flex-row gap-4">
            <app-custom-input class="w-full" id="firstname2" label="Firstname" labelClass="" wrapperClass="flex flex-wrap gap-2" [(ngModel)]="form.firstname2" />
            <app-custom-input class="w-full" id="lastname2" label="Lastname" labelClass="" wrapperClass="flex flex-wrap gap-2" [(ngModel)]="form.lastname2" />
          </div>

          <app-custom-input id="address" label="Address" type="textarea" [rows]="4" labelClass="" wrapperClass="flex flex-wrap gap-2" [(ngModel)]="form.address" />

          <div class="flex flex-col md:flex-row gap-4">
            <app-custom-dropdown
              class="w-full"
              id="state"
              label="State"
              labelClass=""
              wrapperClass="flex flex-wrap gap-2"
              placeholder="Select One"
              labelField="name"
              valueField=""
              [panelStyle]="null"
              [options]="$any(states)"
              [(ngModel)]="form.state"
            />
            <app-custom-input class="w-full" id="zip" label="Zip" labelClass="" wrapperClass="flex flex-wrap gap-2" [(ngModel)]="form.zip" />
          </div>
        </div>
      </div>
    </p-fluid>
  `,
  styles: `
    /* Diamond: .card { margin-bottom: 2rem } .card:last-child { margin-bottom: 0 } */
    :host .card {
      margin-bottom: 2rem;
    }
    :host .card:last-child {
      margin-bottom: 0;
    }
  `,
})
export class FormLayoutDemo {
  readonly states = FORM_LAYOUT_STATES;

  form = {
    name1: '', email1: '', age1: '',
    name2: '', email2: '',
    name3: '', email3: '',
    firstname1: '', lastname1: '',
    username: '',
    firstname2: '', lastname2: '', address: '', state: null as unknown, zip: '',
  };
}
