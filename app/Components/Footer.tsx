"use client";
import { useRef, useEffect } from 'react';
import { useTheme } from "./ThemeContext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from 'gsap';
import { isActivePath } from "@/lib/nav";
import ContactSocialLinks from './utils/ContactSocialLinks';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
  { footerName: "Home", href: "/" },
  { footerName: "Showcase", href: "/showcase" },
  { footerName: "About", href: "/about" },
  { footerName: "Services", href: "/services" },
  { footerName: "Gaming", href: "/gaming" },
  { footerName: "Skills", href: "/skill" },
  { footerName: "Contact", href: "/contact" },
  { footerName: "Experience", href: "/experience" },
];

const Footer = () => {
  const { theme } = useTheme();
  const pathname = usePathname();
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".footerName", {
        yPercent: 120,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom bottom",
          toggleActions: "play none none none",
        },
      });

      tl.to(".footerName", {
        yPercent: 0,
        duration: 1.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} className="footer w-full bg-[var(--second-bg)] text-[var(--second-text-color)] relative overflow-hidden border-t border-[var(--foreground)]/10">
      
      {/* Background Watermark Logo */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-5">
        <img
          src={
            theme === "dark"
              ? "/assets/img/logo_light_theme.png"
              : theme === "custom"
              ? "/logos/logo-custom.svg"
              : "/assets/img/logo_light_theme.png"
          }
          alt="footer watermark"
          className="w-[400px] md:w-[600px] object-contain"
        />
      </div>

      {/* Main Footer Container */}
      <div className="max-w-[1700px] 9xl:max-w-[1600px] 9xl:px-0 mx-auto px-4 py-16 mobile:px-10 md:px-14 lg:px-16 2xl:px-20 5xl:px-25 flex flex-col justify-between relative z-10 gap-y-6 lg:gap-y-16 5xl:gap-y-6 8xl:gap-y-10">
        
        {/* Top Section: Brand Info, Newsletter & Links */}
        <div className="grid grid-cols-1 2xl:grid-cols-12 gap-12 2xl:gap-8 items-start justify-between">
          
          {/* Brand & Socials (Span 4) */}
          <div className="flex flex-col gap-y-6 2xl:col-span-4">
            <div className="flex items-center gap-x-3">
              <img
                src={
                  theme === "dark"
                    ? "/assets/img/logo_light_theme.png"
                    : theme === "custom"
                    ? "/logos/logo-custom.svg"
                    : "/assets/img/logo_light_theme.png"
                }
                alt="portfolio-logo"
                className="w-10 h-10 md:w-12 md:h-12 object-contain"
              />
              {/* Brand Name Updated: font-BebasNeue -> font-NeveraRegular */}
              <span className="font-NeveraRegular font-bold text-lg 4xs:text-xl md:text-2xl tracking-wider text-[var(--foreground)]">
                Arham Khalid
              </span>
            </div>
            <p className="text-xs 4xs:text-sm md:text-base font-Rationale text-[var(--second-text-color)]/80 max-w-sm leading-relaxed">
              Crafting digital experiences with precision, passion, and modern web technologies. Let&apos;s build something exceptional together.
            </p>
            <div className="pt-2">
              <ContactSocialLinks style='mt-0' AnchorStyle=' px-3 2xs:px-5 py-3' IconStyle='' NameText='hidden' />
            </div>
          </div>

          {/* Newsletter Box (Span 4) */}
          <div className="flex flex-col gap-y-4 2xl:col-span-4 bg-[var(--foreground)]/10 p-6 md:p-8 rounded-2xl border border-[var(--foreground)]/10 backdrop-blur-sm">
            {/* Newsletter Title Updated: font-BebasNeue -> font-NeveraRegular */}
            <h3 className="text-lg 4xs:text-xl md:text-2xl font-bold font-NeveraRegular tracking-wide text-[var(--foreground)]">
              Stay Updated
            </h3>
            <p className="text-xs md:text-sm font-Rationale text-[var(--second-text-color)]/70">
              Subscribe to my newsletter for the latest insights, projects, and tech updates.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col 3xs:flex-row gap-3 mt-2">
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                className="bg-[var(--second-bg)] border border-[var(--foreground)]/20 focus:border-[var(--foreground)] outline-none px-4 py-3 rounded-xl text-xs 4xs:text-sm w-full font-Rationale text-[var(--second-text-color)] transition-colors"
                required
              />
              <button type="submit" className="cursor-pointer px-6 py-3 rounded-xl bg-[var(--foreground)] text-[var(--background)] font-bold text-xs 4xs:text-sm tracking-wide hover:shadow-[0_0_20px_var(--foreground)] transition-all duration-300 whitespace-nowrap font-NeveraRegular">
                Subscribe
              </button>
            </form>
          </div>

          {/* Quick Links & Support (Span 4) */}
          <div className="grid grid-cols-2 gap-8 2xl:col-span-4 justify-items-center">
            {/* Quick Links */}
            <div className="flex flex-col">
              {/* Header Updated: font-BebasNeue -> font-NeveraRegular */}
              <h3 className="font-bold text-sm 4xs:text-base md:text-lg border-b-2 border-[var(--foreground)] w-max pb-1 mb-4 font-NeveraRegular tracking-wider text-[var(--foreground)]">
                Navigations
              </h3>
              <ul className="flex flex-col gap-y-2.5 font-Rationale text-xs 4xs:text-sm md:text-base w-max">
                {footerLinks.map((link, f) => {
                  const isActive = isActivePath(pathname, link.href);
                  return (
                    <Link
                      key={f}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`w-max transition-colors hover:text-[var(--foreground)] ${isActive ? "text-[var(--foreground)] font-semibold underline underline-offset-4" : "text-[var(--second-text-color)]/80"}`}
                    >
                      {link.footerName}
                    </Link>
                  );
                })}
              </ul>
            </div>

            {/* Support */}
            <div className="flex flex-col">
              {/* Header Updated: font-BebasNeue -> font-NeveraRegular */}
              <h3 className="font-bold text-sm 4xs:text-base md:text-lg border-b-2 border-[var(--foreground)] w-max pb-1 mb-4 font-NeveraRegular tracking-wider text-[var(--foreground)]">
                Support
              </h3>
              <ul className="flex flex-col gap-y-2.5 font-Rationale text-xs 4xs:text-sm md:text-base">
                <a className="w-max text-[var(--second-text-color)]/80 hover:text-[var(--foreground)] transition-colors" href="#">Support</a>
                <a className="w-max text-[var(--second-text-color)]/80 hover:text-[var(--foreground)] transition-colors" href="#">Terms & Condition</a>
                <a className="w-max text-[var(--second-text-color)]/80 hover:text-[var(--foreground)] transition-colors" href="#">FAQ</a>
              </ul>
            </div>
          </div>

        </div>

        {/* Giant Kinetic Footer Name Typography Updated: font-BebasNeue -> font-NeveraRegular & Proportional Scaling */}
        <div className="w-full overflow-hidden">
          <h3 className="footerName text-[18px] 4xs:text-[20px] 3xs:text-[24px] 2xs:text-[26px] sm:text-[40px] md:text-[50px] lg:text-[55px] xl:text-[65px] 2xl:text-[72px] 4xl:text-[82px] 5xl:text-[88px] 8xl:text-[95px] leading-none uppercase font-NeveraRegular font-bold bg-gradient-to-t from-[var(--second-bg)] via-[var(--foreground)]/60 to-[var(--foreground)] bg-clip-text text-transparent text-center whitespace-nowrap select-none">
            Muhammad Arham Khalid
          </h3>
        </div>

        {/* Copyright Bar Updated: font-BebasNeue -> font-NeveraRegular */}
        <div className="border-t border-[var(--foreground)]/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm font-NeveraRegular tracking-wider text-[var(--second-text-color)]/70">
          <div className="flex items-center gap-x-1 text-center">
            <span>Portfolio website of</span>
            <a href="https://github.com/arhamk12" target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--foreground)] hover:underline">Arham Khalid</a>
          </div>
          <div>
            <span>&copy; {new Date().getFullYear()} All Rights Reserved.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;