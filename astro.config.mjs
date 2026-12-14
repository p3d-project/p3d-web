// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // used for canonical urls, og:url and the sitemap, so it has to be the live domain
  site: "https://p3dual.com",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), sitemap()],
});
