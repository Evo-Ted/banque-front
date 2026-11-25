import { httpResource } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Account, AccountPage, OperationPage } from "./models";

export const apiBaseUrl = "/api"; // relayé vers l'API par le proxy

@Injectable({ providedIn: "root" })
export class BankApi {
    // Liste de tout les comptes bancaires
    accounts() {
        return httpResource<AccountPage>(() => ({
            url: `${apiBaseUrl}/accounts`,
            params: { page: 1, pageSize: 100 },
        }));
    }

    // List d'un compte bancaire
    account(accountId: () => string) {
        return httpResource<Account>(() => ({
            url: `${apiBaseUrl}/accounts/${accountId()}`,
        }));
    }

    // Liste des opérations d'un compte bancaire
    operations(accountId: () => number) {
        return httpResource<OperationPage>(() => ({
            url: `${apiBaseUrl}/accounts/${accountId()}/operations`,
        }));
    }
}