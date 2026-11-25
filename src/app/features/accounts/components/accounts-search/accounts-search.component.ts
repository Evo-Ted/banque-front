import { Component, inject, output, signal } from "@angular/core";
import { LocaleService } from '../../../../core/i18n/locale.service';

@Component({
  selector: 'app-accounts-search',
  templateUrl: './accounts-search.component.html',
  styleUrl: './accounts-search.component.css',
})

export class AccountsSearchComponent {
  readonly locale = inject(LocaleService);
  readonly searchTerm = signal('');
  readonly searchChange = output<string>();

  updateSearchTerm(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
      this.searchChange.emit(event.target.value);
    }
  }
}