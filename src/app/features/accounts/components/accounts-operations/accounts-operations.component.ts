import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { BankApi } from '../../../../core/api/bank-api.service';
import { Account, Operation, OperationKind } from '../../../../core/api/models';
import { LocaleService } from '../../../../core/i18n/locale.service';
import { AmountsVisibilityService } from '../../../../core/services/amounts-visibility.service';
import { availableBalance, signedAmount, getAccountHolderName, isOverdrawn } from '../../../../core/utils/account.utils';
import { AmountsHidden } from '../../../../shared/component/amountsHidden/amountsHidden-component';
import { IbanPipe } from '../../../../shared/pipes/format-iban.pipe';

@Component ({
    selector: 'app-accounts-operations',
    imports: [DatePipe, AmountsHidden, IbanPipe],
    templateUrl: './accounts-operations.component.html',
    styleUrl: './accounts-operations.component.css',
})

export class AccountOperationsComponent {
    readonly locale = inject(LocaleService);
    readonly texts = computed(() => this.locale.settings().texts);
    readonly amountsHidden = inject(AmountsVisibilityService).hidden;
    readonly account = input.required<Account>();
    readonly closeOperations = output<void>();
    readonly api = inject(BankApi);
    readonly operations = this.api.operations(() => this.account().id);
    readonly isOverdrawn = isOverdrawn;
    readonly availableBalance = availableBalance;
    readonly getAccountHolderName = getAccountHolderName;
    readonly signedAmount = signedAmount;
    readonly isCredit = (operation: Operation): boolean => signedAmount(operation) > 0;

    readonly displayedOperations = computed(() => {
        if (!this.operations.hasValue()) {
            return [];
        }

        return this.operations.value().items;
    });

    operationLabel(kind: OperationKind): string {
        const texts = this.texts();

        switch (kind) {
            case 'Deposit':
                return texts.deposit;
            case 'Withdrawal':
                return texts.withdrawal;
            case 'TransferIn':
                return texts.transferReceived;
            case 'TransferOut':
                return texts.transferSent;
        }
    }
}