import { cacheLife } from "next/cache";

/**
 * Current year for the copyright line. Cached so the page stays prerendered
 * (Cache Components requires current-time reads to be cached or deferred).
 */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
