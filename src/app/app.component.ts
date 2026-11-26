import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { AppLanguage, LocaleService } from './core/i18n/locale.service';
import { AmountsVisibilityService } from './core/services/amounts-visibility.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly locale = inject(LocaleService);
  readonly texts = computed(() => this.locale.settings().texts);
  private readonly amountsVisibility = inject(AmountsVisibilityService);
  readonly amountsHidden = this.amountsVisibility.hidden;
  readonly languageMenuOpen = signal(false);

  toggleAmountsVisibility(): void {
    this.amountsVisibility.toggle();
  }

  toggleLanguageMenu(): void {
    this.languageMenuOpen.update((isOpen) => !isOpen);
  }

  setLanguage(language: AppLanguage): void {
    this.locale.setLanguage(language);
    this.languageMenuOpen.set(false);
  }
}
