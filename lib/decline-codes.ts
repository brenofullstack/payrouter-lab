import { DeclineCode } from '@/lib/types';

export const DECLINE_CODES: Record<string, DeclineCode> = {
  '05': {
    code: '05',
    message: 'Do not honor',
    type: 'soft',
    description: 'Banco emissor recusou sem motivo específico. Pode ser tentado em outra adquirente.',
  },
  '14': {
    code: '14',
    message: 'Invalid card number',
    type: 'hard',
    description: 'Número do cartão inválido. Não adianta tentar novamente.',
  },
  '51': {
    code: '51',
    message: 'Insufficient funds',
    type: 'soft',
    description: 'Saldo insuficiente. Pode tentar com valor menor ou outra adquirente.',
  },
  '54': {
    code: '54',
    message: 'Expired card',
    type: 'hard',
    description: 'Cartão expirado. Cascading não resolve — precisa de novo cartão.',
  },
  '57': {
    code: '57',
    message: 'Transaction not permitted',
    type: 'hard',
    description: 'Transação não permitida para este cartão (ex: cartão de débito usado como crédito).',
  },
  '61': {
    code: '61',
    message: 'Exceeds withdrawal limit',
    type: 'soft',
    description: 'Limite de saque/transação excedido. Pode tentar em outra adquirente.',
  },
  '62': {
    code: '62',
    message: 'Restricted card',
    type: 'hard',
    description: 'Cartão com restrição permanente (bloqueado, suspeita de fraude).',
  },
  '65': {
    code: '65',
    message: 'Exceeds frequency limit',
    type: 'soft',
    description: 'Muitas transações em curto período. Tentar outra adquirente pode contornar.',
  },
  '91': {
    code: '91',
    message: 'Issuer unavailable',
    type: 'soft',
    description: 'Banco emissor fora do ar. Claro candidato ao cascading.',
  },
  '96': {
    code: '96',
    message: 'System malfunction',
    type: 'soft',
    description: 'Falha sistêmica na adquirente. Ideal para cascading imediato.',
  },
  'N7': {
    code: 'N7',
    message: 'CVV failure',
    type: 'hard',
    description: 'Código de segurança do cartão incorreto. Não cascateia.',
  },
  'R1': {
    code: 'R1',
    message: 'Stop payment order',
    type: 'hard',
    description: 'Titular bloqueou cobranças recorrentes neste cartão.',
  },
};

export const SOFT_DECLINE_CODES = Object.values(DECLINE_CODES)
  .filter((c) => c.type === 'soft')
  .map((c) => c.code);

export const HARD_DECLINE_CODES = Object.values(DECLINE_CODES)
  .filter((c) => c.type === 'hard')
  .map((c) => c.code);
