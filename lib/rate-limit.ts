// A small in-memory rate limiter for the contact form. Vercel reuses warm
// server instances, so this stops one visitor from flooding the inbox, but
// each instance keeps its own count. For a hard limit across all instances,
// add a rate-limit rule in Vercel > Project > Firewall.

const hits = new Map<string, number[]>();

/** Records a hit for `key` and returns false once it has `limit` hits in the last `windowMs`. */
export function allow(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  const ok = recent.length < limit;
  if (ok) recent.push(now);
  hits.set(key, recent);

  // Forget keys with no recent hits so the map can't grow without bound.
  if (hits.size > 1000) {
    for (const [k, times] of hits)
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return ok;
}
