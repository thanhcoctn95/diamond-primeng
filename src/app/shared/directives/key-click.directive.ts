import { Directive, ElementRef, HostListener, inject } from '@angular/core';

/**
 * Cho phần tử không phải button (div/i…) bấm được bằng bàn phím mà không đổi giao diện:
 * role="button", tabindex="0", Enter/Space → click().
 */
@Directive({
  selector: '[appKeyClick]',
  standalone: true,
  host: { role: 'button', tabindex: '0' },
})
export class KeyClickDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  @HostListener('keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (e.target !== this.el.nativeElement) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.el.nativeElement.click();
    }
  }
}
