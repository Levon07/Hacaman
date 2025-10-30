import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { Button } from '../../components/Button';
import { QuantityStepper } from '../../components/QuantityStepper';
import { PriceTag } from '../../components/PriceTag';
import { SlotItem, TimeSlotId } from '../../lib/types';
import { BREADS, TIME_SLOTS } from '../../data/breads';
import { Trash2 } from 'lucide-react';
import { useStore } from '../../store/store';

interface SlotEditorProps {
  isOpen: boolean;
  onClose: () => void;
  day: number;
  slot: TimeSlotId;
  initialItems: SlotItem[];
}

export function SlotEditor({ isOpen, onClose, day, slot, initialItems }: SlotEditorProps) {
  const [items, setItems] = useState<SlotItem[]>(initialItems);
  const { updateDaySlot, language } = useStore();

  const timeSlot = TIME_SLOTS.find((s) => s.id === slot);
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleQuantityChange = (breadId: string, qty: number) => {
    if (qty === 0) {
      setItems(items.filter((item) => item.breadId !== breadId));
    } else {
      const existing = items.find((item) => item.breadId === breadId);
      if (existing) {
        setItems(
          items.map((item) =>
            item.breadId === breadId ? { ...item, qty } : item
          )
        );
      } else {
        setItems([...items, { breadId: breadId as any, qty }]);
      }
    }
  };

  const handleSave = () => {
    updateDaySlot(day, slot, items);
    onClose();
  };

  const handleRemove = (breadId: string) => {
    setItems(items.filter((item) => item.breadId !== breadId));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" title={`${dayNames[day]} - ${timeSlot?.label}`}>
      <div className="space-y-6">
        <p className="text-text-primary/70">
          {timeSlot?.timeRange}
        </p>

        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Select Breads
          </h3>
          <div className="space-y-3">
            {BREADS.map((bread) => {
              const item = items.find((i) => i.breadId === bread.id);
              const qty = item?.qty || 0;

              return (
                <div
                  key={bread.id}
                  className="flex items-center justify-between p-4 bg-surface rounded-xl"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{bread.emoji}</span>
                    <div>
                      <p className="font-medium text-text-primary">
                        {language === 'en' ? bread.name : bread.nameHy}
                      </p>
                      <PriceTag amount={bread.unitPrice} size="sm" />
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {qty > 0 && (
                      <button
                        onClick={() => handleRemove(bread.id)}
                        className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                    <QuantityStepper
                      value={qty}
                      onChange={(val) => handleQuantityChange(bread.id, val)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {items.length > 0 && (
          <div className="bg-accent/10 p-4 rounded-xl border border-accent/20">
            <h4 className="font-semibold text-text-primary mb-2">Summary</h4>
            <div className="space-y-1">
              {items.map((item) => {
                const bread = BREADS.find((b) => b.id === item.breadId);
                if (!bread) return null;
                return (
                  <div key={item.breadId} className="flex justify-between text-sm text-text-primary/80">
                    <span>
                      {bread.emoji} {language === 'en' ? bread.name : bread.nameHy} × {item.qty}
                    </span>
                    <PriceTag amount={bread.unitPrice * item.qty} size="sm" />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex space-x-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1">
            Save
          </Button>
        </div>
      </div>
    </Modal>
  );
}
