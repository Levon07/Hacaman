export type BreadId = 'matnaqash' | 'qari-hac' | 'hrazdan-hac' | 'cut-bread' | 'lavash' | 'baguette';

export interface Bread {
  id: BreadId;
  name: string;
  nameHy: string;
  emoji: string;
  unitPrice: number;
  unitWeightGr?: number;
}

export type TimeSlotId = 'morning' | 'midday' | 'evening';

export interface TimeSlot {
  id: TimeSlotId;
  label: string;
  labelHy: string;
  timeRange: string;
  timeRangeHy: string;
}

export interface SlotItem {
  breadId: BreadId;
  qty: number;
}

export interface DaySlot {
  slot: TimeSlotId;
  items: SlotItem[];
}

export interface DaySchedule {
  day: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  slots: Record<TimeSlotId, SlotItem[]>;
}

export interface WeekSchedule {
  days: DaySchedule[];
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  district?: string;
  notes?: string;
}

export type DeliveryWindowPreference = 'wide' | 'narrow';

export interface SubscriptionDraft {
  schedule: WeekSchedule;
  address?: Address;
  startDate?: string;
  deliveryWindowPreference?: DeliveryWindowPreference;
}

export interface BreadBreakdown {
  breadId: BreadId;
  breadName: string;
  totalQty: number;
  unitPrice: number;
  totalPrice: number;
}

export interface PriceBreakdown {
  weeklyTotal: number;
  monthlyTotal: number;
  discount: number;
  discountPercent: number;
  breads: BreadBreakdown[];
  totalItems: number;
}

export type PaymentProvider = 'idram' | 'arca' | 'inecopay';

export interface PaymentMethod {
  id: PaymentProvider;
  name: string;
  logo: string;
  description: string;
}

export interface Subscription {
  id: string;
  userId?: string;
  schedule: WeekSchedule;
  address: Address;
  startDate: string;
  status: 'active' | 'paused' | 'cancelled';
  nextBillingDate: string;
  monthlyTotal: number;
}

export type Language = 'en' | 'hy';
