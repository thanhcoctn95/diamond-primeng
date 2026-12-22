import type { FormGroup } from '@angular/forms';
import type { Translation } from 'primeng/api';
import type { PrimeNG } from 'primeng/config';
import { type Observable, Subject, type Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import {
  DISPLAY_DATE_TIME_FORMAT,
  formatDateForApi,
  formatDisplayDateTime,
  formatLocalDateForApi,
  getDefaultFromDate,
  getDefaultToDate,
} from './utils/date.util';

const PRIMENG_TRANSLATIONS: Record<'vi' | 'en', Translation> = {
  vi: {
    dayNames: [
      'Chủ nhật',
      'Thứ hai',
      'Thứ ba',
      'Thứ tư',
      'Thứ năm',
      'Thứ sáu',
      'Thứ bảy',
    ],
    dayNamesShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    dayNamesMin: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    monthNames: [
      'Tháng 1',
      'Tháng 2',
      'Tháng 3',
      'Tháng 4',
      'Tháng 5',
      'Tháng 6',
      'Tháng 7',
      'Tháng 8',
      'Tháng 9',
      'Tháng 10',
      'Tháng 11',
      'Tháng 12',
    ],
    monthNamesShort: [
      'Thg 1',
      'Thg 2',
      'Thg 3',
      'Thg 4',
      'Thg 5',
      'Thg 6',
      'Thg 7',
      'Thg 8',
      'Thg 9',
      'Thg 10',
      'Thg 11',
      'Thg 12',
    ],
    today: 'Hôm nay',
    clear: 'Xoá',
    firstDayOfWeek: 1,
    dateFormat: 'dd/mm/yy',
    weekHeader: 'Tuần',
  },
  en: {
    dayNames: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    dayNamesMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    monthNames: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    monthNamesShort: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    today: 'Today',
    clear: 'Clear',
    firstDayOfWeek: 0,
    dateFormat: 'mm/dd/yy',
    weekHeader: 'Week',
  },
};

export abstract class BaseComponent {
  protected constructor(protected primeng: PrimeNG) {}

  // ----- Race-safe data loading (cancels in-flight on rapid trigger) -----
  private _loadTrigger$ = new Subject<() => Observable<any>>();
  private _loadSub?: Subscription;

  /**
   * Initialize once (e.g. in ngOnInit). Subsequent triggerLoad() calls cancel any in-flight request.
   * Pass takeUntilDestroyed in your component's constructor field if you want auto-cleanup.
   */
  protected initRaceSafeLoader<T>(handler: {
    next: (value: T) => void;
    error?: (err: any) => void;
    complete?: () => void;
  }): void {
    this._loadSub?.unsubscribe();
    this._loadSub = this._loadTrigger$
      .pipe(switchMap((factory) => factory() as Observable<T>))
      .subscribe(handler);
  }

  /**
   * Trigger a new load. Any in-flight request from a previous trigger is cancelled (switchMap).
   * Pass a factory that returns the Observable (so it's only created when needed).
   */
  protected triggerLoad<T>(factory: () => Observable<T>): void {
    this._loadTrigger$.next(factory as () => Observable<any>);
  }

  protected disposeRaceSafeLoader(): void {
    this._loadSub?.unsubscribe();
    this._loadSub = undefined;
    this._loadTrigger$.complete();
  }

  protected configurePrimeNgVi(): void {
    this.configurePrimeNgLocale();
  }

  protected configurePrimeNgLocale(locale: 'vi' | 'en' = 'vi'): void {
    this.primeng.setTranslation(PRIMENG_TRANSLATIONS[locale]);
  }

  protected getDefaultFromDate = getDefaultFromDate;
  protected getDefaultToDate = getDefaultToDate;
  protected formatDateForApi = formatDateForApi;
  protected formatLocalDateForApi = formatLocalDateForApi;
  protected displayDateTimeFormat = DISPLAY_DATE_TIME_FORMAT;

  protected formatDateTimeShort(
    date: Date | string | number | null | undefined,
  ): string {
    return formatDisplayDateTime(date);
  }

  protected mapSortFieldForApi(field: string): string {
    if (!field) return 'id';
    switch (field) {
      case 'createdByName':
        return 'createdBy';
      case 'updatedByName':
        return 'updatedBy';
      default:
        return field;
    }
  }

  // ----- Shared UI helpers -----
  public static normalizeIconClass(
    icon?: string,
    fallback: string = 'pi pi-key',
  ): string {
    if (!icon || typeof icon !== 'string') {
      return fallback;
    }
    const parts = icon.split(/\s+/).filter((p) => !!p);
    // Ensure base 'pi' class exists
    if (!parts.includes('pi')) {
      parts.unshift('pi');
    }
    // If none of the parts look like 'pi-*', fall back to default specific icon
    if (!parts.some((p) => p.startsWith('pi-'))) {
      // keep 'pi' and append specific fallback icon
      return `pi ${fallback.replace(/^pi\s+/, '')}`;
    }
    return parts.join(' ');
  }

  protected getTableConfig(options?: {
    rows?: number;
    paginator?: boolean;
    lazy?: boolean;
    loading?: boolean;
    totalRecords?: number;
    globalFilterFields?: string[];
    tableStyle?: any;
    rowHover?: boolean;
    dataKey?: string;
    currentPageReportTemplate?: string;
    showCurrentPageReport?: boolean;
    rowsPerPageOptions?: number[];
    size?: 'small' | 'large';
    showGridlines?: boolean;
    resizableColumns?: boolean;
    columnResizeMode?: 'fit' | 'expand';
    scrollable?: boolean;
    scrollHeight?: string;
  }): any {
    return {
      rows: options?.rows || 10,
      paginator: options?.paginator !== false,
      lazy: options?.lazy || false,
      loading: options?.loading || false,
      totalRecords: options?.totalRecords || 0,
      globalFilterFields: options?.globalFilterFields || [],
      tableStyle: options?.tableStyle || { 'min-width': '50rem' },
      rowHover: options?.rowHover !== false,
      dataKey: options?.dataKey || 'id',
      currentPageReportTemplate: options?.currentPageReportTemplate,
      showCurrentPageReport: options?.showCurrentPageReport !== false,
      rowsPerPageOptions: options?.rowsPerPageOptions || [10, 50, 100],
      size: options?.size || 'small',
      showGridlines: options?.showGridlines !== false,
      resizableColumns: options?.resizableColumns !== false,
      columnResizeMode: options?.columnResizeMode || 'fit',
      scrollable: options?.scrollable || false,
      scrollHeight: options?.scrollHeight || '500px',
    };
  }

  private getCommonTableOptions(): any {
    return {
      rows: 10,
      paginator: true,
      lazy: true,
      showCurrentPageReport: true,
      rowsPerPageOptions: [10, 50, 100],
      size: 'small',
      showGridlines: true,
      resizableColumns: true,
      columnResizeMode: 'fit',
      scrollable: true,
      scrollHeight: '500px',
      showGlobalFilter: false,
      showTooltip: true,
      globalFilterFields: ['username', 'email', 'firstName', 'lastName'],
      tableStyle: { 'min-width': '50rem' },
      rowHover: true,
      dataKey: 'id',
      currentPageReportTemplate: undefined,
    };
  }

  protected getDefaultTableConfig(options?: any): any {
    return this.getTableConfig({
      ...this.getCommonTableOptions(),
      ...options,
    });
  }

  // ----- Shared form error helpers -----
  public applyServerValidationErrors(form: FormGroup, errBody: any): void {
    if (!form || !errBody || !errBody.validationErrors) return;
    const ve = errBody.validationErrors as Record<string, any>;
    Object.keys(ve).forEach((field) => {
      const control = form.get(field);
      if (!control) return;
      const messages: string[] = [];
      const value = ve[field];
      if (Array.isArray(value)) {
        value.forEach((v) => {
          if (v && v.message) messages.push(v.message);
          else if (typeof v === 'string') messages.push(v);
        });
      } else if (value && value.message) {
        messages.push(value.message);
      } else if (typeof value === 'string') {
        messages.push(value);
      }
      const existing = control.errors || {};
      control.setErrors({ ...existing, server: messages.join('\n') });
      control.markAsTouched();
    });
  }

  public getServerError(form: FormGroup, controlName: string): string | null {
    const control = form.get(controlName);
    const err = (control?.errors || {}) as any;
    return err.server || null;
  }

  // ----- Shared API error handler -----
  protected handleApiErrorCommon(
    error: any,
    form?: FormGroup,
    notificationService?: any,
    fallbackMessage?: string,
  ): void {
    if (
      error?.response?.status === 400 &&
      error?.response?.data?.validationErrors
    ) {
      if (form) this.applyServerValidationErrors(form, error.response.data);
      return;
    }
    if (notificationService) {
      const msg =
        error?.response?.data?.message || fallbackMessage || 'Đã xảy ra lỗi';
      notificationService.error(msg);
    }
  }
}
