import { Bread, TimeSlot } from '../lib/types';

export const BREADS: Bread[] = [
  {
    id: 'matnaqash',
    name: 'Matnaqash',
    nameHy: 'Մատնաքաշ',
    emoji: '🫓',
    unitPrice: 300,
    unitWeightGr: 400,
  },
  {
    id: 'qari-hac',
    name: 'Qari Hac',
    nameHy: 'Քարի հաց',
    emoji: '🍞',
    unitPrice: 250,
    unitWeightGr: 500,
  },
  {
    id: 'hrazdan-hac',
    name: 'Hrazdan Hac',
    nameHy: 'Հրազդան հաց',
    emoji: '🥖',
    unitPrice: 280,
    unitWeightGr: 450,
  },
  {
    id: 'cut-bread',
    name: 'Cut Bread',
    nameHy: 'Կտրած հաց',
    emoji: '🍞',
    unitPrice: 320,
    unitWeightGr: 600,
  },
  {
    id: 'lavash',
    name: 'Lavash',
    nameHy: 'Լավաշ',
    emoji: '🫓',
    unitPrice: 200,
    unitWeightGr: 300,
  },
  {
    id: 'baguette',
    name: 'Baguette',
    nameHy: 'Բագետ',
    emoji: '🥖',
    unitPrice: 350,
    unitWeightGr: 400,
  },
];

export const TIME_SLOTS: TimeSlot[] = [
  {
    id: 'morning',
    label: 'Morning',
    labelHy: 'Առավոտ',
    timeRange: '08:00–11:00',
    timeRangeHy: '08:00–11:00',
  },
  {
    id: 'midday',
    label: 'Midday',
    labelHy: 'Կեսօր',
    timeRange: '12:00–15:00',
    timeRangeHy: '12:00–15:00',
  },
  {
    id: 'evening',
    label: 'Evening',
    labelHy: 'Երեկո',
    timeRange: '18:00–21:00',
    timeRangeHy: '18:00–21:00',
  },
];

export const DAYS_OF_WEEK = [
  { id: 0, short: 'Mon', shortHy: 'Երկ', full: 'Monday', fullHy: 'Երկուշաբթի' },
  { id: 1, short: 'Tue', shortHy: 'Երք', full: 'Tuesday', fullHy: 'Երեքշաբթի' },
  { id: 2, short: 'Wed', shortHy: 'Չրք', full: 'Wednesday', fullHy: 'Չորեքշաբթի' },
  { id: 3, short: 'Thu', shortHy: 'Հնգ', full: 'Thursday', fullHy: 'Հինգշաբթի' },
  { id: 4, short: 'Fri', shortHy: 'Ուր', full: 'Friday', fullHy: 'Ուրբաթ' },
  { id: 5, short: 'Sat', shortHy: 'Շբթ', full: 'Saturday', fullHy: 'Շաբաթ' },
  { id: 6, short: 'Sun', shortHy: 'Կիր', full: 'Sunday', fullHy: 'Կիրակի' },
];

export const YEREVAN_DISTRICTS = [
  'Ajapnyak',
  'Arabkir',
  'Avan',
  'Davtashen',
  'Erebuni',
  'Kanaker-Zeytun',
  'Kentron',
  'Malatia-Sebastia',
  'Nork-Marash',
  'Nor Nork',
  'Shengavit',
  'Qanaqer-Zeytun',
];
