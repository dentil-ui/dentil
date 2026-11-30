'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';

import { CopyIcon } from './copy-button';

export function CopySkillButton({ skill }: { skill: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <Button
      type="button"
      className="self-start"
      onClick={async () => {
        await navigator.clipboard.writeText(skill);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}>
      <CopyIcon copied={copied} />
      {/* The hidden copy of the longer label holds the width, so the button doesn't shrink to "Copied". */}
      <span className="grid text-center *:[grid-area:1/1]">
        <span aria-hidden className="invisible">
          Copy skill
        </span>
        <span aria-live="polite">{copied ? 'Copied' : 'Copy skill'}</span>
      </span>
    </Button>
  );
}
