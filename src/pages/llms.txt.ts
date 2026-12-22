import { renderLlmsText } from "../lib/publicProfile"

import type { APIRoute } from "astro"

export const GET: APIRoute = () => new Response(renderLlmsText(), {
  headers: { "Content-Type": "text/plain; charset=utf-8" },
})
