import { Component, inject, output, signal } from "@angular/core";
import { LocaleService } from "../../../../core/i18n/locale.service";
import { AccountSortOption } from '../../../../core/utils/accounts-sort.utils';

@Component({
  selector: 'app-accounts-sort',
  templateUrl: './accounts-sort.component.html',
  styleUrl: './accounts-sort.component.css',
})

export class AccountSortComponent {
  readonly locale = inject(LocaleService);
  readonly sortOption = signal<AccountSortOption>('holder');
  readonly sortChange = output<AccountSortOption>();

  updateSortOption(event: Event): void {
    const target = event.target;
    if (
      target instanceof HTMLSelectElement
      && (target.value === 'holder' || target.value === 'balance-desc' || target.value === 'balance-asc')
    ) {
        this.sortOption.set(target.value);
        this.sortChange.emit(target.value);
    }
  }
}