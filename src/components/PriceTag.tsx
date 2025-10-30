import { formatPrice } from '../lib/utils';

interface PriceTagProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  showCurrency?: boolean;
}

export function PriceTag({ amount, size = 'md', showCurrency = true }: PriceTagProps) {
  const sizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-2xl',
  };

  return (
    <span className={`font-semibold text-accent ${sizes[size]}`}>
      {formatPrice(amount)} {showCurrency && 'AMD'}
    </span>
  );
}
