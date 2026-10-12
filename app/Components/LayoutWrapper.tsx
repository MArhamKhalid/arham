"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ThemeProvider } from "./ThemeContext";
import { PageReadyProvider } from "./PageReadyContext";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader/Preloader";
import BackToTop from "./BackToTop";
import Header from "./Header";
import Footer from "./Footer";
import AdminHeader from "./AdminHeader";
import AvailabilityBadge from "./utils/AvailabilityBadge";
import MaintenanceScreen from "./utils/MaintenanceScreen";

export default function LayoutWrapper({
  children,
  maintenance = false,
}: {
  children: React.ReactNode;
  maintenance?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdminRoute = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/admin/login";
  const showAdminHeader = isAdminRoute && !isLoginPage;
  const showMaintenance = maintenance && !isAdminRoute;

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

  // Maintenance ON: sirf ye screen. Na Preloader, na Header, na koi fetch
  if (showMaintenance) return <MaintenanceScreen />;

  return (
    <SmoothScroll>
      <ThemeProvider>
        <PageReadyProvider>
          <Preloader />
          {!isAdminRoute && <BackToTop />}
          {!isAdminRoute && <Header />}
          {!isAdminRoute && <AvailabilityBadge />}

          {showAdminHeader ? (
            <div className="relative w-full">
              <AdminHeader />
              <main id="main-content">{children}</main>
            </div>
          ) : (
            <main id="main-content">{children}</main>
          )}

          {!isAdminRoute && <Footer />}
        </PageReadyProvider>
      </ThemeProvider>
    </SmoothScroll>
  );
}