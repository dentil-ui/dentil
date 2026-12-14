import { track } from '@vercel/analytics/server';
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

export function proxy(request: NextRequest, event: NextFetchEvent) {
  // /r/{name}.json, or /r/{style}/{name}.json from a registry URL with shadcn's {style} placeholder.
  const match = request.nextUrl.pathname.match(/^\/r\/(?:([^/]+)\/)?([^/]+)\.json$/);
  if (!match) return NextResponse.next();
  const [, style, item] = match;
  // UI SDK styles (ui-sdk-nova, ...) get the UI SDK build in public/r/ui-sdk. Every other style gets the default one.
  const build = style?.startsWith('ui-sdk') ? 'ui-sdk' : 'default';

  if (item !== 'registry' && !isBrowser(request)) {
    // scripts/tag-dependencies.mjs adds ?via=<parent> to the URLs that items list as registry dependencies.
    const via = request.nextUrl.searchParams.get('via');
    event.waitUntil(
      via && /^[a-z0-9-]+$/.test(via)
        ? track('registry_dependency', { item, via, build }, { request })
        : track('registry_install', { item, build }, { request })
    );
  }

  const pathname = build === 'ui-sdk' ? `/r/ui-sdk/${item}.json` : `/r/${item}.json`;
  if (pathname === request.nextUrl.pathname) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.rewrite(url);
}

// Browsers send Sec-Fetch-Dest. Node's fetch and undici, which the shadcn CLI uses, send Sec-Fetch-Mode but not Sec-Fetch-Dest.
function isBrowser(request: NextRequest) {
  return request.headers.has('sec-fetch-dest');
}

export const config = { matcher: '/r/:path*' };
