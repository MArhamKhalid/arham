"use client";

import { useTheme } from "./ThemeContext";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Socialicons = [
  { iconPath: "fa-brands fa-facebook-f", 
    Sociallink: "https://www.linkedin.com/in/arhamkhalid2003/" 
  },
  { iconPath: "fa-brands fa-instagram", 
    Sociallink: "#" 
  },
  { iconPath: "fa-brands fa-linkedin-in", 
    Sociallink: "#" 
  },
  { iconPath: "fa-brands fa-github", 
    Sociallink: "https://github.com/arhamk12" 
  },
];

const footerLinks = [
  {
    footerName:"Home",
    href: "/",
  },
  {
    footerName:"Showcase",
    href: "/showcase",
  },
  {
    footerName:"About",
    href: "/about",
  },
  {
    footerName:"Services",
    href: "/services",
  },
  {
    footerName:"Skills",
    href: "/skill",
  },
  {
    footerName:"Contact",
    href: "/contact",
  },
  {
    footerName:"Experience",
    href: "/experience",
  },
]

const Footer = () => {
  const { theme } = useTheme();
  const pathname = usePathname();

  return (
    <>
    <footer className="footer w-full h-max flex flex-col items-center relative bg-[var(--second-bg)] text-[var(--second-text-color)]">
      <div className="hidden lg:flex justify-center absolute inset-0 opacity-8">
        <img src={
                theme === "dark"
                  ? "/assets/img/logo_dark_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_light_theme.png"
              } alt="footer logo" className="footer-logo logos" />
      </div>
      <div className="footer-section flex flex-col 2xl:flex-row 2xl:justify-between w-full gap-y-10 2xl:gap-y-0 px-4 py-15 mobile:px-10 md:px-14 md:py-20  2xl:px-10 2xl:pb-10 5xl:px-25 5xl:py-25 relative z-1">
        <div className="flex flex-col gap-y-4 w-full 3xs:items-center 2xl:items-start 2xl:w-max">
          <div className="footer-img">
            <img
              src={
                theme === "dark"
                  ? "/assets/img/logo_dark_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_light_theme.png"
              }
              alt="portfolio-logo"
              className="footer-logo logos w-12"
            />
            <p className="max-w-[250px] 4xs:max-w-[300px] xs:max-w-[350px] mobile:max-w-[450px] md:max-w-[600px] 2xl:max-w-[300px] mt-4 font-Rationale">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa sit obcaecati libero quam et veritatis commodi.</p>
          </div>
          <div className="max-w-max h-[34px] flex items-center gap-x-7">
            {Socialicons.map((Socialicon, i) => (
                <a
                href={Socialicon.Sociallink}
                target="_blank"
                className="group w-10 h-10 flex justify-center items-center border-2 border-[var(--foreground)] rounded-full hover:bg-[var(--foreground)] hover:-translate-y-[10px] duration-300 ease-in-out"
                key={i}
              >
                <i className={`${Socialicon.iconPath} text-lg text-[var(--foreground)] group-hover:text-[var(--background)] rounded-full`}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="newsletter w-full mobile:max-w-[650px] lg:max-w-full 2xl:w-max flex flex-col gap-y-4 lg:gap-y-0 lg:items-center px-6">
          <h2 className="w-full text-center text-2xl font-bold">Newsletter</h2>
          <div className="newsletter-form w-full lg:w-[40%] 2xl:w-full h-max 2xl:h-[60px] flex flex-col gap-y-4 lg:gap-y-0 lg:flex-row justify-center items-center lg:border-b border-[var(--foreground)] mt-4">
            <input name="email" placeholder="Email" className="outline-none h-full flex items-end py-2 border-b lg:py-0 lg:border-none" type="email" required />
            <button className="newsletter-btn cursor-pointer lg:text-base px-4 py-2 rounded-xl flex items-center  bg-[var(--foreground)] text-[var(--second-text-color)] font-bold">Subscribe</button>
          </div>
        </div>

        <div className="footer-list grid 4xs:grid-cols-2 lg:grid-cols-2  w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full 2xl:w-[300px] 3xs:justify-items-center md:justify-items-center gap-y-10 2xl:gap-y-0 gap-x-12 mt-10 2xl:mt-0">
          <div className="flex flex-col w-max">
            <h3 className="font-semibold text-xl md:text-2xl lg:text-xl border-b border-[var(--foreground)] w-max mb-3">Quick Links</h3>
            <ul className="grid 4xs:grid-cols-1 md:grid-cols-2 2xl:grid-cols-1 5xl:grid-cols-2 gap-2 md:text-xl lg:text-base font-bold">
              {footerLinks.map((footerLink , f) => {
                const isActive = pathname === footerLink.href;
                return (
                  <Link key={f} className={`w-max  ${isActive ? "text-[var(--foreground)]" : ""}`} href={footerLink.href}>{footerLink.footerName}</Link>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col w-max">
            <h3 className="font-semibold text-xl md:text-2xl lg:text-xl border-b border-[var(--foreground)] w-max mb-3">Support</h3>
            <ul className="w-max flex flex-col gap-y-2 md:text-xl lg:text-base font-bold">
              <a className=" w-max" href="#">Support</a>
              <a className=" w-max" href="#">Terms & Condition</a>
              <a className=" w-max" href="#">FAQ</a>
            </ul>
          </div>
        </div>
      </div>
      <div className="copyright w-full text-center 4xs:px-6 pb-6 text-sm 2xs:text-base mobile:text-lg md:text-xl lg:text-lg font-BebasNeue tracking-widest">
        <span className="copyright-sub flex flex-col"><span>This is the Portfolio website of <a href="https://github.com/arhamk12" target="_blank" className="font-bold tracking-widest">Arham Khalid</a></span> <span>&copy; All Copyrights reserved.</span></span>
      </div>
    </footer>
    </>
  );
};

export default Footer;