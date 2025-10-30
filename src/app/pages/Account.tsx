import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../../components/Container';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useStore } from '../../store/store';
import { BREADS, DAYS_OF_WEEK, TIME_SLOTS } from '../../data/breads';
import { formatDate, formatPrice } from '../../lib/utils';
import { Calendar, CreditCard, MapPin, Package, Pause, Play, XCircle } from 'lucide-react';
import { useState } from 'react';

export function Account() {
  const { subscription, language } = useStore();
  const [status, setStatus] = useState(subscription?.status || 'active');

  if (!subscription) {
    return (
      <div className="min-h-screen bg-background py-8">
        <Container maxWidth="md">
          <Card className="text-center py-12">
            <Package className="mx-auto mb-4 text-text-primary/40" size={48} />
            <h2 className="text-2xl font-semibold text-text-primary mb-2">No Active Subscription</h2>
            <p className="text-text-primary/70 mb-6">You don't have an active subscription yet.</p>
            <Link to="/schedule">
              <Button>Start Your Plan</Button>
            </Link>
          </Card>
        </Container>
      </div>
    );
  }

  const totalItems = subscription.schedule.days.reduce((sum, day) => {
    return (
      sum +
      Object.values(day.slots).reduce((slotSum, items) => {
        return slotSum + items.reduce((itemSum, item) => itemSum + item.qty, 0);
      }, 0)
    );
  }, 0);

  const handlePause = () => {
    setStatus(status === 'active' ? 'paused' : 'active');
  };

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel your subscription?')) {
      setStatus('cancelled');
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-text-primary mb-2">My Subscription</h1>
              <div className="flex items-center space-x-2">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    status === 'active'
                      ? 'bg-success/10 text-success'
                      : status === 'paused'
                      ? 'bg-warning/10 text-warning'
                      : 'bg-error/10 text-error'
                  }`}
                >
                  {status === 'active' ? 'Active' : status === 'paused' ? 'Paused' : 'Cancelled'}
                </span>
              </div>
            </div>
            <Link to="/schedule">
              <Button variant="outline">Edit Schedule</Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <CreditCard className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-sm text-text-primary/60 mb-1">Monthly Total</p>
                  <p className="text-2xl font-bold text-accent">
                    {formatPrice(subscription.monthlyTotal)} AMD
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-sm text-text-primary/60 mb-1">Next Billing</p>
                  <p className="text-lg font-semibold text-text-primary">
                    {formatDate(subscription.nextBillingDate)}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Package className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-sm text-text-primary/60 mb-1">Items Per Week</p>
                  <p className="text-2xl font-bold text-text-primary">{totalItems}</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Delivery Address</h2>
              <div className="flex items-start space-x-3">
                <MapPin className="text-accent mt-1" size={20} />
                <div className="text-text-primary/80">
                  <p>{subscription.address.line1}</p>
                  {subscription.address.line2 && <p>{subscription.address.line2}</p>}
                  <p>
                    {subscription.address.city}
                    {subscription.address.district && `, ${subscription.address.district}`}
                  </p>
                  {subscription.address.notes && (
                    <p className="text-sm text-text-primary/60 mt-2 italic">
                      {subscription.address.notes}
                    </p>
                  )}
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Weekly Delivery Graph</h2>
              <div className="space-y-2">
                {subscription.schedule.days.map((day) => {
                  const dayTotal = Object.values(day.slots).reduce(
                    (sum, items) => sum + items.reduce((s, item) => s + item.qty, 0),
                    0
                  );
                  const dayName = DAYS_OF_WEEK[day.day];
                  const maxItems = Math.max(
                    ...subscription.schedule.days.map((d) =>
                      Object.values(d.slots).reduce(
                        (sum, items) => sum + items.reduce((s, item) => s + item.qty, 0),
                        0
                      )
                    )
                  );
                  const percentage = maxItems > 0 ? (dayTotal / maxItems) * 100 : 0;

                  return (
                    <div key={day.day}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-text-primary/70">
                          {language === 'en' ? dayName.short : dayName.shortHy}
                        </span>
                        <span className="text-text-primary font-medium">{dayTotal}</span>
                      </div>
                      <div className="h-2 bg-surface rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Manage Subscription</h2>
            <div className="flex flex-wrap gap-4">
              {status !== 'cancelled' && (
                <Button
                  variant={status === 'paused' ? 'primary' : 'secondary'}
                  onClick={handlePause}
                >
                  {status === 'paused' ? (
                    <>
                      <Play size={18} className="mr-2" /> Resume
                    </>
                  ) : (
                    <>
                      <Pause size={18} className="mr-2" /> Pause
                    </>
                  )}
                </Button>
              )}
              {status !== 'cancelled' && (
                <Button variant="outline" onClick={handleCancel} className="text-error border-error hover:bg-error/10">
                  <XCircle size={18} className="mr-2" /> Cancel Subscription
                </Button>
              )}
              {status === 'cancelled' && (
                <div className="text-text-primary/70">
                  Your subscription has been cancelled. You can start a new plan anytime.
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
}
