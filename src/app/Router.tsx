import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Home } from './pages/Home';
import { Schedule } from './pages/Schedule';
import { Address } from './pages/Address';
import { Checkout } from './pages/Checkout';
import { Success } from './pages/Success';
import { Account } from './pages/Account';

export function Router() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/address" element={<Address />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}
