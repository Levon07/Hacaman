import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Container } from '../../components/Container';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useStore } from '../../store/store';
import { formatDate } from '../../lib/utils';
import { CheckCircle, Calendar, MapPin } from 'lucide-react';

export function Success() {
  const { subscription, startDate } = useStore();

  useEffect(() => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const colors = ['#d4a373', '#c89461', '#f1ebe6'];

    const frame = () => {
      const now = Date.now();

      if (now >= animationEnd) {
        return;
      }

      const particleCount = 2;
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 10 + 5;

      confetti({
        particleCount,
        angle: angle * (180 / Math.PI),
        spread: 60,
        origin: {
          x: Math.random(),
          y: Math.random() - 0.2,
        },
        colors: colors,
        gravity: 1,
        scalar: 1.2,
        drift: 0,
        ticks: 200,
      });

      requestAnimationFrame(frame);
    };

    frame();
  }, []);

  const deliveryDate = startDate ? new Date(startDate) : new Date();

  return (
    <div className="min-h-screen bg-background py-8">
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-success/10 rounded-full mb-6"
          >
            <CheckCircle className="text-success" size={48} />
          </motion.div>

          <h1 className="text-5xl font-bold text-text-primary mb-4">
            You're All Set!
          </h1>
          <p className="text-xl text-text-primary/70 mb-12">
            Welcome to BreadBox! Your subscription is now active.
          </p>

          <Card className="text-left mb-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="text-accent" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-text-primary mb-1">First Delivery</p>
                  <p className="text-text-primary/70">
                    {formatDate(deliveryDate)}
                  </p>
                  <p className="text-sm text-text-primary/60 mt-1">
                    We'll deliver your fresh bread starting this date
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-text-primary mb-1">Delivery Address</p>
                  {subscription?.address && (
                    <div className="text-text-primary/70">
                      <p>{subscription.address.line1}</p>
                      {subscription.address.line2 && <p>{subscription.address.line2}</p>}
                      <p>
                        {subscription.address.city}
                        {subscription.address.district && `, ${subscription.address.district}`}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-surface">
                <p className="text-sm text-text-primary/60 mb-4">
                  You'll receive an SMS notification 30 minutes before each delivery. You can manage
                  your subscription, pause deliveries, or update your schedule anytime from your
                  account.
                </p>
              </div>
            </div>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/account">
              <Button size="lg">Manage Subscription</Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="lg">
                Back to Home
              </Button>
            </Link>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
