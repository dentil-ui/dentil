'use client';

// The calendar dentil components use, built on the project's `@/components/ui/calendar`. Radix and Base UI projects
// use react-day-picker there; `calendar.ui-sdk.tsx` is the same API for UI SDK projects, whose calendar is its own.
// The registry ships the right file for the project's style, so components import from here and work with either.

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

export function Calendar(props: CalendarProps) {
  const { defaultMonth, min, max, disabled, numberOfMonths, autoFocus, className } = props;
  const shared = {
    defaultMonth,
    disabled: disabled ? true : [...(min ? [{ before: min }] : []), ...(max ? [{ after: max }] : [])],
    numberOfMonths,
    autoFocus,
    className,
  };

  if (props.mode === 'single') {
    return <CalendarRoot mode="single" selected={props.selected} onSelect={props.onSelect} {...shared} />;
  }

  const { selected, onDayClick } = props;
  return (
    <CalendarRoot
      mode="range"
      selected={selected?.from ? { from: selected.from, to: selected.to } : undefined}
      onSelect={(_, day) => onDayClick(day)}
      {...shared}
    />
  );
}
