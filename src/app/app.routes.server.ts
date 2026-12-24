import { RenderMode, ServerRoute } from '@angular/ssr';

import { CATALOG_ITEMS } from './core/data/catalog.data';

export const serverRoutes: ServerRoute[] = [
  {
    // Every product page is prerendered from the catalogue.
    path: 'shop/:line/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CATALOG_ITEMS.map((item) => ({ line: item.line, slug: item.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
