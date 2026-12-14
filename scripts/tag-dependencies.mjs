// Runs after `shadcn build`. Rewrites each @dentil/<name> registry dependency in public/r to a full URL tagged with the
// item that pulls it in, so proxy.ts can tell a dependency fetch from a direct install. registry.json keeps the names.
// Items in public/r/ui-sdk, the UI SDK build, point at their own tree.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.REGISTRY_URL ?? process.env.REGISTRY_HOMEPAGE ?? 'https://dentil.dev';

function tag(dir, prefix) {
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.json') || file === 'registry.json') continue;
    const path = join(dir, file);
    const item = JSON.parse(readFileSync(path, 'utf8'));
    if (item.registryDependencies) {
      item.registryDependencies = item.registryDependencies.map((dependency) => {
        const name = dependency.match(/^@dentil\/(.+)$/)?.[1];
        return name ? `${base}/r/${prefix}${name}.json?via=${item.name}` : dependency;
      });
    }
    // The UI SDK build reads its files from a staging folder. `path` names the file as it is in the repo.
    for (const f of item.files ?? []) if (f.target) f.path = f.target;
    writeFileSync(path, JSON.stringify(item, null, 2) + '\n');
  }
}

tag('public/r', '');
tag('public/r/ui-sdk', 'ui-sdk/');
