import { booleanAttribute, ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';

/**
 * Form/section label in the Diamond (PrimeNG 22 `pLabel`) look, written for PrimeNG 21.
 *
 * Usage: `<label appLabel for="name">Name</label>` or `<label appLabel [disabled]="true">…</label>`.
 * Renders as a flex row (icon + text get `gap`), weight 500, 1rem, `--p-text-color`; follows dark mode.
 * Disabled state (input or a following `:disabled` control) dims it and blocks pointer events.
 */
@Component({
  selector: 'label[appLabel], span[appLabel], div[appLabel]',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'p-component p-label',
    'data-pc-name': 'label',
    '[attr.data-disabled]': 'disabled() ? "" : null',
  },
  styles: [
    `
      .p-label {
        display: flex;
        align-items: center;
        user-select: none;
        gap: var(--p-label-gap, 0.375rem);
        font-size: var(--p-label-font-size, var(--p-typography-font-size, 1rem));
        font-weight: var(--p-label-font-weight, 500);
        color: var(--p-label-text-color, var(--p-text-color));
      }
      .p-label:has(~ :disabled),
      .p-label[data-disabled],
      [data-disabled] .p-label {
        opacity: var(--p-label-disabled-opacity, var(--p-disabled-opacity, 0.6));
        pointer-events: none;
        cursor: not-allowed;
      }
    `,
  ],
})
export class LabelComponent {
  readonly disabled = input(false, { transform: booleanAttribute });
}
