import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function QuantityStepper({ value, onChange, min = 0, max = 12 }: QuantityStepperProps) {
  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="flex items-center space-x-3">
      <button
        onClick={handleDecrement}
        disabled={value <= min}
        className="w-10 h-10 rounded-full bg-surface hover:bg-accent/10 text-text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 active:scale-95 flex items-center justify-center"
      >
        <Minus size={18} />
      </button>
      <span className="text-xl font-semibold text-text-primary w-12 text-center">{value}</span>
      <button
        onClick={handleIncrement}
        disabled={value >= max}
        className="w-10 h-10 rounded-full bg-accent hover:bg-[#c89461] text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 active:scale-95 flex items-center justify-center"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}
