import { Component, computed, inject, input, numberAttribute, signal } from "@angular/core";
import { BankApi } from "../../../core/api/bank-api.service";
import { LocaleService } from "../../../core/i18n/locale.service";

@Component ({
    selector: 'app-accounts-id',
    imports: [],
    templateUrl: './customers-id-page.html',
    styleUrl: './customers-id-page.css',
})

export class AccountPageIdComponent {
    readonly locale = inject(LocaleService);
    readonly customerId = input.required({ transform: numberAttribute});
    readonly customer = inject(BankApi).customer(this.customerId);
}