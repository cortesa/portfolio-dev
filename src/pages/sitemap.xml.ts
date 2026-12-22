import { AGENTIC_CASE_STUDIES } from "../contents/agenticEngineering"
import { PROFILE } from "../contents/profile"

import type { APIRoute } from "astro"

export const GET: APIRoute = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${PROFILE.site}/</loc></url>${AGENTIC_CASE_STUDIES.map(page => `<url><loc>${PROFILE.site}${page.path}</loc></url>`).join("")}</urlset>\n`,
  { headers: { "Content-Type": "application/xml; charset=utf-8" } },
)
