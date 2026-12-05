import { pages } from "./pages.ts";
import type { PageContent } from "./types.ts";

export function loadPage(route: string): PageContent {
  if (!Object.hasOwn(pages, route)) throw new Error(`Unknown route: ${route}`);
  return pages[route];
}
