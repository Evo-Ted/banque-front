import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { BankApi } from '../../../core/api/bank-api.service';
import { LocaleService } from '../../../core/i18n/locale.service';
import { isOverdrawn, matchesSearch } from '../../../core/utils/account.utils';
import { sortAccounts, type AccountSortOption } from '../../../core/utils/accounts-sort.utils';
import { AccountsSearchComponent } from '../components/accounts-search/accounts-search.component'
import { AccountSortComponent } from '../components/accounts-sort/accounts-sort.component'
import { AccountSummaryComponent } from '../components/accounts-summary/accounts-summary.component';
import { AccountCardComponent } from '../components/accounts-card/accounts-card.component';
import { AmountsVisibilityService } from '../../../core/services/amounts-visibility.service';
import { AccountOperationsComponent } from '../components/accounts-operations/accounts-operations.component';
import { Account } from '../../../core/api/models';

@Component({
  selector: 'app-accounts-page',
  imports: [
    AccountsSearchComponent,
    AccountSortComponent,
    AccountSummaryComponent,
    AccountCardComponent
],
  templateUrl: './accounts-page.html',
  styleUrl: './accounts-page.css',
})

export class AccountsPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });
  readonly accounts = inject(BankApi).accounts();
  readonly locale = inject(LocaleService);
  readonly texts = computed(() => this.locale.settings().texts)
  readonly amountsHidden = inject(AmountsVisibilityService).hidden;
  readonly searchTerm = computed(() => this.queryParams().get('q') ?? '');
  readonly sortOption = computed(() => {
    const sort = this.queryParams().get('sort');
    if (sort === 'balance' || sort === 'balance-desc') {
      return 'balance-desc';
    }
    return sort === 'balance-asc' ? 'balance-asc' : 'holder';
  });
  readonly overdrawnOnly = computed(
    () => this.queryParams().get('overdrawn') === 'true',
  );
  readonly selectedAccountId = signal<number | null>(null);
  readonly displayedAccounts = computed(() => {
    if (!this.accounts.hasValue()) {
      return [];
    }

    const locale = this.locale.settings().locale;
    const filteredAccounts = this.accounts.value().items
      .filter(account =>
        (!this.overdrawnOnly() || isOverdrawn(account))
        && matchesSearch(account, this.searchTerm()),
      );
    return sortAccounts(filteredAccounts, this.sortOption(), locale);
  });

  readonly selectedAccount = computed(() =>
    this.displayedAccounts().find(
      (account) => account.id === this.selectedAccountId(),
    ) ?? null,
  );

  updateSearchTerm(searchTerm: string): void {
    this.updateQueryParams({ q: searchTerm.trim() || null });
  }

  updateSortOption(sortOption: AccountSortOption): void {
    const sort = sortOption === 'balance-desc'
      ? 'balance-desc'
      : sortOption === 'balance-asc'
        ? 'balance-asc'
        : null;
    this.updateQueryParams({ sort });
  }

  updateOverdrawnOnly(overdrawnOnly: boolean): void {
    this.updateQueryParams({ overdrawn: overdrawnOnly ? 'true' : null });
  }

  private updateQueryParams(queryParams: Record<string, string | null>): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
