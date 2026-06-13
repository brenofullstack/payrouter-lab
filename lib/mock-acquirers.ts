import { Acquirer } from '@/lib/types';

// installmentBonus[i]: bônus percentual na taxa de aprovação para (i+1) parcelas
// Stone tem vantagem em parcelado longo; Getnet é flat; Adyen não beneficia parcelado
const flatBonus = Array(12).fill(0);

export const ACQUIRERS: Acquirer[] = [
  {
    id: 'cielo',
    name: 'Cielo',
    baseApprovalRates: {
      visa: 0.85,
      mastercard: 0.83,
      elo: 0.81,
      amex: 0.78,
      hipercard: 0.80,
    },
    // leve boost em parcelado, cai um pouco em 10x+
    installmentBonus: [0, 0.01, 0.01, 0.01, 0.01, 0, 0, 0, -0.01, -0.01, -0.02, -0.02],
    mdr: 0.028,
    avgLatencyMs: 350,
  },
  {
    id: 'stone',
    name: 'Stone',
    baseApprovalRates: {
      visa: 0.84,
      mastercard: 0.85,
      elo: 0.82,
      amex: 0.76,
      hipercard: 0.79,
    },
    // Stone se destaca em parcelado longo
    installmentBonus: [0, 0.01, 0.02, 0.02, 0.02, 0.03, 0.03, 0.03, 0.03, 0.03, 0.03, 0.03],
    mdr: 0.031,
    avgLatencyMs: 420,
  },
  {
    id: 'adyen',
    name: 'Adyen',
    baseApprovalRates: {
      visa: 0.91,
      mastercard: 0.90,
      elo: 0.86,
      amex: 0.92,
      hipercard: 0.83,
    },
    // Adyen é premium — não tem bônus em parcelado, já é alto na base
    installmentBonus: flatBonus,
    mdr: 0.035,
    avgLatencyMs: 280,
  },
  {
    id: 'getnet',
    name: 'Getnet',
    baseApprovalRates: {
      visa: 0.80,
      mastercard: 0.79,
      elo: 0.77,
      amex: 0.72,
      hipercard: 0.76,
    },
    installmentBonus: flatBonus,
    mdr: 0.022,
    avgLatencyMs: 480,
  },
  {
    id: 'rede',
    name: 'Rede',
    baseApprovalRates: {
      visa: 0.83,
      mastercard: 0.82,
      elo: 0.80,
      amex: 0.75,
      hipercard: 0.79,
    },
    installmentBonus: [0, 0, 0.01, 0.01, 0.01, 0.01, 0, 0, 0, -0.01, -0.01, -0.01],
    mdr: 0.026,
    avgLatencyMs: 390,
  },
];

export const ACQUIRER_MAP: Record<string, Acquirer> = Object.fromEntries(
  ACQUIRERS.map((a) => [a.id, a])
);
