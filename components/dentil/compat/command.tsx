'use client';

// The command menu dentil components use, built on the project's `@/components/ui/command`. Radix and Base UI
// projects use cmdk there; `command.ui-sdk.tsx` is the same API for UI SDK projects, whose command menu is its own.
// The registry ships the right file for the project's style, so components import from here and work with either.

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

interface SearchState {
  search?: string;
  onSearchChange?: (search: string) => void;
}

const SearchContext = React.createContext<SearchState>({});

export function Command({ filter, loop, search, onSearchChange, className, children }: CommandProps) {
  const state = React.useMemo(() => ({ search, onSearchChange }), [search, onSearchChange]);
  return (
    <SearchContext.Provider value={state}>
      <CommandRoot shouldFilter={filter !== false} filter={filter || undefined} loop={loop} className={className}>
        {children}
      </CommandRoot>
    </SearchContext.Provider>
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
  const { search, onSearchChange } = React.useContext(SearchContext);
  return <CommandSearchInput {...props} value={search} onValueChange={onSearchChange} />;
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
  return <CommandOption {...props} onSelect={onSelect && (() => onSelect())} />;
}
