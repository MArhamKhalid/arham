"use client";
import { useState, useRef, useEffect } from 'react';
import { useTheme } from "./ThemeContext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from 'gsap';
import ContactSocialLinks from './utils/ContactSocialLinks';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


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
const sectionRef = useRef(null)
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.set(
      ".footerName",{
        yPercent: 150,
    })

    const tl = gsap.timeline({
        scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom bottom",
        // markers: true,
        toggleActions: "play none none none",
      },
    })
    tl.to(
      ".footerName", {
        yPercent: 0,
        duration: 1,
        ease: "power2.out", 
    });

  }, sectionRef)

  return () => ctx.revert();

}, []);



  return (
    <>
    <footer ref={sectionRef} className="footer w-full h-max flex flex-col items-center relative bg-[var(--second-bg)] text-[var(--second-text-color)]">
      <div className="hidden  justify-center absolute inset-0 opacity-8">
        <img src={
                theme === "dark"
                  ? "/assets/img/logo_light_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_light_theme.png"
              } alt="footer logo" className="footer-logo logos" />
      </div>
      <div className="flex justify-center items-end absolute w-full bottom-22 2xs:bottom-25 lg:bottom-15 5xl:bottom-0 left-0 overflow-hidden">
        <h3 className="footerName text-[35px] 2xs:text-[40px] lg:text-9xl xl:text-[145px] 8xl:text-[210px] leading-none uppercase font-BebasNeue font-bold bg-linear-to-t from-[var(--second-bg)] 5xl:from-[27%] to-[var(--foreground)] bg-clip-text text-transparent whitespace-nowrap">
          Muhammad Arham Khalid
        </h3>
      </div>
      <div className="footer-section flex flex-col 2xl:flex-row 2xl:justify-between w-full gap-y-10 2xl:gap-y-0 px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:pb-40 2xl:px-10 2xl:pb-40 5xl:px-25 5xl:py-25 8xl:pt-25 8xl:pb-35 relative z-1">
        <div className="flex flex-col gap-y-4 w-full items-center 2xl:items-start 2xl:w-max">
          <div className="footer-img w-[80%] md:w-[100%]">
            <img
              src={
                theme === "dark"
                  ? "/assets/img/logo_light_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_light_theme.png"
              }
              alt="portfolio-logo"
              className="footer-logo logos w-12"
            />
            <p className="max-w-full  2xl:max-w-[300px] mt-4 font-Rationale">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa sit obcaecati libero quam et veritatis commodi.</p>
          </div>
          <ContactSocialLinks style='mt-0' AnchorStyle='px-3 2xs:px-5' NameText='hidden'/>
          {/* <div className="max-w-max h-[34px] flex items-center gap-x-7">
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
          </div> */}

        </div>

        <div className="newsletter w-full lg:max-w-full 2xl:w-max flex flex-col gap-y-4 lg:gap-y-0 lg:items-center px-6">
          <h2 className="w-full text-center text-2xl font-bold">Newsletter</h2>
          <div className="newsletter-form w-full lg:w-[40%] 2xl:w-full h-max 2xl:h-[60px] flex flex-col gap-y-4 lg:gap-y-0 lg:flex-row justify-center items-center lg:border-b border-[var(--foreground)] mt-4">
            <input name="email" placeholder="Email" className="outline-none h-full flex items-end py-2 border-b lg:py-0 lg:border-none" type="email" required />
            <button className="newsletter-btn cursor-pointer lg:text-base px-4 py-2 rounded-xl flex items-center  bg-[var(--foreground)] text-[var(--second-text-color)] font-bold">Subscribe</button>
          </div>
        </div>

        <div className="footer-list grid grid-cols-2 lg:grid-cols-2 max-w-full lg:max-w-full 2xl:w-[300px] justify-items-center md:justify-items-center gap-y-10 2xl:gap-y-0 gap-x-12 mt-10 2xl:mt-0">
          <div className="flex flex-col w-max">
            <h3 className="font-semibold text-xl md:text-2xl lg:text-xl border-b-3 border-[var(--foreground)] w-max mb-3 font-BebasNeue tracking-wider">Quick Links</h3>
            <ul className="grid 4xs:grid-cols-1 md:grid-cols-2 2xl:grid-cols-1 5xl:grid-cols-1 gap-2 8xl:gap-y-1 md:text-xl lg:text-base font-bold 8xl:text-lg">
              {footerLinks.map((footerLink , f) => {
                const isActive = pathname === footerLink.href;
                return (
                  <Link key={f} className={`w-max font-Rationale ${isActive ? "text-[var(--foreground)] border-b" : ""}`} href={footerLink.href}>{footerLink.footerName}</Link>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col w-max">
            <h3 className="font-semibold text-xl md:text-2xl lg:text-xl border-b-3 border-[var(--foreground)] w-max mb-3 font-BebasNeue tracking-wider">Support</h3>
            <ul className="w-max flex flex-col gap-y-2 md:text-xl lg:text-base 8xl:text-lg font-bold  8xl:gap-y-1">
              <a className=" w-max font-Rationale" href="#">Support</a>
              <a className=" w-max font-Rationale" href="#">Terms & Condition</a>
              <a className=" w-max font-Rationale" href="#">FAQ</a>
            </ul>
          </div>
        </div>
      </div>
      <div className="copyright w-full flex justify-center text-center 4xs:px-6 pb-6 text-sm 2xs:text-base mobile:text-lg md:text-xl lg:text-lg font-BebasNeue tracking-widest z-1">
        <span className="copyright-sub flex flex-col">
          <span className="flex flex-col md:flex-row md:gap-x-1">
            <span>This is the Portfolio website of </span>
            <a href="https://github.com/arhamk12" target="_blank" className="font-bold tracking-widest">Arham Khalid</a>
          </span> 
          <span>&copy; All Copyrights reserved.</span>
        </span>
      </div>
    </footer>
    </>
  );
};

export default Footer;