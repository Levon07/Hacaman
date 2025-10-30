import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../../components/Container';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useStore } from '../../store/store';
import { YEREVAN_DISTRICTS } from '../../data/breads';
import { Address as AddressType } from '../../lib/types';

export function Address() {
  const navigate = useNavigate();
  const { address: savedAddress, setAddress, setDeliveryWindowPreference } = useStore();

  const [address, setLocalAddress] = useState<AddressType>(
    savedAddress || {
      line1: '',
      line2: '',
      city: 'Yerevan',
      district: '',
      notes: '',
    }
  );

  const [preference, setPreference] = useState<'wide' | 'narrow'>('wide');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddress(address);
    setDeliveryWindowPreference(preference);
    navigate('/checkout');
  };

  const isValid = address.line1.trim() !== '' && address.city.trim() !== '';

  return (
    <div className="min-h-screen bg-background py-8">
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-text-primary mb-2">Delivery Address</h1>
          <p className="text-text-primary/70 mb-8">
            Where should we deliver your fresh bread?
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={address.line1}
                    onChange={(e) => setLocalAddress({ ...address, line1: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-surface focus:border-accent focus:outline-none transition-colors"
                    placeholder="e.g., 15 Abovyan Street"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Apartment / Building (Optional)
                  </label>
                  <input
                    type="text"
                    value={address.line2}
                    onChange={(e) => setLocalAddress({ ...address, line2: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-surface focus:border-accent focus:outline-none transition-colors"
                    placeholder="Apt 42, Floor 3, Entrance 2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => setLocalAddress({ ...address, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-surface focus:border-accent focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      District (Optional)
                    </label>
                    <select
                      value={address.district}
                      onChange={(e) => setLocalAddress({ ...address, district: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-surface focus:border-accent focus:outline-none transition-colors"
                    >
                      <option value="">Select district</option>
                      {YEREVAN_DISTRICTS.map((district) => (
                        <option key={district} value={district}>
                          {district}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Delivery Notes (Optional)
                  </label>
                  <textarea
                    value={address.notes}
                    onChange={(e) => setLocalAddress({ ...address, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-surface focus:border-accent focus:outline-none transition-colors resize-none"
                    rows={3}
                    placeholder="Special instructions, landmarks, gate codes, etc."
                  />
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Delivery Window Preference
              </h3>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setPreference('wide')}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    preference === 'wide'
                      ? 'border-accent bg-accent/10'
                      : 'border-surface hover:border-accent/30'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-text-primary">Wide Window (Recommended)</p>
                      <p className="text-sm text-text-primary/70 mt-1">
                        Full 3-hour delivery window. More flexible for our delivery team.
                      </p>
                    </div>
                    {preference === 'wide' && (
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPreference('narrow')}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    preference === 'narrow'
                      ? 'border-accent bg-accent/10'
                      : 'border-surface hover:border-accent/30'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-text-primary">Narrow Window</p>
                      <p className="text-sm text-text-primary/70 mt-1">
                        We'll aim for a tighter delivery time within your selected slot.
                      </p>
                    </div>
                    {preference === 'narrow' && (
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              </div>
            </Card>

            <div className="flex space-x-4">
              <Button type="button" variant="outline" onClick={() => navigate('/schedule')} className="flex-1">
                Back
              </Button>
              <Button type="submit" disabled={!isValid} className="flex-1">
                Continue to Checkout
              </Button>
            </div>
          </form>
        </motion.div>
      </Container>
    </div>
  );
}
