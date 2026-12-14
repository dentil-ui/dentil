import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { CopySkillButton } from '@/components/docs/copy-skill-button';
import { InstallCommand } from '@/components/docs/install-command';
import { A, C, P } from '@/components/docs/page-shell';
import { Step, Steps } from '@/components/docs/steps';
import { ComponentGrid } from '@/components/home/component-grid';
import { DashboardShowcase } from '@/components/home/dashboard-showcase';
import { DentilDefinition } from '@/components/home/dentil-definition';
import { SetupTabs } from '@/components/home/setup-tabs';
import { getAgentSkill } from '@/lib/agent-skill';
import { changelog } from '@/lib/changelog';
import { registryItemUrl, siteConfig } from '@/lib/site';

export default async function Home() {
  const skill = await getAgentSkill();
  const latest = changelog[0];

  return (
    <main>
      <section className="border-b">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 border-x px-5 pt-16 pb-14 md:px-8 md:pt-24">
          {latest && (
            <Link
              href="/docs/changelog"
              className="group text-muted-foreground hover:text-foreground flex w-fit items-center gap-2 text-sm transition-colors">
              <span className="bg-muted text-foreground rounded border px-1.5 py-0.5 font-mono text-xs">
                {latest.date}
              </span>
              {latest.title}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
          <h1 className="max-w-5xl text-5xl font-semibold tracking-tighter text-balance md:text-7xl md:leading-[1.02]">
            Production dashboard primitives for shadcn/ui
          </h1>
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <p className="text-muted-foreground max-w-xl text-lg leading-relaxed text-pretty">
              Data tables, charts, modals, sheets, date pickers and form inputs you install with the shadcn CLI and own
              outright. They build on stock shadcn/ui primitives, so they pick up your theme and work in any React
              framework.
            </p>
            <SetupTabs
              agent={
                <div className="flex flex-col items-start gap-3">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Give your coding agent the dentil skill, then ask it for a data table, a chart or a sheet.
                  </p>
                  <CopySkillButton skill={skill} />
                </div>
              }
              human={<InstallCommand items={['@dentil/data-table']} />}
            />
          </div>
        </div>
      </section>

      <section aria-label="Example dashboard" className="border-b">
        <div className="bg-brand mx-auto max-w-7xl border-x text-black">
          {/* A dentil molding: background-coloured teeth hanging into the band. */}
          <div
            aria-hidden
            className="h-3 bg-[repeating-linear-gradient(90deg,var(--background)_0_14px,transparent_14px_28px)]"
          />
          <div className="flex flex-col gap-4 px-3 pt-6 pb-5 sm:px-6 md:px-8 md:pt-10">
            <DashboardShowcase />
          </div>
        </div>
      </section>

      <div id="components" className="scroll-mt-14">
        <ComponentGrid />
      </div>

      <section aria-labelledby="install" className="border-b">
        <div className="mx-auto max-w-7xl border-x px-5 py-16 md:px-8 md:py-24">
          <div className="flex max-w-3xl flex-col gap-6">
            <h2 id="install" className="scroll-mt-20 text-3xl font-semibold tracking-tight">
              Get started
            </h2>
            <div className="flex flex-col gap-3">
              <h3 id="agent-skill" className="scroll-mt-20 font-medium">
                Set up with your AI
              </h3>
              <P>
                Give your coding agent the dentil skill, then ask it to add a data table, modals, sheets or form inputs.
                Paste it into the chat, or save it as <C>.cursor/skills/dentil/SKILL.md</C> or{' '}
                <C>.claude/skills/dentil/SKILL.md</C> so the agent uses it whenever dentil comes up. Agents can also
                read it from <C>{siteConfig.url}/skill.md</C>.
              </P>
              <CopySkillButton skill={skill} />
            </div>
            <div className="text-muted-foreground flex items-center gap-3 text-sm">
              <span aria-hidden className="bg-border h-px flex-1" />
              or
              <span aria-hidden className="bg-border h-px flex-1" />
            </div>
            <h3 className="-mb-2 font-medium">Set up manually</h3>
            <Steps>
              <Step
                title="Install a component"
                description={
                  <>
                    dentil is in the <A href="https://ui.shadcn.com/docs/directory">shadcn registry directory</A>, so
                    the CLI resolves <C>@dentil</C> names with no setup and adds any stock shadcn/ui components they
                    need. Requires React 19 and Tailwind v4, with a Radix, Base UI or UI SDK style.
                  </>
                }>
                <InstallCommand title="By name" items={['@dentil/data-table']} />
                <InstallCommand
                  title="By URL, for older CLI versions"
                  items={[registryItemUrl('@dentil/data-table')]}
                />
              </Step>
              <Step
                title="Read the docs"
                description={
                  <>
                    Each <A href="#components">component</A> has a page with setup steps, live examples and an API
                    reference.
                  </>
                }
              />
            </Steps>
          </div>
        </div>
      </section>

      <section aria-label="What's a dentil?" className="border-b">
        <div className="mx-auto max-w-7xl border-x">
          <DentilDefinition />
        </div>
      </section>
    </main>
  );
}
