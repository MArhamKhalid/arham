import type { ContentSettings } from "@/lib/content";

let inflight: Promise<ContentSettings> | null = null;
let fetchedAt = 0;

export function getSettings(maxAgeMs = 30000): Promise<ContentSettings> {
  if (inflight && Date.now() - fetchedAt < maxAgeMs) return inflight;

  fetchedAt = Date.now();
  inflight = fetch("/api/settings", { cache: "no-store" })
    .then((res) => {
      if (!res.ok) throw new Error("settings fetch failed");
      return res.json();
    })
    .catch((error) => {
      inflight = null;
      throw error;
    });

  return inflight;
}

export function invalidateSettings() {
  inflight = null;
}