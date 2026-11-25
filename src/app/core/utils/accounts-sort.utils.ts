import type { Account } from '../api/models';

export type AccountSortOption = 'holder' | 'balance-desc' | 'balance-asc';

export function sortAccounts(
  accounts: readonly Account[],
  sortOption: AccountSortOption,
  locale: string,
): Account[] {
  const sortedAccounts = [...accounts];

  if (sortOption === 'balance-desc') {
    return sortedAccounts.sort((left, right) => right.balance - left.balance);
  }

  if (sortOption === 'balance-asc') {
    return sortedAccounts.sort((left, right) => left.balance - right.balance);
  }

  const collator = new Intl.Collator(locale, { sensitivity: 'base' });
  return sortedAccounts.sort((left, right) => {
    const byLastName = collator.compare(
      left.customerLastName,
      right.customerLastName,
    );

    return byLastName
      || collator.compare(left.customerFirstName, right.customerFirstName);
  });
}
