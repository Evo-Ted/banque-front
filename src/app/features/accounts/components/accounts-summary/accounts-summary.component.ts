import { Component, computed, inject, input } from "@angular/core";
import { LocaleService } from "../../../../core/i18n/locale.service";
import { Account } from '../../../../core/api/models'
import { totalBalance } from "../../../../core/utils/account.utils";
import { AmountsHidden } from '../../../../shared/component/amountsHidden/amountsHidden-component';

@Component({
  selector: 'app-accounts-summary',
  imports: [AmountsHidden],
  templateUrl: './accounts-summary.component.html',
  styleUrl: './accounts-summary.component.css',
})

export class AccountSummaryComponent {
    readonly locale = inject(LocaleService);
    readonly texts = computed(() => this.locale.settings().texts);
    readonly accounts = input<readonly Account[]>([]);
    readonly amountsHidden = input(false);
    
    readonly displayedAccountCount = computed(() =>
        this.accounts().length,
    );
    readonly displayedTotal = computed(() =>
        totalBalance([...this.accounts()]),
    );
}