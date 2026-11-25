import { Component, inject, input } from "@angular/core";
import { convertFromEuro } from "../../currency/currency.utils";
import { LocaleService } from "../../../core/i18n/locale.service";
import { CurrencyPipe } from "@angular/common";

@Component ({
    selector: 'app-amounts-hidden',
    imports: [CurrencyPipe],
    templateUrl: './amountsHidden-component.html',
    styleUrl: './amountsHidden-component.css',
})

export class AmountsHidden {
    readonly convertFromEuro = convertFromEuro;
    readonly locale = inject(LocaleService);
    readonly amount = input.required<number>();
    readonly isHidden = input(false);
}
