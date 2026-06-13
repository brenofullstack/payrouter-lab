import { CardBrand } from '@/lib/types';

export interface BinInfo {
  bin: string;
  bank: string;
  brand: CardBrand;
}

export const KNOWN_BINS: BinInfo[] = [
  { bin: '453211', bank: 'Itaú', brand: 'visa' },
  { bin: '451785', bank: 'Itaú', brand: 'visa' },
  { bin: '539988', bank: 'Bradesco', brand: 'mastercard' },
  { bin: '516292', bank: 'Nubank', brand: 'mastercard' },
  { bin: '509132', bank: 'Inter', brand: 'mastercard' },
  { bin: '655820', bank: 'C6 Bank', brand: 'elo' },
  { bin: '636368', bank: 'Banco do Brasil', brand: 'elo' },
  { bin: '376449', bank: 'Banco do Brasil', brand: 'amex' },
  { bin: '606282', bank: 'Bradesco', brand: 'hipercard' },
  { bin: '637095', bank: 'Santander', brand: 'mastercard' },
];

export function getBinInfo(bin: string): BinInfo | undefined {
  return KNOWN_BINS.find((b) => b.bin === bin.slice(0, 6));
}
