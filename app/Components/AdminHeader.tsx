"use client";

import { useState, useEffect } from "react";
import { useTheme } from "./ThemeContext";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

const navLinks = [
  { name: "Dashboard", href: "/admin", icon: "fa-solid fa-gauge" },
  { name: "Add New", href: "/admin/new", icon: "fa-solid fa-plus" },
  { name: "Showcase", href: "/admin/showcase", icon: "fa-solid fa-briefcase" },
  { name: "Experience", href: "/admin/experience", icon: "fa-solid fa-timeline" },
  { name: "Services", href: "/admin/services", icon: "fa-solid fa-screwdriver-wrench" },
  { name: "Messages", href: "/admin/messages", icon: "fa-solid fa-envelope" },
  { name: "Settings", href: "/admin/settings", icon: "fa-solid fa-gear" },
];

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/new": "Add New",
  "/admin/showcase": "Showcase",
  "/admin/experience": "Experience",
  "/admin/services": "Services",
  "/admin/messages": "Messages",
  "/admin/settings": "Settings",
};

const DEFAULT_IMAGE = "/assets/img/arham3-removebg-preview02.png";

export default function AdminHeader() {
  const { theme, changeTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(DEFAULT_IMAGE);

  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const res = await fetch("/api/messages");
        if (!res.ok) return; // database down: badge skip
        const data = await res.json();
        setUnreadMessages(data.filter((m: { isRead: boolean }) => !m.isRead).length);
      } catch {
        /* silent fail - not critical */
      }
    };
    fetchUnread();
  }, [pathname]);

  // Profile image bhi settings se fetch karo - jab bhi pathname badle (jaise Settings se wapis aane pe) refresh ho jaye
  useEffect(() => {
    const fetchProfileImage = async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (data.profileImage) {
          setProfileImage(data.profileImage);
        }
      } catch {
        /* fallback to default */
      }
    };
    fetchProfileImage();
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const logoSrc =
    theme === "dark"
      ? "/assets/img/logo_light_theme.png"
      : theme === "custom"
      ? "/logos/logo-custom.svg"
      : "/assets/img/logo_light_theme.png";

  const currentTitle = pageTitles[pathname] || "Admin Panel";

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    <>
      {/* Sidebar */}
      <div
        className={`h-dvh fixed top-0 left-0 bg-[var(--second-bg)] text-[var(--second-text-color)] flex flex-col justify-between z-30 duration-300 ease-in-out overflow-hidden
          ${isSidebarOpen ? "w-[200px] 2xs:w-[215px] xs:w-[230px]" : "w-0 md:w-[70px]"}`}
      >
        <div>
          <div className="w-full flex items-center justify-center py-6">
            <img src={logoSrc} alt="logo" className="w-9 h-9 shrink-0" />
          </div>

          <nav className="w-full flex flex-col gap-y-1 px-3">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={i}
                  href={link.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`relative flex items-center gap-x-3 px-3 py-2.5 rounded-xl duration-200 text-sm
                    ${isActive
                      ? "bg-[var(--foreground)] text-[var(--second-bg)] font-medium"
                      : "hover:bg-[var(--foreground)] hover:text-[var(--second-bg)]"}`}
                >
                  <i className={`${link.icon} text-base shrink-0 w-5 text-center`}></i>
                  <span className={`whitespace-nowrap duration-200 ${isSidebarOpen ? "opacity-100" : "opacity-0"}`}>
                    {link.name}
                  </span>

                  {link.href === "/admin/messages" && unreadMessages > 0 && (
                    <span className={`absolute ${isSidebarOpen ? "right-3" : "right-1.5 top-1"} bg-red-500 text-white text-[10px] font-bold w-2 h-2 rounded-full flex items-center justify-center`}>
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="w-full flex justify-center md:hidden">
        <button onClick={() => changeTheme(theme === "dark" ? "main" : "dark")}
          className="w-9 h-9 flex justify-center items-center rounded-full bg-[var(--foreground)] text-[var(--second-bg)] cursor-pointer -rotate-20">
          <i className={theme === "dark" ? "fa-solid fa-sun text-xl" : "fa-regular fa-moon text-xl "}></i>
        </button>
        </div>

        {/* Bottom: Profile + Logout */}
        <div className="w-full pb-5 px-3">
          <div className="w-full flex items-center gap-2.5 bg-[var(--background)] rounded-xl px-2 py-2.5 text-[var(--text-color)]">
            <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-[var(--second-bg)]">
              <img src={profileImage} alt="profile" className="w-full h-full object-cover object-top" />
            </div>
            <span className={`text-sm font-medium truncate duration-200 ${isSidebarOpen ? "opacity-100" : "opacity-0 w-0"}`}>
              Arham Khalid
            </span>
            <button
              onClick={handleLogout}
              className={`ml-auto hover:text-red-500 duration-200 shrink-0 cursor-pointer ${isSidebarOpen ? "opacity-100" : "opacity-0 w-0"}`}
            >
              <i className="fa-solid fa-right-from-bracket"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Top Header */}
      <header
        className={`h-[72px] fixed top-0 right-0 bg-[var(--background)]/90 backdrop-blur-sm flex items-center justify-between px-4 md:px-8 z-20 duration-300 ease-in-out border-b border-[var(--second-bg)]
          ${isSidebarOpen ? "left-[195px] 2xs:left-[215px] xs:left-[230px]" : "left-0 md:left-[70px]"}`}
      >
        <div className="flex items-center gap-x-4">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-lg text-[var(--text-color)] cursor-pointer shrink-0"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
          <h1 className="text-base sm:text-lg font-semibold text-[var(--text-color)] hidden sm:block">
            {currentTitle}
          </h1>
        </div>

        <div className="flex items-center gap-x-3 sm:gap-x-4">
          <button
            onClick={() => changeTheme(theme === "dark" ? "main" : "dark")}
            className="w-9 h-9 hidden md:flex justify-center items-center rounded-full border border-[var(--second-bg)] text-[var(--text-color)] cursor-pointer -rotate-20"
          >
            <i className={theme === "dark" ? "fa-solid fa-sun text-sm" : "fa-regular fa-moon text-sm"}></i>
          </button>

          <Link
            href="/admin/messages"
            className="relative w-9 h-9 flex justify-center items-center rounded-full border border-[var(--second-bg)] text-[var(--text-color)]"
          >
            <i className="fa-regular fa-bell text-sm"></i>
            {unreadMessages > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full border-2 border-[var(--background)]" />
            )}
          </Link>

          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className=" w-9 h-9 rounded-full overflow-hidden bg-[var(--second-bg)]">
                <img src={profileImage} alt="profile" className="w-full h-full object-cover object-top" />
              </div>
              <i className={`fa-solid fa-chevron-down text-xs text-[var(--text-color)] cursor-pointer duration-200 ${profileMenuOpen ? "rotate-180 cursor-pointer" : "cursor-pointer"} hidden sm:block`}></i>
            </button>

            {profileMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setProfileMenuOpen(false)}
                />
                <div className="absolute right-0 top-12 bg-[var(--second-bg)] text-[var(--second-text-color)] rounded-xl shadow-lg overflow-hidden w-44 z-40 p-1">
                  <Link
                    href="/admin/settings"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 text-sm rounded-lg hover:bg-[var(--background)] hover:text-[var(--second-bg)] duration-150"
                  >
                    <i className="fa-solid fa-gear text-xs"></i> Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm rounded-lg text-red-500 hover:bg-[var(--background)] hover:cursor-pointer duration-150"
                  >
                    <i className="fa-solid fa-right-from-bracket text-xs"></i> Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="copyright w-full h-max bg-transparent flex justify-center text-center 4xs:px-6 text-sm 2xs:text-base mobile:text-lg lg:text-base font-BebasNeue tracking-widest z-1 absolute bottom-1 md:bottom-3">
        <span className="copyright-sub flex flex-col">
          <span className="flex flex-col md:flex-row md:gap-x-1">
            <span>This is the Portfolio website of </span>
            <a href="https://github.com/arhamk12" target="_blank" rel="noopener noreferrer" className="font-bold tracking-widest">Arham Khalid</a>
          </span>
          <span>&copy; {new Date().getFullYear()} All Copyrights reserved.</span>
        </span>
      </div>
    </>
  );
}