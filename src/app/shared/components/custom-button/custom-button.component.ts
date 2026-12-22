import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ButtonSeverity } from 'primeng/button';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-button',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './custom-button.component.html',
  styleUrls: ['./custom-button.component.scss'],
})
export class CustomButtonComponent {
  @Input() label: string = '';
  @Input() icon = '';
  @Input() severity: ButtonSeverity | undefined = 'primary';
  @Input() size: 'small' | 'large' | undefined = undefined;
  @Input() text: boolean = false;
  @Input() outlined: boolean = false;
  @Input() rounded: boolean = false;
  @Input() raised: boolean = false;
  @Input() loading: boolean = false;
  @Input() disabled: boolean = false;
  @Input() tooltip?: string;
  @Input() tooltipPosition: 'top' | 'bottom' | 'left' | 'right' = 'top';
  @Input() styleClass?: string;

  // ---- Bổ sung cho UI Kit (mặc định giữ nguyên hành vi cũ) ----
  /** Kiểu nút dạng liên kết (p-button-link). */
  @Input() link: boolean = false;
  /** Vị trí icon so với label. */
  @Input() iconPos: 'left' | 'right' | 'top' | 'bottom' = 'left';
  /** Nút chiếm hết chiều ngang. */
  @Input() fluid: boolean | undefined = undefined;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() ariaLabel?: string;

  @Output() clicked = new EventEmitter<MouseEvent>();
  @Output() mouseup = new EventEmitter<MouseEvent>();
  @Output() mousedown = new EventEmitter<MouseEvent>();
  @Output() mouseenter = new EventEmitter<MouseEvent>();
  @Output() mouseleave = new EventEmitter<MouseEvent>();

  onClick(event: MouseEvent) {
    if (this.disabled || this.loading) return;
    this.clicked.emit(event);
  }
}
