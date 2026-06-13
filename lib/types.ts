export type CardBrand = 'visa' | 'mastercard' | 'elo' | 'amex' | 'hipercard';

export type DeclineType = 'hard' | 'soft';

export type TransactionStatus = 'approved' | 'declined';

export interface DeclineCode {
  code: string;
  message: string;
  type: DeclineType;
  description: string;
}

export interface AcquirerApprovalRates {
  visa: number;
  mastercard: number;
  elo: number;
  amex: number;
  hipercard: number;
}

export interface Acquirer {
  id: string;
  name: string;
  baseApprovalRates: AcquirerApprovalRates;
  /** Taxa por parcela: índice 0 = 1x, índice 11 = 12x */
  installmentBonus: number[];
  mdr: number;
  avgLatencyMs: number;
}

export interface TransactionInput {
  amountBRL: number;
  brand: CardBrand;
  installments: number;
  bin: string;
}

export interface RoutingStep {
  acquirerId: string;
  acquirerName: string;
  status: TransactionStatus;
  declineCode?: DeclineCode;
  latencyMs: number;
  attemptNumber: number;
}

export interface RoutingDecision {
  input: TransactionInput;
  steps: RoutingStep[];
  finalStatus: TransactionStatus;
  approvedBy?: string;
  totalLatencyMs: number;
  effectiveMdr?: number;
  cascaded: boolean;
}
