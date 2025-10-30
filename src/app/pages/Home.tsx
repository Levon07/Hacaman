import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Truck, CheckCircle } from 'lucide-react';
import { Container } from '../../components/Container';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

export function Home() {
  const steps = [
    {
      icon: Calendar,
      title: 'Build Your Plan',
      description: 'Choose your favorite breads and set your weekly schedule.',
    },
    {
      icon: Truck,
      title: 'Set Weekly Schedule',
      description: 'Pick delivery times that work for you: morning, midday, or evening.',
    },
    {
      icon: CheckCircle,
      title: 'Get Daily Fresh Bread',
      description: 'Enjoy warm, fresh bread delivered right to your door.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Container className="py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="text-7xl mb-6">🍞</div>
          <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6">
            BreadBox
          </h1>
          <p className="text-2xl md:text-3xl text-text-primary/80 mb-12">
            Fresh Bread, Right on Time
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/schedule">
              <Button size="lg">Start Your Plan</Button>
            </Link>
            <Button variant="outline" size="lg" onClick={() => {
              const element = document.getElementById('how-it-works');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}>
              See How It Works
            </Button>
          </div>
        </motion.div>

        <motion.div
          id="how-it-works"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-center text-text-primary mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              >
                <Card hover className="text-center h-full">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="text-accent" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-primary/70">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Ready to get started?
            </h3>
            <p className="text-text-primary/70 mb-6 max-w-2xl mx-auto">
              Join hundreds of families in Armenia enjoying fresh, warm bread delivered daily.
              Build your custom plan in minutes.
            </p>
            <Link to="/schedule">
              <Button size="lg">Create My Plan</Button>
            </Link>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
}
