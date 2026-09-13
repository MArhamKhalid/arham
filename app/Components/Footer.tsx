"use client";

import { useTheme } from "./ThemeContext";

const Socialicons = [
  { iconPath: "fa-brands fa-facebook-f", Sociallink: "https://www.linkedin.com/in/arhamkhalid2003/" },
  { iconPath: "fa-brands fa-instagram", Sociallink: "#" },
  { iconPath: "fa-brands fa-linkedin-in", Sociallink: "#" },
  { iconPath: "fa-brands fa-github", Sociallink: "https://github.com/arhamk12" },
];

const Footer = () => {
  const { theme } = useTheme();

  return (
    <>
    <footer className="footer w-full flex flex-col items-center relative bg-[var(--second-bg)] text-[var(--second-text-color)]">
      <div className="flex justify-center absolute inset-0 opacity-8">
        <img src={
                theme === "dark"
                  ? "/assets/img/logo_light_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_dark_theme.png"
              } alt="footer logo" className="footer-logo logos" />
      </div>
      <div className="footer-section flex justify-between w-full px-25 py-30 relative z-1">
        <div className="flex flex-col gap-y-4 w-max">
          <div className="footer-img">
            <img
              src={
                theme === "dark"
                  ? "/assets/img/logo_light_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_dark_theme.png"
              }
              alt="portfolio-logo"
              className="footer-logo logos w-12"
            />
            <p className="max-w-[300px]">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa sit obcaecati libero quam et veritatis commodi.</p>
          </div>
          <div className="max-w-max h-[34px] flex items-center gap-x-7">
            {Socialicons.map((Socialicon, i) => (
                <a
                href={Socialicon.Sociallink}
                className="group w-10 h-10 flex justify-center items-center border-2 border-[var(--foreground)] rounded-full hover:bg-[var(--foreground)] hover:-translate-y-[10px] duration-300 ease-in-out"
                key={i}
              >
                <i className={`${Socialicon.iconPath} text-lg text-[var(--foreground)] group-hover:text-[var(--background)] rounded-full`}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="newsletter w-max flex flex-col items-start">
          <h2 className="w-full text-center text-2xl">Newsletter</h2>
          <div className="newsletter-form h-[60px] flex justify-center items-center border-b border-[var(--foreground)]">
            <input name="email" placeholder="Email" className="outline-none" type="email" required />
            <button className="newsletter-btn cursor-pointer text-xl px-5 rounded-xl flex items-center h-[40px] bg-[var(--foreground)] text-[var(--text-color)]">Subscribe</button>
          </div>
        </div>

        <div className="footer-list grid grid-cols-2 w-max">
          <div className="flex flex-col">
            <h3 className="font-semibold">Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#Skills">Skill</a>
            <a href="#education">Education</a>
            <a href="#Showcase">Showcase</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="flex flex-col">
            <h3 className="font-semibold">Support</h3>
            <a href="/">Support</a>
            <a href="/">Terms & Condition</a>
            <a href="/">FAQ</a>
          </div>
        </div>
      </div>
      <div className="copyright h-[5vh]">
        <div className="copyright-sub">&copy; All Copyrights reserved. This website made with <i className="bx bx-heart"></i> by <a href="#home">Arham</a></div>
      </div>
    </footer>
    </>
  );
};

export default Footer;