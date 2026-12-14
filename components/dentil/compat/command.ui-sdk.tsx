'use client';

// The UI SDK version of `command.tsx`, with the same API. The registry installs it in place of `command.tsx` in UI SDK
// projects, where `@/components/ui/command` is UI SDK's command menu rather than cmdk.

import * as React from 'react';

import {
  CommandEmpty,
  CommandGroup,
  CommandInput as CommandSearchInput,
  CommandItem as CommandOption,
  CommandList,
  Command as CommandRoot,
  CommandSeparator,
} from '@/components/ui/command';

export { CommandEmpty, CommandGroup, CommandList, CommandSeparator };

/** Scores an item against the search: 0 hides it, and a higher score ranks it higher. */
export type CommandFilter = (value: string, search: string, keywords?: string[]) => number;

export interface CommandProps {
  /** How the search narrows the items. `false` keeps every item, for results filtered elsewhere. */
  filter?: CommandFilter | false;
  /** Whether arrow keys wrap from the last item to the first. */
  loop?: boolean;
  /** The search text. Pass it with `onSearchChange` to control it. */
  search?: string;
  onSearchChange?: (search: string) => void;
  className?: string;
  children?: React.ReactNode;
}

type RootFilter = React.ComponentProps<typeof CommandRoot>['filter'];

// cmdk scores an item from its value and keywords and keeps every item while the search is empty. This does the same.
function toRootFilter(filter: CommandFilter | false | undefined): RootFilter {
  if (filter === false) return false;
  if (!filter) return undefined;
  return (item, query) => (query ? filter(item.value, query, item.keywords) : true);
}

export function Command({ filter, loop, search, onSearchChange, className, children }: CommandProps) {
  return (
    <CommandRoot
      filter={toRootFilter(filter)}
      loop={loop}
      autoHighlight
      query={search}
      onQueryChange={onSearchChange && ((query) => onSearchChange(query))}
      className={className}>
      {children}
    </CommandRoot>
  );
}

export interface CommandInputProps {
  placeholder?: string;
  autoFocus?: boolean;
  className?: string;
  ref?: React.Ref<HTMLInputElement>;
}

/** The search field. Its text is `Command`'s `search`. */
export function CommandInput(props: CommandInputProps) {
  return <CommandSearchInput {...props} />;
}

export interface CommandItemProps extends Omit<React.ComponentProps<'div'>, 'onSelect' | 'value'> {
  /** Identifies the item, and is what the filter matches. */
  value?: string;
  /** More words the filter matches. */
  keywords?: string[];
  disabled?: boolean;
  /** Runs when the item is chosen with a click or Enter. */
  onSelect?: () => void;
}

/** An item. The highlighted one has `data-selected="true"` (cmdk) or `data-highlighted` (UI SDK). */
export function CommandItem({ onSelect, ...props }: CommandItemProps) {
  return <CommandOption {...props} onSelect={onSelect && (() => void onSelect())} />;
}
