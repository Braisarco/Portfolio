import { Component, HostListener, input, output } from '@angular/core';

@Component({
  selector: 'app-slide-panel',
  standalone: true,
  templateUrl: './slide-panel.html',
  styleUrl: './slide-panel.scss',
})
export class SlidePanel {
  // Controla si el panel flotante está visible
  open = input<boolean>(false);
  title = input<string>('');
  subtitle = input<string>('');

  closed = output<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) {
      this.closed.emit();
    }
  }

  onBackdropClick(): void {
    this.closed.emit();
  }
}
