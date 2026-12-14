'use client';

// The UI SDK version of `row-menu-content.tsx`. UI SDK renders popups in place, in the top layer. A row's menu sits
// beside its <tr>, and a <div> inside <tbody> is invalid HTML, so this renders it into the body instead.

import * as React from 'react';

import { ContextMenuContent } from '@/components/ui/context-menu';

export function RowMenuContent(props: React.ComponentProps<typeof ContextMenuContent>) {
  return <ContextMenuContent container={typeof document === 'undefined' ? null : document.body} {...props} />;
}
