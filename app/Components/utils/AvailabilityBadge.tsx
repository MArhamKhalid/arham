"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AvailabilityBadge() {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (isAdminRoute) return;

    const fetchAvailability = async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        const data = await res.json();
        setAvailable(data.availableForWork);
      } catch {
        /* silent fail */
      }
    };

    fetchAvailability();
  }, [isAdminRoute]);

  if (isAdminRoute || !available) return null;

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2 bg-[var(--second-bg)] text-[var(--second-text-color)] px-4 py-2 rounded-full shadow-lg">
      <span className="relative flex w-2.5 h-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
      </span>
      <span className="text-xs font-medium">Available for work</span>
    </div>
  );
}