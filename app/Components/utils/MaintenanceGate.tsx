"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function MaintenanceGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (isAdminRoute) {
      setChecked(true);
      return;
    }

    const checkMaintenance = async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        const data = await res.json();
        setMaintenanceMode(data.maintenanceMode);
      } catch {
        setMaintenanceMode(false);
      }
      setChecked(true);
    };

    checkMaintenance();
  }, [isAdminRoute]);

  // Admin routes pe kabhi block nahi karna
  if (isAdminRoute) return <>{children}</>;

  // Jab tak maintenance check nahi hua, kuch bhi mat dikhao (na Preloader, na content)
  // Taake Preloader sirf TABHI render ho jab pata chal chuka ho ke maintenance mode off hai
  if (!checked) {
    return <div className="w-full h-dvh bg-[var(--background)]" />;
  }

  if (maintenanceMode) {
    return (
      <div className="w-full h-dvh bg-[var(--background)] text-[var(--text-color)] flex flex-col justify-center items-center gap-4 px-6 text-center">
        <i className="fa-solid fa-screwdriver-wrench text-4xl text-[var(--foreground)]"></i>
        <h1 className="text-2xl md:text-3xl font-bold">Under Maintenance</h1>
        <p className="text-sm text-gray-500 max-w-md">
          I'm currently making some improvements to the site. Please check back shortly.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}