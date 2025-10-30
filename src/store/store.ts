import { create } from 'zustand';
import {
  WeekSchedule,
  Address,
  Language,
  SlotItem,
  TimeSlotId,
  Subscription,
  DeliveryWindowPreference,
} from '../lib/types';
import { saveToStorage, loadFromStorage } from '../lib/storage';
import { priceFromSchedule } from '../features/pricing/price';
import { BREADS } from '../data/breads';

interface StoreState {
  schedule: WeekSchedule;
  address?: Address;
  deliveryWindowPreference?: DeliveryWindowPreference;
  startDate?: string;
  language: Language;
  subscription?: Subscription;
  monthlyPrice: number;

  setSchedule: (schedule: WeekSchedule) => void;
  updateDaySlot: (day: number, slot: TimeSlotId, items: SlotItem[]) => void;
  setAddress: (address: Address) => void;
  setDeliveryWindowPreference: (pref: DeliveryWindowPreference) => void;
  setStartDate: (date: string) => void;
  setLanguage: (lang: Language) => void;
  setSubscription: (subscription: Subscription) => void;
  clearDraft: () => void;
  loadFromStorage: () => void;
}

const createEmptySchedule = (): WeekSchedule => ({
  days: Array.from({ length: 7 }, (_, i) => ({
    day: i as 0 | 1 | 2 | 3 | 4 | 5 | 6,
    slots: {
      morning: [],
      midday: [],
      evening: [],
    },
  })),
});

export const useStore = create<StoreState>((set, get) => ({
  schedule: createEmptySchedule(),
  language: 'en',
  monthlyPrice: 0,

  setSchedule: (schedule) => {
    const pricing = priceFromSchedule(schedule, BREADS);
    set({ schedule, monthlyPrice: pricing.monthlyTotal });
    saveToStorage('schedule', schedule);
  },

  updateDaySlot: (day, slot, items) => {
    const newSchedule = { ...get().schedule };
    const daySchedule = newSchedule.days.find((d) => d.day === day);
    if (daySchedule) {
      daySchedule.slots[slot] = items;
    }
    const pricing = priceFromSchedule(newSchedule, BREADS);
    set({ schedule: newSchedule, monthlyPrice: pricing.monthlyTotal });
    saveToStorage('schedule', newSchedule);
  },

  setAddress: (address) => {
    set({ address });
    saveToStorage('address', address);
  },

  setDeliveryWindowPreference: (pref) => {
    set({ deliveryWindowPreference: pref });
    saveToStorage('deliveryWindowPreference', pref);
  },

  setStartDate: (date) => {
    set({ startDate: date });
    saveToStorage('startDate', date);
  },

  setLanguage: (lang) => {
    set({ language: lang });
    saveToStorage('language', lang);
  },

  setSubscription: (subscription) => {
    set({ subscription });
    saveToStorage('subscription', subscription);
  },

  clearDraft: () => {
    set({
      schedule: createEmptySchedule(),
      address: undefined,
      deliveryWindowPreference: undefined,
      startDate: undefined,
      monthlyPrice: 0,
    });
    saveToStorage('schedule', createEmptySchedule());
    saveToStorage('address', undefined);
    saveToStorage('deliveryWindowPreference', undefined);
    saveToStorage('startDate', undefined);
  },

  loadFromStorage: () => {
    const schedule = loadFromStorage('schedule', createEmptySchedule());
    const address = loadFromStorage<Address | undefined>('address', undefined);
    const deliveryWindowPreference = loadFromStorage<DeliveryWindowPreference | undefined>(
      'deliveryWindowPreference',
      undefined
    );
    const startDate = loadFromStorage<string | undefined>('startDate', undefined);
    const language = loadFromStorage<Language>('language', 'en');
    const subscription = loadFromStorage<Subscription | undefined>('subscription', undefined);

    const pricing = priceFromSchedule(schedule, BREADS);

    set({
      schedule,
      address,
      deliveryWindowPreference,
      startDate,
      language,
      subscription,
      monthlyPrice: pricing.monthlyTotal,
    });
  },
}));
