import { Component, ChangeDetectionStrategy } from '@angular/core';
import type { TreeNode } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CascadeSelectModule } from 'primeng/cascadeselect';
import { CheckboxModule } from 'primeng/checkbox';
import { FluidModule } from 'primeng/fluid';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputMaskModule } from 'primeng/inputmask';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputOtpModule } from 'primeng/inputotp';
import { InputTextModule } from 'primeng/inputtext';
import { KnobModule } from 'primeng/knob';
import { ListboxModule } from 'primeng/listbox';
import { RatingModule } from 'primeng/rating';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SliderModule } from 'primeng/slider';
import { TagModule } from 'primeng/tag';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { CustomTreeSelectComponent } from '../../shared/components/custom-tree-select/custom-tree-select.component';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import { CustomDateComponent } from '../../shared/components/custom-date/custom-date.component';
import { CustomNumberInputComponent } from '../../shared/components/custom-number-input/custom-number-input.component';
import { CustomDropdownComponent } from '../../shared/components/custom-dropdown/custom-dropdown.component';
import { CustomRadioGroupComponent } from '../../shared/components/custom-radio-group/custom-radio-group.component';
import { CustomCheckboxComponent } from '../../shared/components/custom-checkbox/custom-checkbox.component';
import { InputTagsComponent } from '../../shared/components/input-tags/input-tags.component';
import { InputColorComponent } from '../../shared/components/input-color/input-color.component';
import { CustomToggleSwitchComponent } from '../../shared/components/custom-toggle-switch/custom-toggle-switch.component';
import {
  CASCADE_COUNTRIES,
  COUNTRIES,
  Country,
  FLAG_PLACEHOLDER_URL,
  FLAG_POSITIONS,
  FLAG_SPRITE_URL,
  INPUT_DEFAULTS,
  LANGUAGES,
  LISTBOX_CITIES,
  MULTISELECT_COUNTRIES,
  RADIO_CITIES,
  SELECT_BUTTON_OPTIONS,
  TREE_SELECT_NODES,
} from '../../mock/uikit/input.mock';

/**
 * UI Kit / Input – 1:1 với diamond.primeng.dev/uikit/input.
 * Dùng shared components khi có (input, date, number, select/multiselect, radio, checkbox, toggle switch);
 * phần còn lại dùng PrimeNG trực tiếp.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-input',
  standalone: true,
  imports: [
    FormsModule,
    ButtonModule,
    CascadeSelectModule,
    CheckboxModule,
    FluidModule,
    InputGroupModule,
    InputGroupAddonModule,
    InputMaskModule,
    InputNumberModule,
    InputOtpModule,
    InputTextModule,
    KnobModule,
    ListboxModule,
    RatingModule,
    SelectButtonModule,
    SliderModule,
    TagModule,
    ToggleButtonModule,
    CustomTreeSelectComponent,
    CustomInputComponent,
    CustomDateComponent,
    CustomNumberInputComponent,
    CustomDropdownComponent,
    CustomRadioGroupComponent,
    CustomCheckboxComponent,
    CustomToggleSwitchComponent,
    InputTagsComponent,
    InputColorComponent,
  ],
  template: `
    <p-fluid class="flex flex-col md:flex-row gap-8">
      <div class="md:w-1/2">
        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">InputText</div>
          <div class="flex flex-col md:flex-row gap-4">
            <app-custom-input class="flex-1" placeholder="Default" wrapperClass="" [(ngModel)]="text.default" />
            <app-custom-input class="flex-1" placeholder="Disabled" wrapperClass="" [disabled]="true" />
            <app-custom-input class="flex-1" placeholder="Invalid" wrapperClass="" [invalid]="true" [(ngModel)]="text.invalid" />
          </div>

          <div class="font-semibold text-xl">Icons</div>
          <app-custom-input placeholder="Username" icon="pi pi-user" wrapperClass="" [(ngModel)]="text.username" />
          <app-custom-input placeholder="Search" icon="pi pi-search" iconPosition="right" wrapperClass="" [(ngModel)]="text.search" />

          <div class="font-semibold text-xl">Float Label</div>
          <app-custom-input id="username1" label="Username" [floatLabel]="true" wrapperClass="" [(ngModel)]="text.float" />

          <div class="font-semibold text-xl">Textarea</div>
          <app-custom-input type="textarea" placeholder="Your Message" [rows]="3" [cols]="30" [autoResize]="true" wrapperClass="" [(ngModel)]="text.message" />

          <div class="font-semibold text-xl">InputTags</div>
          <app-input-tags
            [(ngModel)]="tags"
            [suggestions]="countries"
            optionLabel="name"
            placeholder="Search"
            ariaLabel="Countries"
          />

          <div class="font-semibold text-xl">DatePicker</div>
          <app-custom-date [buttonIcon]="true" [showButtonBar]="false" ariaLabel="Date" format="mm/dd/yy" wrapperClass="" [(ngModel)]="date" />

          <div class="font-semibold text-xl">InputNumber</div>
          <app-custom-number-input [showButtons]="true" [useGrouping]="true" [(ngModel)]="numberValue" />
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Slider</div>
          <app-custom-input type="number" wrapperClass="" [showClear]="false" [ngModel]="'' + sliderValue" (valueChange)="sliderValue = +($event || 0)" />
          <p-slider [(ngModel)]="sliderValue" ariaLabel="Slider" />

          <div class="flex flex-col sm:flex-row gap-4 sm:gap-0 mt-6">
            <div class="flex flex-col gap-4 sm:w-1/3">
              <div class="font-semibold text-xl">Rating</div>
              <p-rating [(ngModel)]="ratingValue" />
            </div>
            <div class="flex flex-col gap-4 sm:w-1/3">
              <div class="font-semibold text-xl">Knob</div>
              <p-knob
                [(ngModel)]="knobValue"
                [step]="defaults.knobStep"
                [min]="defaults.knobMin"
                [max]="defaults.knobMax"
                valueTemplate="{value}%"
                ariaLabel="Knob"
              />
            </div>
            <div class="flex flex-col gap-4 sm:w-1/3">
              <div class="font-semibold text-xl">InputColor</div>
              <app-input-color [(ngModel)]="colorValue" />
            </div>
          </div>
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">ToggleButton</div>
          <p-togglebutton [(ngModel)]="toggleValue" onLabel="Yes" offLabel="No" styleClass="w-40" class="w-40" />

          <div class="font-semibold text-xl">SelectButton</div>
          <p-selectbutton [(ngModel)]="selectButtonValue" [options]="selectButtonOptions" optionLabel="name" />
        </div>
      </div>

      <div class="md:w-1/2">
        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">RadioButton</div>
          <app-custom-radio-group
            name="option"
            [options]="radioCities"
            labelClass="leading-none ml-2"
            containerClass="gap-4"
            [(ngModel)]="radioValue"
          />

          <div class="font-semibold text-xl">Checkbox</div>
          <div class="flex flex-col md:flex-row gap-4">
            @for (c of radioCities; track c.value; let i = $index) {
              <app-custom-checkbox
                [id]="'checkOption' + (i + 1)"
                [label]="c.label"
                wrapperClass="flex items-center"
                labelClass="ml-2"
                [(ngModel)]="checkboxValues[i]"
              />
            }
          </div>

          <div class="font-semibold text-xl">ToggleSwitch</div>
          <app-custom-toggle-switch id="switch" leftLabel="Off" rightLabel="On" [(ngModel)]="switchValue" />
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">Listbox</div>
          <p-listbox
            [(ngModel)]="listboxValue"
            [options]="listboxCities"
            optionLabel="name"
            [filter]="true"
            filterPlaceHolder="Search a city"
            scrollHeight="16rem"
            [striped]="true"
            [checkmark]="true"
            ariaLabel="Cities"
            class="w-full"
          >
            <ng-template #item let-city>
              <div class="flex items-center justify-between w-full gap-4">
                <div class="flex items-center gap-3">
                  <img [src]="flagPlaceholder" [style]="flagStyle(city.flag, 22, 15)" class="flag-img rounded-[2px]" [alt]="city.name" />
                  <div class="flex flex-col">
                    <span class="font-medium leading-tight">{{ city.name }}</span>
                    <span class="text-xs text-muted-color leading-tight">{{ city.country }}</span>
                  </div>
                </div>
                <p-tag [value]="city.gmt" severity="secondary" />
              </div>
            </ng-template>
          </p-listbox>

          <div class="font-semibold text-xl">Select</div>
          <app-custom-dropdown
            wrapperClass=""
            [options]="$any(languages)"
            labelField="label"
            valueField=""
            placeholder="Select a language"
            [filter]="true"
            filterBy="label"
            filterPlaceholder=" "
            [checkmark]="true"
            checkmarkPosition="right"
            [showClear]="false"
            [panelStyle]="null"
            styleClass="md:w-56"
            [(ngModel)]="languageValue"
          >
            <ng-template #option let-lang>
              <div class="flex items-center gap-2">
                <img [src]="flagPlaceholder" [style]="flagStyle(lang.flag, 18, 12)" class="flag-img" [alt]="lang.label" />
                <span>{{ lang.label }}</span>
              </div>
            </ng-template>
          </app-custom-dropdown>

          <div class="font-semibold text-xl">Select Multiple</div>
          <app-custom-dropdown
            wrapperClass=""
            [multiple]="true"
            [options]="$any(multiCountries)"
            labelField="name"
            valueField=""
            placeholder="Select Countries"
            [filter]="true"
            filterPlaceholder=" "
            display="comma"
            [panelStyle]="null"
            [(ngModel)]="multiCountryValue"
          >
            <ng-template #option let-country>
              <div class="flex items-center">
                <span [style]="flagStyle(country.code.toLowerCase(), 18, 12)" class="flag-img inline-block mr-2"></span>
                <div>{{ country.name }}</div>
              </div>
            </ng-template>
          </app-custom-dropdown>

          <div class="font-semibold text-xl">TreeSelect</div>
          <!-- display: contents → p-treeselect là con trực tiếp của cột như Diamond -->
          <app-custom-tree-select
            class="contents"
            wrapperClass="contents"
            styleClass=""
            selectionMode="single"
            display="comma"
            placeholder="Select Item"
            appendTo="body"
            [panelStyle]="null"
            [filter]="false"
            [showClear]="false"
            [nodeIcons]="false"
            [options]="treeNodes"
            [(model)]="treeSelectValue"
          />

          <div class="font-semibold text-xl">CascadeSelect</div>
          <p-cascadeselect
            [(ngModel)]="cascadeValue"
            [options]="$any(cascadeCountries)"
            optionLabel="cname"
            optionGroupLabel="name"
            [optionGroupChildren]="['states', 'cities']"
            placeholder="Select a City"
            appendTo="body"
          />
        </div>

        <div class="card flex flex-col gap-4">
          <div class="font-semibold text-xl">InputPassword</div>
          <app-custom-input type="password" icon="pi pi-lock" placeholder="Enter your password" autocomplete="new-password" wrapperClass="" [showClear]="false" [(ngModel)]="password" />

          <div class="font-semibold text-xl">Mask</div>
          <p-inputmask mask="a*-999-a999" placeholder="a*-999-a999" [(ngModel)]="maskValue" />

          <div class="font-semibold text-xl">InputOtp</div>
          <p-inputotp [(ngModel)]="otpValue" [length]="4" />
        </div>
      </div>
    </p-fluid>

    <p-fluid class="flex mt-8">
      <div class="card flex flex-col gap-4 w-full">
        <div class="font-semibold text-xl">InputGroup</div>
        <div class="flex flex-col md:flex-row gap-4">
          <p-inputgroup>
            <p-inputgroup-addon><i class="pi pi-user"></i></p-inputgroup-addon>
            <input pInputText placeholder="Username" [(ngModel)]="group.username" />
          </p-inputgroup>
          <p-inputgroup>
            <p-inputgroup-addon><i class="pi pi-clock"></i></p-inputgroup-addon>
            <p-inputgroup-addon><i class="pi pi-star-fill"></i></p-inputgroup-addon>
            <p-inputnumber placeholder="Price" [(ngModel)]="group.price" />
            <p-inputgroup-addon>$</p-inputgroup-addon>
            <p-inputgroup-addon>.00</p-inputgroup-addon>
          </p-inputgroup>
        </div>
        <div class="flex flex-col md:flex-row gap-4">
          <p-inputgroup>
            <button pButton type="button" label="Search"></button>
            <input pInputText placeholder="Keyword" [(ngModel)]="group.keyword" />
          </p-inputgroup>
          <p-inputgroup>
            <p-inputgroup-addon>
              <p-checkbox [(ngModel)]="group.confirm" [binary]="true" ariaLabel="Confirm" />
            </p-inputgroup-addon>
            <input pInputText placeholder="Confirm" [(ngModel)]="group.confirmText" />
          </p-inputgroup>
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
    /* Diamond (PrimeNG 22): p-slider cao 20px (bằng handle) */
    :host ::ng-deep p-slider.p-slider-horizontal {
      margin-block: 8.5px;
    }
    .flag-img {
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
      vertical-align: middle;
    }
  `,
})
export class InputDemo {
  readonly defaults = INPUT_DEFAULTS;
  readonly radioCities = RADIO_CITIES;
  readonly listboxCities = LISTBOX_CITIES;
  readonly languages = LANGUAGES;
  readonly multiCountries = MULTISELECT_COUNTRIES;
  readonly selectButtonOptions = SELECT_BUTTON_OPTIONS;
  readonly treeNodes = TREE_SELECT_NODES;
  readonly cascadeCountries = CASCADE_COUNTRIES;
  readonly flagPlaceholder = FLAG_PLACEHOLDER_URL;

  text = { default: '', invalid: '', username: '', search: '', float: '', message: '' };
  readonly countries = COUNTRIES;
  tags: (Country | string)[] = [];
  date: Date | null = null;
  numberValue: number | null = null;

  sliderValue = INPUT_DEFAULTS.sliderValue;
  ratingValue: number | null = null;
  knobValue = INPUT_DEFAULTS.knobValue;
  colorValue = INPUT_DEFAULTS.colorValue;

  toggleValue = false;
  selectButtonValue: { name: string } | null = null;

  radioValue: string | null = null;
  checkboxValues: boolean[] = RADIO_CITIES.map(() => false);
  switchValue = false;

  listboxValue = null;
  languageValue = null;
  multiCountryValue: Country[] = [];
  treeSelectValue: TreeNode | null = null;
  cascadeValue = null;

  password = '';
  maskValue = '';
  otpValue = '';

  group = { username: '', price: null as number | null, keyword: '', confirm: false, confirmText: '' };

  /** Cờ quốc gia từ sprite flags_responsive.png (vị trí lấy từ CSS của Diamond). */
  flagStyle(code: string, width: number, height: number): Record<string, string> {
    return {
      width: `${width}px`,
      height: `${height}px`,
      background: `url('${FLAG_SPRITE_URL}') no-repeat`,
      'background-size': '100% auto',
      'background-position': FLAG_POSITIONS[code] ?? '0 0',
    };
  }
}
