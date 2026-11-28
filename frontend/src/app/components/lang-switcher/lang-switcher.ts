import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-lang-switcher',
  templateUrl: './lang-switcher.html',
  styleUrl: './lang-switcher.scss',
})
export class LangSwitcher {
  private transloco = inject(TranslocoService);

  readonly langs = [
    { code: 'es', label: 'es', name: 'Español' },
    { code: 'en', label: 'en', name: 'English' },
    { code: 'gal', label: 'gal', name: 'Galego' },
  ];

  readonly active = toSignal(this.transloco.langChanges$, {
    initialValue: this.transloco.getActiveLang(),
  });

  set(code: string) {
    this.transloco.setActiveLang(code);
    document.documentElement.lang = code;
    try {
      localStorage.setItem('lang', code);
    } catch {}
  }
}