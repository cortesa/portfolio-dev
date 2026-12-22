import { PROFILE } from "../contents/profile"

import type { APIRoute } from "astro"

export const GET: APIRoute = () => new Response(
  `User-agent: *\nAllow: /\n\nSitemap: ${PROFILE.site}/sitemap.xml\n`,
  { headers: { "Content-Type": "text/plain; charset=utf-8" } },
)
