"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ThemeProvider } from "./ThemeContext";
import MaintenanceGate from "./utils/MaintenanceGate";
import AvailabilityBadge from "./utils/AvailabilityBadge";
import SmoothScroll from "./SmoothScroll";
// import CustomCursor from "./CustomCursor";
import Preloader from "./Preloader/Preloader";
import BackToTop from "./BackToTop";
import Header from "./Header";
import Footer from "./Footer";
import AdminHeader from "./AdminHeader";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdminRoute = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/admin/login";
  const showAdminHeader = isAdminRoute && !isLoginPage;

  useEffect(() => {
    if (isAdminRoute) {
      document.body.classList.add("admin-page");
    } else {
      document.body.classList.remove("admin-page");
    }
  }, [isAdminRoute]);

  // Zaroori: bfcache se restore hone par admin pages ko refresh karo (reload() ki bajaye)
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted && isAdminRoute) {
        router.refresh();
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [isAdminRoute, router]);

  return (
    <SmoothScroll>
      <ThemeProvider>
        <MaintenanceGate>
          {/* {!isAdminRoute && <CustomCursor />} */}
          {!isAdminRoute && <Preloader />}
          {!isAdminRoute && <BackToTop />}
          {!isAdminRoute && <Header />}
          {!isAdminRoute && <AvailabilityBadge />}

          {showAdminHeader ? (
            <div className="relative w-full">
              <AdminHeader />
              {children}
            </div>
          ) : (
            children
          )}

          {!isAdminRoute && <Footer />}
        </MaintenanceGate>
      </ThemeProvider>
    </SmoothScroll>
  );
}