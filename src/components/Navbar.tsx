// src/components/Navbar.tsx
import { useStore } from '../store/store';
import { formatPrice } from '../lib/utils';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const { monthlyPrice } = useStore();
  const { pathname } = useLocation();
  const showContinue = ["/", "/schedule", "/address"].includes(pathname);

  return (
    <nav className="sticky top-0 z-40 backdrop-blur bg-[#f8f5f2]/70 border-b border-black/5">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-semibold text-xl">BreadBox</Link>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-[#d4a373]/15 text-[#5a4634] text-sm">
            Monthly ≈ {formatPrice(monthlyPrice)} AMD
          </span>
          {showContinue && (
            <Link
              to={pathname === "/" ? "/schedule" : pathname === "/schedule" ? "/address" : "/checkout"}
              className="px-4 py-2 rounded-2xl bg-[#d4a373] text-white text-sm shadow hover:shadow-md transition"
            >
              Continue
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
