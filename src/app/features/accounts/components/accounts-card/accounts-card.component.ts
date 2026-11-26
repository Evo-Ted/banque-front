import { Component, computed, inject, input, output } from '@angular/core';
import { getAccountHolderName, isOverdrawn } from '../../../../core/utils/account.utils';
import { LocaleService } from '../../../../core/i18n/locale.service';
import { Account } from '../../../../core/api/models';
import { AmountsHidden } from '../../../../shared/component/amountsHidden/amountsHidden-component';
import { AmountsVisibilityService } from '../../../../core/services/amounts-visibility.service';
import { IbanPipe } from '../../../../shared/pipes/format-iban.pipe';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-accounts-card',
    imports: [AmountsHidden, IbanPipe, RouterLink],
    templateUrl: './accounts-card.component.html',
    styleUrl: './accounts-card.component.css',
})

export class AccountCardComponent {
    readonly locale = inject(LocaleService);
    readonly texts = computed(() => this.locale.settings().texts);
    readonly account = input.required<Account>();
    readonly isSelected = input(false);
    readonly accountSelected = output<Account>();
    readonly amountsHidden = inject(AmountsVisibilityService).hidden;
    readonly isOverdrawn = isOverdrawn;
    readonly getAccountHolderName = getAccountHolderName;

    selectAccount(): void {
        this.accountSelected.emit(this.account());
    }

    onCardKeydown(event: KeyboardEvent): void {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.selectAccount();
        }
    }
}