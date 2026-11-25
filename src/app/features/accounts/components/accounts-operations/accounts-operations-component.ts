import { LocaleService } from "../../../../core/i18n/locale.service";
import { convertFromEuro } from "../../../../shared/currency/currency.utils";
import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from "@angular/common";

@Component ({
    selector: 'app-accounts-operations',
    imports: [CurrencyPipe],
    templateUrl: './accounts-operations-component.html',
    styleUrl: './accounts-operations-component.css',
})

export class AccountOperationsComponent {
    readonly locale = inject(LocaleService);
    readonly convertFromEuro = convertFromEuro;
    
}