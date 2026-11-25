// Les interfaces reprennent exactement les DTO de l'API Banking (voir contrat-api.md).

export interface Customer {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string; // "1990-04-12"
}

export interface CustomerRequest {
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
}

export interface CustomerPage {
  items: Customer[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface Account {
  id: number;
  customerId: number;
  customerFirstName: string;
  customerLastName: string;
  iban: string; // sans espaces
  balance: number; // peut être négatif, jamais sous -overdraftLimit
  overdraftLimit: number;
}

export interface AccountPage {
  items: Account[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export type OperationKind = 'Deposit' | 'Withdrawal' | 'TransferIn' | 'TransferOut';

export interface Operation {
  id: number;
  kind: OperationKind;
  amount: number; // toujours positif, le sens vient de kind
  balanceAfter: number;
  counterpartAccountId: number | null;
  createdAt: string; // ISO 8601, UTC
}

export interface OperationPage {
  items: Operation[];
  nextCursor: number | null;
}

export interface AmountRequest {
  amount: number;
}

export interface TransferRequest {
  toAccountId?: number;
  toIban?: string;
  amount: number;
}

export interface OverdraftRequest {
  limit: number;
}

export interface CreateAccountRequest {
  iban: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  birthDate: string;
}

export interface AccessTokenResponse {
  accessToken: string;
  expiresAt: string;
}

// Corps des erreurs de l'API (RFC 9457).
export interface ProblemDetails {
  type?: string;
  title: string;
  status: number;
  detail?: string;
  errors?: Record<string, string[]>;
}

export interface InterestRates {
  checking: number;
  savings: number;
}

// Tableau de bord du guichet (GET /api/stats).
export interface BankStats {
  customerCount: number;
  accountCount: number;
  overdrawnAccountCount: number;
  totalBalance: number;
}

// Vérification du bénéficiaire (GET /api/accounts/verify).
export type PayeeMatch = 'Match' | 'CloseMatch' | 'NoMatch';

export interface PayeeVerification {
  result: PayeeMatch;
  holderName: string | null; // renseigné seulement pour CloseMatch
}
