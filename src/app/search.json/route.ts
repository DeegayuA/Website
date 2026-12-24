import { searchItems } from "@/data/search";

/* The list for the search of the website (components/Search.tsx). It is a file of
   its own, so a visitor who does not search does not load it. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchItems, { headers: { "X-Robots-Tag": "noindex" } });
}
