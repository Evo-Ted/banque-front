import { describe, expect, it } from 'vitest';
import type { Account } from '../api/models';
import { sortAccounts } from './accounts-sort.utils';

const accounts: readonly Account[] = Object.freeze([
  {
    id: 1,
    customerId: 1,
    customerFirstName: 'Zoé',
    customerLastName: 'Martin',
    iban: 'FR0001',
    balance: 1550,
    overdraftLimit: 0,
  },
  {
    id: 2,
    customerId: 2,
    customerFirstName: 'Bob',
    customerLastName: 'Durand',
    iban: 'FR0002',
    balance: 2000,
    overdraftLimit: 0,
  },
  {
    id: 3,
    customerId: 3,
    customerFirstName: 'Alice',
    customerLastName: 'Martin',
    iban: 'FR0003',
    balance: 100,
    overdraftLimit: 0,
  },
]);

describe('sortAccounts', () => {
  it('sorts account holders by last name and then first name without mutating the source', () => {
    expect(sortAccounts(accounts, 'holder', 'fr-FR').map(({ id }) => id))
      .toEqual([2, 3, 1]);
    expect(accounts.map(({ id }) => id)).toEqual([1, 2, 3]);
  });

  it('sorts balances from highest to lowest', () => {
    expect(sortAccounts(accounts, 'balance-desc', 'fr-FR').map(({ id }) => id))
      .toEqual([2, 1, 3]);
  });

  it('sorts balances from lowest to highest', () => {
    expect(sortAccounts(accounts, 'balance-asc', 'fr-FR').map(({ id }) => id))
      .toEqual([3, 1, 2]);
  });
});
