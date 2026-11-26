import { Component, computed, inject, signal } from '@angular/core';
import { BankApi } from '../../../core/api/bank-api.service';
import { LocaleService } from '../../../core/i18n/locale.service';
import { CustomersCardComponent } from '../components/customers-card/customers-card.component'
import { CustomersSearchComponent } from '../components/customers-search/customers-search.component';
import { AccountsSearchComponent } from '../../accounts/components/accounts-search/accounts-search.component';

@Component({
  selector: 'app-customers-page',
  imports: [CustomersCardComponent, CustomersSearchComponent],
  templateUrl: './customers-page.html',
  styleUrl: './customers-page.css',
})

export class CustomersPageComponent {
  readonly customers = inject(BankApi).customers();
  readonly locale = inject(LocaleService);
  readonly texts = computed(() => this.locale.settings().texts);
  readonly searchTerm = signal('');
  readonly displayedCustomers = computed(() => {
    if (!this.customers.hasValue()) {
      return [];
    }

    const locale = this.locale.settings().locale;
    const query = this.searchTerm().trim().toLocaleLowerCase(locale);
    if (!query) {
      return this.customers.value();
    }

    return this.customers.value().filter((customer) =>
      `${customer.firstName} ${customer.lastName} ${customer.email}`
        .toLocaleLowerCase(locale)
        .includes(query),
    );
  });

  updateSearchTerm(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
    }
  }
}