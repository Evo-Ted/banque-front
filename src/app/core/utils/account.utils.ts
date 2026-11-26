import { Account, Operation } from '../api/models';

// Fonctions pures : elles ne lisent que leurs paramètres et ne modifient rien.

export type AccountSort = 'name' | 'balance';

export function getAccountHolderName(account: Account): string {
  return `${account.customerFirstName} ${account.customerLastName}`;
}

// "fr55 3000 1007..." ou "FR5530001007..." donnent "FR55 3000 1007 9400 0000 0001 011".
export function formatIban(iban: string): string {
  const normalizedIban = iban.replace(/\s+/g, '').toUpperCase();
  return normalizedIban.match(/.{1,4}/g)?.join(' ') ?? '';
}

export function isOverdrawn(account: Pick<Account, 'balance'>): boolean {
  return account.balance < 0;
}

export function totalBalance(accounts: Account[]): number {
  return accounts.reduce((sum, account) => sum + account.balance, 0);
}

// Ce que le compte peut encore dépenser, découvert compris.
export function availableBalance(account: Account): number {
  return account.balance + account.overdraftLimit;
}

// Recherche sur le nom du titulaire ou sur l'IBAN, sans tenir compte des majuscules ni des espaces.
export function matchesSearch(account: Account, term: string): boolean {
  const search = term.trim().toLowerCase();
  if (search === '') {
    return true;
  }
  const name = getAccountHolderName(account).toLowerCase();
  const iban = account.iban.toLowerCase();
  return name.includes(search) || iban.includes(search.replace(/\s+/g, ''));
}

// Une copie triée : le tableau reçu n'est jamais modifié.
export function sortAccounts(accounts: Account[], p0: string, locale: string, sort: AccountSort): Account[] {
  const copy = [...accounts];
  if (sort === 'balance') {
    return copy.sort((a, b) => b.balance - a.balance);
  }
  // Par nom de famille, puis par prénom, comme l'annuaire de la banque.
  const key = (account: Account) => `${account.customerLastName} ${account.customerFirstName}`;
  return copy.sort((a, b) => key(a).localeCompare(key(b), 'fr'));
}

// Un dépôt et un virement reçu créditent le compte, les deux autres le débitent.
export function signedAmount(operation: Operation): number {
  const credit = operation.kind === 'Deposit' || operation.kind === 'TransferIn';
  return credit ? operation.amount : -operation.amount;
}
