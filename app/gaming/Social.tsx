"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DotsBackground from "../Components/background animations/Background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type SocialProps = {
  profileUrl: string;
  persona: string;
};

export default function SocialSection({ profileUrl, persona }: SocialProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Optimized Tagline & Heading Entrance
      gsap.fromTo(
        ".social-header-anim",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Lightweight Social Rows Stagger Reveal
      gsap.fromTo(
        ".social-row-anim",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".social-list-container",
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full relative py-16 md:py-20 px-4 4xs:px-6 mobile:px-10 md:px-14 lg:px-16 xl:px-20 2xl:px-24 border-b border-[var(--foreground)]/10 bg-[var(--background)] overflow-hidden"
    >
      <DotsBackground />

      <div className="max-w-7xl mx-auto flex flex-col gap-y-8 md:gap-y-10 relative z-10">
        <span className="social-header-anim text-[10px] 4xs:text-xs font-bold uppercase tracking-widest text-[var(--foreground)]">
          SQUAD UP
        </span>

        <h2 className="social-header-anim text-3xl 4xs:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-NeveraRegular uppercase tracking-wide text-[var(--text-color)] leading-none">
          FIND ME <span className="text-[var(--foreground)]">IN THE LOBBY</span>
        </h2>

        <div className="social-list-container flex flex-col border-t border-[var(--foreground)]/40">
          <a
            href="https://twitch.tv"
            target="_blank"
            rel="noreferrer"
            className="social-row-anim group flex justify-between items-center py-6 sm:py-8 border-b border-[var(--foreground)]/40 hover:px-2 sm:hover:px-4 transition-all duration-300 will-change-transform"
          >
            <div className="flex flex-col">
              <span className="text-2xl 4xs:text-3xl sm:text-5xl md:text-6xl font-bold font-NeveraRegular text-[var(--text-color)] group-hover:text-[var(--foreground)] transition-colors">
                TWITCH
              </span>
              <span className="text-[10px] 4xs:text-xs opacity-70">Watch me stream / @arhamkhalid</span>
            </div>
            <div className="w-[45px] h-[45px] md:w-[60px] md:h-[60px] flex justify-center items-center border border-[var(--foreground)] rounded-full text-[var(--foreground)] group-hover:text-[var(--second-bg)] group-hover:translate-x-3 transition-transform duration-300 group-hover:-rotate-24 group-hover:bg-[var(--foreground)] ease-out">
              <i className="fa-solid fa-arrow-right text-xl md:text-2xl" />
            </div>
          </a>

          <a
            href="https://discord.com/users/753307812230070425"
            target="_blank"
            rel="noreferrer"
            className="social-row-anim group flex justify-between items-center py-6 sm:py-8 border-b border-[var(--foreground)]/40 hover:px-2 sm:hover:px-4 transition-all duration-300 will-change-transform"
          >
            <div className="flex flex-col">
              <span className="text-2xl 4xs:text-3xl sm:text-5xl md:text-6xl font-bold font-NeveraRegular text-[var(--text-color)] group-hover:text-[var(--foreground)] transition-colors">
                DISCORD
              </span>
              <span className="text-[10px] 4xs:text-xs opacity-70">Squad up on Discord / Add me</span>
            </div>
            <div className="w-[45px] h-[45px] md:w-[60px] md:h-[60px] flex justify-center items-center border border-[var(--foreground)] rounded-full text-[var(--foreground)] group-hover:text-[var(--second-bg)] group-hover:translate-x-3 transition-transform duration-300 group-hover:-rotate-24 group-hover:bg-[var(--foreground)] ease-out">
              <i className="fa-solid fa-arrow-right text-xl md:text-2xl" />
            </div>
          </a>

          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="social-row-anim group flex justify-between items-center py-6 sm:py-8 border-b border-[var(--foreground)]/40 hover:px-2 sm:hover:px-4 transition-all duration-300 will-change-transform"
          >
            <div className="flex flex-col">
              <span className="text-2xl 4xs:text-3xl sm:text-5xl md:text-6xl font-bold font-NeveraRegular text-[var(--text-color)] group-hover:text-[var(--foreground)] transition-colors">
                STEAM
              </span>
              <span className="text-[10px] 4xs:text-xs opacity-70">Add me on Steam / {persona}</span>
            </div>
            <div className="w-[45px] h-[45px] md:w-[60px] md:h-[60px] flex justify-center items-center border border-[var(--foreground)] rounded-full text-[var(--foreground)] group-hover:text-[var(--second-bg)] group-hover:translate-x-3 transition-transform duration-300 group-hover:-rotate-24 group-hover:bg-[var(--foreground)] ease-out">
              <i className="fa-solid fa-arrow-right text-xl md:text-2xl" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}