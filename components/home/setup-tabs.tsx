'use client';

import type { ReactNode } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Both panels stay mounted in the same grid cell, so the box is as tall as the taller one and switching tabs
// doesn't move the page. The inactive one is `invisible`, which also hides it from screen readers.
const panel = '[grid-area:1/1] data-[state=inactive]:invisible';

/** The hero's setup paths: the agent skill, or the install command. */
export function SetupTabs({ agent, human }: { agent: ReactNode; human: ReactNode }) {
  return (
    <Tabs defaultValue="agent" className="gap-3">
      <TabsList>
        <TabsTrigger value="agent">For agents</TabsTrigger>
        <TabsTrigger value="human">For humans</TabsTrigger>
      </TabsList>
      <div className="grid">
        <TabsContent value="agent" forceMount className={panel}>
          {agent}
        </TabsContent>
        <TabsContent value="human" forceMount className={panel}>
          {human}
        </TabsContent>
      </div>
    </Tabs>
  );
}
