import { describe, it, expect } from 'vitest';
import { priceFromSchedule } from './price';
import { Bread, WeekSchedule } from '../../lib/types';

const mockBreads: Bread[] = [
  { id: 'matnaqash', name: 'Matnaqash', nameHy: 'Մատնաքաշ', emoji: '🫓', unitPrice: 300 },
  { id: 'lavash', name: 'Lavash', nameHy: 'Լավաշ', emoji: '🫓', unitPrice: 200 },
];

describe('priceFromSchedule', () => {
  it('should calculate weekly and monthly totals correctly', () => {
    const schedule: WeekSchedule = {
      days: [
        {
          day: 0,
          slots: {
            morning: [{ breadId: 'matnaqash', qty: 2 }],
            midday: [],
            evening: [],
          },
        },
        { day: 1, slots: { morning: [], midday: [], evening: [] } },
        { day: 2, slots: { morning: [], midday: [], evening: [] } },
        { day: 3, slots: { morning: [], midday: [], evening: [] } },
        { day: 4, slots: { morning: [], midday: [], evening: [] } },
        { day: 5, slots: { morning: [], midday: [], evening: [] } },
        { day: 6, slots: { morning: [], midday: [], evening: [] } },
      ],
    };

    const result = priceFromSchedule(schedule, mockBreads);

    expect(result.weeklyTotal).toBe(600);
    expect(result.monthlyTotal).toBe(2580);
    expect(result.discount).toBe(0);
    expect(result.totalItems).toBe(2);
  });

  it('should apply 5% discount for 30+ items per week', () => {
    const schedule: WeekSchedule = {
      days: Array.from({ length: 7 }, (_, i) => ({
        day: i as 0 | 1 | 2 | 3 | 4 | 5 | 6,
        slots: {
          morning: [{ breadId: 'lavash', qty: 5 }],
          midday: [],
          evening: [],
        },
      })),
    };

    const result = priceFromSchedule(schedule, mockBreads);

    expect(result.totalItems).toBe(35);
    expect(result.discountPercent).toBe(5);
    expect(result.discount).toBe(350);
    expect(result.weeklyTotal).toBe(6650);
  });

  it('should apply 10% discount for 60+ items per week', () => {
    const schedule: WeekSchedule = {
      days: Array.from({ length: 7 }, (_, i) => ({
        day: i as 0 | 1 | 2 | 3 | 4 | 5 | 6,
        slots: {
          morning: [{ breadId: 'matnaqash', qty: 5 }],
          midday: [{ breadId: 'lavash', qty: 5 }],
          evening: [],
        },
      })),
    };

    const result = priceFromSchedule(schedule, mockBreads);

    expect(result.totalItems).toBe(70);
    expect(result.discountPercent).toBe(10);
    expect(result.discount).toBe(1750);
    expect(result.weeklyTotal).toBe(15750);
  });

  it('should handle empty schedule', () => {
    const schedule: WeekSchedule = {
      days: Array.from({ length: 7 }, (_, i) => ({
        day: i as 0 | 1 | 2 | 3 | 4 | 5 | 6,
        slots: { morning: [], midday: [], evening: [] },
      })),
    };

    const result = priceFromSchedule(schedule, mockBreads);

    expect(result.weeklyTotal).toBe(0);
    expect(result.monthlyTotal).toBe(0);
    expect(result.totalItems).toBe(0);
  });

  it('should aggregate bread quantities correctly', () => {
    const schedule: WeekSchedule = {
      days: [
        {
          day: 0,
          slots: {
            morning: [{ breadId: 'matnaqash', qty: 2 }],
            midday: [{ breadId: 'matnaqash', qty: 1 }],
            evening: [{ breadId: 'lavash', qty: 3 }],
          },
        },
        { day: 1, slots: { morning: [], midday: [], evening: [] } },
        { day: 2, slots: { morning: [], midday: [], evening: [] } },
        { day: 3, slots: { morning: [], midday: [], evening: [] } },
        { day: 4, slots: { morning: [], midday: [], evening: [] } },
        { day: 5, slots: { morning: [], midday: [], evening: [] } },
        { day: 6, slots: { morning: [], midday: [], evening: [] } },
      ],
    };

    const result = priceFromSchedule(schedule, mockBreads);

    expect(result.breads).toHaveLength(2);
    const matnaqash = result.breads.find(b => b.breadId === 'matnaqash');
    const lavash = result.breads.find(b => b.breadId === 'lavash');

    expect(matnaqash?.totalQty).toBe(3);
    expect(matnaqash?.totalPrice).toBe(900);
    expect(lavash?.totalQty).toBe(3);
    expect(lavash?.totalPrice).toBe(600);
  });
});
