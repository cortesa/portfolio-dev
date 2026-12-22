import { MOLELINGS_ENGINEERING, renderAgenticEngineeringMarkdown } from "../../contents/agenticEngineering"

import type { APIRoute } from "astro"

export const GET: APIRoute = () => new Response(renderAgenticEngineeringMarkdown(MOLELINGS_ENGINEERING), {
  headers: { "Content-Type": "text/markdown; charset=utf-8" },
})
