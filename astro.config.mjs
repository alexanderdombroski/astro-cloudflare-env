// @ts-check
import { defineConfig, envField } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  output: 'static',
  env: {
    schema: {
      ASTRO_PUBLIC_CLIENT: envField.string({
        context: "client",
        access: "public",
        default: "stub (ASTRO_PUBLIC_CLIENT)"
      }),
      ASTRO_PUBLIC_SERVER: envField.string({
        context: "server",
        access: "public",
        default: "stub (ASTRO_PUBLIC_SERVER)"
      }),
      ASTRO_PRIVATE_SERVER: envField.string({
        context: "server",
        access: "secret",
        default: "stub (ASTRO_PRIVATE_SERVER)"
      }),
      CLOUDFLARE_PUBLIC_CLIENT: envField.string({
        context: "client",
        access: "public",
        default: "stub (CLOUDFLARE_PUBLIC_CLIENT)"
      }),
      CLOUDFLARE_PUBLIC_SERVER: envField.string({
        context: "server",
        access: "public",
        default: "stub (CLOUDFLARE_PUBLIC_SERVER)"
      }),
      CLOUDFLARE_PRIVATE_SERVER: envField.string({
        context: "server",
        access: "secret",
        default: "stub (CLOUDFLARE_PRIVATE_SERVER)"
      }),
    },
    validateSecrets: false,
  },

  adapter: cloudflare({
    prerenderEnvironment: 'node'
  }),
});