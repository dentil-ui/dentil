'use client';

// The UI SDK version of `calendar.tsx`, with the same API. The registry installs it in place of `calendar.tsx` in UI SDK
// projects, where `@/components/ui/calendar` is UI SDK's calendar rather than react-day-picker. UI SDK takes ISO date
// strings, so this converts at the edges.

import { format, parseISO } from 'date-fns';
import * as React from 'react';

import { Calendar as CalendarRoot } from '@/components/ui/calendar';

export interface CalendarRange {
  from?: Date;
  to?: Date;
}

interface SharedCalendarProps {
  /** The month shown first. */
  defaultMonth?: Date;
  /** The earliest day that can be picked. */
  min?: Date;
  /** The latest day that can be picked. */
  max?: Date;
  /** Whether no day can be picked. */
  disabled?: boolean;
  /** How many months show side by side. */
  numberOfMonths?: number;
  autoFocus?: boolean;
  className?: string;
}

export interface SingleCalendarProps extends SharedCalendarProps {
  mode: 'single';
  selected?: Date;
  /** Runs with the picked day, or `undefined` when the picked day is cleared. */
  onSelect: (date: Date | undefined) => void;
}

export interface RangeCalendarProps extends SharedCalendarProps {
  mode: 'range';
  /** The range to show. A range with only `from` shows its start. */
  selected?: CalendarRange;
  /** Runs with each day picked. The caller decides how it changes the range. */
  onDayClick: (day: Date) => void;
}

export type CalendarProps = SingleCalendarProps | RangeCalendarProps;

const toISODate = (date: Date) => format(date, 'yyyy-MM-dd');

function shared({ defaultMonth, min, max, disabled, numberOfMonths, className }: SharedCalendarProps) {
  return {
    defaultMonth: defaultMonth ? format(defaultMonth, 'yyyy-MM') : undefined,
    min: min ? toISODate(min) : undefined,
    max: max ? toISODate(max) : undefined,
    disabled,
    months: numberOfMonths,
    className,
  };
}

export function Calendar(props: CalendarProps) {
  if (props.mode === 'range') return <RangeCalendar {...props} />;
  const { selected, onSelect } = props;
  return (
    <CalendarRoot
      mode="single"
      value={selected ? toISODate(selected) : null}
      onValueChange={(value) => onSelect(typeof value === 'string' ? parseISO(value) : undefined)}
      {...shared(props)}
    />
  );
}

// UI SDK reports a range once both ends are picked. The first press is its anchor, reported by `onAnchorChange`, so
// each press reaches `onDayClick` the way react-day-picker reports it.
function RangeCalendar(props: RangeCalendarProps) {
  const { selected, onDayClick } = props;
  const anchor = React.useRef<string | null>(null);
  return (
    <CalendarRoot
      mode="range"
      value={selected?.from && selected.to ? [toISODate(selected.from), toISODate(selected.to)] : null}
      onAnchorChange={(next) => {
        if (!next) return;
        anchor.current = next;
        onDayClick(parseISO(next));
      }}
      onValueChange={(value) => {
        if (!Array.isArray(value)) return;
        const [start, end] = value;
        onDayClick(parseISO(anchor.current === start ? end : start));
        anchor.current = null;
      }}
      {...shared(props)}
    />
  );
}
