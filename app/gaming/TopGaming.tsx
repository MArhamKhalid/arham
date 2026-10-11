"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DotsBackground from "../Components/background animations/Background";
import type { SteamData, SteamGame } from "@/lib/steam";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type HeroProps = {
  steamData: SteamData;
  cs2Game?: SteamGame;
  totalPlaytimeHours: number;
  genreBreakdown: { name: string; pct: string; hours: string }[];
};

export default function HeroSection({
  steamData,
  cs2Game,
  totalPlaytimeHours,
  genreBreakdown,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const circleContainerRef = useRef<HTMLDivElement>(null);
  const circleRingRef = useRef<HTMLDivElement>(null);

  const cs2Hours = cs2Game?.hours || 3561;
  const gamesCount = steamData.gamesOwned ?? steamData.library.length;
  const steamLevel = steamData.level ?? 51;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scroll Scrubbing Counter for Left Main Stats
      const statElements = gsap.utils.toArray<HTMLElement>(".stat-number");

      statElements.forEach((el) => {
        const targetValue = parseFloat(el.getAttribute("data-value") || "0");
        const counterObj = { value: 0 };

        gsap.to(counterObj, {
          value: targetValue,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 25%",
            scrub: 1,
          },
          onUpdate: () => {
            el.innerText = Math.floor(counterObj.value).toLocaleString();
          },
        });
      });

      // 2. Scroll Scrubbing Counter for Genre Playtime Section
      const genrePctElements = gsap.utils.toArray<HTMLElement>(".genre-stat-pct");
      genrePctElements.forEach((el) => {
        const targetValue = parseFloat(el.getAttribute("data-value") || "0");
        const counterObj = { value: 0 };

        gsap.to(counterObj, {
          value: targetValue,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
          onUpdate: () => {
            el.innerText = Math.floor(counterObj.value).toString();
          },
        });
      });

      const genreHrsElements = gsap.utils.toArray<HTMLElement>(".genre-stat-hrs");
      genreHrsElements.forEach((el) => {
        const targetValue = parseFloat(el.getAttribute("data-value") || "0");
        const counterObj = { value: 0 };

        gsap.to(counterObj, {
          value: targetValue,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
          onUpdate: () => {
            el.innerText = Math.floor(counterObj.value).toLocaleString();
          },
        });
      });

      // 3. Genre DNA Progress Bars Scrub Animation on Scroll
      const genreBars = gsap.utils.toArray<HTMLElement>(".genre-progress-bar");
      genreBars.forEach((bar) => {
        const targetWidth = bar.getAttribute("data-width") || "0%";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: targetWidth,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "center 70%",
              end: "top 20%",
              scrub: 2,
              // markers: true,
            },
          }
        );
      });

      // 4. Circle Scale Entrance Animation on Scroll
      if (circleContainerRef.current) {
        gsap.fromTo(
          circleContainerRef.current,
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: circleContainerRef.current,
              start: "top 90%",
              end: "top 55%",
              scrub: 0.8,
            },
          }
        );
      }

      // 5. Dashed Ring Rotation + Hover Acceleration
      let spinAnim: gsap.core.Tween | null = null;

      if (circleRingRef.current) {
        spinAnim = gsap.to(circleRingRef.current, {
          rotation: 360,
          duration: 22,
          repeat: -1,
          ease: "none",
        });

        const container = circleContainerRef.current;
        if (container) {
          const handleMouseEnter = () => {
            if (spinAnim) gsap.to(spinAnim, { timeScale: 4.5, duration: 0.4 });
          };
          const handleMouseLeave = () => {
            if (spinAnim) gsap.to(spinAnim, { timeScale: 1, duration: 0.6 });
          };

          container.addEventListener("mouseenter", handleMouseEnter);
          container.addEventListener("mouseleave", handleMouseLeave);
        }
      }

      // 6. Game Badges Scale Up/Down Pop-up Loop Effect
      gsap.fromTo(
        ".game-popup-card",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.12,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: circleContainerRef.current,
            start: "top 80%",
            end: "top 45%",
            scrub: 0.6,
          },
          onComplete: () => {
            gsap.to(".game-popup-card", {
              scale: 1.12,
              duration: 1.4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              stagger: {
                each: 0.25,
                from: "random",
              },
            });
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full relative overflow-hidden pt-12 pb-16 md:pb-24 px-4 4xs:px-6 2xs:px-8 mobile:px-10 md:px-14 lg:px-16 xl:px-20 2xl:px-24 border-b border-[var(--foreground)]/10"
    >
      <DotsBackground />

      {/* Header Tags */}
      <div className="flex flex-wrap items-center justify-center gap-2 4xs:gap-3 text-[10px] 4xs:text-xs tracking-widest uppercase mb-8">
        <span className="px-3 py-1 rounded-full border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--foreground)] font-bold">
          GAMING
        </span>
        <span className="opacity-50">•</span>
        <span className="opacity-75">PLAYER PROFILE</span>
        <span className="opacity-50">•</span>
        <span className="opacity-75">STEAM SINCE {steamData.memberYear}</span>
      </div>

      {/* Main Centered Column Layout */}
      <div className="flex flex-col items-center text-center gap-12 lg:gap-16 relative z-10 max-w-4xl 8xl:max-w-[1600px] mx-auto">
        {/* Top Section: Heading, Intro & Counters */}
        <div className="w-full flex flex-col items-center text-center gap-y-6 md:gap-y-8">
          <h1 className="text-3xl xs:text-4xl  md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-[90px] font-bold font-NeveraRegular uppercase tracking-wide leading-[0.95] text-[var(--second-text-color)]">
            OFF THE CLOCK, <br />
            <span className="text-[var(--foreground)]">ON THE SERVER.</span>
          </h1>

          <p className="text-xs 4xs:text-sm md:text-base lg:text-lg opacity-85 leading-relaxed max-w-2xl mx-auto">
            I'm <strong className="text-[var(--second-text-color)] font-bold">{steamData.persona}</strong> — developer by day and a competitive player by night, with <strong className="text-[var(--foreground)] font-bold">{totalPlaytimeHours.toLocaleString()}+ hours</strong> on record and <strong className="text-[var(--foreground)] font-bold">{gamesCount} games</strong> played on Steam.
          </p>

          {/* Stat Scrubbing Counter Grid */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--foreground)]/15">
            <div className="flex flex-col items-center">
              <span
                data-value={cs2Hours}
                className="stat-number text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)]"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 mt-1">
                HRS IN {cs2Game?.name || "MAIN GAME"}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span
                data-value={totalPlaytimeHours}
                className="stat-number text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)]"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 mt-1">
                HRS ON STEAM
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span
                data-value={gamesCount}
                className="stat-number text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)]"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 mt-1">
                GAMES PLAYED
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span
                data-value={steamLevel}
                className="stat-number text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)]"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 mt-1">
                STEAM LEVEL
              </span>
            </div>
          </div>

          {/* Profile CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <div className="flex items-center gap-x-3 px-4 py-2.5 rounded-2xl border border-[var(--foreground)]/20 bg-[var(--second-bg)] shadow-md">
              <img
                src={steamData.avatar}
                alt={steamData.persona}
                className="w-8 h-8 rounded-lg object-cover"
              />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold font-NeveraRegular uppercase text-[var(--second-text-color)]">
                  {steamData.persona}
                </span>
                <span className="text-[10px] uppercase text-emerald-400 font-bold flex items-center gap-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {steamData.status}
                </span>
              </div>
            </div>

            <a
              href={steamData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 text-xs font-bold font-NeveraRegular uppercase tracking-wider rounded-2xl bg-[var(--foreground)] text-[var(--second-bg)] hover:scale-105 transition-all duration-300"
            >
              ADD ON STEAM <i className="fa-solid fa-arrow-right"/>
            </a>
          </div>
        </div>

        {/* Bottom Section: Circle Sync Visual & Genre DNA */}
        <div className="w-full max-w-xl flex flex-col 6xl:max-w-6xl 6xl:flex-row items-center gap-y-10 6xl:gap-x-18 pt-4">
          <div
            ref={circleContainerRef}
            className="w-full aspect-square max-w-[270px] 4xs:max-w-[310px] sm:max-w-[350px] md:max-w-[380px] mx-auto relative flex items-center justify-center p-6 border border-[var(--foreground)]/20 rounded-full bg-[var(--second-bg)]/50 backdrop-blur-md cursor-pointer transition-colors duration-300 hover:border-[var(--foreground)]/40 group"
          >
            {/* Spinning Ring */}
            <div
              ref={circleRingRef}
              className="absolute inset-3 border-2 border-dashed border-[var(--foreground)]/30 rounded-full pointer-events-none"
            />

            {/* Center Console */}
            <div className="text-center flex flex-col items-center justify-center gap-y-2 z-10 pointer-events-none">
              <i className="fa-solid fa-gamepad text-4xl sm:text-5xl text-[var(--foreground)] transition-transform duration-300 group-hover:scale-110" />
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest font-bold text-[var(--second-text-color)]">
                STEAM ENGINE SYNC
              </span>
            </div>

            {/* Floating Pop-up Games */}
            {steamData.topGames.slice(0, 3).map((game, idx) => (
              <div
                key={game.appid}
                className={`game-popup-card absolute p-1.5 bg-[var(--second-bg)]/95 backdrop-blur-md border border-[var(--foreground)]/30 rounded-xl shadow-2xl flex items-center gap-x-2 text-[10px] font-bold z-20 transition-all hover:border-[var(--foreground)] ${
                  idx === 0
                    ? "-top-2 -right-1 sm:right-1"
                    : idx === 1
                    ? "bottom-2 -left-3 sm:-left-4"
                    : "bottom-5 -right-2 sm:-right-4"
                }`}
              >
                <img
                  src={game.header}
                  alt={game.name}
                  className="w-8 h-6 sm:w-9 sm:h-6 object-cover rounded-md shrink-0"
                />
                <span className="pr-1 max-w-[65px] sm:max-w-[85px] truncate">
                  {game.name}
                </span>
              </div>
            ))}
          </div>

          {/* Genre DNA Table with Scroll Progress Loading Bars */}
          <div className="w-full border border-[var(--foreground)]/15 rounded-2xl p-5 sm:p-6 md:p-7 bg-[var(--second-bg)]/60 backdrop-blur-md flex flex-col gap-y-5 text-left">
            <div className="flex justify-between items-center text-xs sm:text-sm md:text-base uppercase font-bold tracking-wider text-[var(--foreground)] border-b border-[var(--foreground)]/10 pb-3">
              <span>GENRE DNA</span>
              <span>BY HOURS PLAYED</span>
            </div>

            {genreBreakdown.map((item) => {
              const numericPct = parseInt(item.pct) || 0;
              const numericHours = parseInt(item.hours) || 0;

              return (
                <div key={item.name} className="flex flex-col gap-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm md:text-base">
                    <span className="opacity-90 font-medium truncate pr-2">{item.name}</span>
                    <div className="flex items-center gap-x-2 shrink-0">
                      <span className="font-bold text-[var(--foreground)] text-sm sm:text-base md:text-lg">
                        <span data-value={numericPct} className="genre-stat-pct">0</span>%
                      </span>
                      <span className="opacity-60 text-xs sm:text-sm">
                        - <span data-value={numericHours} className="genre-stat-hrs">0</span>h
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar Track */}
                  <div className="w-full h-1.5 bg-[var(--foreground)]/10 rounded-full overflow-hidden relative">
                    <div
                      data-width={item.pct}
                      className="genre-progress-bar h-full rounded-full bg-gradient-to-r from-violet-500 via-[var(--foreground)] to-cyan-400 w-0"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}