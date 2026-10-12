let cached: Promise<number> | null = null;

export function getRealProjectCount(): Promise<number> {
  if (!cached) {
    cached = fetch("/api/projects", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("projects fetch failed");
        return res.json();
      })
    //   .then(
    //     (data: Array<{ status: string; category: string }>) =>
    //       data.filter((p) => p.status === "Published" && p.category !== "Coming Soon").length
    //   )
      .catch((error) => {
        cached = null;
        throw error;
      });
  }
  return cached;
}