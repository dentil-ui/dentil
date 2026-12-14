// Generates registry.json from the files under components/ so the file lists can't drift, and registry.ui-sdk.json,
// the same items for UI SDK projects. See `uiSdkRegistry` below.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { transformAsChild } from '@shadcn/registry/internal/transformers/transform-aschild';
import * as prettier from 'prettier';

const root = 'components/dentil/data-table';

// `*.ui-sdk.tsx` files are UI SDK twins of the file beside them. They only ship in the UI SDK registry.
const isTwin = (path) => path.endsWith('.ui-sdk.tsx');
const twinOf = (path) => path.replace(/\.tsx$/, '.ui-sdk.tsx');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return isTwin(path) ? [] : [path];
  });
}

const file = (path, type = typeOf(path)) => ({ path, type, target: path });

function typeOf(path) {
  if (path.endsWith('.ts')) return 'registry:lib';
  if (path.endsWith('.tsx')) return 'registry:component';
  return 'registry:file';
}

const core = [
  'types.ts',
  'primitives.tsx',
  'hooks.ts',
  'error.tsx',
  'tabs.tsx',
  'display.tsx',
  'actions-button.tsx',
  'date-cell.tsx',
  'context-menu.tsx',
  'row-menu-content.tsx',
  'selection-action-bar.tsx',
  'data-table.tsx',
  'router.tsx',
].map((name) => file(`${root}/${name}`));

const filter = [`${root}/filters.tsx`, ...walk(`${root}/filter`).sort()].map((path) => file(path));

const modals = walk('components/dentil/modals')
  .sort()
  .map((path) => file(path));

const sheets = walk('components/dentil/sheets')
  .sort()
  .map((path) => file(path));

const folder = (name) =>
  walk(`components/dentil/${name}`)
    .sort()
    .map((path) => file(path));

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'dentil',
  homepage: process.env.REGISTRY_HOMEPAGE ?? 'https://dentil.dev',
  items: [
    {
      name: 'data-table',
      type: 'registry:block',
      title: 'Data Table',
      description:
        'Server-driven TanStack data table with row links, sorting, offset or cursor pagination, tabs, column visibility, context menus, split view, expandable rows and cross-page selection.',
      dependencies: ['@tanstack/react-table@^8.21.3', 'lucide-react'],
      registryDependencies: ['button', 'checkbox', 'dropdown-menu', 'context-menu'],
      files: core,
    },
    {
      name: 'data-table-filter',
      type: 'registry:block',
      title: 'Data Table Filter',
      description:
        'Linear-style filter bar (text, option, multi-option, number, date and async options) that reads and writes the data table query.',
      dependencies: ['date-fns', 'lucide-react'],
      registryDependencies: [
        '@dentil/data-table',
        '@dentil/compat-calendar',
        '@dentil/compat-command',
        'button',
        'checkbox',
        'input',
        'popover',
        'separator',
        'slider',
        'tabs',
      ],
      files: filter,
    },
    {
      name: 'data-table-url-state',
      type: 'registry:hook',
      title: 'Data Table URL State',
      description: 'useState replacement that syncs the data table query to the URL with history.replaceState.',
      registryDependencies: ['@dentil/data-table'],
      files: [file(`${root}/use-table-query-state.ts`, 'registry:hook')],
    },
    {
      name: 'modals',
      type: 'registry:block',
      title: 'Modals',
      description:
        'Promise-based modal registry: await openModal(key, props) for a typed result, with lazy-loaded contents and stacking.',
      dependencies: ['lucide-react'],
      registryDependencies: ['button', 'dialog'],
      files: modals,
    },
    {
      name: 'sheets',
      type: 'registry:block',
      title: 'Sheets',
      description:
        'Promise-based sheet registry: await openSheet(key, props) for a typed result, with lazy-loaded contents, stacking, minimizing and draft retention.',
      dependencies: ['lucide-react'],
      registryDependencies: ['button', 'input', 'sheet'],
      files: sheets,
    },
    {
      name: 'date-picker',
      type: 'registry:block',
      title: 'Date Picker',
      description:
        'Single-date and range picker with range presets, date shortcuts, billing cycles, min and max dates, an Apply step, and Date or unix timestamp values.',
      dependencies: ['date-fns', 'lucide-react'],
      registryDependencies: ['@dentil/compat-calendar', 'button', 'input', 'popover'],
      files: folder('date-picker'),
    },
    {
      name: 'date',
      type: 'registry:component',
      title: 'Date',
      description:
        'Compact date formatted in a time zone you supply. Accepts unix seconds, milliseconds, ISO strings or Date, and can underline the date to open that zone beside UTC.',
      registryDependencies: ['popover', 'hover-card'],
      files: folder('date'),
    },
    {
      name: 'object-timeline',
      type: 'registry:component',
      title: 'Object Timeline',
      description: 'Vertical event list with an icon, title, description, date and an optional action on the title.',
      files: folder('object-timeline'),
    },
    {
      name: 'object-header',
      type: 'registry:component',
      title: 'Object Header',
      description:
        'A record page header row: the object type with an icon, stacked avatars for the people viewing the record, and dashed copy buttons for the page URL and the object ID.',
      files: folder('object-header'),
    },
    {
      name: 'description-list',
      type: 'registry:component',
      title: 'Description List',
      description:
        'Term and detail pairs in one or two columns, built from an array or composed by hand, with links, copy buttons, a "Show more" section and a vertical layout for narrow panels.',
      dependencies: ['lucide-react'],
      registryDependencies: ['@dentil/link'],
      files: folder('description-list'),
    },
    {
      name: 'invoice-table',
      type: 'registry:component',
      title: 'Invoice Table',
      description:
        'Invoice line items table with optional quantity, unit price and tax columns, prorated lines, grouped plan changes, a totals footer, and an optional per-line allocation column for credit notes and part payments.',
      dependencies: ['lucide-react'],
      registryDependencies: ['table', '@dentil/currency-input'],
      files: folder('invoice-table'),
    },
    {
      name: 'select-search',
      type: 'registry:component',
      title: 'Select Search',
      description: 'Searchable single-select combobox built on Popover and Command.',
      dependencies: ['lucide-react'],
      registryDependencies: ['@dentil/compat-command', 'button', 'popover'],
      files: folder('select-search'),
    },
    {
      name: 'async-select',
      type: 'registry:component',
      title: 'Async Select',
      description:
        'Searchable single-select combobox that loads options from an async fetcher, with debounced search, preloading and custom option rendering.',
      dependencies: ['lucide-react'],
      registryDependencies: ['@dentil/compat-command', 'button', 'popover'],
      files: folder('async-select'),
    },
    {
      name: 'country-select',
      type: 'registry:component',
      title: 'Country Select',
      description:
        'Searchable country picker with ISO 3166-1 codes, localized names from Intl.DisplayNames, preferred countries listed first, and optional flags.',
      dependencies: ['country-flag-icons@^1.6.14'],
      registryDependencies: ['@dentil/select-search'],
      files: folder('country-select'),
    },
    {
      name: 'address-input',
      type: 'registry:component',
      title: 'Address Input',
      description:
        'Postal address fields that start from a country, with state lists for the US, Canada and Australia and your own lists for any other country.',
      registryDependencies: ['input', 'native-select', '@dentil/country-select'],
      files: folder('address-input'),
    },
    {
      name: 'phone-input',
      type: 'registry:component',
      title: 'Phone Input',
      description: 'International phone number input with a flag country picker that returns E.164 numbers.',
      dependencies: ['react-phone-number-input@^3.4.16', 'lucide-react'],
      registryDependencies: ['input'],
      files: folder('phone-input'),
    },
    {
      name: 'currency-input',
      type: 'registry:component',
      title: 'Currency Input',
      description:
        'Money input that reads and writes minor units, with the currency symbol and decimal places taken from Intl and an optional searchable currency picker.',
      dependencies: ['lucide-react', 'react-number-format@^5.4.5'],
      registryDependencies: ['input-group', '@dentil/select-search'],
      files: folder('currency-input'),
    },
    {
      name: 'dob-input',
      type: 'registry:component',
      title: 'Date of Birth Input',
      description: 'DD / MM / YYYY date of birth fields that auto-advance and only emit real dates.',
      dependencies: ['react-number-format@^5.4.5'],
      registryDependencies: ['input-group'],
      files: folder('dob-input'),
    },
    {
      name: 'switch-label',
      type: 'registry:component',
      title: 'Switch Label',
      description: 'Labeled switch with an optional description aligned to the control or the label text.',
      registryDependencies: ['switch', 'label'],
      files: folder('switch-label'),
    },
    {
      name: 'color-picker',
      type: 'registry:component',
      title: 'Color Picker',
      description:
        'Hex color input that reads and writes a 6-digit hex, with a swatch that opens a saturation and hue picker.',
      dependencies: ['react-colorful@^5.8.1'],
      registryDependencies: ['button', 'input-group', 'popover'],
      files: folder('color-picker'),
    },
    {
      name: 'link',
      type: 'registry:component',
      title: 'Link',
      description:
        'Text link with a chevron that turns into an arrow on hover, an external variant that opens a new tab, and a linkComponent prop for your router.',
      dependencies: ['lucide-react'],
      files: folder('link'),
    },
    {
      name: 'badge',
      type: 'registry:component',
      title: 'Badge',
      description:
        'Small status label with theme-aware default, secondary, outline and destructive variants, fixed color variants from red to zinc, and a compact size.',
      dependencies: ['@radix-ui/react-slot@^1.2.3', 'class-variance-authority@^0.7.1'],
      files: folder('badge'),
    },
    {
      name: 'dashboard-layout',
      type: 'registry:component',
      title: 'Dashboard Layout',
      description:
        'Page layout for dashboards: a full-bleed container, a page header, section and table headers, a two-column chart grid, and a main pane with a sidebar, with shared 1px borders between bordered blocks.',
      dependencies: ['@radix-ui/react-slot@^1.2.3'],
      files: folder('dashboard-layout'),
    },
    {
      name: 'charts',
      type: 'registry:block',
      title: 'Charts',
      description:
        'Dashboard metric charts on Recharts: a headline with a period-over-period change badge, line charts with previous-period comparisons that stop at today, a category share bar, and a hook that fetches when a chart scrolls into view.',
      dependencies: ['recharts@^3.8.0', 'lucide-react'],
      registryDependencies: ['chart', '@dentil/badge', '@dentil/link'],
      files: folder('charts'),
    },
    {
      name: 'json-viewer',
      type: 'registry:component',
      title: 'JSON Viewer',
      description:
        'Collapsible JSON tree in your theme tokens, with object IDs rendered as links and the date behind unix timestamps on hover.',
      dependencies: ['lucide-react'],
      registryDependencies: ['hover-card', '@dentil/date'],
      files: folder('json-viewer'),
    },
    {
      name: 'compat-command',
      type: 'registry:component',
      title: 'Command (compat)',
      description:
        "The command menu other dentil items use: one API over cmdk in Radix and Base UI projects and UI SDK's command menu in UI SDK projects.",
      registryDependencies: ['command'],
      files: [file('components/dentil/compat/command.tsx')],
    },
    {
      name: 'compat-calendar',
      type: 'registry:component',
      title: 'Calendar (compat)',
      description:
        "The calendar other dentil items use: one Date-based API over react-day-picker in Radix and Base UI projects and UI SDK's calendar in UI SDK projects.",
      dependencies: ['date-fns'],
      registryDependencies: ['calendar'],
      files: [file('components/dentil/compat/calendar.tsx')],
    },
  ],
};

writeFileSync('registry.json', JSON.stringify(registry, null, 2) + '\n');
console.log(`registry.json: ${registry.items.map((i) => `${i.name} (${i.files.length} files)`).join(', ')}`);

// UI SDK projects (shadcn styles `ui-sdk-*`) get their own copy of every item, built to public/r/ui-sdk. It differs in
// two ways:
// - A file with a `.ui-sdk.tsx` twin ships the twin, written to the same target.
// - `asChild` is rewritten to the `render` prop UI SDK parts take. The shadcn CLI does this when it installs an item
//   into a Base UI project but not yet a UI SDK one, so this runs the CLI's own transform as if for Base UI.
// The rewritten files are staged in .registry/ui-sdk, which `shadcn build registry.ui-sdk.json` reads.
const staging = '.registry/ui-sdk';
const prettierConfig = await prettier.resolveConfig('components/dentil/compat/command.tsx');

async function stage(path) {
  const source = existsSync(twinOf(path)) ? twinOf(path) : path;
  let code = readFileSync(source, 'utf8');
  if (path.endsWith('.tsx')) {
    code = await transformAsChild(code, { filename: path, raw: code, config: { style: 'base-nova' } });
    code = await prettier.format(code, { ...prettierConfig, filepath: path });
  }
  const staged = join(staging, path);
  mkdirSync(dirname(staged), { recursive: true });
  writeFileSync(staged, code);
  return staged;
}

rmSync(staging, { recursive: true, force: true });
const uiSdkRegistry = {
  ...registry,
  items: await Promise.all(
    registry.items.map(async (item) => ({
      ...item,
      files: await Promise.all(item.files.map(async (f) => ({ ...f, path: await stage(f.path), target: f.path }))),
    }))
  ),
};

writeFileSync('registry.ui-sdk.json', JSON.stringify(uiSdkRegistry, null, 2) + '\n');
console.log(`registry.ui-sdk.json: staged in ${staging}`);
