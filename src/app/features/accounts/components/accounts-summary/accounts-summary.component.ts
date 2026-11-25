import { Component, computed, inject, output, signal, input } from "@angular/core";
import { LocaleService } from "../../../../core/i18n/locale.service";
import { CurrencyPipe } from '@angular/common';
import { Account } from '../../../../core/api/models'
import { convertFromEuro } from "../../../../shared/currency/currency.utils";
import { totalBalance } from "../../../../core/utils/account.utils";

@Component({
  selector: 'app-accounts-summary',
  imports: [CurrencyPipe],
  templateUrl: './accounts-summary.component.html',
  styleUrl: './accounts-summary.component.css',
})

export class AccountSummaryComponent {
    readonly locale = inject(LocaleService)
    readonly accounts = input<readonly Account[]>([]);
    readonly convertFromEuro = convertFromEuro;
    readonly amountsHidden = input(false);
    
    readonly displayedAccountCount = computed(() =>
        this.accounts().length,
    );
    readonly displayedTotal = computed(() =>
        totalBalance([...this.accounts()]),
    );
}