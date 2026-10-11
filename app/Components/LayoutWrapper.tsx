"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ThemeProvider } from "./ThemeContext";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader/Preloader";
import BackToTop from "./BackToTop";
import Header from "./Header";
import Footer from "./Footer";
import AdminHeader from "./AdminHeader";
import AvailabilityBadge from "./utils/AvailabilityBadge";
import MaintenanceGate from "./utils/MaintenanceGate";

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
            {/* Preloader ab MaintenanceGate ke andar hai - isliye maintenance check hone tak wait karega */}
            <Preloader />
            {!isAdminRoute && <BackToTop />}
            {!isAdminRoute && <Header />}
            {!isAdminRoute && <AvailabilityBadge />}

            {showAdminHeader ? (
              <div className="relative w-full">
                <AdminHeader />
                <main id="main-content">
                  {children}
                </main>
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
