import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppLanguage, LocaleService } from './core/i18n/locale.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly locale = inject(LocaleService);
  readonly languageMenuOpen = signal(false);

  toggleLanguageMenu(): void {
    this.languageMenuOpen.update((isOpen) => !isOpen);
  }

  setLanguage(language: AppLanguage): void {
    this.locale.setLanguage(language);
    this.languageMenuOpen.set(false);
  }
}
