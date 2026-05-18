import {
  ASTRO_PUBLIC_CLIENT,
  CLOUDFLARE_PUBLIC_CLIENT,
} from "astro:env/client";
import {
  ASTRO_PUBLIC_SERVER,
  CLOUDFLARE_PUBLIC_SERVER,
  ASTRO_PRIVATE_SERVER,
  CLOUDFLARE_PRIVATE_SERVER,
} from "astro:env/server";

export const prerender = false;

import { env } from "cloudflare:workers";

const envvars = {
  astroEnv: {
    ASTRO_PUBLIC_CLIENT,
    CLOUDFLARE_PUBLIC_CLIENT,
    ASTRO_PUBLIC_SERVER,
    CLOUDFLARE_PUBLIC_SERVER,
    ASTRO_PRIVATE_SERVER,
    CLOUDFLARE_PRIVATE_SERVER,
  },
  cloudflareEnv: env,
  processEnv: {
    ASTRO_PUBLIC_CLIENT: process.env.ASTRO_PUBLIC_CLIENT,
    CLOUDFLARE_PUBLIC_CLIENT: process.env.CLOUDFLARE_PUBLIC_CLIENT,
    ASTRO_PUBLIC_SERVER: process.env.ASTRO_PUBLIC_SERVER,
    CLOUDFLARE_PUBLIC_SERVER: process.env.CLOUDFLARE_PUBLIC_SERVER,
    ASTRO_PRIVATE_SERVER: process.env.ASTRO_PRIVATE_SERVER,
    CLOUDFLARE_PRIVATE_SERVER: process.env.CLOUDFLARE_PRIVATE_SERVER,
  },
  viteEnv: {
    ASTRO_PUBLIC_CLIENT: import.meta.env.ASTRO_PUBLIC_CLIENT,
    CLOUDFLARE_PUBLIC_CLIENT: import.meta.env.CLOUDFLARE_PUBLIC_CLIENT,
    ASTRO_PUBLIC_SERVER: import.meta.env.ASTRO_PUBLIC_SERVER,
    CLOUDFLARE_PUBLIC_SERVER: import.meta.env.CLOUDFLARE_PUBLIC_SERVER,
    ASTRO_PRIVATE_SERVER: import.meta.env.ASTRO_PRIVATE_SERVER,
    CLOUDFLARE_PRIVATE_SERVER: import.meta.env.CLOUDFLARE_PRIVATE_SERVER,
  }
};
export type Envvars = typeof envvars;

export async function GET() {
  return new Response(JSON.stringify(envvars));
}