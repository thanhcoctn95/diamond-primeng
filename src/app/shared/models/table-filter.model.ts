import type { Observable } from 'rxjs';

/**
 * Cấu hình cho một filter field
 */
export interface FilterOption {
  key: string; // key filter dùng cho backend hoặc data
  label: string; // tiêu đề filter hiển thị
  label2?: string; // tiêu đề thứ hai cho dateRange (optional)
  unit?: string; // đơn vị (nếu có)
  filterBy?: string; // field để filter (cho accent-insensitive search)
  filter?: boolean; // có enable filter không
  showSeconds?: boolean; // hiển thị giây (cho time picker)
  type:
    | 'text'
    | 'select'
    | 'date'
    | 'dateRange'
    | 'multiSelect'
    | 'numberTwo'
    | 'timeTwo'
    | 'treeSelect'
    | 'checkbox'; // loại filter

  // Cấu hình cho dropdown/select
  dropdownConfig?: {
    options?: Observable<any[]> | any[]; // danh sách options
    optionValue?: string; // field làm value
    optionLabel?: string; // field làm label hiển thị
    filterBy?: string; // field to filter by (for accent-insensitive search)
    emptyFilterMessage?: string; // custom message when no results found
    filter?: boolean; // enable filter trong dropdown
    showClear?: boolean; // hiển thị nút clear
  };

  placeholder?: string; // placeholder cho input
  formatter?: (value: any) => string; // format giá trị hiển thị
  customComponent?: any; // custom component (nếu cần)
  defaultValue?: any; // giá trị mặc định
  maxLength?: number; // độ dài tối đa cho input text, mặc định là 255
  minValue?: number; // giá trị min (cho number)
  maxValue?: number; // giá trị max (cho number)
  disabled?: boolean | (() => boolean); // có thể disable filter field
  required?: boolean; // trường bắt buộc

  // Callbacks
  onChange?: (value: any, filterValues: { [key: string]: any }) => void; // callback khi giá trị filter thay đổi
  onShow?: (value: any, filterValues: { [key: string]: any }) => void; // callback khi show dropdown
  onSearch?: (searchTerm: string) => void; // callback khi search trong dropdown

  // Style
  containerClass?: string; // class cho container
  fieldClass?: string; // class cho field
  width?: string; // chiều rộng custom

  // Validation
  validators?: any[]; // các validators (nếu dùng reactive form)
}

/**
 * Cấu hình cho các control buttons (Reset, Search, Export, etc.)
 */
export interface FilterControlOption {
  type: 'reset' | 'search' | 'export' | 'add' | 'delete' | 'custom'; // loại action
  label?: string; // label button (optional, mặc định theo type)
  icon?: string; // icon button
  severity?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'info'
    | 'warn'
    | 'danger'
    | 'help'
    | 'contrast'; // màu button
  outlined?: boolean; // button outlined
  text?: boolean; // button text only
  raised?: boolean; // button raised
  rounded?: boolean; // button rounded
  disabled?: boolean | (() => boolean); // disable button
  hide?: (filterValues?: any) => boolean; // ẩn button theo điều kiện
  action?: (filterParams?: any) => void; // action khi click
  tooltip?: string; // tooltip cho button
}

/**
 * Cấu hình tổng thể cho Filter và Controls
 */
export interface FilterAndControlConfig {
  filters: FilterOption[]; // danh sách các filter fields
  controls: FilterControlOption[]; // danh sách các control buttons
  search?: (filterParams?: any) => void; // callback search
  reset?: (filterParams?: any) => void; // callback reset
  export?: (filterParams?: any) => void; // callback export

  // Layout options
  layout?: 'horizontal' | 'vertical'; // layout hiển thị
  filterPosition?: 'left' | 'top'; // vị trí filter: bên trái (mặc định) hoặc phía trên danh sách
  collapsible?: boolean; // có thể collapse/expand filter
  collapsed?: boolean; // trạng thái mặc định collapse
  showControlsOnTop?: boolean; // hiển thị controls ở trên filter
  filterContainerClass?: string; // class cho filter container
  controlContainerClass?: string; // class cho control container

  // Auto-search: tự động gọi search khi filter thay đổi (không cần bấm nút)
  autoSearch?: boolean; // mặc định false
  autoSearchDebounce?: number; // debounce ms cho text input, mặc định 500ms
  autoSearchInstantDebounce?: number; // debounce ms cho select/date/checkbox, mặc định 100ms
}

/**
 * Filter values object
 */
export interface FilterValues {
  [key: string]: any;
}

/**
 * Preset filter configs cho các trường hợp thường dùng
 */
export const COMMON_FILTERS = {
  TEXT_SEARCH: (
    key: string = 'termSearch',
    label: string = 'Từ khoá',
    placeholder: string = 'Nhập từ khoá',
  ): FilterOption => ({
    key,
    label,
    type: 'text',
    placeholder,
    maxLength: 255,
  }),

  DATE_RANGE: (
    keyFrom: string = 'fromDate',
    keyTo: string = 'toDate',
    label: string = 'Ngày tạo',
  ): FilterOption[] => [
    {
      key: keyFrom,
      label: `${label} (Từ ngày)`,
      type: 'date',
      placeholder: `Nhập ${label.toLowerCase()}(từ ngày)`,
    },
    {
      key: keyTo,
      label: 'Đến ngày',
      type: 'date',
      placeholder: 'Nhập đến ngày',
    },
  ],

  CREATED_BY: (
    key: string = 'createdBy',
    label: string = 'Người tạo',
  ): FilterOption => ({
    key,
    label,
    type: 'select',
    placeholder: 'Chọn người tạo',
    dropdownConfig: {
      filter: true,
      showClear: true,
      emptyFilterMessage: 'Không tìm thấy người tạo',
    },
  }),

  STATUS: (
    key: string = 'status',
    label: string = 'Trạng thái',
  ): FilterOption => ({
    key,
    label,
    type: 'select',
    placeholder: 'Chọn trạng thái',
    dropdownConfig: {
      showClear: true,
    },
  }),
} as const;

/**
 * Preset control buttons
 */
export const COMMON_CONTROLS = {
  SEARCH: (): FilterControlOption => ({
    type: 'search',
    label: 'Tìm kiếm',
    icon: 'pi pi-search',
    severity: 'primary',
  }),

  RESET: (): FilterControlOption => ({
    type: 'reset',
    icon: 'pi pi-refresh',
    severity: 'secondary',
    outlined: true,
    tooltip: 'Đặt lại',
  }),
} as const;
