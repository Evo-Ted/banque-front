import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { convertFromEuro } from '../../../../shared/currency/currency.utils';
import {
  formatIban,
  getAccountHolderName,
  isOverdrawn,
} from '../../../../core/utils/account.utils';
import { LocaleService } from '../../../../core/i18n/locale.service';
import { Account } from '../../../../core/api/models';

@Component({
    selector: 'app-accounts-card',
    imports: [CurrencyPipe],
    templateUrl: './accounts-card.component.html',
    styleUrl: './accounts-card.component.css',
})

export class AccountCardComponent {
    readonly locale = inject(LocaleService);
    readonly account = input.required<Account>();
    readonly amountsHidden = input(false);
    readonly convertFromEuro = convertFromEuro;
    readonly isOverdrawn = isOverdrawn;
    readonly formatIban = formatIban;
    readonly getAccountHolderName = getAccountHolderName;
}