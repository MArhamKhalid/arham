"use client";

import { useState } from "react";
import { useTheme } from "./ThemeContext";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

const navLinks = [
    { 
        name: "Dashboard",
        href: "/admin", 
        icon: "fa-brands fa-dashcube" 
    },
    { 
        name: "Add New", 
        href: "/admin/new", 
        icon: "fa-solid fa-plus" 
    },
    { 
        name: "Showcase", 
        href: "/admin/showcase", 
        icon: "fa-solid fa-briefcase" 
    },
    { 
        name: "Experience", 
        href: "/admin/experience", 
        icon: "fa-solid fa-timeline" 
    },
    { 
        name: "Services", 
        href: "/admin/services", 
        icon: "fa-solid fa-screwdriver-wrench" 
    },
    { 
        name: "Settings", 
        href: "/admin/settings", 
        icon: "fa-solid fa-gear" 
    },
];

export default function AdminHeader() {
  const { theme, changeTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
      : "/assets/img/logo_dark_theme.png";

  return (
    <>
      {/* Sidebar - thin icon strip, hamesha visible */}
      <div
        className={`SideBar h-dvh fixed top-0 left-0 bg-[var(--second-bg)] text-[var(--second-text-color)] flex flex-col justify-between z-30 duration-300 ease-in-out overflow-hidden border-r border-[var(--background)]
          ${isSidebarOpen ? "w-[220px]" : "w-0 md:w-[70px]"}`}
      >
        {/* Logo top pe */}
        <div>
          <div className="w-full flex justify-center py-5">
            <img src={logoSrc} alt="logo" className="w-10 h-10 shrink-0" />
          </div>

          {/* Nav Links */}
          <nav className="w-full flex flex-col gap-y-1 px-3">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={i}
                  href={link.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-x-3 px-3 py-2.5 rounded-lg duration-200
                    ${isActive ? "bg-[var(--foreground)] text-[var(--text-color)]" : "hover:bg-[var(--foreground)] hover:text-[var(--text-color)]"}`}
                >
                  <i className={`${link.icon} text-lg shrink-0 w-5 text-center`}></i>
                  <span
                    className={`text-sm font-medium whitespace-nowrap duration-200
                      ${isSidebarOpen ? "opacity-100" : "opacity-0"}`}
                  >
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom: Logout */}
        <div className="w-full pb-6 px-2 ">
            
        <div className="w-full h-max flex px-2.5 py-2.5 justify-between gap-2 items-center bg-[var(--background)] text-[var(--text-color)] rounded-lg">
          <div className="w-8 h-8 shrink-0 rounded-full  bg-[var(--second-bg)]">
            <img src="/assets/img/arham3-removebg-preview.png" alt="profile" className="w-full h-full shrink-0 object-top object-cover rounded-full" />
          </div>
          <button onClick={handleLogout} className="w-max flex items-center gap-x-3 duration-200  px-3 cursor-pointer">
            <i className="fa-solid fa-right-from-bracket text-lg shrink-0 w-5 text-center"></i>
            <span className={`text-sm font-medium whitespace-nowrap duration-200${isSidebarOpen ? "opacity-100" : "opacity-100"}`}>
              Logout
            </span>
          </button>
        </div>
        </div>
      </div>

      {/*//////////////////////////////////////////////////////////////////////// Top Header ///////////////////////////////////////////////////////////// */}
      <span className="absolute inset-0 hidden md:flex text-sm lg:text-2xl font-medium font-BebasNeue tracking-widest w-full h-[70px] z-1 text-[var(--text-color)] text-center items-center justify-center">Admin panel</span>
      <header className={`h-[70px] fixed top-0 right-0  text-[var(--text-color)] bg-[var(--background)]/80 md:bg-transparent flex justify-between items-center px-4 md:px-8 z-20 duration-300 ease-in-out border-b border-[var(--second-bg)]
          ${isSidebarOpen ? "left-[220px]" : "left-0 md:left-[70px]"}`}>

        {/* Hamburger + Search */}
        <div className="flex items-center gap-x-4 w-full max-w-md z-20">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-xl cursor-pointer shrink-0 outline-none"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>

        {/* Right: Theme toggle + Profile */}
        <div className="flex items-center gap-x-3 md:gap-x-5 shrink-0">
          <button
            onClick={() => changeTheme(theme === "dark" ? "main" : "dark")}
            className="w-9 h-9 flex justify-center items-center rounded-full border border-[var(--second-bg)] cursor-pointer -rotate-20"
          >
            <i className={theme === "dark" ? "fa-solid fa-sun" : "fa-regular fa-moon"}></i>
          </button>

          <div className="flex items-center gap-x-2">
            <div className="w-9 h-9 rounded-full bg-[var(--second-bg)] hidden lg:flex justify-center items-center">
              <img src="/assets/img/arham3-removebg-preview.png" alt="profile" className="w-full h-full shrink-0 object-top object-cover rounded-full" />
            </div>
            {/* <span className="hidden md:block text-sm font-medium">Admin</span> */}
            <button onClick={handleLogout} className="w-max flex items-center gap-x-3 duration-200  px-3 cursor-pointer">
              <i className="fa-solid fa-right-from-bracket text-lg shrink-0 w-5 text-center"></i>
              <span className={`hidden lg:block text-sm font-medium whitespace-nowrap duration-200${isSidebarOpen ? "opacity-100" : "opacity-100"}`}>
                Logout
              </span>
            </button>
          </div>
        </div>
      </header>
      
        <div className="copyright w-full h-max bg-transparent flex justify-center text-center 4xs:px-6 text-sm 2xs:text-base mobile:text-lg md:text-xl lg:text-lg font-BebasNeue tracking-widest z-1 absolute bottom-6">
        <span className="copyright-sub flex flex-col">
            <span className="flex flex-col md:flex-row md:gap-x-1">
              <span>This is the Portfolio website of </span>
              <a href="https://github.com/arhamk12" target="_blank" className="font-bold tracking-widest">Arham Khalid</a>
            </span> 
            <span>&copy; All Copyrights reserved.</span>
          </span>
        </div>
    </>
  );
}