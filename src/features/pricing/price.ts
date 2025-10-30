import { Bread, WeekSchedule, PriceBreakdown, BreadBreakdown } from '../../lib/types';

export interface DiscountTier {
  minItemsPerWeek: number;
  discountPercent: number;
}

export const DEFAULT_DISCOUNT_TIERS: DiscountTier[] = [
  { minItemsPerWeek: 60, discountPercent: 10 },
  { minItemsPerWeek: 30, discountPercent: 5 },
];

export function priceFromSchedule(
  schedule: WeekSchedule,
  catalog: Bread[],
  discountTiers: DiscountTier[] = DEFAULT_DISCOUNT_TIERS
): PriceBreakdown {
  const breadMap = new Map(catalog.map(b => [b.id, b]));
  const breadTotals = new Map<string, { name: string; qty: number; unitPrice: number }>();

  let weeklyTotal = 0;
  let totalItems = 0;

  for (const day of schedule.days) {
    for (const slotId of ['morning', 'midday', 'evening'] as const) {
      const items = day.slots[slotId] || [];

      for (const item of items) {
        const bread = breadMap.get(item.breadId);
        if (!bread) continue;

        const itemTotal = item.qty * bread.unitPrice;
        weeklyTotal += itemTotal;
        totalItems += item.qty;

        const existing = breadTotals.get(item.breadId);
        if (existing) {
          existing.qty += item.qty;
        } else {
          breadTotals.set(item.breadId, {
            name: bread.name,
            qty: item.qty,
            unitPrice: bread.unitPrice,
          });
        }
      }
    }
  }

  const sortedTiers = [...discountTiers].sort((a, b) => b.minItemsPerWeek - a.minItemsPerWeek);
  let discountPercent = 0;
  for (const tier of sortedTiers) {
    if (totalItems >= tier.minItemsPerWeek) {
      discountPercent = tier.discountPercent;
      break;
    }
  }

  const discount = Math.round((weeklyTotal * discountPercent) / 100);
  const weeklyTotalAfterDiscount = weeklyTotal - discount;
  const monthlyTotal = Math.round(weeklyTotalAfterDiscount * 4.3);

  const breads: BreadBreakdown[] = Array.from(breadTotals.entries()).map(([breadId, data]) => ({
    breadId: breadId as any,
    breadName: data.name,
    totalQty: data.qty,
    unitPrice: data.unitPrice,
    totalPrice: data.qty * data.unitPrice,
  }));

  return {
    weeklyTotal: weeklyTotalAfterDiscount,
    monthlyTotal,
    discount,
    discountPercent,
    breads,
    totalItems,
  };
}
