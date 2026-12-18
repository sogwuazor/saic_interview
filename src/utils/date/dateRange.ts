import moment, { type Moment } from 'moment';

export interface DateRange {
  start: Moment;
  end: Moment;
}

export interface DatePreset {
  label: string;
  getRange: (today: Moment) => DateRange;
}

export const DISPLAY_FORMAT = 'MMM D, YYYY'; // Apr 19, 2026
export const LONG_FORMAT = 'dddd, MMMM D, YYYY'; // for screen readers
export const MONTH_FORMAT = 'MMMM YYYY';
/** Use this format for API query params. */
export const ISO_FORMAT = 'YYYY-MM-DD';

export function buildMonthGrid(month: Moment): Moment[] {
  const first = month.clone().startOf('month').startOf('week');
  return (Array.from({ length: 42 }, (_, i) => first.clone().add(i, 'day')));
}

export const parseISODate = (s: string): Moment => moment(s, ISO_FORMAT, true);

// Week boundaries follow moment's locale (Sunday-Saturday for the default 'en' locale,
// which matches the dashboard's Apr 19 - Apr 25 range).
export const DEFAULT_PRESETS: DatePreset[] = [
  {
    label: 'This week',
    getRange: (t) => ({
      start: t.clone().startOf('week'), end: t.clone().endOf('week').startOf('day'),
    }),
  },
  {
    label: 'Last week',
    getRange: (t) => {
      const w = t.clone().subtract(1, 'week');
      return {
        start: w.clone().startOf('week'), end: w.clone().endOf('week').startOf('day'),
      };
    },
  },
  {
    label: 'Last 7 days',
    getRange: (t) => ({
      start: t.clone().subtract(6, 'day'), end: t.clone(),
    }),
  },
  {
    label: 'Last 30 days',
    getRange: (t) => ({
      start: t.clone().subtract(29, 'day'), end: t.clone(),
    }),
  },
  {
    label: 'This month',
    getRange: (t) => ({
      start: t.clone().startOf('month'), end: t.clone().endOf('month').startOf('day'),
    }),
  },
  {
    label: 'Last month',
    getRange: (t) => {
      const m = t.clone().subtract(1, 'month');
      return {
        start: m.clone().startOf('month'), end: m.clone().endOf('month').startOf('day'),
      };
    },
  },
];
