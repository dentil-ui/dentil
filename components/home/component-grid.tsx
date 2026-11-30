import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { docsGroups, getDocsGroup } from '@/lib/site';

/** Every docs page as a cell in a bordered grid, one grid per group in `docsGroups`. */
export function ComponentGrid() {
  return docsGroups.map((group) => {
    const id = `group-${group.toLowerCase().replace(/\s+/g, '-')}`;
    const entries = getDocsGroup(group);
    return (
      <section key={group} aria-labelledby={id} className="border-b">
        <div className="mx-auto max-w-7xl border-x">
          <div className="flex items-center justify-between border-b px-5 py-4 md:px-8">
            <h2 id={id} className="text-sm font-medium">
              {group}
            </h2>
            <span className="text-muted-foreground font-mono text-xs">{entries.length}</span>
          </div>
          {/* Each cell draws its right and bottom edge. The negative margin hides the ones on the outer edge. */}
          <div className="overflow-hidden">
            <div className="-me-px -mb-px grid sm:grid-cols-2 lg:grid-cols-3">
              {entries.map((doc) => (
                <Link
                  key={doc.href}
                  href={doc.href}
                  className="group hover:bg-muted/40 flex flex-col gap-2 border-e border-b px-5 py-6 transition-colors md:px-8">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-medium">{doc.title}</h3>
                    <ArrowRight className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-[color,translate] group-hover:translate-x-0.5" />
                  </div>
                  <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">{doc.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  });
}
