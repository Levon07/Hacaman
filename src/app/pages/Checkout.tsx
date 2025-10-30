import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../../components/Container';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useStore } from '../../store/store';
import { BREADS } from '../../data/breads';
import { PAYMENT_METHODS, createPaymentIntent } from '../../data/payments';
import { priceFromSchedule } from '../../features/pricing/price';
import { formatPrice } from '../../lib/utils';
import { PaymentProvider } from '../../lib/types';

export function Checkout() {
  const navigate = useNavigate();
  const { schedule, address, setSubscription, setStartDate } = useStore();
  const [selectedPayment, setSelectedPayment] = useState<PaymentProvider>('idram');
  const [isProcessing, setIsProcessing] = useState(false);

  const pricing = priceFromSchedule(schedule, BREADS);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const result = await createPaymentIntent(pricing.monthlyTotal, selectedPayment);

      if (result.status === 'succeeded') {
        const startDate = new Date();
        startDate.setDate(startDate.getDate() + 3);
        const startDateStr = startDate.toISOString().split('T')[0];

        setStartDate(startDateStr);

        const subscription = {
          id: `sub_${Date.now()}`,
          schedule,
          address: address!,
          startDate: startDateStr,
          status: 'active' as const,
          nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          monthlyTotal: pricing.monthlyTotal,
        };

        setSubscription(subscription);
        navigate('/success');
      }
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!address) {
    navigate('/address');
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <Container maxWidth="xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-text-primary mb-2">Checkout</h1>
          <p className="text-text-primary/70 mb-8">Review your order and complete payment</p>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <h2 className="text-xl font-semibold text-text-primary mb-4">Order Summary</h2>
                <div className="space-y-3">
                  {pricing.breads.map((bread) => (
                    <div
                      key={bread.breadId}
                      className="flex justify-between items-center py-2 border-b border-surface last:border-0"
                    >
                      <div>
                        <p className="font-medium text-text-primary">{bread.breadName}</p>
                        <p className="text-sm text-text-primary/60">
                          {bread.totalQty} per week × {formatPrice(bread.unitPrice)} AMD
                        </p>
                      </div>
                      <p className="font-semibold text-text-primary">
                        {formatPrice(bread.totalPrice)} AMD
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h2 className="text-xl font-semibold text-text-primary mb-4">Delivery Address</h2>
                <div className="text-text-primary/80 space-y-1">
                  <p>{address.line1}</p>
                  {address.line2 && <p>{address.line2}</p>}
                  <p>
                    {address.city}
                    {address.district && `, ${address.district}`}
                  </p>
                  {address.notes && (
                    <p className="text-sm text-text-primary/60 mt-2 italic">{address.notes}</p>
                  )}
                </div>
              </Card>

              <Card>
                <h2 className="text-xl font-semibold text-text-primary mb-4">Payment Method</h2>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                        selectedPayment === method.id
                          ? 'border-accent bg-accent/10'
                          : 'border-surface hover:border-accent/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-3xl">{method.logo}</span>
                          <div>
                            <p className="font-medium text-text-primary">{method.name}</p>
                            <p className="text-sm text-text-primary/60">{method.description}</p>
                          </div>
                        </div>
                        {selectedPayment === method.id && (
                          <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </Card>
            </div>

            <div>
              <Card className="sticky top-24">
                <h2 className="text-xl font-semibold text-text-primary mb-4">Price Breakdown</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-primary/70">Weekly Total</span>
                    <span className="font-medium text-text-primary">
                      {formatPrice(pricing.weeklyTotal)} AMD
                    </span>
                  </div>
                  {pricing.discount > 0 && (
                    <div className="flex justify-between text-success">
                      <span>Discount ({pricing.discountPercent}%)</span>
                      <span>-{formatPrice(pricing.discount)} AMD</span>
                    </div>
                  )}
                  <div className="pt-3 border-t-2 border-surface">
                    <div className="flex justify-between items-baseline">
                      <span className="text-text-primary/70">Monthly Total</span>
                      <span className="text-3xl font-bold text-accent">
                        {formatPrice(pricing.monthlyTotal)} AMD
                      </span>
                    </div>
                    <p className="text-xs text-text-primary/60 mt-1">Billed every 30 days</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-surface">
                  <p className="text-sm text-text-primary/70 mb-1">Total Items Per Week</p>
                  <p className="text-2xl font-bold text-text-primary mb-4">{pricing.totalItems}</p>

                  <Button
                    onClick={handleSubmit}
                    disabled={isProcessing}
                    className="w-full"
                    size="lg"
                  >
                    {isProcessing ? 'Processing...' : 'Confirm & Subscribe'}
                  </Button>

                  <p className="text-xs text-text-primary/60 text-center mt-4">
                    By subscribing, you agree to our terms and conditions. You can cancel anytime.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
