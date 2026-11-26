import { Component, computed, inject, input, numberAttribute, signal } from "@angular/core";
import { BankApi } from "../../../core/api/bank-api.service";
import { LocaleService } from "../../../core/i18n/locale.service";
import { AccountOperationsComponent } from "../components/accounts-operations/accounts-operations.component";

@Component ({
    selector: 'app-accounts-id',
    imports: [AccountOperationsComponent],
    templateUrl: './accounts-id-page.html',
    styleUrl: './accounts-id-page.css',
})

export class AccountPageIdComponent {
    readonly locale = inject(LocaleService);
    readonly accountId = input.required({ transform: numberAttribute});
    readonly account = inject(BankApi).account(this.accountId);
}