/// <reference types="jasmine" />

import {
  availableBalance,
  formatIban,
  getAccountHolderName,
  matchesSearch,
  signedAmount,
  sortAccounts,
  totalBalance,
} from './account.utils';
import { Account, Operation } from '../api/models';

const account = (
  id: number,
  firstName: string,
  lastName: string,
  balance: number,
  overdraftLimit = 0,
): Account => ({
  id,
  customerId: id,
  customerFirstName: firstName,
  customerLastName: lastName,
  iban: `FR550000000000000000000000${id}`,
  balance,
  overdraftLimit,
});

const alice = account(1, 'Alice', 'Martin', 1500, 300);
const bob = account(2, 'Bob', 'Durand', -50);

describe('formatIban', () => {
  it('groupe un IBAN par quatre caractères', () => {
    expect(formatIban('FR5530001007940000000001011')).toBe('FR55 3000 1007 9400 0000 0001 011');
  });

  it('tolère les espaces en trop et les minuscules', () => {
    expect(formatIban('  fr55 30001007   9400000000 01011 ')).toBe(
      'FR55 3000 1007 9400 0000 0001 011',
    );
  });
});

describe('calculs sur les comptes', () => {
  it('additionne les soldes, négatifs compris', () => {
    expect(totalBalance([alice, bob])).toBe(1450);
    expect(totalBalance([])).toBe(0);
  });

  it('ajoute le découvert autorisé au solde disponible', () => {
    expect(availableBalance(alice)).toBe(1800);
  });

  it('affiche le titulaire prénom puis nom', () => {
    expect(getAccountHolderName(bob)).toBe('Bob Durand');
  });
});

describe('recherche et tri', () => {
  it('trouve un compte par le nom ou par une partie de l IBAN, sans tenir compte des majuscules', () => {
    expect(matchesSearch(alice, 'MART')).toBe(true);
    expect(matchesSearch(alice, 'fr55 0000')).toBe(true);
    expect(matchesSearch(alice, 'durand')).toBe(false);
    expect(matchesSearch(alice, '   ')).toBe(true);
  });

  it('trie par titulaire ou par solde décroissant, sans modifier la liste reçue', () => {
    const list = [alice, bob];
    expect(sortAccounts(list, 'name').map((a) => a.id)).toEqual([2, 1]);
    expect(sortAccounts(list, 'balance').map((a) => a.id)).toEqual([1, 2]);
    expect(list.map((a) => a.id)).toEqual([1, 2]);
  });
});

describe('signedAmount', () => {
  const operation = (kind: Operation['kind']): Operation => ({
    id: 1,
    kind,
    amount: 20,
    balanceAfter: 0,
    counterpartAccountId: null,
    createdAt: '2026-11-12T10:00:00Z',
  });

  it('crédite les dépôts et les virements reçus, débite le reste', () => {
    expect(signedAmount(operation('Deposit'))).toBe(20);
    expect(signedAmount(operation('TransferIn'))).toBe(20);
    expect(signedAmount(operation('Withdrawal'))).toBe(-20);
    expect(signedAmount(operation('TransferOut'))).toBe(-20);
  });
});
