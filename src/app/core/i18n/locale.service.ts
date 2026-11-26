// Fichier utilisé pour la traduction de l'application. 
// Il contient les textes traduits pour chaque langue supportée, 
// ainsi que les paramètres de formatage des nombres et des devises.


import { DOCUMENT, registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import localeJa from '@angular/common/locales/ja';
import { computed, inject, Injectable, signal } from '@angular/core';

registerLocaleData(localeFr, 'fr-FR');
registerLocaleData(localeJa, 'ja-JP');

export type AppLanguage = 'fr' | 'en' | 'ja';

type CurrencyDigitsInfo = '1.2-2' | '1.0-0';

interface LocaleTexts {
  brand: string;
  advisorSpace: string;
  mainNavigation: string;
  dashboardNav: string;
  accountsNav: string;
  customersNav: string;
  accountsTitle: string;
  customersTitle: string;
  loading: string;
  search: string;
  serverUnavailable: string;
  noAccounts: string;
  noCustomers: string;
  customerNameOrEmail: string;
  allCustomers: string;
  noMatchingCustomers: string;
  customerEmail: string;
  customerBirthDate: string;
  overdrawn: string;
  chooseLanguage: string;
  exchangeRateNote: string;
  accountHolderOrIban: string;
  allBankAccounts: string;
  bankCounter: string;
  sortBy: string;
  overdrawnOnly: string;
  noOverdrawnAccounts: string;
  accountHolder: string;
  balanceDescending: string;
  balanceAscending: string;
  hideAmounts: string;
  showAmounts: string;
  amountHidden: string;
  displayedAccountCount: string;
  totalDisplayedBalance: string;
  noMatchingAccounts: string;
  accountBalance: string;
  recentOperations: string;
  noOperations: string;
  overdraftLimit: string;
  availableBalance: string;
  deposit: string;
  withdrawal: string;
  transferReceived: string;
  transferSent: string;
  closeOperations: string;
  pageNotFound: string;
  backHome: string;
}

interface LocaleSettings {
  languageName: string;
  locale: string;
  currencyCode: string;
  currencyDigits: CurrencyDigitsInfo;
  exchangeRateFromEur: number;
  texts: LocaleTexts;
}

const localeSettings: Record<AppLanguage, LocaleSettings> = {
  fr: {
    languageName: 'Français',
    locale: 'fr-FR',
    currencyCode: 'EUR',
    currencyDigits: '1.2-2',
    exchangeRateFromEur: 1,
    texts: {
      brand: 'Banc',
      advisorSpace: 'Espace Conseiller',
      mainNavigation: 'Menu principal',
      dashboardNav: 'Tableau de bord',
      accountsNav: 'Comptes',
      customersNav: 'Clients',
      accountsTitle: 'Comptes bancaires',
      customersTitle: 'Clients',
      loading: 'Chargement…',
      search: 'Rechercher',
      serverUnavailable: 'Le serveur de la banque ne répond pas.',
      noAccounts: 'Aucun compte bancaire.',
      noCustomers: 'Aucun client.',
      customerNameOrEmail: 'Nom ou adresse e-mail',
      allCustomers: 'Tous les clients de la banque',
      noMatchingCustomers: 'Aucun client ne correspond à « {query} ».',
      customerEmail: 'Adresse e-mail',
      customerBirthDate: 'Date de naissance',
      overdrawn: 'À découvert',
      chooseLanguage: 'Choisir la langue',
      exchangeRateNote: 'Taux indicatifs BCE au 20/11/2026.',
      accountHolderOrIban: 'Titulaire ou IBAN',
      allBankAccounts: 'Tous les comptes de la banque',
      bankCounter: 'Guichet',
      sortBy: 'Trier par',
      overdrawnOnly: 'Afficher uniquement les comptes à découvert',
      noOverdrawnAccounts: 'Aucun compte à découvert.',
      accountHolder: 'Titulaire',
      balanceDescending: 'Solde décroissant',
      balanceAscending: 'Solde croissant',
      hideAmounts: 'Masquer les montants',
      showAmounts: 'Afficher les montants',
      amountHidden: 'Montant masqué',
      displayedAccountCount: 'Comptes affichés',
      totalDisplayedBalance: 'Total des soldes affichés',
      noMatchingAccounts: 'Aucun compte ne correspond à « {query} ».',
      accountBalance: 'Solde',
      recentOperations: 'Dernières opérations',
      noOperations: 'Aucune opération pour ce compte.',
      overdraftLimit: 'Découvert autorisé',
      availableBalance: 'Disponible',
      deposit: 'Dépôt',
      withdrawal: 'Retrait',
      transferReceived: 'Virement reçu',
      transferSent: 'Virement envoyé',
      closeOperations: 'Fermer les opérations',
      pageNotFound: 'Page introuvable',
      backHome: 'Retour à l’accueil',
    },
  },
  en: {
    languageName: 'English',
    locale: 'en-US',
    currencyCode: 'USD',
    currencyDigits: '1.2-2',
    exchangeRateFromEur: 1.099,
    texts: {
      brand: 'Bank',
      advisorSpace: 'Advisor Space',
      mainNavigation: 'Main navigation',
      dashboardNav: 'Dashboard',
      accountsNav: 'Accounts',
      customersNav: 'Customers',
      accountsTitle: 'Bank accounts',
      customersTitle: 'Customers',
      loading: 'Loading…',
      search: 'Search',
      serverUnavailable: 'The bank server is not responding.',
      noAccounts: 'No bank accounts.',
      noCustomers: 'No customers.',
      customerNameOrEmail: 'Name or email address',
      allCustomers: 'All the bank\'s customers',
      noMatchingCustomers: 'No customers match “{query}”.',
      customerEmail: 'Email address',
      customerBirthDate: 'Date of birth',
      overdrawn: 'Overdrawn',
      chooseLanguage: 'Choose a language',
      exchangeRateNote: 'Indicative ECB rates as of Nov 20, 2026.',
      accountHolderOrIban: 'Account holder or IBAN',
      allBankAccounts: 'All the bank\'s accounts',
      bankCounter: 'Bank counter',
      sortBy: 'Sort by',
      overdrawnOnly: 'Show overdrawn accounts only',
      noOverdrawnAccounts: 'No overdrawn accounts.',
      accountHolder: 'Account holder',
      balanceDescending: 'Balance descending',
      balanceAscending: 'Balance ascending',
      hideAmounts: 'Hide amounts',
      showAmounts: 'Show amounts',
      amountHidden: 'Amount hidden',
      displayedAccountCount: 'Accounts displayed',
      totalDisplayedBalance: 'Total displayed balance',
      noMatchingAccounts: 'No accounts match “{query}”.',
      accountBalance: 'Balance',
      recentOperations: 'Recent transactions',
      noOperations: 'No transactions for this account.',
      overdraftLimit: 'Overdraft limit',
      availableBalance: 'Available',
      deposit: 'Deposit',
      withdrawal: 'Withdrawal',
      transferReceived: 'Incoming transfer',
      transferSent: 'Outgoing transfer',
      closeOperations: 'Close transactions',
      pageNotFound: 'Page not found',
      backHome: 'Back to home',
    },
  },
  ja: {
    languageName: '日本語',
    locale: 'ja-JP',
    currencyCode: 'JPY',
    currencyDigits: '1.0-0',
    exchangeRateFromEur: 174.35,
    texts: {
      brand: '銀行',
      advisorSpace: 'アドバイザー用スペース',
      mainNavigation: 'メインメニュー',
      dashboardNav: 'ダッシュボード',
      accountsNav: '口座',
      customersNav: '顧客',
      accountsTitle: '銀行口座',
      customersTitle: '顧客',
      loading: '読み込み中…',
      search: '検索',
      serverUnavailable: '銀行サーバーに接続できません。',
      noAccounts: '口座がありません。',
      noCustomers: '顧客がいません。',
      customerNameOrEmail: '名前またはメールアドレス',
      allCustomers: '銀行のすべての顧客',
      noMatchingCustomers: '「{query}」に一致する顧客はいません。',
      customerEmail: 'メールアドレス',
      customerBirthDate: '生年月日',
      overdrawn: '当座貸越',
      chooseLanguage: '言語を選択',
      exchangeRateNote: '2026年11月20日時点のECB参考レート。',
      accountHolderOrIban: '口座名義人またはIBAN',
      allBankAccounts: '銀行のすべての口座',
      bankCounter: '窓口',
      sortBy: '並べ替え',
      overdrawnOnly: '当座貸越口座のみを表示',
      noOverdrawnAccounts: '当座貸越口座はありません。',
      accountHolder: '口座名義人',
      balanceDescending: '残高の降順',
      balanceAscending: '上昇の均衡',
      hideAmounts: '金額を隠す',
      showAmounts: '金額を表示',
      amountHidden: '金額は非表示',
      displayedAccountCount: '表示口座数',
      totalDisplayedBalance: '表示口座の合計残高',
      noMatchingAccounts: '「{query}」に一致する口座はありません。',
      accountBalance: '残高',
      recentOperations: '最近の取引',
      noOperations: 'この口座の取引はありません。',
      overdraftLimit: '当座貸越限度額',
      availableBalance: '利用可能額',
      deposit: '入金',
      withdrawal: '出金',
      transferReceived: '受取振込',
      transferSent: '送金',
      closeOperations: '取引を閉じる',
      pageNotFound: 'ページが見つかりません',
      backHome: 'ホームに戻る',
    },
  },
};

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly document = inject(DOCUMENT);
  readonly language = signal<AppLanguage>('fr');
  readonly settings = computed(() => localeSettings[this.language()]);

  constructor() {
    this.document.documentElement.lang = this.settings().locale;
  }

  setLanguage(language: AppLanguage): void {
    this.language.set(language);
    this.document.documentElement.lang = this.settings().locale;
  }
}
