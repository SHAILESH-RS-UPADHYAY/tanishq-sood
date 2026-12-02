import { defineConfig } from 'astro/config';

// Static build. `site` gets set once the domain is decided (used for canonical/OG URLs).
export default defineConfig({
  output: 'static',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
