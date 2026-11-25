import { Component, computed, inject, signal } from '@angular/core';
import { BankApi } from '../../../core/api/bank-api.service';
import { LocaleService } from '../../../core/i18n/locale.service';
import { matchesSearch } from '../../../core/utils/account.utils';
import { sortAccounts, type AccountSortOption } from '../../../core/utils/accounts-sort.utils';
import { AccountsSearchComponent } from '../components/accounts-search/accounts-search.component'
import { AccountSortComponent } from '../components/accounts-sort/accounts-sort.component'
import { AccountSummaryComponent } from '../components/accounts-summary/accounts-summary.component';
import { AccountCardComponent } from '../components/accounts-card/accounts-card.component';
import { AmountsVisibilityService } from '../../../core/services/amounts-visibility.service';
import { AccountOperationsComponent } from '../components/accounts-operations/accounts-operations-component';
import { Account } from '../../../core/api/models';

@Component({
  selector: 'app-accounts-page',
  imports: [
    AccountsSearchComponent,
    AccountSortComponent,
    AccountSummaryComponent,
    AccountCardComponent,
    AccountOperationsComponent
],
  templateUrl: './accounts-page.html',
  styleUrl: './accounts-page.css',
})

export class AccountsPageComponent {
  readonly accounts = inject(BankApi).accounts();
  readonly locale = inject(LocaleService);
  readonly amountsHidden = inject(AmountsVisibilityService).hidden;
  readonly searchTerm = signal('');
  readonly sortOption = signal<AccountSortOption>('holder');
  readonly selectedAccountId = signal<number | null>(null);
  readonly displayedAccounts = computed(() => {
    if (!this.accounts.hasValue()) {
      return [];
    }

    const locale = this.locale.settings().locale;
    const filteredAccounts = this.accounts.value().items
      .filter(account => matchesSearch(account, this.searchTerm()));
    return sortAccounts(filteredAccounts, this.sortOption(), locale);
  });

  readonly selectedAccount = computed(() =>
    this.displayedAccounts().find(
      (account) => account.id === this.selectedAccountId(),
    ) ?? null,
  );

  toggleAccountOperations(account: Account): void {
    this.selectedAccountId.update((selectedId) =>
      selectedId === account.id ? null : account.id,
    );
  }
}
