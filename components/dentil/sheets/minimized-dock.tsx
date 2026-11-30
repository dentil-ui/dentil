'use client';

import { PanelRightOpen, X } from 'lucide-react';

import { Button } from '@/components/ui/button';

import type { SheetDescriptor } from './context';
import { sheetMaxWidths } from './shell';

/** `billing.invoices-create` → `Billing invoices create` */
function humanize(key: string) {
  const text = key
    .split(/[.\-_]/)
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

interface MinimizedSheetsDockProps {
  stack: SheetDescriptor[];
  onRestore: (id: string) => void;
}

export function MinimizedSheetsDock({ stack, onRestore }: MinimizedSheetsDockProps) {
  const minimized = stack.filter((sheet) => sheet.minimized && sheet.open);
  if (minimized.length === 0) return null;

  // Sit beside the open sheet rather than underneath it. The stock sheet is 75vw wide up to its max width.
  const top = [...stack].reverse().find((sheet) => !sheet.minimized && sheet.open);
  const width = top ? sheetMaxWidths[top.size] : 0;
  const offset = !top ? '0' : width === Infinity ? '-75vw' : `calc(-1 * min(75vw, ${width}px))`;
  // While a modal locks scrolling, the page's scrollbar is hidden and the viewport is wider. A sheet sits flush with
  // that edge, so the dock lines up beside it as is. Once no sheet is open, the dock moves in by the hidden scrollbar's
  // width, so it doesn't jump sideways when the scrollbar comes back at the end of a closing sheet's exit animation.
  const right = top ? '1rem' : 'calc(1rem + var(--removed-body-scroll-bar-size, 0px))';

  // Number repeated titles so they can be told apart.
  const seen = new Map<string, number>();
  const labelled = minimized.map((sheet) => {
    const title = sheet.title ?? humanize(sheet.key);
    const count = seen.get(title) ?? 0;
    seen.set(title, count + 1);
    return { sheet, label: count === 0 ? title : `${title} (${count + 1})` };
  });

  return (
    <div
      data-slot="sheet-dock"
      // Modal sheets disable pointer events on the body, so the dock opts back in.
      // Only the move beside a sheet animates. `right` changes in step with the scrollbar, so it must not transition.
      className="pointer-events-auto fixed bottom-4 z-50 flex flex-col gap-2 transition-[translate] duration-200 ease-out"
      style={{ right, translate: offset }}>
      {labelled.map(({ sheet, label }) => (
        <div
          key={sheet.id}
          className="bg-card text-card-foreground animate-in fade-in-0 slide-in-from-bottom-2 motion-reduce:slide-in-from-bottom-0 flex items-center gap-2 rounded-md border py-1.5 pr-1.5 pl-3 shadow-lg transition-shadow duration-200 hover:shadow-xl">
          <button
            type="button"
            onClick={() => onRestore(sheet.id)}
            className="flex flex-1 items-center gap-2 text-left text-sm font-medium">
            <PanelRightOpen aria-hidden className="text-muted-foreground size-4" />
            {label}
          </button>
          <Button
            variant="ghost"
            size="icon-xs"
            className="hover:bg-destructive/10 hover:text-destructive"
            aria-label={`Close ${label}`}
            onClick={() => sheet.close()}>
            <X />
          </Button>
        </div>
      ))}
    </div>
  );
}
