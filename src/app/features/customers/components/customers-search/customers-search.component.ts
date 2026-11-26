import { Component, computed, inject, output, signal } from '@angular/core';
import { LocaleService } from '../../../../core/i18n/locale.service';

@Component({
  selector: 'app-customers-search',
  imports: [],
  templateUrl: './customers-search.component.html',
  styleUrl: './customers-search.component.css'
})
export class CustomersSearchComponent {
  readonly locale = inject(LocaleService);
  readonly texts = computed(() => this.locale.settings().texts);
  readonly searchTerm = signal('');
  readonly searchChange = output<string>();

  updateSearchTerm(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
      this.searchChange.emit(event.target.value);
    }
  }
}
