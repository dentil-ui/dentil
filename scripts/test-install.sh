#!/usr/bin/env bash
# Installs every @dentil item into fresh Next.js and Vite apps, on a Radix, a Base UI and a UI SDK style, from a locally
# served registry, then builds them.
# This is the only check that catches a missing registryDependencies entry or an import that only resolves here.
set -euo pipefail

port="${PORT:-4321}"
root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"

cd "$root"
# Dependency URLs in public/r point here rather than at production. `npm run build` regenerates them.
REGISTRY_URL="http://127.0.0.1:$port" npm run registry:build
items=$(node -p "require('./registry.json').items.map((item) => '@dentil/' + item.name).join(' ')")

# 127.0.0.1 rather than localhost: Node resolves localhost to ::1, and http.server only listens on IPv4.
python3 -m http.server "$port" --bind 127.0.0.1 -d public >/dev/null 2>&1 &
server=$!
trap 'kill "$server"; rm -rf "$work"' EXIT
for _ in {1..40}; do curl -sf "http://127.0.0.1:$port/r/registry.json" >/dev/null && break || sleep 0.25; done

for base in radix base ui-sdk; do
  # UI SDK projects get the build in public/r/ui-sdk. dentil.dev picks it from /r/{style}/{name}.json (see proxy.ts),
  # which a static server can't, so this names the folder.
  if [ "$base" = ui-sdk ]; then registry="http://127.0.0.1:$port/r/ui-sdk/{name}.json"; else registry="http://127.0.0.1:$port/r/{name}.json"; fi
  for template in next vite; do
    app="$base-$template"
    echo "::group::$app"
    (cd "$work" && npx --yes shadcn@latest init -t "$template" -b "$base" -p nova -n "$app" -y --no-monorepo </dev/null)
    cd "$work/$app"
    node -e '
      const fs = require("fs");
      const config = JSON.parse(fs.readFileSync("components.json", "utf8"));
      config.registries = { "@dentil": process.argv[1] };
      fs.writeFileSync("components.json", JSON.stringify(config, null, 2));
    ' "$registry"
    # shellcheck disable=SC2086
    npx --yes shadcn@latest add $items -y -o </dev/null
    npm run build
    cd "$root"
    echo "::endgroup::"
  done
done

echo "Installed and built with radix, base and ui-sdk, in next and vite: $items"
