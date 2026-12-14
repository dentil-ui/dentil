export interface ChangelogEntry {
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  title: string;
  /** Registry items the entry touches. */
  items: string[];
  /** One sentence per change. Wrap code in backticks. Start a change that needs consumer edits with "Breaking:". */
  changes: string[];
}

/** Newest first. Rendered at /docs/changelog and linked from /llms.txt. */
export const changelog: ChangelogEntry[] = [
  {
    date: '2026-12-08',
    title: 'UI SDK support',
    items: [
      '@dentil/compat-command',
      '@dentil/compat-calendar',
      '@dentil/data-table',
      '@dentil/data-table-filter',
      '@dentil/date-picker',
      '@dentil/select-search',
      '@dentil/async-select',
      '@dentil/phone-input',
      '@dentil/sheets',
    ],
    changes: [
      'Every item installs and builds in projects with a UI SDK style (`ui-sdk-*`). Point `@dentil` in `components.json` at `https://dentil.dev/r/{style}/{name}.json` to get the UI SDK build. Radix and Base UI projects get the same files as before from either URL.',
      "`@dentil/compat-command` and `@dentil/compat-calendar`: the command menu and calendar the other items use, with one API over cmdk and react-day-picker in Radix and Base UI projects and over UI SDK's own components in UI SDK projects. Items that need them install them.",
      '`@dentil/date-picker`, `@dentil/select-search`, `@dentil/async-select` and `@dentil/data-table-filter` use the compat command menu and calendar instead of `@/components/ui/command` and `@/components/ui/calendar` directly. They work the same.',
      "`@dentil/data-table-filter`: the date filter's calendar picks a range the way the date picker does. A press starts a new range unless one has a start and no end. It no longer sits inside a command list, and `react-day-picker` is no longer a direct dependency.",
      '`@dentil/data-table-filter`: highlighted items show their checkbox and arrow when the command menu marks the highlight with `data-highlighted`, as UI SDK does, as well as `data-selected`.',
      '`@dentil/select-search` and `@dentil/async-select`: extra props are typed from your `Button` rather than a plain `button`.',
      "`@dentil/phone-input` and the filter bar's text and number inputs pass `Input` a string value and no `defaultValue`, as UI SDK's `Input` requires.",
      '`@dentil/sheets`: a sheet ignores interactions inside an overlay stacked on it, but no longer mistakes its own content for one, so Escape closes it in UI SDK projects. A refused close calls `cancel()` where the sheet passes one.',
      '`@dentil/data-table`: a row context menu renders into the body in UI SDK projects, where popups otherwise stay in place and would put a `div` inside `tbody`.',
    ],
  },
  {
    date: '2026-11-30',
    title: 'Sheet minimize animation',
    items: ['@dentil/sheets'],
    changes: [
      '`@dentil/sheets`: minimizing a sheet slides it out like a close does, instead of removing it in one frame, and its tab rises into the dock.',
      "`@dentil/sheets`: the dock no longer jumps sideways when a sheet finishes closing and the page's scrollbar comes back. While scrolling is locked it is offset by the hidden scrollbar's width, read from Radix's `--removed-body-scroll-bar-size`.",
      '`@dentil/sheets`: each minimized sheet in the dock shows a panel-open icon before its title, in place of a minus sign that read as a stray line, so it says that clicking reopens the sheet.',
    ],
  },
  {
    date: '2026-11-25',
    title: 'JSON viewer copy button',
    items: ['@dentil/json-viewer'],
    changes: [
      '`@dentil/json-viewer`: `copy` shows a button in the top-right corner that copies `data` as indented JSON, and `onCopy` is called with the copied text.',
    ],
  },
  {
    date: '2026-11-24',
    title: 'Currency input hydration',
    items: ['@dentil/currency-input'],
    changes: [
      "`@dentil/currency-input`: without `currencies`, the picker reads `Intl.supportedValuesOf('currency')` only after hydration, so a server render no longer mismatches a browser with a different currency list.",
    ],
  },
  {
    date: '2026-11-24',
    title: 'Object header',
    items: ['@dentil/object-header'],
    changes: [
      '`@dentil/object-header`: `ObjectHeader`, `ObjectHeaderCopyButton` and `ObjectHeaderPresence`, a record page header row with the object type, stacked avatars for the people viewing the record, and copy buttons for the page URL and the object ID.',
    ],
  },
  {
    date: '2026-11-24',
    title: 'Dashboard layout',
    items: ['@dentil/dashboard-layout'],
    changes: [
      '`@dentil/dashboard-layout`: `DashboardContainer`, `DashboardHeader`, `DashboardHeading`, `DashboardSubheading`, `DashboardGrid`, `DashboardSplit`, `DashboardSplitMain`, `DashboardSplitSidebar`, `DashboardSection`, `DashboardSectionHeader`, `DashboardSectionContent`, `DashboardSectionTitle` and `DashboardTableHeader`, page layout blocks that let bordered children such as tables and sidebars share a 1px edge.',
    ],
  },
  {
    date: '2026-11-17',
    title: 'Charts',
    items: ['@dentil/charts'],
    changes: [
      '`@dentil/charts`: `LineChart`, a metric over time with a headline, a period-over-period change badge, any number of lines and previous-period comparisons, and a "View more" footer. Lines stop at the last bucket that has started.',
      '`@dentil/charts`: `CategoryBarChart`, a total split into categories with a stacked share bar and a row per category that can link elsewhere.',
      '`@dentil/charts`: `Chart`, `ChartHeader`, `ChartContent` and `ChartFooter` for composing your own Recharts plot, plus `getPercentChange`, `formatChartDate`, `maskFuture` and `useInViewFetch`, which fetches once a chart scrolls into view.',
    ],
  },
  {
    date: '2026-11-17',
    title: 'Data table cell alignment',
    items: ['@dentil/data-table'],
    changes: [
      "Breaking: `@dentil/data-table`: cell content is vertically centered within the cell's 40px minimum height. Set column `meta.itemAlign` to `'start'` to keep it top-aligned.",
    ],
  },
  {
    date: '2026-11-17',
    title: 'Badge',
    items: ['@dentil/badge'],
    changes: [
      '`@dentil/badge`: `Badge`, a status label with theme variants (`default`, `secondary`, `outline`, `destructive`), fixed color variants from `red` to `zinc`, and a `sm` size. `asChild` renders it as a link. The first letter is capitalized.',
    ],
  },
  {
    date: '2026-11-17',
    title: 'Address region select type size',
    items: ['@dentil/address-input'],
    changes: [
      '`@dentil/address-input`: the country and region selects match the text fields, at `text-base` on small screens and `text-sm` from `md`.',
    ],
  },
  {
    date: '2026-11-16',
    title: 'Data table bottom border',
    items: ['@dentil/data-table'],
    changes: [
      'Breaking: `@dentil/data-table`: a table with no pagination or "Show more" footer no longer draws a line under the last row. Pass `showBottomBorder` to draw it.',
    ],
  },
  {
    date: '2026-11-16',
    title: 'Invoice table proration and plan changes',
    items: ['@dentil/invoice-table'],
    changes: [
      '`@dentil/invoice-table`: `InvoiceLine.proration` shows a prorated line as "17 of 31 days of $20.00" after its period, so it no longer has to borrow the struck-through `originalAmount`, which now documents discounts.',
      '`@dentil/invoice-table`: `lines` also takes an `InvoiceLineGroup`, a heading row with an optional net `amount` and its lines indented under it, for the credit and charge of a plan upgrade or downgrade. `isInvoiceLineGroup` tells groups from lines.',
      '`@dentil/invoice-table`: the muted line under a description is now `data-slot="invoice-table-detail"`, with the period inside it as `invoice-table-period` and the proration as `invoice-table-proration`.',
      '`@dentil/invoice-table`: `formatInvoicePeriod` writes regular spaces around the dash, fixing a hydration mismatch where Node put thin spaces and the browser didn’t.',
    ],
  },
  {
    date: '2026-11-16',
    title: 'JSON Viewer',
    items: ['@dentil/json-viewer'],
    changes: [
      '`@dentil/json-viewer`: `JsonViewer`, a collapsible JSON tree with `defaultExpandDepth`, `getHref` and `linkComponent` to link object IDs, and timestamps that show their date in a `timezone` and UTC on hover.',
    ],
  },
  {
    date: '2026-11-16',
    title: 'Description list',
    items: ['@dentil/description-list'],
    changes: [
      '`@dentil/description-list`: `Descriptions`, term and detail pairs in one or two columns built from an array, with links through your `linkComponent`, copy buttons, a "Show more" section and a vertical layout. The `DescriptionList`, `DescriptionTerm`, `DescriptionDetails`, `DescriptionListColumns` and `DescriptionCopyButton` primitives are exported for custom layouts.',
    ],
  },
  {
    date: '2026-11-16',
    title: 'Link',
    items: ['@dentil/link'],
    changes: [
      '`@dentil/link`: `Link`, a text link with a chevron that turns into an arrow on hover, an `external` variant that opens a new tab, and a `linkComponent` prop for `next/link` or your router.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Install into components/dentil',
    items: ['@dentil/*'],
    changes: [
      'Breaking: every item now installs into `components/dentil/<item>/` instead of `components/<item>/`, so imports become `@/components/dentil/<item>/…`. Existing installs keep working where they are. Re-adding an item writes a fresh copy to the new folder, so move any edits (such as your `modals/registry.tsx` and `sheets/registry.tsx` entries) across and delete the old folder.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Column alignment',
    items: ['@dentil/data-table'],
    changes: [
      "`@dentil/data-table`: column `meta.verticalAlign` (`'top' | 'middle' | 'bottom'`) sets where cells sit when the row is taller than them. The default is `'middle'`, as before.",
      "`@dentil/data-table`: column `meta.align` also takes `'center'`.",
    ],
  },
  {
    date: '2026-11-07',
    title: 'Data table without a toolbar',
    items: ['@dentil/data-table'],
    changes: [
      '`@dentil/data-table`: with no `toolbar`, `toolbarActions`, `showDisplay` or `tabs`, the table no longer draws a border above its header.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Date hover on Base UI',
    items: ['@dentil/date'],
    changes: [
      '`@dentil/date`: `hover` now opens a `HoverCard` instead of a `Popover`, so it builds on Base UI styles and hovering never moves focus. Now depends on `hover-card`.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Currency picker',
    items: ['@dentil/currency-input', '@dentil/select-search'],
    changes: [
      '`@dentil/currency-input`: `onCurrencyChange` turns the currency code into a picker, and `currencies` limits its list. `searchable` opens it as a `SelectSearch` popover filtered by code or name. Switching to a currency with different decimal places keeps the amount on screen and emits it in the new minor units. Now depends on `lucide-react` and `@dentil/select-search`.',
      '`@dentil/select-search`: an option `icon` can be a component, such as a Lucide icon, or any React node. It is shown before the label in the list and on the trigger.',
      '`@dentil/select-search`: options take a `description`, shown muted in the list and matched by search. `renderValue` replaces the trigger content, and `align` and `contentClassName` position and size the popover.',
      '`@dentil/currency-input`: in the searchable list, each currency code sits in a fixed-width column so the names line up.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Date popover hover and placement',
    items: ['@dentil/date'],
    changes: [
      '`@dentil/date`: `hover` opens the time-zone popover on hover and keeps it open while the pointer is over the popover. `side` and `align` set where it opens.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Date',
    items: ['@dentil/date'],
    changes: [
      '`@dentil/date`: `Date`, a compact date formatted in a time zone you supply, from unix seconds, milliseconds, an ISO string or a `Date`. `showTimezone` underlines the date and opens a popover with that zone and the UTC time. `formatDate` and `toDate` parse the same values.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Invoice table',
    items: ['@dentil/invoice-table'],
    changes: [
      '`@dentil/invoice-table`: `InvoiceTable`, an invoice line items table with optional quantity, unit price and tax columns, a totals footer, and an optional per-line allocation column for credit notes and part payments.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Async select',
    items: ['@dentil/async-select'],
    changes: [
      '`@dentil/async-select`: `AsyncSelect`, a searchable combobox that loads options from an async fetcher, with debounced search, preloading and custom option rendering.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Object timeline',
    items: ['@dentil/object-timeline'],
    changes: [
      '`@dentil/object-timeline`: `ObjectTimeline`, a vertical event list with an icon, title, description, date and an optional action on the title.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Color picker',
    items: ['@dentil/color-picker'],
    changes: [
      '`@dentil/color-picker`: `ColorPicker`, a hex color input that reads and writes a 6-digit hex, with a swatch that opens a saturation and hue picker. With no valid hex, the picker opens on a random color.',
    ],
  },
  {
    date: '2026-11-07',
    title: 'Switch label',
    items: ['@dentil/switch-label'],
    changes: [
      '`@dentil/switch-label`: `SwitchLabel`, a switch with a clickable label and an optional description aligned to the control or the label text.',
    ],
  },
  {
    date: '2026-11-06',
    title: 'Preferred countries and flags',
    items: ['@dentil/country-select', '@dentil/select-search'],
    changes: [
      '`@dentil/country-select`: `preferredCountries` lists those ISO codes first, ahead of the alphabetical list.',
      '`@dentil/country-select`: `showFlags` draws a flag beside each country, in the list and on the trigger.',
      '`@dentil/select-search`: `groups` renders options in groups with a separator between them. The separator hides while searching.',
      '`@dentil/select-search`: an option `icon` is shown before the label.',
    ],
  },
  {
    date: '2026-11-05',
    title: 'Date picker and form inputs',
    items: [
      '@dentil/date-picker',
      '@dentil/select-search',
      '@dentil/country-select',
      '@dentil/address-input',
      '@dentil/phone-input',
      '@dentil/currency-input',
      '@dentil/dob-input',
    ],
    changes: [
      '`@dentil/date-picker`: `DatePicker`, `SingleDatePicker` and `DateRangePicker`, with range presets, date shortcuts, billing cycles, min and max dates, an Apply step, and `Date` or unix timestamp values.',
      '`@dentil/select-search`: `SelectSearch`, a searchable single-select combobox.',
      '`@dentil/country-select`: `CountrySelect`, with ISO 3166-1 codes and names from `Intl.DisplayNames`.',
      '`@dentil/address-input`: `AddressInput`, with state lists for the US, Canada and Australia and a `regions` prop for any other country.',
      '`@dentil/phone-input`: `PhoneInput`, which returns E.164 numbers.',
      '`@dentil/currency-input`: `CurrencyInput`, which reads and writes minor units.',
      '`@dentil/dob-input`: `DOBInput`, which only emits real dates.',
    ],
  },
  {
    date: '2026-10-11',
    title: 'Initial release',
    items: [
      '@dentil/data-table',
      '@dentil/data-table-filter',
      '@dentil/data-table-url-state',
      '@dentil/modals',
      '@dentil/sheets',
    ],
    changes: [
      '`@dentil/data-table`: `DataTable` with row links, server-side sorting, offset or cursor pagination, tabs, column visibility, context menus, split view, expandable rows and cross-page selection.',
      '`@dentil/data-table-filter`: Linear-style filter bar adapted from bazza/ui. Ships its MIT license as `components/data-table/filter/LICENSE.md`.',
      '`@dentil/data-table-url-state`: `useTableQueryState`, which syncs the table query to the URL.',
      '`@dentil/modals`: promise-based modal registry with lazy-loaded contents and stacking.',
      '`@dentil/sheets`: the same registry for side sheets, plus minimize-to-dock and draft retention.',
      'Every item works with Radix styles (`new-york`, `radix-*`) and Base UI styles (`base-*`).',
    ],
  },
];
