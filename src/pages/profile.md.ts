import { renderProfileMarkdown } from "../lib/publicProfile"

import type { APIRoute } from "astro"

export const GET: APIRoute = () => new Response(renderProfileMarkdown(), {
  headers: { "Content-Type": "text/markdown; charset=utf-8" },
})
