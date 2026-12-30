"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DotsBackground from "./background animations/Background";
import ContactSocialLinks from "./utils/ContactSocialLinks";
import { usePageReady } from "./PageReadyContext";
import { useGsapSection, show } from "./utils/animations";
import { getSettings } from "./utils/settingsClient";

const btnItems = [
  {
    btnName: "View My Skills",
    href: "/skill",
    icon: "arrow",
    btnStyle:
      "bg-[var(--foreground)] text-[var(--second-bg)]  border border-[var(--foreground)]/40 shadow-[0_10px_25px_-5px_var(--foreground)] hover:shadow-[0_0_30px_var(--foreground)]",
  },
  {
    btnName: "View Experience",
    href: "/experience",
    icon: "doc",
    btnStyle:
      "bg-[var(--background)]/70 backdrop-blur-sm text-[var(--foreground)] border border-[var(--foreground)]/50 hover:bg-[var(--foreground)] hover:text-[var(--second-bg)] hover:shadow-[0_0_30px_var(--foreground)]",
  },
];

const skillBars = [
  { label: "UI/UX", value: "90%", width: "w-[90%]" },
  { label: "FRONTEND", value: "85%", width: "w-[85%]" },
  { label: "CREATIVITY", value: "95%", width: "w-[95%]" },
];

const DEFAULT_IMAGE = "/assets/img/arham3-removebg-preview02.png";

type HeroProps = {
  // string = custom image, null = default image, undefined = client se fetch karo
  initialProfileImage?: string | null;
};

const Hero = ({ initialProfileImage }: HeroProps) => {
  const hasInitial = initialProfileImage !== undefined;
  const [profileImage, setProfileImage] = useState(
    initialProfileImage || DEFAULT_IMAGE
  );
  const [loading, setLoading] = useState(!hasInitial);
  const sectionRef = useRef<HTMLElement>(null);

  // Preloader tab tak rukega jab tak profile image pata na chal jaye
  usePageReady(loading);

  useEffect(() => {
    if (hasInitial) return;
    let cancelled = false;

    getSettings()
      .then((data) => {
        if (!cancelled && data?.profileImage) setProfileImage(data.profileImage);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [hasInitial]);

  useGsapSection(
    sectionRef,
    ({ root, q, hide, onReady, desktop }) => {
      const items = hide(q(".hero-item"), { y: 40 });
      const imageWrap = hide(q(".hero-image"), { scale: 0.85 });
      const hudCards = hide(q(".hero-hud-card"), { y: 24, scale: 0.92 });
      const img = q(".hero-img");
      const circle = q(".hero-circle")[0];
      const parallax = q(".hero-parallax")[0];

      gsap.set(img, { scale: 1.25 });

      onReady(() => {
        show(items, { duration: 0.9, stagger: 0.1 });
        show(imageWrap, { duration: 1.2, delay: 0.15 });
        show(hudCards, { duration: 0.85, stagger: 0.12, delay: 0.45 });
        gsap.to(img, {
          scale: 1,
          duration: 1.8,
          delay: 0.15,
          ease: "power2.out",
        });

        // Halka float, jab hero screen se bahar ho to ruk jaye
        if (circle) {
          const float = gsap.to(circle, {
            y: -12,
            duration: 3,
            delay: 1.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          ScrollTrigger.create({
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => float.paused(!self.isActive),
          });
        }

        // Parallax sirf desktop par
        if (desktop && parallax) {
          gsap.to(parallax, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    },
    []
  );

  return (
    <>
      <section
        ref={sectionRef}
        className="relative home w-full h-max 2xl:h-dvh bg-[var(--background)] flex justify-center items-center lg:items-end px-4 pt-30 pb-15 2xs:pt-35 sm:pt-40 mobile:px-10 md:pt-45 md:px-14 md:pb-20 lg:pt-50 lg:pb-25 lg:px-10 xl:px-20 2xl:pt-20 2xl:pb-20 2xl:px-20 3xl:pt-36 3xl:px-14 3xl:pb-22 4xl:pt-50 4xl:px-18 4xl:pb-24 5xl:pt-52 5xl:px-25 5xl:pb-25 6xl:pt-35 6xl:px-28 6xl:pb-25 7xl:pt-56 7xl:px-30 7xl:pb-29 8xl:pt-55 8xl:px-32 8xl:pb-32 overflow-hidden"
        id="hero"
      >
        {/* Subtle technical grid & radial ambient glow matching the design */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(20,122,86,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,122,86,0.05)_1px,transparent_1px)] bg-[size:48px_48px] 2xl:bg-[size:64px_64px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[5%] top-[15%] w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] 2xl:w-[560px] 2xl:h-[560px] 6xl:w-[680px] 6xl:h-[680px] rounded-full bg-[var(--foreground)]/15 blur-[90px]"
        />

        <DotsBackground />

        <div className="w-full 9xl:max-w-[1600px] h-max 2xl:h-[85%] 3xl:h-[85%] 4xl:h-[82%] 5xl:h-[85%] 6xl:h-[85%] 7xl:h-[85%] 8xl:h-full 8xl:w-full flex flex-col-reverse 2xl:flex-row justify-end 2xl:justify-between items-center 5xl:items-center gap-y-12 xs:gap-y-15 lmd:gap-y-16 2xl:gap-y-0 relative z-10">
          {/* LEFT CONTENT COLUMN */}
          <div className="home-content w-full h-max 2xl:w-[46vw] 3xl:w-[45vw] 4xl:w-[44vw] 5xl:w-[43vw] 6xl:w-[43vw] 7xl:w-[48%] 8xl:w-[48%] 9xl:w-[50%] flex flex-col gap-y-4 xs:gap-y-5 md:gap-y-6 2xl:gap-y-3.5 3xl:gap-y-4 4xl:gap-y-5 6xl:gap-y-6 8xl:gap-y-7 text-[var(--text-color)] 2xl:mt-6 3xl:mt-4">
            {/* Top Pill Badge: DESIGN x CODE */}
            <div className="hero-item flex items-center gap-x-2.5 2xs:gap-x-3">
              <div className="flex items-center">
                <span className="w-6 3xs:w-8 sm:w-12 4xl:w-14 h-[1.5px] bg-[var(--foreground)]/45" />
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              </div>
              <div className="inline-flex items-center gap-x-2 px-3 2xs:px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full border border-[var(--foreground)]/40 bg-[var(--background)]/60 backdrop-blur-sm text-[10px] 3xs:text-[11px] sm:text-xs 4xl:text-sm tracking-[0.22em] uppercase font-semibold text-[var(--text-color)]/80">
                <span>DESIGN</span>
                <span className="text-[var(--foreground)] font-bold">×</span>
                <span>CODE</span>
              </div>
            </div>

            {/* Main Heading & Typing Subheading */}
            <div className="hero-item flex flex-col gap-y-1 sm:gap-y-2">
              <h1 className="uppercase tracking-tight leading-[1.05] text-[28px] 4xs:text-[32px] 3xs:text-[34px] 2xs:text-[36px] xs:text-[40px] mobile:text-[46px] sm:text-6xl md:text-[68px] lmd:text-7xl lg:text-7xl xl:text-[76px] 2xl:text-[50px] 3xl:text-[56px] 4xl:text-[62px] 5xl:text-[66px] 6xl:text-[70px] 7xl:text-[80px] 8xl:text-[84px] 9xl:text-[90px] font-bold font-NeveraRegular whitespace-nowrap">
                HI, I&apos;M{" "}
                <span className="text-[var(--foreground)]">ARHAM</span>
                <span className="sr-only">
                  {" "}
                  – Frontend Developer from Pakistan
                </span>
              </h1>

              {/* text-animation class aur khali span ko mat chhedna: typing script inhi ko dhoondhta hai */}
              <h3 className="text-animation uppercase tracking-wide text-sm 4xs:text-base 3xs:text-lg 2xs:text-xl xs:text-[22px] mobile:text-2xl sm:text-3xl md:text-4xl lmd:text-4xl lg:text-4xl xl:text-4xl 2xl:text-[22px] 3xl:text-[25px] 4xl:text-[27px] 5xl:text-[29px] 6xl:text-[31px] 7xl:text-[34px] 8xl:text-[36px] 9xl:text-[38px] flex flex-col md:flex-row items-start gap-x-2 mt-1 md:mt-2 2xl:mt-1 font-bold font-NeveraRegular">
                AND I&apos;M A{" "}
                <span className="text-sm 4xs:text-base 3xs:text-lg 2xs:text-xl xs:text-[22px] mobile:text-2xl sm:text-3xl md:text-4xl lmd:text-4xl lg:text-4xl xl:text-4xl 2xl:text-[22px] 3xl:text-[25px] 4xl:text-[27px] 5xl:text-[29px] 6xl:text-[31px] 7xl:text-[34px] 8xl:text-[36px] 9xl:text-[38px] text-[var(--foreground)] font-bold"></span>
              </h3>
            </div>

            {/* Description Paragraph */}
            <div className="hero-item w-full mobile:max-w-[460px] sm:max-w-[620px] md:max-w-[650px] lmd:max-w-[680px] lg:max-w-[700px] 2xl:max-w-[40vw] 5xl:max-w-[38vw] 6xl:max-w-[36vw] 7xl:max-w-[35vw] 8xl:max-w-[34vw] 9xl:max-w-[640px]">
              <p className="text-xs 4xs:text-[13px] 2xs:text-sm mobile:text-base md:text-lg lmd:text-lg 2xl:text-[13px] 3xl:text-sm 4xl:text-[15px] 5xl:text-base 7xl:text-lg 9xl:text-xl leading-[19px] 4xs:leading-[21px] mobile:leading-[24px] md:leading-[28px] 2xl:leading-[21px] 3xl:leading-[23px] 4xl:leading-[25px] 7xl:leading-[29px] text-[var(--text-color)]/80 font-Rationale">
                I build digital experiences that don&apos;t just look good — they feel good to use. Clean design, smooth interactions.
                On this website, you&apos;ll find a{" "}
              <Link
                 href="/showcase"
                 className="text-[var(--foreground)] font-bold hover:underline transition-all"
               >
                 Showcase
               </Link>{" "}
               section to see my previous projects,
                , it&apos;s a better experience.
              </p>
            </div>

            {/* Social Icons + Trailing Line */}
            <div className="hero-item flex items-center gap-x-3 sm:gap-x-4">
              <ContactSocialLinks
                style="mt-0"
                AnchorStyle="w-9 h-9 3xs:w-10 3xs:h-10 sm:w-11 sm:h-11 2xl:w-10 2xl:h-10 4xl:w-11 4xl:h-11 7xl:w-12 7xl:h-12 rounded-full border border-[var(--foreground)]/35 bg-[var(--background)]/70 flex items-center justify-center hover:bg-[var(--foreground)] hover:text-[var(--second-bg)] transition-all duration-200"
                NameText="hidden"
                IconStyle=""
              />
              <span className="hidden 2xs:block w-10 xs:w-14 sm:w-20 md:w-24 2xl:w-16 4xl:w-20 h-[1.5px] bg-[var(--foreground)]/35 rounded-full" />
            </div>

            {/* Pill CTA Buttons */}
            <div className="hero-item btn-group w-full max-w-[330px] 3xs:max-w-[355px] xs:max-w-[390px] sm:max-w-[440px] md:max-w-[470px] 2xl:max-w-[390px] 3xl:max-w-[420px] 4xl:max-w-[440px] 5xl:max-w-[460px] 6xl:max-w-[480px] 7xl:max-w-[510px] 8xl:max-w-[540px] h-max flex flex-col items-start gap-y-4 min-[400px]:gap-y-0 min-[400px]:flex-row min-[400px]:items-center justify-between 2xl:justify-start gap-x-3 2xs:gap-x-4 sm:gap-x-5 2xl:gap-x-4 4xl:gap-x-5 pt-1">
              {btnItems.map((btnItem, i) => (
                <Link
                  key={i}
                  href={btnItem.href}
                  className={`btn group text-[11px] 4xs:text-xs 2xs:text-[13px] sm:text-sm md:text-base 2xl:text-xs 3xl:text-[13px] 4xl:text-sm 5xl:text-[15px] 7xl:text-base 8xl:text-lg h-[42px] 4xs:h-[44px] sm:h-[48px] md:h-[52px] 2xl:h-[44px] 3xl:h-[46px] 4xl:h-[48px] 5xl:h-[50px] 6xl:h-[52px] 7xl:h-[54px] 8xl:h-[58px] px-4 4xs:px-5 2xs:px-6 sm:px-7 md:px-8 2xl:px-6 3xl:px-7 4xl:px-8 7xl:px-9 rounded-full font-semibold tracking-wide flex justify-center items-center gap-x-2 whitespace-nowrap ${btnItem.btnStyle} hover:scale-105 duration-200 ease-in`}
                >
                  {btnItem.icon === "arrow" ? (
                    <svg
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  ) : (
                    <svg
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="4" y="3" width="16" height="18" rx="2" />
                      <path d="M8 7h8" />
                      <path d="M8 11h8" />
                      <path d="M8 15h5" />
                    </svg>
                  )}
                  <span>{btnItem.btnName}</span>
                </Link>
              ))}
            </div>

            {/* Bottom-Left Tagline: LET'S BUILD SOMETHING GREAT */}
            <div className="hero-item flex items-center gap-x-2.5 pt-2 sm:pt-4 2xl:pt-3 4xl:pt-5 7xl:pt-8">
              <span className="w-2 h-2 rounded-full bg-[var(--foreground)] animate-pulse" />
              <span className="text-[9px] 4xs:text-[10px] sm:text-xs 2xl:text-[10px] 4xl:text-xs tracking-[0.26em] uppercase font-semibold text-[var(--text-color)]/65">
                LET&apos;S BUILD SOMETHING GREAT
              </span>
            </div>
          </div>

          {/* RIGHT IMAGE + HUD CONTAINER */}
          {/* Image container: entrance > parallax > float > photo, har layer alag element par taake animations ladein nahi */}
          <div className="hero-image relative w-[270px] h-[270px] 4xs:w-[295px] 4xs:h-[295px] 3xs:w-[310px] 3xs:h-[310px] 2xs:w-[325px] 2xs:h-[325px] xs:w-[355px] xs:h-[355px] mobile:w-[400px] mobile:h-[400px] sm:w-[460px] sm:h-[460px] md:w-[540px] md:h-[540px] lmd:w-[580px] lmd:h-[580px] lg:w-[620px] lg:h-[620px] xl:w-[640px] xl:h-[640px] 2xl:w-[430px] 2xl:h-[430px] 3xl:w-[450px] 3xl:h-[450px] 4xl:w-[490px] 4xl:h-[490px] 5xl:w-[520px] 5xl:h-[520px] 6xl:w-[550px] 6xl:h-[550px] 7xl:w-[630px] 7xl:h-[630px] 8xl:w-[660px] 8xl:h-[660px] 9xl:w-[700px] 9xl:h-[700px] flex justify-center items-center aspect-square shrink-0">
            <div className="hero-parallax relative w-full h-full flex justify-center items-center">
              {/* Decorative HUD Rings & Tech Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 600"
                className="pointer-events-none absolute -inset-[8%] w-[116%] h-[116%] text-[var(--foreground)]"
                fill="none"
              >
                {/* Top stepped tech bracket */}
                <path
                  d="M 195 52 L 225 25 L 375 25 L 405 52"
                  stroke="currentColor"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                {/* Outer thin ring */}
                <circle
                  cx="300"
                  cy="300"
                  r="262"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />
                {/* Left bold arc */}
                <path
                  d="M 55 195 A 268 268 0 0 0 55 405"
                  stroke="currentColor"
                  strokeOpacity="0.85"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Left outer secondary arc with node */}
                <path
                  d="M 38 175 L 22 190 L 22 255"
                  stroke="currentColor"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />
                <circle
                  cx="22"
                  cy="255"
                  r="3.5"
                  fill="currentColor"
                  fillOpacity="0.8"
                />
                {/* Bottom-right accent arc & triangle */}
                <path
                  d="M 370 558 A 268 268 0 0 0 535 430"
                  stroke="currentColor"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                />
                <polygon
                  points="528,390 542,368 542,394"
                  fill="currentColor"
                  fillOpacity="0.85"
                />
                {/* Right vertical connector pin */}
                <path
                  d="M 566 185 L 566 245"
                  stroke="currentColor"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <circle cx="566" cy="185" r="3.5" fill="currentColor" />
              </svg>

              {/* Main Floating Circle + Portrait */}
              <div className="hero-circle relative w-[84%] h-[84%] rounded-full p-2 sm:p-3 2xl:p-2.5 4xl:p-3.5 bg-gradient-to-b from-white/80 to-white/40 dark:from-white/15 dark:to-white/5 border-2 border-[var(--foreground)]/45 shadow-[0_20px_60px_var(--foreground)] flex justify-center items-center aspect-square">
                <div className="relative w-full h-full rounded-full bg-[var(--foreground)] flex justify-center items-center overflow-hidden shadow-inner">
                  {/* Subtle inner radial highlight */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(255,255,255,0.24),transparent_65%)]" />
                  <div className="relative w-full h-full md:w-[98%] md:h-[98%] rounded-full overflow-hidden">
                    {/* Next 16 mein priority ka naya naam preload hai. priority abhi bhi chalta hai */}
                    <Image
                      src={profileImage}
                      alt="Arham Khalid, Frontend Developer"
                      fill
                      priority
                      sizes="(max-width: 767px) 450px, (max-width: 1023px) 620px, (max-width: 1279px) 640px, 680px"
                      className="hero-img object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* HUD CARD 1: Top-Left Code Snippet Window */}
              <div className="hidden lg:block hero-hud-card absolute -top-[4%] -left-[4%] 3xs:-left-[5%] sm:top-[2%] sm:-left-[6%] md:top-[3%] md:-left-[8%] 2xl:top-[1%] 2xl:-left-[12%] 4xl:top-[2%] 4xl:-left-[14%] z-20 w-[155px] 4xs:w-[170px] 2xs:w-[185px] xs:w-[200px] sm:w-[235px] md:w-[260px] 2xl:w-[215px] 3xl:w-[225px] 4xl:w-[245px] 6xl:w-[260px] 7xl:w-[285px] rounded-xl bg-[var(--background)]/90 backdrop-blur-md border border-[var(--foreground)]/45 p-2.5 2xs:p-3 sm:p-3.5 4xl:p-4 shadow-[0_15px_35px_rgba(0,0,0,0.28)]">
                <div className="flex items-center gap-x-1.5 mb-1.5 sm:mb-2">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <pre className="font-mono text-[8px] 4xs:text-[9px] 2xs:text-[9.5px] sm:text-[11px] md:text-xs 2xl:text-[9.5px] 3xl:text-[10px] 4xl:text-[11px] 7xl:text-xs leading-[1.45] text-emerald-400/90 overflow-x-hidden">
                  <code>
                    <span className="text-emerald-600">const</span>{" "}
                    createBetterUX = () =&gt; {"{\n"}
                    {"  "}
                    <span className="text-emerald-500">return</span> [{"\n"}
                    {"    "}
                    <span className="text-amber-400">
                      &quot;clean design&quot;
                    </span>
                    ,{"\n"}
                    {"    "}
                    <span className="text-amber-400">
                      &quot;smooth interaction&quot;
                    </span>
                    ,{"\n"}
                    {"    "}
                    <span className="text-amber-400">
                      &quot;happy users&quot;
                    </span>
                    {"\n"}
                    {"  "}];{"\n"}
                    {"}"};
                  </code>
                </pre>
              </div>

              {/* HUD CARD 2: Top-Right DESIGN / DEVELOP / IMPROVE */}
              <div className="hero-hud-card absolute -top-[2%] -right-[2%] sm:top-[2%] sm:-right-[4%] 2xl:top-[1%] 2xl:-right-[6%] 4xl:-right-[8%] z-20 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5">
                {/* Top-left corner bracket */}
                <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[var(--foreground)]/60" />
                {/* Bottom-right corner bracket */}
                <span className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[var(--foreground)]/60" />
                <div className="flex flex-col gap-y-0.5 sm:gap-y-1 text-[8px] 4xs:text-[9px] sm:text-[10px] md:text-[11px] 2xl:text-[9.5px] 4xl:text-[11px] 7xl:text-xs font-mono font-bold tracking-[0.2em] uppercase text-[var(--foreground)]">
                  <span>DESIGN</span>
                  <span>DEVELOP</span>
                  <span>IMPROVE</span>
                </div>
              </div>

              {/* HUD CARD 3: Middle-Right FRONTEND DEVELOPER Pill */}
              <div className="hero-hud-card absolute top-[80%] -right-[5%] 3xs:-right-[6%] sm:top-[43%] sm:-right-[7%] md:-right-[16%] 2xl:top-[42%] 2xl:-right-[11%] 4xl:-right-[13%] z-20 rounded-xl sm:rounded-2xl bg-[var(--background)]/90 backdrop-blur-md border border-[var(--foreground)]/40 px-2.5 py-2 2xs:px-3 2xs:py-2.5 sm:px-4 sm:py-3 4xl:px-4.5 4xl:py-3.5 shadow-[0_12px_30px_rgba(14,99,69,0.16)]">
                <div className="flex items-center justify-between gap-x-2 sm:gap-x-3 pb-1 sm:pb-1.5 border-b border-[var(--foreground)]/20">
                  <div className="flex items-center gap-x-1.5 sm:gap-x-2">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[var(--foreground)]" />
                    <span className="text-[8.5px] 4xs:text-[9.5px] 2xs:text-[10px] sm:text-xs md:text-[13px] 2xl:text-[10.5px] 4xl:text-xs 7xl:text-sm font-bold tracking-wider uppercase text-[var(--text-color)]">
                      FRONTEND DEVELOPER
                    </span>
                  </div>
                  <span className="text-[10px] sm:text-xs text-[var(--foreground)] font-bold">
                    &gt;
                  </span>
                </div>
                <div className="flex items-center justify-between gap-x-1.5 sm:gap-x-2 pt-1 sm:pt-1.5 text-[7.5px] 4xs:text-[8px] 2xs:text-[8.5px] sm:text-[10px] 2xl:text-[9px] 4xl:text-[10px] 7xl:text-[11px] font-mono tracking-wider uppercase text-[var(--foreground)] font-semibold">
                  <span>REACT</span>
                  <span>•</span>
                  <span>NEXT.JS</span>
                  <span>•</span>
                  <span>TAILWIND</span>
                </div>
              </div>

              {/* HUD CARD 4: Bottom-Left Skills Progress Card */}
              <div className="hidden md:block hero-hud-card absolute -bottom-[4%] -left-[3%] 3xs:-left-[4%] sm:bottom-[3%] sm:-left-[5%] md:bottom-[4%] md:-left-[6%] 2xl:bottom-[2%] 2xl:-left-[10%] 4xl:bottom-[3%] 4xl:-left-[12%] z-20 w-[135px] 4xs:w-[148px] 2xs:w-[160px] xs:w-[172px] sm:w-[200px] md:w-[220px] 2xl:w-[185px] 3xl:w-[195px] 4xl:w-[210px] 6xl:w-[225px] 7xl:w-[245px] rounded-xl sm:rounded-2xl bg-[var(--background)]/90 backdrop-blur-md border border-[var(--foreground)]/40 p-2.5 2xs:p-3 sm:p-3.5 4xl:p-4 shadow-[0_12px_30px_rgba(14,99,69,0.16)]">
                <div className="flex items-center gap-x-1 text-[var(--foreground)] text-[9px] sm:text-xs font-bold mb-1.5 sm:mb-2">
                  <span>✓</span>
                  <span className="tracking-widest">----</span>
                </div>
                <div className="flex flex-col gap-y-1.5 sm:gap-y-2">
                  {skillBars.map((bar) => (
                    <div key={bar.label} className="flex flex-col gap-y-0.5">
                      <div className="flex items-center justify-between text-[7.5px] 4xs:text-[8px] 2xs:text-[8.5px] sm:text-[10px] 2xl:text-[9px] 4xl:text-[10px] 7xl:text-[11px] font-mono font-bold tracking-wider text-[var(--text-color)]/85">
                        <span>{bar.label}</span>
                        <span className="text-[var(--foreground)]">
                          {bar.value}
                        </span>
                      </div>
                      <div className="w-full h-1 sm:h-1.5 rounded-full bg-[var(--foreground)]/15 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-[var(--foreground)] ${bar.width}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom-Right Barcode Tech Detail */}
              <div className="hero-hud-card hidden xs:flex items-center gap-x-2 absolute -bottom-[2%] right-[4%] sm:bottom-[1%] sm:right-[2%] 2xl:bottom-0 2xl:right-[1%] z-20">
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
                  <span className="w-8 sm:w-12 h-[1.5px] bg-[var(--foreground)]/45" />
                </div>
                <div className="flex items-end gap-x-[2px] h-3 sm:h-3.5 text-[var(--foreground)]">
                  <span className="w-[1.5px] h-full bg-current" />
                  <span className="w-[1px] h-[70%] bg-current opacity-60" />
                  <span className="w-[2px] h-full bg-current" />
                  <span className="w-[1.5px] h-[80%] bg-current" />
                  <span className="w-[1px] h-full bg-current opacity-70" />
                  <span className="w-[2px] h-[65%] bg-current" />
                  <span className="w-[1.5px] h-full bg-current" />
                  <span className="w-[1px] h-[85%] bg-current opacity-60" />
                  <span className="w-[2px] h-full bg-current" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;

// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import gsap from "gsap";
// import DotsBackground from "./background animations/Background";
// import Link from "next/link";
// import ContactSocialLinks from "./utils/ContactSocialLinks";

// const btnItems = [
//   {
//     btnName: "Skills",
//     href: "/skill",
//     btnStyle:
//       "bg-[var(--foreground)] text-[var(--second-bg)] tracking-wide font-bold hover:shadow-[0_0_30px_var(--foreground)] border border-[var(--foreground)]",
//   },
//   {
//     btnName: "Experience",
//     href: "/experience",
//     btnStyle:
//       "tracking-wide font-bold text-[var(--foreground)] hover:bg-[var(--foreground)]/10 hover:shadow-[0_0_30px_var(--foreground)]/30 border border-[var(--foreground)]/30",
//   },
// ];

// const DEFAULT_IMAGE = "/assets/img/arham3-removebg-preview.png";
// const ROLES = ["Full-Stack Developer", "Creative UI/UX Designer", "Generative AI Specialist", "Problem Solver"];

// const Hero = () => {
//   const [profileImage, setProfileImage] = useState(DEFAULT_IMAGE);
//   const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
//   const [displayedText, setDisplayedText] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);

//   const heroRef = useRef<HTMLElement>(null);
//   const imageContainerRef = useRef<HTMLDivElement>(null);

//   // Fetch Settings Image
//   useEffect(() => {
//     const fetchProfileImage = async () => {
//       try {
//         const res = await fetch("/api/settings", { cache: "no-store" });
//         const data = await res.json();
//         if (data.profileImage) {
//           setProfileImage(data.profileImage);
//         }
//       } catch {
//         /* fallback to default image */
//       }
//     };
//     fetchProfileImage();
//   }, []);

//   // Typing Effect Loop Logic
//   useEffect(() => {
//     const currentRole = ROLES[currentRoleIndex];
//     let typingSpeed = isDeleting ? 50 : 100;

//     if (!isDeleting && displayedText === currentRole) {
//       typingSpeed = 2000; // Pause at full word
//     } else if (isDeleting && displayedText === "") {
//       setIsDeleting(false);
//       setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
//       typingSpeed = 500;
//     }

//     const timer = setTimeout(() => {
//       if (!isDeleting) {
//         setDisplayedText(currentRole.substring(0, displayedText.length + 1));
//         if (displayedText === currentRole) setIsDeleting(true);
//       } else {
//         setDisplayedText(currentRole.substring(0, displayedText.length - 1));
//       }
//     }, typingSpeed);

//     return () => clearTimeout(timer);
//   }, [displayedText, isDeleting, currentRoleIndex]);

//   // GSAP Entrance Animations
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Staggered reveal for left textual content
//       gsap.fromTo(
//         ".hero-anim-item",
//         { y: 50, opacity: 0 },
//         {
//           y: 0,
//           opacity: 1,
//           duration: 0.9,
//           stagger: 0.15,
//           ease: "power3.out",
//         }
//       );

//       // Image Container Scale Entrance
//       if (imageContainerRef.current) {
//         gsap.fromTo(
//           imageContainerRef.current,
//           { scale: 0.75, opacity: 0 },
//           {
//             scale: 1,
//             opacity: 1,
//             duration: 1.1,
//             ease: "back.out(1.4)",
//             delay: 0.2,
//           }
//         );
//       }
//     }, heroRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={heroRef}
//       className="relative home w-full h-max 2xl:min-h-dvh bg-[var(--background)] flex justify-center items-center px-4 pt-28 pb-16 2xs:pt-32 sm:pt-36 mobile:px-10 md:pt-40 md:px-14 md:pb-20 lg:pt-44 lg:px-16 xl:px-20 2xl:pt-24 2xl:pb-20 2xl:px-20 3xl:px-24 overflow-hidden"
//       id="hero"
//     >
//       <DotsBackground />

//       {/* Main Container */}
//       <div className="w-full max-w-[1550px] h-max flex flex-col-reverse 2xl:flex-row justify-between items-center gap-y-12 2xl:gap-y-0 gap-x-8 relative z-10">
        
//         {/* Left Content Wrapper */}
//         <div className="home-content w-full 2xl:w-[50vw] flex flex-col gap-y-5 2xl:gap-y-6 text-[var(--text-color)] text-left">
          
//           {/* Status Badge */}
//           <div className="hero-anim-item flex items-center gap-x-2.5 px-4 py-1.5 rounded-full border border-[var(--foreground)]/25 bg-[var(--second-bg)]/80 backdrop-blur-md w-max shadow-sm">
//             <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
//             <span className="text-xs font-bold font-Rationale uppercase tracking-widest text-[var(--foreground)]">
//               Available for New Opportunities
//             </span>
//           </div>

//           {/* Headings */}
//           <div className="flex flex-col gap-y-2">
//             <h1 className="hero-anim-item text-4xl 4xs:text-5xl 2xs:text-[50px] xs:text-[56px] mobile:text-6xl sm:text-7xl md:text-8xl 2xl:text-[68px] 3xl:text-[76px] 4xl:text-[84px] font-bold font-NeveraRegular uppercase tracking-wide leading-[0.95] text-[var(--text-color)]">
//               Hi, It's <span className="text-[var(--foreground)]">Arham</span>
//             </h1>

//             <h3 className="hero-anim-item text-xl 4xs:text-2xl mobile:text-3xl md:text-4xl 2xl:text-3xl 4xl:text-[36px] font-NeveraRegular flex flex-wrap items-center gap-x-2 text-[var(--text-color)] min-h-[44px]">
//               <span>And I'm a</span>
//               <span className="text-[var(--foreground)] font-bold underline decoration-[var(--foreground)]/30 underline-offset-8">
//                 {displayedText}
//               </span>
//               <span className="w-0.5 h-7 bg-[var(--foreground)] animate-ping inline-block -ml-1" />
//             </h3>
//           </div>

//           {/* Paragraph */}
//           <div className="hero-anim-item w-full max-w-2xl">
//             <p className="text-xs 4xs:text-sm mobile:text-base md:text-lg 2xl:text-base 4xl:text-lg text-[var(--text-color)]/85 leading-relaxed font-Rationale">
//               I build digital experiences that don't just look good — they feel good to use. Clean design, smooth interactions, and modern technology come together in every project I create.
//               On this website, you'll find a{" "}
//               <Link
//                 href="/showcase"
//                 className="text-[var(--foreground)] font-bold hover:underline transition-all"
//               >
//                 Showcase
//               </Link>{" "}
//               section to see my previous projects, which demonstrate my skills and enthusiasm.
//             </p>
//           </div>

//           {/* Social Links Component */}
//           <div className="hero-anim-item pt-1">
//             <ContactSocialLinks
//               style="mt-0"
//               AnchorStyle="px-3.5 py-3 rounded-2xl hover:bg-[var(--foreground)]/10 transition-colors"
//               IconStyle="text-xl"
//               NameText="hidden"
//             />
//           </div>

//           {/* CTA Buttons Group */}
//           <div className="hero-anim-item flex flex-wrap items-center gap-4 pt-2">
//             {btnItems.map((btnItem, i) => (
//               <Link
//                 key={i}
//                 href={btnItem.href}
//                 className={`btn text-xs 4xs:text-sm md:text-base 2xl:text-sm 4xl:text-base h-[46px] md:h-[52px] px-8 md:px-12 rounded-2xl flex justify-center items-center ${btnItem.btnStyle} hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer`}
//               >
//                 {btnItem.btnName}
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Right Image Display Container */}
//         <div
//           ref={imageContainerRef}
//           className="w-[280px] h-[280px] 4xs:w-[330px] 4xs:h-[330px] xs:w-[370px] xs:h-[370px] mobile:w-[420px] mobile:h-[420px] md:w-[540px] md:h-[540px] lg:w-[600px] lg:h-[600px] 2xl:w-[480px] 2xl:h-[480px] 3xl:w-[540px] 3xl:h-[540px] 4xl:w-[600px] 4xl:h-[600px] flex justify-center items-center aspect-square shrink-0 relative group"
//         >
//           {/* Decorative Outer Glow Ring */}
//           <div className="absolute inset-0 bg-[var(--foreground)]/20 rounded-full blur-3xl group-hover:bg-[var(--foreground)]/30 transition-all duration-700 pointer-events-none" />

//           {/* Circular Frame */}
//           <div className="w-full h-full bg-[var(--foreground)] rounded-full flex justify-center items-center aspect-square overflow-hidden border-2 border-[var(--foreground)]/40 shadow-2xl relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
//             <img
//               src={profileImage}
//               alt="Arham Profile"
//               className="w-full h-full md:w-[98%] md:h-[98%] object-cover object-top rounded-full transition-transform duration-700 group-hover:scale-105"
//             />
//           </div>

//           {/* Floating Floating Info Pill */}
//           <div className="absolute -bottom-2 right-4 md:right-8 bg-[var(--second-bg)]/90 backdrop-blur-md border border-[var(--foreground)]/30 px-4 py-2.5 rounded-2xl shadow-2xl z-20 flex items-center gap-x-3 hover:scale-105 transition-transform duration-300">
//             <i className="fa-solid fa-code text-xl text-[var(--foreground)]" />
//             <div className="flex flex-col text-left">
//               <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--foreground)]">
//                 Passionate
//               </span>
//               <span className="text-xs font-bold text-[var(--second-text-color)] font-NeveraRegular">
//                 CREATIVE DEVELOPER
//               </span>
//             </div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;