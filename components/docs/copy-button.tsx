'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/utils';

const swap = 'transition-[opacity,scale,filter] duration-200 ease-out-strong';
const hidden = 'scale-75 opacity-0 blur-[2px]';

/** Copy and check icons stacked in one cell, crossfading so the swap reads as one icon changing. */
export function CopyIcon({ copied, className }: { copied: boolean; className?: string }) {
  return (
    <span aria-hidden className="grid *:[grid-area:1/1]">
      <Copy className={cn(swap, className, copied && hidden)} />
      <Check className={cn(swap, className, !copied && hidden)} />
    </span>
  );
}

export function CopyButton({ value, onCopy, className }: { value: string; onCopy?: () => void; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={copied ? 'Copied' : 'Copy to clipboard'}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        onCopy?.();
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className={cn(
        'text-muted-foreground hover:text-foreground hover:bg-muted ease-out-strong inline-flex size-7 items-center justify-center rounded-md transition-[color,background-color,scale] duration-150 active:scale-[0.94]',
        className
      )}>
      <CopyIcon copied={copied} className="size-3.5" />
    </button>
  );
}
