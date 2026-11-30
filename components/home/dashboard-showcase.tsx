'use client';

import {
  Banknote,
  ChartLine,
  CreditCard,
  FileText,
  Home,
  Mail,
  Pencil,
  RotateCcw,
  Settings,
  Users,
  Webhook,
} from 'lucide-react';
import { useState } from 'react';

import { CategoryBarChart } from '@/components/dentil/charts/category-bar-chart';
import { LineChart } from '@/components/dentil/charts/line-chart';
import {
  DashboardContainer,
  DashboardGrid,
  DashboardHeader,
  DashboardHeading,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
  DashboardSubheading,
  DashboardTableHeader,
} from '@/components/dentil/dashboard-layout/dashboard-layout';
import { DataTable } from '@/components/dentil/data-table/data-table';
import type { TableQuery } from '@/components/dentil/data-table/types';
import { DateRangePicker } from '@/components/dentil/date-picker/date-picker';
import { JsonViewer } from '@/components/dentil/json-viewer/json-viewer';
import { ObjectTimeline } from '@/components/dentil/object-timeline/object-timeline';
import { useSheet } from '@/components/dentil/sheets';
import { Button } from '@/components/ui/button';
import { DEMO_NOW, DEMO_UPDATED_AT, revenue, revenueTotals, subscriptionsByPlan } from '@/lib/demo/charts';
import { invoiceColumns } from '@/lib/demo/columns';
import { useInvoices } from '@/lib/demo/invoices';
import { cn } from '@/lib/utils';

const currency = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const formatPence = (pence: number) => currency.format(pence / 100);

const nav = [
  { label: 'Home', icon: Home },
  { label: 'Billing', icon: FileText, active: true },
  { label: 'Payments', icon: CreditCard },
  { label: 'Customers', icon: Users },
  { label: 'Reports', icon: ChartLine },
  { label: 'Webhooks', icon: Webhook },
  { label: 'Settings', icon: Settings },
];

const event = {
  id: 'evt_3QX9bT2Lk9mT8pR7',
  type: 'invoice.paid',
  created: DEMO_NOW - 12 * 60,
  data: {
    object: {
      id: 'in_1042',
      number: 'WS-1042',
      customer: 'cus_R8fK2mQ7xLp4Vn',
      amount_paid: 125000,
      currency: 'gbp',
      status: 'paid',
    },
  },
  livemode: true,
};

/** A billing dashboard assembled from dentil components, shown in a browser window on the home page. */
export function DashboardShowcase() {
  const [query, setQuery] = useState<TableQuery>({});
  const [period, setPeriod] = useState<{ start: Date | undefined; end: Date | undefined }>();
  const { data, hasMore, loading, fetching } = useInvoices(query);
  const { openSheet } = useSheet();

  return (
    <div className="bg-background text-foreground overflow-hidden rounded-xl border shadow-2xl shadow-black/20">
      <div className="bg-muted/40 flex h-10 items-center gap-3 border-b px-4">
        <div aria-hidden className="flex gap-1.5">
          <span className="bg-foreground/15 size-2.5 rounded-full" />
          <span className="bg-foreground/15 size-2.5 rounded-full" />
          <span className="bg-foreground/15 size-2.5 rounded-full" />
        </div>
        <span className="text-muted-foreground truncate font-mono text-xs">acme.example/billing</span>
      </div>

      <div className="flex">
        <nav aria-label="Demo app" className="hidden w-48 shrink-0 flex-col gap-0.5 border-r p-3 lg:flex">
          <div className="mb-3 flex items-center gap-2 px-2 py-1 text-sm font-semibold">
            <span aria-hidden className="bg-foreground size-5 rounded-md" />
            Acme
          </div>
          {nav.map(({ label, icon: Icon, active }) => (
            <span
              key={label}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm',
                active ? 'bg-muted text-foreground font-medium' : 'text-muted-foreground'
              )}>
              <Icon className="size-4" />
              {label}
            </span>
          ))}
        </nav>

        <div className="min-w-0 flex-1 overflow-hidden">
          <DashboardContainer>
            <DashboardHeader>
              <DashboardHeading asChild>
                <h3>Billing</h3>
              </DashboardHeading>
              <div className="flex flex-wrap items-center gap-2">
                <DateRangePicker value={period} onChange={setPeriod} showQuickSelect className="w-60" />
                <Button
                  variant="outline"
                  className="font-normal"
                  onClick={() =>
                    openSheet(
                      'edit-details',
                      {
                        title: 'Edit account',
                        description: 'Click outside to minimize this sheet to the dock.',
                        defaultValues: { name: 'Acme Ltd' },
                      },
                      { size: 'md', minimizable: true, title: 'Acme Ltd' }
                    )
                  }>
                  <Pencil />
                  Edit account
                </Button>
              </div>
            </DashboardHeader>

            <DashboardSection>
              <DashboardSectionHeader>
                <DashboardSubheading>Overview</DashboardSubheading>
              </DashboardSectionHeader>
              <DashboardGrid className="lg:grid-cols-2 lg:divide-x">
                <DashboardSectionContent>
                  <LineChart
                    title="Revenue"
                    value={revenueTotals.current}
                    previousValue={revenueTotals.previous}
                    formatValue={formatPence}
                    data={revenue}
                    series={[
                      { key: 'value', label: 'This period' },
                      { key: 'previous', label: 'Previous period', comparison: true, dateKey: 'previousDate' },
                    ]}
                    unit="day"
                    now={DEMO_NOW}
                    timezone="Europe/London"
                    locale="en-GB"
                    updatedAt={DEMO_UPDATED_AT}
                  />
                </DashboardSectionContent>
                <DashboardSectionContent>
                  <CategoryBarChart
                    title="Subscriptions by plan"
                    meta="Today"
                    items={subscriptionsByPlan}
                    locale="en-GB"
                  />
                </DashboardSectionContent>
              </DashboardGrid>
            </DashboardSection>

            <DashboardTableHeader>
              <DashboardSubheading>Invoices</DashboardSubheading>
            </DashboardTableHeader>
            <DataTable
              columns={invoiceColumns}
              data={data ?? []}
              loading={loading}
              fetching={fetching}
              hasMore={hasMore}
              query={query}
              setQuery={setQuery}
              showPagination
              url={(invoice) => `#${invoice.id}`}
              tabs={[
                { label: 'Open', query: { status: 'open' } },
                { label: 'Paid', query: { status: 'paid' } },
                { label: 'Draft', query: { status: 'draft' } },
              ]}
              tabsOptions={{ allPosition: 'start' }}
            />

            <DashboardGrid className="lg:grid-cols-2 lg:divide-x">
              <DashboardSection>
                <DashboardSectionHeader>
                  <DashboardSubheading>Recent activity</DashboardSubheading>
                </DashboardSectionHeader>
                <DashboardSectionContent>
                  <ObjectTimeline
                    items={[
                      {
                        id: 'created',
                        icon: CreditCard,
                        title: 'Payment created from invoice WS-1042',
                        date: '18 Nov, 14:02',
                      },
                      {
                        id: 'sent',
                        icon: Mail,
                        iconClassName: 'text-primary',
                        title: 'Receipt sent to ada@example.com',
                        description: 'Delivered',
                        date: '18 Nov, 14:03',
                      },
                      { id: 'paid', icon: Banknote, title: 'Payment succeeded', date: '18 Nov, 14:18' },
                      {
                        id: 'refund',
                        icon: RotateCcw,
                        iconClassName: 'text-destructive',
                        title: '£25.00 refunded to the customer',
                        description: 'Requested by the customer',
                        date: '18 Nov, 14:26',
                      },
                    ]}
                  />
                </DashboardSectionContent>
              </DashboardSection>
              <DashboardSection>
                <DashboardSectionHeader>
                  <DashboardSubheading>Latest event</DashboardSubheading>
                </DashboardSectionHeader>
                <DashboardSectionContent>
                  <JsonViewer data={event} defaultExpandDepth={3} timezone="Europe/London" locale="en-GB" />
                </DashboardSectionContent>
              </DashboardSection>
            </DashboardGrid>
          </DashboardContainer>
        </div>
      </div>
    </div>
  );
}
