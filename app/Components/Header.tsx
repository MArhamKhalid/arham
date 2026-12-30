"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useLayoutEffect, useRef, useEffect } from "react";
import { useTheme } from "./ThemeContext";
import gsap from "gsap";
import { isActivePath } from "@/lib/nav";

const navLinks = [
  {
    navName: "Home",
    href: "/",
  },
  {
    navName: "About",
    href: "/about",
  },
  {
    navName: "Skills",
    href: "/skill",
    hidden: true
  },
  {
    navName: "Experience",
    href: "/experience",
    hidden: true
  },
  {
    navName: "Showcase",
    href: "/showcase",
  },
  {
    navName: "Services",
    href: "/services",
  },
  {
    navName: "Gaming",
    href: "/gaming",
  },
  {
    navName: "Contact",
    href: "/contact",
  },
]

const Header = () => {
  const headermobileRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // const [settingsOpen, setSettingsOpen] = useState(false);
  const { theme, changeTheme } = useTheme();
  const pathname = usePathname();

  useLayoutEffect(() => {
    gsap.set(".header-mobile", {
      x: "100%"
    })
    gsap.to(
      ".header", {
      y: 0,
      duration: 1.4,
      delay: 2.7,
      ease: "power3.out",
    }
    )
  }, []);

  const openSidebar = () => {
    setIsSidebarOpen(true);

    gsap.to(headermobileRef.current, {
      x: "0%",
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.fromTo(
      ".mobile-links",
      {
        opacity: 0,
        x: "150%",
      },
      {
        opacity: 1,
        x: "0%",
        duration: 0.3,
        stagger: 0.1,
        ease: "power2.inOut"
      }
    );
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);

    gsap.to(headermobileRef.current, {
      x: "100%",
      duration: 0.2,
      ease: "power2.inOut",
    });
  };

  // Body scroll lock jab sidebar open ho
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    }
    else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [isSidebarOpen]);

  return (
    <>
      {/* /////////////////////////////////////////////////////////// Mobile Sidebar //////////////////////////////////////////////////// */}
      <div data-lenis-prevent ref={headermobileRef} className="lg-hidden header-mobile fixed inset-0 w-full h-[100dvh] overflow-y-auto bg-[var(--second-bg)] text-[var(--second-text-color)] px-6 mobile:px-12 md:px-16 py-4 flex flex-col justify-between items-center z-70 translate-x-[100%]">
        <div className="w-full flex justify-between items-center mt-3 md:mt-5">
          <Link
            onClick={closeSidebar} href="/" className="logo flex justify-start items-center h-[60px] 4xs:h-[70px] 3xs:h-[80px] mobile:h-[90px] md:h-[100px] w-max">
            <img
              className="logos object-contain w-full h-full py-2 lg:px-4 main"
              src={
                theme === "dark"
                  ? "/assets/img/logo_light_theme.png"
                  : "/assets/img/logo_light_theme.png"
              }
              alt="portfolio-logo"
            />
          </Link>
          <button onClick={closeSidebar} className=" text-2xl md:text-3xl lg:hidden"><i className="fa-solid fa-x"></i></button>
        </div>
        <div className=" links-container font-light w-full gap-x-15 flex flex-col 4xs:items-start gap-y-3 2xs:gap-y-5 md:gap-y-8 my-auto" >
          {navLinks.map((navLink, i) => {
            const isActive = isActivePath(pathname, navLink.href);
            return (
              <Link
                href={navLink.href}
                key={i}
                onClick={closeSidebar}
                aria-current={isActive ? "page" : undefined}
                className={` font-bold text-sm 4xs:text-base 3xs:text-xl sm:text-2xl md:text-3xl w-max h-max mobile-links outline-none ${isActive ? " text-[var(--foreground)] border-b md:border-b-3" : "text-[var(--second-text-color)] "} 
                `}>
                {navLink.navName}

              </Link>
            );
          })}
        </div>

        <div className=" relative mb-5 sm:mb-10 border-2 border-[var(--foreground)] rounded-3xl md:rounded-[30px] w-[45px] h-[45px] md:w-[50px] md:h-[50px] flex justify-center items-center bg-[var(--background)] z-10 text-[var(--text-color)]">

          <button onClick={() => changeTheme(theme === "dark" ? "main" : "dark")} className="cursor-pointer -rotate-25 text-xl md:text-2xl ">
            <i className={theme === "dark" ? "fa-solid fa-sun" : "fa-regular fa-moon"}></i>
          </button>
        </div>
      </div>

      {/* /////////////////////////////////////////// DESKTOP //////////////////////////////////////////////////// */}
      <header className="header absolute h-max top-2 z-20 mt-3 md:mt-5 w-full  lg:mt-0 flex justify-center -translate-y-50">
        <nav className="navbar w-[96%] lg:w-full 9xl:max-w-[1600px] h-[60px] 2xs:h-[80px] md:h-[100px] lg:h-[120px] 2xl:h-[100px] 4xl:h-[120px] 9xl:h-[140px] rounded-[50px] shadow-[0_0_10px_var(--foreground)] bg-[var(--background)]/85 md:rounded-[60px] lg:rounded-0 lg:shadow-none lg:bg-transparent flex justify-between items-center px-6 py-4 mobile:px-12 mobile:mt-2 md:px-14 lg:mt-0 lg:px-10 xl:px-15 2xl:px-10 5xl:px-25 8xl:px-32 9xl:px-0">
          <div className="w-max h-[50px] 4xs:h-[60px] 3xs:h-[65px] mobile:h-[90px] lg:w-[120px] 2xl:h-[90px] 5xl:h-[120px]  ">
            <Link href="/" className="logo flex justify-start items-center w-full h-full">
              <img
                className="logos object-contain w-full h-full py-2 9xl:p-0 lg:px-4 main"
                src={
                  theme === "dark"
                    ? "/assets/img/logo_dark_theme.png"
                    : "/assets/img/logo_light_theme.png"
                }
                alt="portfolio-logo"
              />
            </Link>
          </div>
          <button onClick={openSidebar} className="w-max text-xl 2xs:text-2xl md:text-3xl lg:hidden"><i className="fa-solid fa-bars-staggered rotate-180"></i></button>
          <div className="hidden lg:flex justify-end w-max h-max relative ">
            <div className=" links-container font-light w-max lg:gap-x-8 xl:gap-x-15 2xl:gap-x-10 4xl:gap-x-12 9xl:gap-x-15 flex justify-between items-center px-8.5 py-6 2xl:py-3.5 3xl:py-4.5 4xl:py-5 5xl:py-6 9xl:py-8 rounded-[50px] shadow-[0_0_30px_var(--foreground)] lg:bg-[var(--background)]" >
              {/* Hidden links still show while they are the current page */}
              {navLinks.filter((link) => !link.hidden || isActivePath(pathname, link.href)).map((navLink) => {
                const isActive = isActivePath(pathname, navLink.href);
                return (
                  <Link
                    href={navLink.href}
                    key={navLink.href}
                    aria-current={isActive ? "page" : undefined}
                    className={` outline-none font-medium lg:text-sm xl:text-base 2xl:text-base 5xl:text-base 9xl:text-lg font-NeveraRegular relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[var(--foreground)] hover:text-[var(--foreground)] after:origin-left after:transition-transform after:duration-300 after:ease-in-out
                      ${isActive ? "after:scale-x-100 text-[var(--foreground)]" : "after:scale-x-0 hover:after:scale-x-100 "}`}
                  >
                    {navLink.navName}
                  </Link>
                );
              })}
              <div className=" hidden relative border border-[var(--foreground)] rounded-3xl px-1.5 py-1 lg:flex justify-between items-center bg-[var(--background)] z-10 text-[var(--text-color)]">
                {/* {settingsOpen && (
                  <div className="absolute top-10 -left-15 w-[220px] p-4 rounded-2xl border border-[var(--foreground)] bg-[var(--background)] text-[var(--text-color)] duration-800 ease-in shadow-[0_0_30px_color-mix(in_srgb,var(--foreground)_30%,transparent)]">
                    <h3 className="font-semibold mb-3">Multi Theme</h3>
                      <p>Coming Soon </p>
                  </div>
                )} */}

                <button onClick={() => changeTheme(theme === "dark" ? "main" : "dark")} className="cursor-pointer -rotate-25 8xl:text-xl -z-1 outline-none">
                  <i className={theme === "dark" ? "fa-solid fa-sun" : "fa-regular fa-moon"}></i>
                </button>
                {/* <button onClick={() => setSettingsOpen(!settingsOpen)} className="cursor-pointer 8xl:text-xl outline-none">
                  <i className="fa-solid fa-gear"></i>
                </button> */}
              </div>

            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;