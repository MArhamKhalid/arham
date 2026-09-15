"use client";

import { useState } from "react";
import { useTheme } from "./ThemeContext";

const navLinks = [
  {
    navName:"Home",
    href: "/home",
    nameStyle:"",
  },
  {
    navName:"About",
    href: "/about",
    nameStyle:"",
  },
  {
    navName:"Skills",
    href: "/skills",
    nameStyle:"",
  },
  {
    navName:"Experience",
    href: "/experience",
    nameStyle:"",
  },
  {
    navName:"Showcase",
    href: "/showcase",
    nameStyle:"",
  },
  {
    navName:"Services",
    href: "/services",
    nameStyle:"",
  },
  {
    navName:"Contact",
    href: "/contact",
    nameStyle:"",
  },
]

const Header = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { theme, changeTheme } = useTheme();

  return (
    <>
      <div className="fixed hidden bottom-5 left-25 border border-[var(--foreground)] rounded-3xl w-[120px] h-[44px] lg:flex justify-between items-center px-3 bg-[var(--background)] z-10 text-[var(--text-color)]">
        {settingsOpen && (
          <div className="absolute bottom-[25px] left-25 w-[220px] p-4 rounded-2xl border border-[var(--foreground)] bg-[var(--background)] text-[var(--text-color)] duration-800 ease-in shadow-[0_0_30px_color-mix(in_srgb,var(--foreground)_30%,transparent)]">
            <h3 className="font-semibold mb-3">Theme</h3>
              <p>Coming Soon </p>
            <div className="flex flex-col gap-2">
              {/* <button onClick={() => changeTheme("main")} className={`text-left px-2 py-1 rounded-lg cursor-pointer ${theme === "main" ? "bg-[var(--foreground)] text-[var(--second-text-color)]" : ""}`}>Light</button> */}
              {/* <button onClick={() => changeTheme("dark")} className={`text-left px-2 py-1 rounded-lg cursor-pointer ${theme === "dark" ? "bg-[var(--foreground)] text-[var(--second-text-color)]" : ""}`}>Dark</button>
              <button onClick={() => changeTheme("custom")} className={`text-left px-2 py-1 rounded-lg cursor-pointer ${theme === "custom" ? "bg-[var(--foreground)] text-[var(--second-text-color)]" : ""}`}>Custom</button> */}
            </div>
          </div>
        )}

        <button onClick={() => changeTheme(theme === "dark" ? "main" : "dark")} className="cursor-pointer -rotate-25 text-2xl">
          <i className = { theme === "dark" ? "fa-solid fa-sun" : "fa-regular fa-moon" }></i>
        </button>
        <button onClick={() => setSettingsOpen(!settingsOpen)} className="cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m0 6c-1.08 0-2-.92-2-2s.92-2 2-2 2 .92 2 2-.92 2-2 2"></path>
            <path d="m20.42 13.4-.51-.29c.05-.37.08-.74.08-1.11s-.03-.74-.08-1.11l.51-.29c.96-.55 1.28-1.78.73-2.73l-1-1.73a2.006 2.006 0 0 0-2.73-.73l-.53.31c-.58-.46-1.22-.83-1.9-1.11v-.6c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v.6c-.67.28-1.31.66-1.9 1.11l-.53-.31c-.96-.55-2.18-.22-2.73.73l-1 1.73c-.55.96-.22 2.18.73 2.73l.51.29c-.05.37-.08.74-.08 1.11s.03.74.08 1.11l-.51.29c-.96.55-1.28 1.78-.73 2.73l1 1.73c.55.95 1.77 1.28 2.73.73l.53-.31c.58.46 1.22.83 1.9 1.11v.6c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2v-.6a8.7 8.7 0 0 0 1.9-1.11l.53.31c.95.55 2.18.22 2.73-.73l1-1.73c.55-.96.22-2.18-.73-2.73m-2.59-2.78c.11.45.17.92.17 1.38s-.06.92-.17 1.38a1 1 0 0 0 .47 1.11l1.12.65-1 1.73-1.14-.66c-.38-.22-.87-.16-1.19.14-.68.65-1.51 1.13-2.38 1.4-.42.13-.71.52-.71.96v1.3h-2v-1.3c0-.44-.29-.83-.71-.96-.88-.27-1.7-.75-2.38-1.4a1.01 1.01 0 0 0-1.19-.15l-1.14.66-1-1.73 1.12-.65c.39-.22.58-.68.47-1.11-.11-.45-.17-.92-.17-1.38s.06-.93.17-1.38A1 1 0 0 0 5.7 9.5l-1.12-.65 1-1.73 1.14.66c.38.22.87.16 1.19-.14.68-.65 1.51-1.13 2.38-1.4.42-.13.71-.52.71-.96v-1.3h2v1.3c0 .44.29.83.71.96.88.27 1.7.75 2.38 1.4.32.31.81.36 1.19.14l1.14-.66 1 1.73-1.12.65c-.39.22-.58.68-.47 1.11Z"></path>
          </svg>
        </button>
      </div>

      <header className="header lg:absolute w-full h-max top-2">
        
        <nav className="navbar w-full h-[120px] flex justify-center lg:justify-between items-center px-25 py-4">
          <div className="w-full h-[70px] lg:w-[120px]">
            <a href="/home" className="logo flex justify-start items-center w-full h-full">
              <img
                className="logos object-contain w-full h-full px-4 main"
                src={
                  theme === "dark"
                    ? "/assets/img/logo_dark_theme.png"
                    // : theme === "custom"
                    // ? "/logos/logo-custom.svg"
                    : "/assets/img/logo_light_theme.png"
                }
                alt="portfolio-logo"
              />
            </a>
          </div>
          <div className="hidden lg:flex justify-end w-max h-max">
            <div className="text-[var(--text-color)] links-container font-light w-max gap-x-15 flex justify-between items-center px-8.5 py-7 rounded-[50px] shadow-[0_0_30px_var(--foreground)]" >
              {/* <a href="/home" className="active border-b-2 border-[var(--foreground)] text-foreground">Home</a> */}
              
            {navLinks.map((navLink , i) => (
              <a href={navLink.href} className="font-medium text-xl relative after:content-[] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[var(--foreground)] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-in-out" key={i}>{navLink.navName}</a>
              
            ))}
              {/* <a href="/Showcase" className="relative after:content-[] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[var(--foreground)] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-in-out">
                Showcase
              </a>
              <a href="/Education" className="relative after:content-[] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[var(--foreground)] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-in-out">Education</a>
              <a href="/contact" className="relative after:content-[] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[var(--foreground)] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-in-out">Contact</a>
              <a href="/About" className="relative after:content-[] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[var(--foreground)] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-in-out">About</a> */}

            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;