import { Component, computed, inject, input, output } from "@angular/core";
import { LocaleService } from "../../../../core/i18n/locale.service";
import { AccountSortOption } from '../../../../core/utils/accounts-sort.utils';

@Component({
  selector: 'app-accounts-sort',
  templateUrl: './accounts-sort.component.html',
  styleUrl: './accounts-sort.component.css',
})

export class AccountSortComponent {
  readonly locale = inject(LocaleService);
  readonly texts = computed(() => this.locale.settings().texts);
  readonly sortOption = input<AccountSortOption>('holder');
  readonly overdrawnOnly = input(false);
  readonly sortChange = output<AccountSortOption>();
  readonly overdrawnOnlyChange = output<boolean>();

  updateSortOption(event: Event): void {
    const target = event.target;
    if (
      target instanceof HTMLSelectElement
      && (target.value === 'holder' || target.value === 'balance-desc' || target.value === 'balance-asc')
    ) {
        this.sortChange.emit(target.value);
    }
  }

  updateOverdrawnOnly(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.overdrawnOnlyChange.emit(target.checked);
    }
  }
}