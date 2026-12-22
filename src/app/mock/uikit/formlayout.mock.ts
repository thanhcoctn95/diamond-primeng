/** Mock dữ liệu trang UI Kit / Form Layout (1:1 với Diamond). */

export interface StateOption {
  name: string;
  code: string;
}

/** Card "Advanced" – ô chọn State. */
export const FORM_LAYOUT_STATES: StateOption[] = [
  { name: 'Arizona', code: 'Arizona' },
  { name: 'California', code: 'California' },
  { name: 'Florida', code: 'Florida' },
  { name: 'Ohio', code: 'Ohio' },
  { name: 'Washington', code: 'Washington' },
];
