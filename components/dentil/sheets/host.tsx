'use client';

import { Suspense } from 'react';

import type { SheetDescriptor } from './context';
import { sheetRegistry } from './registry';
import { SheetLoading, SheetShell } from './shell';

export function SheetHost({ stack, onMinimize }: { stack: SheetDescriptor[]; onMinimize: (id: string) => void }) {
  // Closing and minimized sheets still render, shut, so they play the exit animation before their content unmounts.
  // Neither counts towards depth.
  const shown = stack.filter((descriptor) => descriptor.open && !descriptor.minimized);

  return stack.map((descriptor) => {
    const Content = sheetRegistry[descriptor.key];
    const index = shown.indexOf(descriptor);
    const depth = index === -1 ? 0 : shown.length - 1 - index;

    return (
      <SheetShell
        key={descriptor.id}
        descriptor={descriptor.minimized ? { ...descriptor, open: false } : descriptor}
        depth={depth}
        onMinimize={() => onMinimize(descriptor.id)}>
        <Suspense fallback={<SheetLoading />}>
          <Content {...descriptor.props} sheetId={descriptor.id} close={descriptor.close} />
        </Suspense>
      </SheetShell>
    );
  });
}
