"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { usePageReady } from "../PageReadyContext";
import { getSettings } from "./settingsClient";

export default function MaintenanceGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const [maintenance, setMaintenance] = useState(false);
  const [checked, setChecked] = useState(isAdminRoute);

  // Preloader tab tak rukega jab tak maintenance status pata na chal jaye
  usePageReady(!checked);

  useEffect(() => {
    if (isAdminRoute) {
      setChecked(true);
      return;
    }

    let cancelled = false;
    // Failsafe: 4 second mein jawab na aaye to site normal dikha do
    const timeout = window.setTimeout(() => {
      if (!cancelled) setChecked(true);
    }, 4000);

    getSettings()
      .then((data) => {
        if (!cancelled) setMaintenance(Boolean(data?.maintenanceMode));
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setChecked(true);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [isAdminRoute]);

  // Maintenance on ho to scroll bhi band
  useEffect(() => {
    if (!(checked && maintenance && !isAdminRoute)) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [checked, maintenance, isAdminRoute]);

  if (isAdminRoute) return <>{children}</>;

  if (checked && maintenance) {
    return (
      <div
        role="alert"
        className="w-full h-dvh bg-[var(--background)] text-[var(--text-color)] flex flex-col justify-center items-center gap-4 px-6 text-center"
      >
        <i className="fa-solid fa-screwdriver-wrench text-4xl text-[var(--foreground)]"></i>
        <h1 className="text-2xl md:text-3xl font-bold">Under Maintenance</h1>
        <p className="text-sm text-gray-500 max-w-md">
          I'm currently making some improvements to the site. Please check back shortly.
        </p>
      </div>
    );
  }

  return (
    <>
      {children}
      {/* Check ke dauran content ke upar cover. HTML mein content maujood hai, sirf upar se dhaka hua hai */}
      {!checked && <div aria-hidden="true" className="fixed inset-0 z-[300] bg-[var(--background)]" />}
    </>
  );
}