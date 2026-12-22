# Angular Frontend Codebase Inventory

**Project Path:** `/Users/thanhtq/Documents/project/app-script/emb/hrm-system/admin-ui/src/app`

**Date:** 2026-04-09

---

## 1. SHARED COMPONENTS INVENTORY

### Form Input Components

#### 1.1 CustomInputComponent
- **Path:** `/shared/components/custom-input/custom-input.component.ts`
- **Selector:** `app-custom-input`
- **Type:** Standalone, ControlValueAccessor
- **Features:** Text, Number, Password, Textarea with auto-resize
- **Inputs:**
  - `form?: FormGroup` - Optional form reference
  - `controlName?: string` - Form control name
  - `id: string` - HTML input ID
  - `label: string` - Field label
  - `placeholder: string` - Input placeholder
  - `type: string` - Input type (text, number, password, textarea)
  - `required: boolean` - Required flag
  - `disabled: boolean` - Disabled state
  - `autofocus: boolean` - Auto-focus on mount
  - `autocomplete: string` - Autocomplete attribute (default: 'off')
  - `showTooltip: boolean` - Show tooltip on hover
  - `truncate: boolean` - Show "..." when text is long
  - `tooltipPosition: 'top' | 'bottom' | 'left' | 'right'`
  - `invalid: boolean` - Override invalid state
  - `errorText?: string` - Custom error text
  - `autoResize: boolean` - Auto-resize for textarea
- **Outputs:**
  - `enter` - Emit on Enter key
  - `valueChange` - Value changed event
  - `focus` - Focus event
  - `blur` - Blur event
  - `keyup` - Keyup event
  - `keydown` - Keydown event
  - `mouseup` - Mouseup event
  - `mousedown` - Mousedown event
- **Methods:**
  - `togglePasswordVisibility()` - Show/hide password
  - `onInput(value)` - Handle input change

#### 1.2 CustomDateComponent
- **Path:** `/shared/components/custom-date/custom-date.component.ts`
- **Selector:** `app-custom-date`
- **Type:** Standalone, ControlValueAccessor
- **Features:** Date picker with optional time, min/max constraints
- **Inputs:**
  - `id: string`
  - `label: string`
  - `placeholder: string`
  - `disabled: boolean`
  - `required: boolean`
  - `showTime: boolean` - Show time picker
  - `showIcon: boolean`
  - `showButtonBar: boolean`
  - `hourFormat: '12' | '24'`
  - `iconDisplay: 'input' | 'button'`
  - `tooltip?: string`
  - `minDate?: Date | null`
  - `maxDate?: Date | null`
  - `format: string` - Date format (default: 'dd/mm/yy')
  - `timeFormat: string` - Time format (default: 'hh:mm')
- **Outputs:**
  - `change` - Date changed event
- **Methods:**
  - `clearDate()` - Clear selected date
  - `onDateChange(event)` - Handle date selection

#### 1.3 CustomDropdownComponent
- **Path:** `/shared/components/custom-dropdown/custom-dropdown.component.ts`
- **Selector:** `app-custom-dropdown`
- **Type:** Standalone, ControlValueAccessor
- **Features:** Single & multi-select with filter support
- **Inputs:**
  - `id: string`
  - `label: string`
  - `placeholder: string` (default: 'Chọn giá trị')
  - `options: DropdownOption[]` - List of options
  - `labelField: string` - Field for display (default: 'displayName')
  - `valueField: string` - Field for value (default: 'id')
  - `loading: boolean`
  - `showClear: boolean` - Show clear button
  - `filter: boolean` - Enable search filter
  - `filterPlaceholder: string`
  - `required: boolean`
  - `disabled: boolean`
  - `multiple: boolean` - Multi-select mode
  - `form?: FormGroup`
  - `controlName?: string`
- **Outputs:**
  - `onFilter` - Filter search event
  - `onChange` - Value changed event
- **Methods:**
  - `shouldShowClearSingle()` - Show clear button for single mode
  - `shouldShowClearMulti()` - Show clear button for multi mode
  - `onModelChange(event)` - Handle selection change

#### 1.4 CustomCheckboxComponent
- **Path:** `/shared/components/custom-checkbox/custom-checkbox.component.ts`
- **Selector:** `app-custom-checkbox`
- **Type:** Standalone, ControlValueAccessor
- **Features:** Binary checkbox with optional label
- **Inputs:**
  - `id: string`
  - `label: string`
  - `disabled: boolean`
  - `binary: boolean` (default: true)
  - `tooltip?: string`
- **Outputs:**
  - `change` - Checkbox changed event
- **Methods:**
  - Implements ControlValueAccessor interface

#### 1.5 CustomTreeSelectComponent
- **Path:** `/shared/components/custom-tree-select/custom-tree-select.component.ts`
- **Selector:** `app-custom-tree-select`
- **Type:** Standalone, extends BaseComponent
- **Features:** Tree-based multi-select with icon support
- **Inputs:**
  - `label: string | null`
  - `options: TreeNode[]`
  - `placeholder: string`
  - `selectionMode: 'single' | 'multiple' | 'checkbox'`
  - `display: 'comma' | 'chip'`
  - `filter: boolean`
  - `filterPlaceholder: string`
  - `filterBy: string`
  - `filterMode: 'lenient' | 'strict'`
  - `metaKeySelection: boolean`
  - `defaultIcon: string`
  - `showClear: boolean`
  - `model: TreeNode[]`
- **Outputs:**
  - `modelChange` - Selection changed
- **Methods:**
  - `normalizeIcon(icon)` - Normalize icon class
  - `onModelChange(value)` - Handle change

---

### Table & Data Components

#### 1.6 CustomTableComponent
- **Path:** `/shared/components/custom-table/custom-table.component.ts`
- **Selector:** `app-custom-table`
- **Type:** Standalone, with lazy loading support
- **Features:** Advanced table with columns selector, image support, frozen columns, server-side pagination
- **Inputs:**
  - `columns: any[]` - Column definitions
  - `data: any[]` - Table data
  - `config: any` - Table configuration
  - `selectedItems: any[]`
  - `showColumnSelector: boolean`
  - `showSelection: boolean`
  - `showActions: boolean`
- **Outputs:**
  - `lazyLoad` - Server-side load event
  - `selectionChange` - Selection changed
  - `selectedItemsChange` - Selected items array changed
  - `edit` - Edit row event
  - `delete` - Delete row event
- **ContentChild Templates:**
  - `headerTemplate` - Custom header template
  - `bodyTemplate` - Custom body template
  - `actionsTemplate` - Custom actions template
- **Methods:**
  - `onLazyLoad(event)` - Trigger server-side load
  - `onSelectionChange(event)` - Handle row selection
  - `onHeaderCheckboxToggle(event)` - Select all/none
  - `onGlobalFilterChange(value)` - Global search
  - `getCellTooltip(item, col)` - Format cell tooltip
  - `getCellValue(item, col)` - Get cell value with transform
  - `getPageReport()` - Generate page report text
  - `getImageSrc(item, col)` - Get image URL (with blob fallback)
  - `isImageLoading(item, col)` - Check if image is loading
- **Features:**
  - Column type support: text, html, date, number, currency, boolean, tag, image
  - Frozen columns (left/right)
  - Image lazy loading with blob cache
  - Date formatting with custom format
  - Currency formatting (vi-VN)

#### 1.7 TableFilterComponent
- **Path:** `/shared/components/table-filter/table-filter.component.ts`
- **Selector:** `app-table-filter`
- **Type:** Standalone
- **Features:** Flexible filter UI with multiple filter types and auto-search
- **Inputs:**
  - `config: FilterAndControlConfig` - Filter configuration
  - `initialValues: FilterValues` - Initial filter values
- **Outputs:**
  - `search` - Search button clicked
  - `reset` - Reset button clicked
  - `export` - Export button clicked
  - `filterChange` - Any filter value changed
- **Methods:**
  - `onFilterValueChange(key, value, filter)` - Handle filter change
  - `onSearchClick()` - Trigger search
  - `onResetClick()` - Reset filters
  - `onExportClick()` - Trigger export
  - `onControlClick(control)` - Handle control button click
  - `isFilterDisabled(filter)` - Check if filter is disabled
  - `isControlDisabled(control)` - Check if control is disabled
  - `getDropdownOptions(filter)` - Get dropdown options
  - `getControlLabel(control)` - Get control label
  - `getControlIcon(control)` - Get control icon
- **Filter Types Supported:**
  - `text` - Text input (with debounce)
  - `select` - Single select
  - `multiSelect` - Multi-select
  - `date` - Single date picker
  - `dateRange` - Date range (from/to)
  - `timeTwo` - Time range
  - `numberTwo` - Number range
  - `treeSelect` - Tree-based select
  - `checkbox` - Boolean checkbox

---

### Dialog & Modal Components

#### 1.8 CustomDialogComponent
- **Path:** `/shared/components/custom-dialog/custom-dialog.component.ts`
- **Selector:** `app-custom-dialog`
- **Type:** Standalone
- **Features:** Customizable modal dialog with Save/Cancel buttons
- **Inputs:**
  - `visible: boolean` - Show/hide dialog
  - `header: string` - Dialog title
  - `width: string` - Dialog width (default: '500px')
  - `closable: boolean` - Show close button
  - `draggable: boolean` - Can drag dialog
  - `resizable: boolean` - Can resize dialog
  - `maximizable: boolean` - Can maximize dialog
  - `fullScreen: boolean` - Full screen mode
  - `modal: boolean` - Modal overlay
  - `cancelLabel: string` - Cancel button text
  - `saveLabel: string` - Save button text
  - `cancelIcon: string` - Cancel button icon
  - `saveIcon: string` - Save button icon
  - `hideCancelButton: boolean`
  - `hideSaveButton: boolean`
  - `saveDisabled: boolean`
  - `saveLoading: boolean` - Loading state for save button
- **Outputs:**
  - `visibleChange` - Visibility changed
  - `save` - Save button clicked
  - `cancel` - Cancel button clicked
  - `hide` - Dialog hidden
- **ContentChild:**
  - `footerTemplate` - Custom footer template
- **Methods:**
  - `onHide()` - Close dialog
  - `onCancel()` - Cancel action
  - `onSave()` - Save action

#### 1.9 CommonDialogComponent
- **Path:** `/shared/components/common-dialog/common-dialog.component.ts`
- **Selector:** `app-common-dialog`
- **Type:** Standalone
- **Features:** Dynamic dialog via PrimeNG DynamicDialogRef
- **Properties:**
  - `title?: string`
  - `message?: string`
  - `icon?: string`
  - `iconColor?: string`
  - `buttons: DialogButton[]`
  - `closable: boolean`
  - `draggable: boolean`
  - `resizable: boolean`
  - `width: string`
  - `height?: string`
- **Methods:**
  - `onButtonClick(button, index)` - Handle button click with loading state
  - `isButtonLoading(index)` - Check button loading state

#### 1.10 ViewDialogComponent
- **Path:** `/shared/components/view-dialog/view-dialog.component.ts`
- **Selector:** `app-view-dialog`
- **Type:** Standalone, via PrimeNG DynamicDialogRef
- **Features:** View-only dialog for displaying data in panels with fields
- **Properties:**
  - `data: any` - Data to display
  - `panels: ViewPanel[]` - Panel configuration
  - `buttons: DialogButton[]` - Footer buttons
- **Methods:**
  - `shouldShowPanel(panel)` - Check if panel should display
  - `shouldShowField(field)` - Check if field should display
  - `getFieldValue(field)` - Get nested field value
  - `getDisplayValue(field)` - Get formatted display value
  - `getTagSeverity(field)` - Get tag severity/color
  - `getFieldClass(field)` - Get CSS class for field
  - `getCodeClass(field)` - Get CSS class for code field
  - `onButtonClick(button, index)` - Handle button click
  - `copyToClipboard(field)` - Copy field value to clipboard
  - `getCopyIcon(field)` - Get copy button icon state
- **Field Types Supported:**
  - `text` - Plain text
  - `date` - Date/datetime with custom format
  - `tag` - Badge/tag with severity
  - `code` - Code block (JSON/text) with theme-aware styling
  - `html` - HTML content

---

### Image & File Upload Components

#### 1.11 AvatarUploadComponent
- **Path:** `/shared/components/avatar-upload/avatar-upload.component.ts`
- **Selector:** `app-avatar-upload`
- **Type:** Standalone
- **Features:** Circular avatar upload with preview
- **Inputs:**
  - `currentUrl: string | null` - Existing avatar URL
  - `size: number` - Avatar size in pixels (default: 96)
  - `maxSize: number` - Max file size (default: 5MB)
- **Outputs:**
  - `fileChange` - File selected event
  - `removed` - Avatar removed event
  - `view` - View image event
  - `error` - Error event
- **Methods:**
  - `onFileSelected(event)` - Handle file selection
  - `onRemove()` - Remove avatar
  - `reset()` - Reset component state

#### 1.12 CustomFileUploadComponent
- **Path:** `/shared/components/custom-file-upload/custom-file-upload.component.ts`
- **Selector:** `app-custom-file-upload`
- **Type:** Standalone, ControlValueAccessor
- **Features:** Drag-drop file upload with preview, multi-file support
- **Inputs:**
  - `label: string` - Upload label (default: 'Chọn file')
  - `accept: string` - Accept file types (default: '*/*')
  - `maxSize: number` - Max file size (default: 10MB)
  - `disabled: boolean`
  - `showPreview: boolean` - Show preview
  - `previewWidth: number` - Preview width (default: 150)
  - `previewHeight: number` - Preview height (default: 150)
  - `circular: boolean` - Circular preview (avatar mode)
  - `placeholder: string` - Drag-drop placeholder text
  - `hint: string` - Hint text below upload
  - `required: boolean`
  - `currentUrl?: string` - Current file URL (for edit mode)
  - `autoReset: boolean` - Reset after selection (for multi-upload)
  - `multiple: boolean` - Allow multiple files
- **Outputs:**
  - `fileSelected` - Single file selected
  - `filesSelected` - Multiple files selected
  - `fileRemoved` - File removed
  - `error` - Error occurred
- **Methods:**
  - `triggerFileInput()` - Open file dialog
  - `onFileSelected(event)` - Handle file input
  - `onDragOver(event)` - Handle drag over
  - `onDrop(event)` - Handle drop
  - `removeFile()` - Remove selected file
  - `formatFileSize(bytes)` - Format file size
  - `getFileIcon(file)` - Get file type icon
- **Features:**
  - Authenticated image loading via axiosClient
  - Blob URL caching for authenticated files
  - Drag-drop support
  - File type & size validation
  - Image preview generation

#### 1.13 MultiImageUploadComponent
- **Path:** `/shared/components/multi-image-upload/multi-image-upload.component.ts`
- **Selector:** `app-multi-image-upload`
- **Type:** Standalone
- **Features:** Grid-based multi-image upload with existing/new separation
- **Inputs:**
  - `label: string` - Component label (default: '')
  - `existingUrls: string[]` - Existing image URLs
  - `maxImages: number` - Max allowed images (default: 20)
  - `maxFileSize: number` - Max file size (default: 5MB)
  - `previewSize: number` - Preview size (default: 80px)
- **Outputs:**
  - `newFilesChange` - New files array changed
  - `existingRemoved` - Existing image removed (index)
  - `view` - View image event
  - `error` - Error event
- **Methods:**
  - `onInputChange(event)` - Handle file input
  - `onRemoveExisting(index)` - Remove existing image
  - `onRemoveNew(index)` - Remove new image
  - `onView(url)` - View image
  - `reset()` - Reset component

#### 1.14 ImagePreviewComponent
- **Path:** `/shared/components/image-preview/image-preview.component.ts`
- **Selector:** `app-image-preview`
- **Type:** Standalone (inline template)
- **Features:** Thumbnail with hover overlay (view/delete buttons)
- **Inputs:**
  - `src: string | null` - Image URL
  - `size: number` - Size in pixels (default: 80)
  - `rounded: boolean` - Round corners (default: false, full circle if true)
  - `isNew: boolean` - New vs existing image styling
  - `showViewButton: boolean` - Show view button (default: true)
  - `showDeleteButton: boolean` - Show delete button (default: true)
- **Outputs:**
  - `view` - View button clicked
  - `delete` - Delete button clicked

#### 1.15 ImageViewerComponent
- **Path:** `/shared/components/image-viewer/image-viewer.component.ts`
- **Selector:** `app-image-viewer`
- **Type:** Standalone (inline template)
- **Features:** Full-size image viewer dialog
- **Inputs:**
  - `visible: boolean` - Show/hide viewer
  - `imageUrl: string | null` - Image URL to display
- **Outputs:**
  - `visibleChange` - Visibility changed

---

### UI Utility Components

#### 1.16 CustomButtonComponent
- **Path:** `/shared/components/custom-button/custom-button.component.ts`
- **Selector:** `app-custom-button`
- **Type:** Standalone
- **Features:** Reusable button with various styles and states
- **Inputs:**
  - `label: string` - Button text (default: '')
  - `icon: string` - Button icon (default: '')
  - `severity: ButtonSeverity | undefined` - Button color (default: 'primary')
  - `size: 'small' | 'large' | null | undefined` - Button size
  - `text: boolean` - Text-only button (default: false)
  - `outlined: boolean` - Outlined button (default: false)
  - `rounded: boolean` - Rounded button (default: false)
  - `raised: boolean` - Raised button (default: false)
  - `loading: boolean` - Loading state (default: false)
  - `disabled: boolean` - Disabled state (default: false)
  - `tooltip?: string` - Tooltip text
  - `tooltipPosition: 'top' | 'bottom' | 'left' | 'right'` (default: 'top')
  - `styleClass?: string` - Custom CSS class
- **Outputs:**
  - `clicked` - Button clicked
  - `mouseup` - Mouse up event
  - `mousedown` - Mouse down event
  - `mouseenter` - Mouse enter event
  - `mouseleave` - Mouse leave event

#### 1.17 CustomPanelComponent
- **Path:** `/shared/components/custom-panel/custom-panel.component.ts`
- **Selector:** `app-custom-panel`
- **Type:** Standalone
- **Features:** Collapsible panel with optional header icon/title
- **Inputs:**
  - `header?: string` - Panel header text
  - `toggleable: boolean` - Can toggle collapse/expand (default: false)
  - `collapsed: boolean` - Start collapsed (default: false)
  - `styleClass?: string` - Custom CSS class
  - `showHeader: boolean` - Show header (default: true)
  - `headerIcon?: string` - Header icon (PrimeNG icon class)
  - `headerTitle?: string` - Header title (used with headerIcon)
  - `headerSubtitle?: string` - Subtitle under header title
- **Outputs:**
  - `collapsedChange` - Collapsed state changed
  - `onCollapse` - Panel collapsed
  - `onExpand` - Panel expanded
- **ContentChild:**
  - `headerActionsTemplate` - Custom header actions template
- **Methods:**
  - `onToggle(event)` - Handle toggle action
  - `hasAutoHeader` - Check if auto header is used

#### 1.18 CustomTreeComponent
- **Path:** `/shared/components/custom-tree/custom-tree.component.ts`
- **Selector:** `app-custom-tree`
- **Type:** Standalone, ControlValueAccessor, OnChanges
- **Features:** Full-featured tree with search, custom icons, selection modes
- **Inputs:**
  - `label: string` - Tree label
  - `placeholder: string` - Search placeholder
  - `required: boolean`
  - `disabled: boolean`
  - `loading: boolean`
  - `treeNodes: TreeNode[]` - Tree data
  - `selection: TreeNode[] | TreeNode | null` - Two-way binding
  - `selectionMode: 'single' | 'multiple' | 'checkbox' | null` - Selection mode
  - `readonly: boolean` - Readonly mode
  - `metaKeySelection: boolean` - Meta key selection for multiple
  - `showSearch: boolean` - Show search (default: true)
  - `searchPlaceholder: string` - Search placeholder (default: 'Tìm kiếm...')
  - `emptyMessage: string` - No data message
  - `loadingMessage: string` - Loading message
  - `maxHeight: string` - Max height (default: '300px')
  - `showBorder: boolean` - Show border (default: true)
  - `containerClass: string` - Custom container class
  - `defaultIcon: string` - Default icon (default: 'pi pi-key')
  - `propagateSelectionUp: boolean` - Propagate up in checkbox mode
  - `propagateSelectionDown: boolean` - Propagate down in checkbox mode
- **Outputs:**
  - `selectionChange` - Selection changed
  - `nodeSelect` - Node selected
  - `nodeUnselect` - Node unselected
  - `nodeExpand` - Node expanded
  - `nodeCollapse` - Node collapsed
  - `searchChange` - Search term changed
- **ContentChild:**
  - `nodeTemplate` - Custom node template
- **Methods:**
  - `onSelectionChange(nodes)` - Handle selection change
  - `getIconClass(icon)` - Normalize icon class
  - `getNodeIcon(node)` - Get node icon

#### 1.19 CommonTabsComponent
- **Path:** `/shared/components/common-tabs/common-tabs.component.ts`
- **Selector:** `app-common-tabs`
- **Type:** Standalone
- **Features:** PrimeNG-based tabbed interface
- **Inputs:**
  - `activeIndex: number` - Active tab index (default: 0)
- **ContentChildren:**
  - `CommonTabPanelComponent` - Tab panels
- **Usage:**
  ```html
  <app-common-tabs [activeIndex]="0">
    <app-common-tab-panel title="Tab 1" icon="pi pi-user">
      Content 1
    </app-common-tab-panel>
    <app-common-tab-panel title="Tab 2">
      Content 2
    </app-common-tab-panel>
  </app-common-tabs>
  ```

#### 1.20 MessageErrorCustomComponent
- **Path:** `/shared/components/message-error/message-error-custom.component.ts`
- **Selector:** `app-message-error-custom`
- **Type:** Standalone
- **Features:** Error message display for form controls
- **Inputs:**
  - `form?: FormGroup`
  - `controlName?: string`
  - `serverError?: string | null` - Server-side error message
  - `label: string` - Field name for error text
- **Methods:**
  - Shows relevant error message based on validation errors
  - Supports: required, minlength, maxlength, email, weakPassword, mismatch, server errors

#### 1.21 NotificationToastComponent
- **Path:** `/shared/components/notification-toast/notification-toast.component.ts`
- **Selector:** `app-notification-toast`
- **Type:** Standalone
- **Features:** Toast notification container (PrimeNG p-toast)
- **Display:** Top-right corner

#### 1.22 ListDetailLayoutComponent
- **Path:** `/shared/components/list-detail-layout/list-detail-layout.component.ts`
- **Selector:** `app-list-detail-layout`
- **Type:** Standalone
- **Features:** Responsive 2-column layout with filter drawer
- **Inputs:**
  - `leftCols: number` - Left column width (default: 3, on 12-col grid)
  - `rightCols: number` - Right column width (default: 9)
- **Slots (via ng-content):**
  - `slot="left"` - Filter/search panel
  - `slot="right"` - Main content panel
  - `slot="filter-drawer"` - Filter drawer content (shown on mobile/when search hidden)
- **Methods:**
  - Responsive layout based on `LayoutService.isSearchCardVisible()`
  - Dynamic drawer based on `LayoutService.isFilterDrawerVisible()`

---

## 2. MODELS & INTERFACES

### Dialog Models
**Path:** `/shared/models/dialog.model.ts`

- **DialogButton** - Button configuration interface
- **ViewField** - Field display configuration
  - Types: text, tag, date, code, html
  - Supports custom formatting, severity, tooltips
- **ViewPanel** - Panel grouping configuration
- **ViewDialogConfig** - View dialog configuration
- **ConfirmDialogConfig** - Confirmation dialog configuration
- **DialogResult<T>** - Generic result type
- **DIALOG_ICONS** - Preset icon constants
- **DIALOG_ICON_COLORS** - Preset color constants

### Table Filter Models
**Path:** `/shared/models/table-filter.model.ts`

- **FilterOption** - Individual filter field configuration
  - Support for 8 filter types: text, select, date, dateRange, multiSelect, numberTwo, timeTwo, treeSelect, checkbox
  - Callbacks: onChange, onShow, onSearch
- **FilterControlOption** - Control button configuration (Search, Reset, Export, Add, Delete)
- **FilterAndControlConfig** - Overall filter+controls configuration
- **FilterValues** - Key-value object for filter values
- **COMMON_FILTERS** - Preset filter templates
- **COMMON_CONTROLS** - Preset control button templates

---

## 3. SERVICES

### CommonDialogService
**Path:** `/shared/services/common-dialog.service.ts`

- **Methods:**
  - `confirm(options: ConfirmationOptions): Promise<boolean>` - Show confirmation dialog
  - `confirmDelete(options): Promise<boolean>` - Delete confirmation with danger styling
  - `view(options: ViewOptions): Promise<void>` - Show data view dialog
  - `close(result?: any): void` - Close current dialog
- **Usage:** Injectable with providedIn: 'root'

### NotificationService
**Path:** `/shared/services/notification.service.ts`

- **Methods:**
  - `success(detail, summary?, life?): void` - Show success toast
  - `error(detail, summary?, life?): void` - Show error toast
  - `warn(detail, summary?, life?): void` - Show warning toast
  - `info(detail, summary?, life?): void` - Show info toast
  - `show(message): void` - Show custom message
  - `clear(key?): void` - Clear notifications
- **Usage:** Injectable with providedIn: 'root'

### FileService
**Path:** `/shared/services/file.service.ts`

- **Methods:**
  - `upload(file: File, module?: string): Promise<ApiResponse<FileUploadResponse>>` - Upload single file
  - `uploadMultiple(files: File[], module?: string): Promise<FileUploadResponse[]>` - Upload multiple files
  - `delete(fileId: string): Promise<void>` - Delete file by ID
  - `loadAsBlob(fullUrl: string): Promise<string>` - Load authenticated file as blob URL
- **Usage:** Injectable with providedIn: 'root'

### TreeNodeTransformerService
**Path:** `/shared/services/tree-node-transformer.service.ts`

- **Methods:**
  - `transformToTreeNode(item, config?): TreeNode` - Transform API item to TreeNode
  - `transformArrayToTreeNodes(items[], config?): TreeNode[]` - Transform array to TreeNodes
  - `extractSelectedValues<T>(selectedNodes[], extractField?): T[]` - Extract values from selected nodes
- **Configuration:** TreeNodeConfig interface for field mapping
- **Usage:** Injectable with providedIn: 'root'

### BaseService (Abstract)
**Path:** `/shared/services/base.service.ts`

- **Methods:**
  - `buildSearchParams(filters, options?): URLSearchParams` - Build URL search params with formatting options
- **Features:** Helper for building API query strings with date formatting, null/empty skipping, etc.

---

## 4. BASE COMPONENT CLASS

**Path:** `/shared/base.component.ts`

### Purpose
Provides common utilities for Angular components in the application.

### Key Methods

#### Configuration Methods
- `configurePrimeNgVi()` - Set Vietnamese translation for PrimeNG (day names, months, etc.)

#### Date Utilities (Inherited)
- `formatDateForApi(date)` - Format date for API calls
- `formatLocalDateForApi(date)` - Format local date for API
- `getDefaultFromDate()` - Get default from-date (30 days ago)
- `getDefaultToDate()` - Get default to-date (today)
- `formatDateTimeShort(date): string` - Format date as "dd/mm/yyyy hh:mm"

#### Table Configuration
- `getTableConfig(options?): any` - Generate table configuration with defaults
- `getDefaultTableConfig(options?): any` - Get common table defaults (10 rows, lazy loading, etc.)
- **Common Options:**
  - rows, paginator, lazy, loading, totalRecords
  - globalFilterFields, tableStyle, rowHover
  - dataKey, currentPageReportTemplate, showCurrentPageReport
  - rowsPerPageOptions, size, showGridlines, resizableColumns

#### Form Validation
- `applyServerValidationErrors(form: FormGroup, errBody: any)` - Apply server validation errors to form
- `getServerError(form: FormGroup, controlName: string): string | null` - Get server error for field

#### Error Handling
- `handleApiErrorCommon(error, form?, notificationService?, fallbackMessage?)` - Common API error handler
  - Handles 400 validation errors
  - Shows notification for other errors

#### UI Helpers
- `static normalizeIconClass(icon?, fallback?): string` - Normalize PrimeNG icon classes
  - Ensures 'pi' prefix is present
  - Validates icon format (pi-xxx)

#### Sort Field Mapping
- `mapSortFieldForApi(field: string): string` - Map UI field names to API field names
  - Example: 'createdByName' → 'createdBy'

---

## 5. PAGES USING SHARED COMPONENTS

### Pages Structure
All pages are located in `/pages/` with subdirectories for different modules:

**Main Pages:**
- `/attendance/` - Attendance tracking
- `/attendance-calendar/` - Calendar view
- `/attendance-report/` - Reports
- `/audit-logs/` - Audit logging
- `/branches/` - Branch management
- `/departments/` - Department management
- `/departure-alerts/` - Departure alerts
- `/device-zones/` - Device zones
- `/employees/` - Employee management
- `/employee-files/` - Employee documents
- `/positions/` - Position management
- `/roles/` - Role management
- `/work-shifts/` - Work shift configuration
- `/shift-assignments/` - Shift assignments
- `/zones/` - Zone management
- `/megabox/` (subdirectories: alarms, devices, entry-exit, faces, groups)
- `/rental/` (subdirectories: asset, asset-type, asset-warehouse, categories, floor, hotline, supplier, revenue-expenditure-type)

### Typical Page Usage Pattern
Pages import and use:
- `ListDetailLayoutComponent` - Main layout wrapper
- `TableFilterComponent` - Top filter panel
- `CustomTableComponent` - Data table
- `CustomDialogComponent` / `ViewDialogComponent` - Detail/edit dialogs
- Form components (`CustomInputComponent`, `CustomDateComponent`, `CustomDropdownComponent`, etc.)
- `CommonDialogService` - Dialog operations
- `NotificationService` - User feedback
- `BaseComponent` - Inherit utilities

---

## 6. KEY FILES & PATHS

### Component Directory Structure
```
/shared/components/
├── avatar-upload/
├── common-dialog/
├── common-tabs/
├── custom-button/
├── custom-checkbox/
├── custom-date/
├── custom-dialog/
├── custom-dropdown/
├── custom-file-upload/
├── custom-input/
├── custom-panel/
├── custom-table/
├── custom-tree/
├── custom-tree-select/
├── image-preview/
├── image-viewer/
├── list-detail-layout/
├── message-error/
├── multi-image-upload/
├── notification-toast/
├── table-filter/
└── view-dialog/
```

### Service Directory Structure
```
/shared/services/
├── base.service.ts
├── common-dialog.service.ts
├── file.service.ts
├── notification.service.ts
└── tree-node-transformer.service.ts
```

### Model Directory Structure
```
/shared/models/
├── dialog.model.ts
└── table-filter.model.ts

/models/ (app root)
├── api-response.ts
├── dropdown.ts
├── file.ts
└── [domain models: employee.ts, branch.ts, etc.]
```

---

## 7. SHARED UTILITIES

### Utils Available
- **date.util.ts** - Date formatting and manipulation
- **url-params.util.ts** - URL search params builder
- **common-validators.ts** - Custom form validators

### HTTP Client
- **axios-client.ts** - Configured axios instance for API calls
  - Base URL configuration
  - Authentication headers
  - Error interceptors

---

## 8. COMPONENT DEPENDENCY GRAPH

### Input Components Layer
```
CustomInputComponent
CustomDateComponent
CustomDropdownComponent
CustomCheckboxComponent
  ↓ (used in)
CustomTableComponent
TableFilterComponent
Form Pages
```

### File Upload Layer
```
CustomFileUploadComponent
AvatarUploadComponent
MultiImageUploadComponent
ImagePreviewComponent
ImageViewerComponent
  ↓ (used in)
Employee Profile / Document Pages
```

### Dialog Layer
```
CustomDialogComponent
CommonDialogComponent
ViewDialogComponent
CommonDialogService (orchestrates above)
  ↓ (used in)
All List/Detail Pages
```

### Layout Layer
```
ListDetailLayoutComponent
CustomPanelComponent
CommonTabsComponent
  ↓ (used in)
All Pages as wrapper
```

### Data Presentation Layer
```
CustomTableComponent
TableFilterComponent
CustomTreeComponent
CustomTreeSelectComponent
  ↓ (used in)
All List Pages
```

---

## Summary Statistics

- **Total Shared Components:** 22
- **Total Services:** 5
- **Total Model Interfaces:** 10+
- **Form Input Types:** 5 (text, date, dropdown, checkbox, tree-select)
- **Dialog Types:** 3 (custom, common, view)
- **File Upload Types:** 3 (single, avatar, multi-image)
- **Filter Types:** 8 different configurations
- **Pages Using Components:** 30+ across multiple modules

