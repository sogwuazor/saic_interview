import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import moment, { type Moment } from 'moment';
import {
  DEFAULT_PRESETS,
  DISPLAY_FORMAT,
  ISO_FORMAT,
  LONG_FORMAT,
  MONTH_FORMAT,
  buildMonthGrid,
  parseISODate,
  type DatePreset,
  type DateRange,
} from './dateRange';
import Icon from '../icons.tsx';

import './DateRangePicker.css';

type Field = 'start' | 'end';

export interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  presets?: DatePreset[];
  minDate?: Moment;
  maxDate?: Moment;
  /** Override "today" (useful for tests and Storybook). */
  today?: Moment;
  ariaLabel?: string;
  className?: string;
}

const ARROW_DELTAS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
};

export function DateRangePicker({
                                  value,
                                  onChange,
                                  presets = DEFAULT_PRESETS,
                                  minDate,
                                  maxDate,
                                  today: todayProp,
                                  ariaLabel = 'Date range',
                                  className = '',
                                }: DateRangePickerProps) {
  const popoverId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<Field, HTMLButtonElement | null>>({ start: null, end: null });

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Field>('start');
  const [draft, setDraft] = useState<DateRange>(() => cloneRange(value));
  const [viewMonth, setViewMonth] = useState<Moment>(() => value.start.clone().startOf('month'));
  const [focusDate, setFocusDate] = useState<Moment | null>(null);

  const today = moment(todayProp).startOf('day');
  const grid = useMemo(() => buildMonthGrid(viewMonth), [viewMonth]);
  const weekdays = moment.weekdaysMin(true); // locale-aware, starts on the locale's first weekday

  const isDisabled = (d: Date) =>
    (minDate !== undefined && d.isBefore(minDate, 'day')) ||
    (maxDate !== undefined && d.isAfter(maxDate, 'day'));

  // Open (or switch) to a specific field. Clicking the field that is already open closes it.
  const openFor = (field: Field) => {
    if (open && active === field) {
      close();
      return;
    }
    const base = open ? draft : value;
    if (!open) setDraft(cloneRange(value));
    setActive(field);
    const target = field === 'start' ? base.start : base.end;
    setViewMonth(target.clone().startOf('month'));
    setFocusDate(target.clone());
    setOpen(true);
  };

  const close = (returnFocus = false) => {
    setOpen(false);
    setFocusDate(null);
    if (returnFocus) triggerRefs.current[active]?.focus();
  };

  const commit = (range: DateRange) => {
    onChange({ start: range.start.clone().startOf('day'), end: range.end.clone().startOf('day') });
    close(true);
  };

  const handleDayClick = (day: Date) => {
    if (isDisabled(day)) return;
    if (!day.isSame(viewMonth, 'month')) setViewMonth(day.clone().startOf('month'));

    if (active === 'start') {
      const end = day.isAfter(draft.end, 'day') ? day.clone() : draft.end;
      setDraft({ start: day.clone(), end });
      setActive('end');
    } else if (day.isBefore(draft.start, 'day')) {
      commit({ start: day, end: draft.start }); // picked an end before the start: swap
    } else {
      commit({ start: draft.start, end: day });
    }
  };

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Move DOM focus to the focused date (keyboard navigation + on open).
  useEffect(() => {
    if (!open || !focusDate) return;
    popoverRef.current
      ?.querySelector<HTMLButtonElement>(`[data-date="${focusDate.format(ISO_FORMAT)}"]`)
      ?.focus();
  }, [open, focusDate, viewMonth]);

  const onRootKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      e.stopPropagation();
      close(true);
    }
  };

  const onGridKeyDown = (e: ReactKeyboardEvent) => {
    const delta = ARROW_DELTAS[e.key];
    const iso = (e.target as HTMLElement).dataset.date;
    if (delta === undefined || !iso) return;
    e.preventDefault();
    const next = parseISODate(iso).add(delta, 'day');
    if (isDisabled(next)) return;
    if (!next.isSame(viewMonth, 'month')) setViewMonth(next.clone().startOf('month'));
    setFocusDate(next);
  };

  // Roving tabindex: one day in the grid is tabbable.
  const anchor = active === 'start' ? draft.start : draft.end;
  const tabStop =
    grid.find((d) => d.isSame(anchor, 'day') && d.isSame(viewMonth, 'month')) ??
    viewMonth.clone().startOf('month');

  const triggerProps = {
    'aria-haspopup': 'dialog' as const,
    'aria-expanded': open,
    'aria-controls': open ? popoverId : undefined,
  };

  return (
    <div ref={rootRef} className={`drp ${className}`.trim()} onKeyDown={onRootKeyDown}>
      <div className={`drp-trigger${open ? ' is-open' : ''}`} role="group" aria-label={ariaLabel}>
        <button
          type="button"
          className="drp-part drp-icon"
          aria-label="Choose date range"
          onClick={() => (open ? close() : openFor('start'))}
          {...triggerProps}
        >
          <Icon name='calendar'/>
        </button>

        <button
          type="button"
          ref={(el) => {
            triggerRefs.current.start = el;
          }}
          className={`drp-part drp-date${open && active === 'start' ? ' is-active' : ''}`}
          aria-label={`Start date, ${value.start.format(LONG_FORMAT)}`}
          onClick={() => openFor('start')}
          {...triggerProps}
        >
          {value.start.format(DISPLAY_FORMAT)}
        </button>

        <span className="drp-sep" aria-hidden="true">
          –
        </span>

        <button
          type="button"
          ref={(el) => {
            triggerRefs.current.end = el;
          }}
          className={`drp-part drp-date${open && active === 'end' ? ' is-active' : ''}`}
          aria-label={`End date, ${value.end.format(LONG_FORMAT)}`}
          onClick={() => openFor('end')}
          {...triggerProps}
        >
          {value.end.format(DISPLAY_FORMAT)}
        </button>

        <button
          type="button"
          className="drp-part drp-chevron"
          aria-label={open ? 'Close date range' : 'Open date range'}
          onClick={() => (open ? close() : openFor('start'))}
          {...triggerProps}
        >
          <ChevronIcon flipped={open} />
        </button>
      </div>

      {open && (
        <div
          id={popoverId}
          ref={popoverRef}
          className="drp-popover"
          role="dialog"
          aria-label="Choose date range"
        >
          <div className="drp-presets">
            {presets.map((p) => (
              <button key={p.label} type="button" className="drp-preset" onClick={() => commit(p.getRange(today))}>
                {p.label}
              </button>
            ))}
          </div>

          <div className="drp-calendar">
            <div className="drp-fields" role="tablist" aria-label="Which date to set">
              {(['start', 'end'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active === f}
                  className={`drp-field${active === f ? ' is-active' : ''}`}
                  onClick={() => {
                    setActive(f);
                    setViewMonth(draft[f].clone().startOf('month'));
                    setFocusDate(draft[f].clone());
                  }}
                >
                  <span className="drp-field-label">{f === 'start' ? 'Start date' : 'End date'}</span>
                  <span className="drp-field-value">{draft[f].format(DISPLAY_FORMAT)}</span>
                </button>
              ))}
            </div>

            <div className="drp-month-bar">
              <button type="button" className="drp-nav" aria-label="Previous month" onClick={() => setViewMonth(viewMonth.clone().subtract(1, 'month'))}>
                <span aria-hidden="true">‹</span>
              </button>
              <div className="drp-month-label" aria-live="polite">
                {viewMonth.format(MONTH_FORMAT)}
              </div>
              <button type="button" className="drp-nav" aria-label="Next month" onClick={() => setViewMonth(viewMonth.clone().add(1, 'month'))}>
                <span aria-hidden="true">›</span>
              </button>
            </div>

            <div className="drp-weekdays" aria-hidden="true">
              {weekdays.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>

            <div className="drp-grid" role="grid" aria-label={viewMonth.format(MONTH_FORMAT)} onKeyDown={onGridKeyDown}>
              {grid.map((day) => {
                const isStart = day.isSame(draft.start, 'day');
                const isEnd = day.isSame(draft.end, 'day');
                const inRange = day.isBetween(draft.start, draft.end, 'day', '()');
                const isToday = day.isSame(today, 'day');
                const classes = [
                  'drp-day',
                  !day.isSame(viewMonth, 'month') && 'is-outside',
                  isToday && 'is-today',
                  isStart && 'is-start',
                  isEnd && 'is-end',
                  inRange && 'is-in-range',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <button
                    key={day.format(ISO_FORMAT)}
                    type="button"
                    role="gridcell"
                    data-date={day.format(ISO_FORMAT)}
                    className={classes}
                    disabled={isDisabled(day)}
                    tabIndex={day.isSame(tabStop, 'day') ? 0 : -1}
                    aria-label={day.format(LONG_FORMAT)}
                    aria-selected={isStart || isEnd || inRange}
                    aria-current={isToday ? 'date' : undefined}
                    onClick={() => handleDayClick(day)}
                  >
                    {day.date()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// moment objects are mutable, so the draft always works on clones.
const cloneRange = (r: DateRange): DateRange => ({ start: r.start.clone(), end: r.end.clone() });

function ChevronIcon({ flipped }: { flipped: boolean }) {
  return (<Icon name={'chevronDown'} style={{ transform: flipped ? 'rotate(180deg)' : undefined, transition: 'transform 120ms ease' }}/>)
}
