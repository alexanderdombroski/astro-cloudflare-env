// @ts-check
import { defineConfig, envField } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  env: {
    schema: {
      ASTRO_PUBLIC_CLIENT: envField.string({
        context: "client",
        access: "public",
      }),
      ASTRO_PUBLIC_SERVER: envField.string({
        context: "server",
        access: "public",
      }),
      ASTRO_PRIVATE_SERVER: envField.string({
        context: "server",
        access: "secret",
      }),
      CLOUDFLARE_PUBLIC_CLIENT: envField.string({
        context: "client",
        access: "public",
        default: "stub"
      }),
      CLOUDFLARE_PUBLIC_SERVER: envField.string({
        context: "server",
        access: "public",
        default: "stub"
      }),
      CLOUDFLARE_PRIVATE_SERVER: envField.string({
        context: "server",
        access: "secret",
      }),
    },
    validateSecrets: false,
  },

  adapter: cloudflare(),
});