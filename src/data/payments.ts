import { PaymentMethod } from '../lib/types';

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'idram',
    name: 'Idram',
    logo: '💳',
    description: 'Pay with Idram wallet',
  },
  {
    id: 'arca',
    name: 'ArCa',
    logo: '💳',
    description: 'Armenian Card payment system',
  },
  {
    id: 'inecopay',
    name: 'InecoPay',
    logo: '💳',
    description: 'Secure card payment',
  },
];

export async function createPaymentIntent(amount: number, provider: string): Promise<{ status: string; intentId: string }> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    status: 'succeeded',
    intentId: `intent_${Date.now()}_${provider}`,
  };
}
