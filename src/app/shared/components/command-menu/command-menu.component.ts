import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  computed,
  signal,
  viewChild, ChangeDetectionStrategy } from '@angular/core';
import { MenuItem } from 'primeng/api';

let cmdSeq = 0;

interface CommandRow {
  kind: 'group' | 'item';
  label: string;
  item?: MenuItem;
  /** chỉ số item trong danh sách điều hướng (không tính nhãn nhóm) */
  index?: number;
  id: string;
}

/**
 * Command Menu - ô tìm lệnh kiểu ⌘K (theo Diamond / PrimeNG 22 CommandMenu).
 *
 * Usage:
 * <app-command-menu [model]="groups" placeholder="Search for commands..." (itemSelect)="run($event)" />
 *
 * - `model`: MenuItem[]; phần tử có `items` là một nhóm (label = tiêu đề nhóm), không có `items` là lệnh lẻ.
 * - Gõ để lọc theo nhãn (không phân biệt hoa thường); nhóm rỗng tự ẩn; không có kết quả hiện thông báo.
 * - ↑ / ↓ di chuyển (aria-activedescendant trên ô nhập), Enter chọn, click chọn. Khi chọn gọi item.command và phát (itemSelect).
 * - `showFooter` (mặc định true): dòng gợi ý phím ở cuối.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-command-menu',
  standalone: true,
  host: { class: 'app-command-menu' },
  template: `
    <div class="app-command-menu-header">
      <input
        #input
        type="text"
        role="combobox"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
        class="app-command-menu-input"
        aria-expanded="true"
        aria-autocomplete="list"
        [attr.aria-controls]="listId"
        [attr.aria-activedescendant]="activeId()"
        [placeholder]="placeholder"
        [value]="query()"
        (input)="onInput($event)"
        (keydown)="onKeydown($event)"
      />
    </div>
    <div #list class="app-command-menu-list">
      @if (rows().length) {
        <ul role="listbox" class="app-command-menu-items" [id]="listId" [attr.aria-label]="placeholder">
          @for (r of rows(); track r.id) {
            @if (r.kind === 'group') {
              <li role="presentation" class="app-command-menu-group-label" [id]="r.id">{{ r.label }}</li>
            } @else {
              <li
                role="option"
                class="app-command-menu-item"
                [id]="r.id"
                [class.app-command-menu-item-focus]="r.index === focused()"
                [class.app-command-menu-item-disabled]="r.item?.disabled"
                [attr.aria-selected]="r.index === focused()"
                [attr.aria-disabled]="r.item?.disabled || null"
                [attr.data-focused]="r.index === focused()"
                (mousedown)="$event.preventDefault()"
                (click)="select(r.item!)"
              >
                <div class="app-command-menu-item-content">
                  @if (r.item?.icon) {
                    <span class="app-command-menu-item-icon" [class]="'app-command-menu-item-icon ' + r.item!.icon"></span>
                  }
                  <span class="app-command-menu-item-label">{{ r.label }}</span>
                </div>
              </li>
            }
          }
        </ul>
      } @else {
        <div class="app-command-menu-empty-message">
          No results found for <span class="text-surface-900 dark:text-surface-0">"{{ query() }}"</span>
        </div>
      }
    </div>
    @if (showFooter) {
      <div class="app-command-menu-footer">
        <ng-content select="[commandMenuFooter]">
          <div class="flex items-center justify-end gap-3 w-full">
            <span class="app-command-menu-hint">
              <kbd><i class="pi pi-arrow-up"></i></kbd><kbd><i class="pi pi-arrow-down"></i></kbd> Navigate
            </span>
            <span class="app-command-menu-hint"><kbd>↵</kbd> Select</span>
          </div>
        </ng-content>
      </div>
    }
  `,
  styles: `
    :host {
      position: relative;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      height: 28.625rem;
      background: var(--p-content-background);
      border: 1px solid var(--p-content-border-color);
      border-radius: var(--p-content-border-radius, 6px);
      color: var(--p-text-color);
    }
    .app-command-menu-header {
      padding: 0.375rem 1.25rem;
      border-bottom: 1px solid var(--p-content-border-color);
    }
    .app-command-menu-input {
      width: 100%;
      outline: none;
      background: transparent;
      border: 0;
      padding: 0.375rem 0;
      font-size: 1.125rem;
      font-weight: normal;
      font-family: inherit;
      color: var(--p-text-color);
      appearance: none;
    }
    .app-command-menu-input::placeholder { color: var(--p-text-muted-color); }
    .app-command-menu-list {
      position: relative;
      flex: 1 1 0%;
      display: flex;
      flex-direction: column;
      overflow: hidden auto;
      scroll-padding-block: 0.5rem;
      padding: 0.375rem;
    }
    .app-command-menu-items {
      list-style: none;
      margin: 0;
      padding: 0.25rem;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .app-command-menu-group-label {
      padding: 0.5rem 0.75rem;
      color: var(--p-text-muted-color);
      font-weight: 600;
    }
    .app-command-menu-item { cursor: pointer; border-radius: 4px; }
    .app-command-menu-item-content {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.75rem;
      border-radius: 4px;
      color: var(--p-text-color);
      transition: background-color var(--p-transition-duration, .2s), color var(--p-transition-duration, .2s);
    }
    .app-command-menu-item-icon { color: var(--p-surface-400); font-size: 1rem; width: 1rem; }
    .app-command-menu-item-focus > .app-command-menu-item-content,
    .app-command-menu-item:not(.app-command-menu-item-disabled):hover > .app-command-menu-item-content {
      background: var(--p-surface-100);
      color: var(--p-surface-800);
    }
    .app-command-menu-item-focus .app-command-menu-item-icon,
    .app-command-menu-item:hover .app-command-menu-item-icon { color: var(--p-surface-500); }
    .app-command-menu-item-disabled { opacity: 0.6; cursor: default; }
    :host-context(.app-dark) .app-command-menu-item-focus > .app-command-menu-item-content,
    :host-context(.app-dark) .app-command-menu-item:not(.app-command-menu-item-disabled):hover > .app-command-menu-item-content {
      background: var(--p-surface-800);
      color: var(--p-surface-0);
    }
    :host-context(.app-dark) .app-command-menu-item-icon { color: var(--p-surface-500); }
    :host-context(.app-dark) .app-command-menu-item-focus .app-command-menu-item-icon { color: var(--p-surface-400); }
    .app-command-menu-empty-message { text-align: center; padding: 2.25rem 0; color: var(--p-text-color); }
    .app-command-menu-footer {
      display: flex;
      padding: 0.75rem 1.25rem;
      border-top: 1px solid var(--p-content-border-color);
    }
    .app-command-menu-hint { display: flex; align-items: center; gap: 0.25rem; font-size: 0.75rem; color: var(--p-surface-500); }
    .app-command-menu-hint kbd {
      width: 1.25rem; height: 1.25rem; display: inline-flex; align-items: center; justify-content: center;
      border-radius: 0.25rem; font-size: 0.75rem; font-family: inherit;
      background: var(--p-surface-100); border: 1px solid var(--p-surface-200);
    }
    .app-command-menu-hint kbd .pi { font-size: 10px; }
    :host-context(.app-dark) .app-command-menu-hint kbd { background: var(--p-surface-800); border-color: var(--p-surface-700); }
  `,
})
export class CommandMenuComponent {
  @Input() set model(v: MenuItem[] | null | undefined) {
    this._model.set(v ?? []);
  }
  @Input() placeholder = 'Search for commands...';
  @Input() showFooter = true;
  @Output() itemSelect = new EventEmitter<MenuItem>();

  readonly listId = `app-command-menu-${++cmdSeq}`;
  readonly query = signal('');
  readonly focused = signal(-1);
  private readonly _model = signal<MenuItem[]>([]);
  private readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('input');
  private readonly listEl = viewChild.required<ElementRef<HTMLElement>>('list');

  /** Danh sách hiển thị đã lọc: nhãn nhóm + lệnh */
  readonly rows = computed<CommandRow[]>(() => {
    const q = this.query().trim().toLowerCase();
    const match = (i: MenuItem) => !i.separator && i.visible !== false && (!q || (i.label ?? '').toLowerCase().includes(q));
    const rows: CommandRow[] = [];
    let idx = 0;
    this._model().forEach((g, gi) => {
      if (g.items) {
        const items = g.items.filter(match);
        if (!items.length) return;
        rows.push({ kind: 'group', label: g.label ?? '', id: `${this.listId}_${gi}` });
        items.forEach((it, ii) => rows.push({ kind: 'item', label: it.label ?? '', item: it, index: idx++, id: `${this.listId}_${gi}_${ii}` }));
      } else if (match(g)) {
        rows.push({ kind: 'item', label: g.label ?? '', item: g, index: idx++, id: `${this.listId}_${gi}` });
      }
    });
    return rows;
  });

  private readonly items = computed(() => this.rows().filter((r) => r.kind === 'item'));
  readonly activeId = computed(() => this.items()[this.focused()]?.id ?? null);

  focusInput(): void {
    this.inputEl().nativeElement.focus();
  }

  /** Xóa từ khóa + bỏ chọn (gọi khi mở lại) */
  reset(): void {
    this.query.set('');
    this.focused.set(-1);
  }

  onInput(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
    // giữ vị trí đang chọn nhưng không vượt quá số kết quả mới
    this.focused.update((f) => Math.min(f, this.items().length - 1));
  }

  onKeydown(e: KeyboardEvent): void {
    const n = this.items().length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (n) this.focused.update((f) => Math.min(n - 1, f + 1));
      this.scrollToFocused();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (this.focused() > 0) this.focused.update((f) => f - 1);
      this.scrollToFocused();
    } else if (e.key === 'Enter') {
      const it = this.items()[this.focused()]?.item;
      if (it) {
        e.preventDefault();
        this.select(it);
      }
    }
  }

  select(item: MenuItem): void {
    if (item.disabled) return;
    item.command?.({ item });
    this.itemSelect.emit(item);
  }

  private scrollToFocused(): void {
    queueMicrotask(() => {
      const id = this.activeId();
      if (!id) return;
      this.listEl().nativeElement.querySelector<HTMLElement>(`[id="${id}"]`)?.scrollIntoView({ block: 'nearest' });
    });
  }
}
