// src/app/pages/Schedule.tsx
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../../components/Container';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { SlotEditor } from '../../features/schedule/SlotEditor';
import { useStore } from '../../store/store';
import { DAYS_OF_WEEK, TIME_SLOTS, BREADS } from '../../data/breads';
import { TimeSlotId, SlotItem } from '../../lib/types';
import { priceFromSchedule } from '../../features/pricing/price';
import { formatPrice } from '../../lib/utils';

export default function Schedule() {
  const navigate = useNavigate();
  const { schedule, language } = useStore();

  // Show ONE day at a time (super simple)
  const [dayIdx, setDayIdx] = useState<number>(0);

  // Slot editor state
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editorSlot, setEditorSlot] = useState<TimeSlotId>('morning');
  const [editorInitialItems, setEditorInitialItems] = useState<SlotItem[]>([]);

  const pricing = priceFromSchedule(schedule, BREADS);

  // Quick lookup for localized slot labels
  const SLOT_META = useMemo(() => {
    return TIME_SLOTS.reduce((acc, s) => {
      // s has: id, label, labelHy, timeRange, timeRangeHy
      acc[s.id as TimeSlotId] = s;
      return acc;
    }, {} as Record<TimeSlotId, (typeof TIME_SLOTS)[number]>);
  }, []);

  function openEditor(slot: TimeSlotId) {
    const items = schedule.days[dayIdx]?.slots?.[slot] ?? [];
    setEditorSlot(slot);
    setEditorInitialItems(items);
    setIsEditorOpen(true);
  }

  function closeEditor() {
    setIsEditorOpen(false);
  }

  const dayObj = DAYS_OF_WEEK[dayIdx];
  const dayLabel = language === 'hy' ? dayObj.fullHy : dayObj.full;

  const slotIds: TimeSlotId[] = ['morning', 'midday', 'evening'];

  function DayChip({
    idx, label,
  }: { idx: number; label: string }) {
    const isActive = idx === dayIdx;
    return (
      <button
        onClick={() => setDayIdx(idx)}
        className={`px-3 py-1.5 rounded-full border text-sm transition
          ${isActive
            ? 'bg-[#d4a373]/20 border-[#d4a373]/40 text-[#5a4634] font-medium'
            : 'bg-white/70 border-black/10 text-[#5a4634]/80 hover:border-black/20'}`}
      >
        {label}
      </button>
    );
  }

  function SlotCard({ slot }: { slot: TimeSlotId }) {
    const items = schedule.days[dayIdx].slots[slot] || [];
    const hasItems = items.some(i => i.qty > 0);
    const meta = SLOT_META[slot];
    const slotLabel = language === 'hy' ? meta.labelHy : meta.label;
    const rangeLabel = language === 'hy' ? meta.timeRangeHy : meta.timeRange;

    return (
      <button
        type="button"
        onClick={() => openEditor(slot)}
        className="w-full text-left"
      >
        <div className="rounded-2xl border border-black/5 bg-white/70 p-4 hover:shadow-sm transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#5a4634]/60">{slotLabel}</p>
              <p className="text-xs text-[#5a4634]/50">{rangeLabel}</p>
            </div>
            <span className="text-[#d4a373] text-sm">Edit</span>
          </div>

          {!hasItems ? (
            <div className="mt-3 rounded-lg border border-dashed border-black/10 py-6 grid place-items-center text-[#5a4634]/50 text-sm">
              Add breads
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {items.filter(i => i.qty > 0).map((item) => {
                const bread = BREADS.find(b => b.id === item.breadId);
                if (!bread) return null;
                return (
                  <span
                    key={bread.id}
                    className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-[#d4a373]/10 border border-[#d4a373]/20 text-[15px]"
                    title={`${bread.nameHy || bread.name} × ${item.qty}`}
                  >
                    <span className="text-lg">{bread.emoji}</span>
                    <span className="font-medium">×{item.qty}</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </button>
    );
  }

  return (
    <div className="min-h-screen">
      <Container className="py-8 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Header */}
          <div className="flex items-end justify-between mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold text-[#5a4634]">
                Build Your Weekly Schedule
              </h1>
              <p className="text-[#5a4634]/70 mt-1">
                One day at a time. Tap a slot to add breads.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="px-3 py-1 rounded-full bg-[#d4a373]/15 border border-[#d4a373]/30 text-[#5a4634]">
                Monthly ≈ <span className="font-semibold">{formatPrice(pricing.monthlyTotal)} AMD</span>
              </div>
              <Button onClick={() => navigate('/address')}>Continue</Button>
            </div>
          </div>

          {/* Day selector */}
          <Card className="p-3 mb-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {DAYS_OF_WEEK.map((d, i) => {
                const label = language === 'hy' ? d.shortHy : d.short;
                return <DayChip key={d.id} idx={i} label={label} />;
              })}
            </div>
          </Card>

          {/* Selected day */}
          <Card className="p-4 space-y-4">
            <h3 className="text-lg font-semibold">{dayLabel}</h3>
            {slotIds.map((slot) => (
              <SlotCard key={slot} slot={slot} />
            ))}
          </Card>

          {/* Summary */}
          <div className="mt-4 flex items-center justify-end gap-3">
            <div className="px-3 py-1 rounded-full bg-[#d4a373]/15 border border-[#d4a373]/30 text-[#5a4634]">
              Weekly items: <span className="font-semibold">{pricing.totalItems}</span>
            </div>
            <div className="px-3 py-1 rounded-full bg-[#d4a373]/15 border border-[#d4a373]/30 text-[#5a4634]">
              Monthly ≈ <span className="font-semibold">{formatPrice(pricing.monthlyTotal)} AMD</span>
            </div>
            <Button onClick={() => navigate('/address')}>Continue</Button>
          </div>
        </motion.div>
      </Container>

      {/* Mobile bottom bar */}
      <div
        className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-[#f8f5f2]/90 backdrop-blur"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="text-sm">
            <p className="text-[#5a4634]/60">Monthly</p>
            <p className="text-xl font-semibold text-[#5a4634]">
              {formatPrice(pricing.monthlyTotal)} AMD
            </p>
          </div>
          <Button onClick={() => navigate('/address')}>Continue</Button>
        </div>
      </div>

      {/* Slot editor (reuses your existing editor logic) */}
      <SlotEditor
        isOpen={isEditorOpen}
        onClose={closeEditor}
        day={dayIdx}
        slot={editorSlot}
        initialItems={editorInitialItems}
      />
    </div>
  );
}
