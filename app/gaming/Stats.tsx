"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SteamData, SteamGame } from "@/lib/steam";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type StatsProps = {
  steamData: SteamData;
  cs2Game?: SteamGame;
  totalPlaytimeHours: number;
  setSelectedGame: (game: SteamGame) => void;
};

export default function StatsSection({
  steamData,
  cs2Game,
  totalPlaytimeHours,
  setSelectedGame,
}: StatsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const cs2Hours = cs2Game?.hours || 1055;
  const gamesCount = steamData.gamesOwned ?? steamData.library.length;
  const memberYear = parseInt(String(steamData.memberYear)) || 2019;
  const steamLevel = steamData.level ?? 15;

  const recentGames = steamData.recent.length
    ? steamData.recent
    : steamData.topGames.slice(0, 2);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scroll-Synced Counter Animation (Scrubbed up & down)
      const statElements = gsap.utils.toArray<HTMLElement>(".stats-stat-number");

      statElements.forEach((el) => {
        const targetValue = parseFloat(el.getAttribute("data-value") || "0");
        const isYear = targetValue > 1900 && targetValue < 2100;
        const counterObj = { value: 0 };

        gsap.to(counterObj, {
          value: targetValue,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "top 40%",
            scrub: 1,
          },
          onUpdate: () => {
            el.innerText = isYear
              ? Math.floor(counterObj.value).toString()
              : Math.floor(counterObj.value).toLocaleString();
          },
        });
      });

      // 2. Heading Fade & Slide Up Animation
      gsap.fromTo(
        ".stats-heading-text",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // 3. Played Lately Cards Stagger Pop-Up
      gsap.fromTo(
        ".played-lately-card",
        { y: 45, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.15,
          ease: "back.out(1.3)",
          scrollTrigger: {
            trigger: ".played-lately-grid",
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full relative py-16 md:py-20 px-4 4xs:px-6 mobile:px-10 md:px-14 lg:px-16 xl:px-20 2xl:px-24 border-b border-[var(--foreground)]/10 overflow-hidden"
    >
      {/* Side-by-side layout intact with centered parent wrapper and balanced max-width */}
      <div className="max-w-5xl xl:max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center justify-center justify-items-center">
        {/* Left Column: Stats */}
        <div className="lg:col-span-5 flex flex-col gap-y-6 md:gap-y-8">
          <h2 className="stats-heading-text text-3xl 4xs:text-4xl md:text-5xl lg:text-6xl font-bold font-NeveraRegular uppercase tracking-wide leading-tight text-[var(--second-text-color)]">
            THE <span className="text-[var(--foreground)]">HOURS</span> <br />
            DON'T LIE
          </h2>

          <div className="flex flex-col gap-y-5 pt-2">
            <div className="border-b border-[var(--foreground)]/15 pb-3">
              <span
                data-value={cs2Hours}
                className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">
                HOURS IN {cs2Game?.name || "MAIN TITLE"}
              </span>
            </div>

            <div className="border-b border-[var(--foreground)]/15 pb-3">
              <span
                data-value={totalPlaytimeHours}
                className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">
                TOTAL HOURS PLAYED
              </span>
            </div>

            <div className="border-b border-[var(--foreground)]/15 pb-3">
              <span
                data-value={gamesCount}
                className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">
                GAMES IN THE LIBRARY
              </span>
            </div>

            <div className="border-b border-[var(--foreground)]/15 pb-3">
              <span
                data-value={memberYear}
                className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">
                ON STEAM SINCE
              </span>
            </div>

            <div>
              <span
                data-value={steamLevel}
                className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block"
              >
                0
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">
                STEAM LEVEL
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Played Lately Cards */}
        <div className="lg:col-span-7 flex flex-col gap-y-6">
          <h3 className="stats-heading-text text-xl 4xs:text-2xl md:text-3xl font-bold font-NeveraRegular uppercase tracking-wider text-[var(--second-text-color)]">
            PLAYED LATELY
          </h3>

          <div className="played-lately-grid grid grid-cols-1 sm:grid-cols-2 8xl:grid-cols-1 gap-6">
            {recentGames.map((game) => (
              <div
                key={game.appid}
                onClick={() => setSelectedGame(game)}
                className="played-lately-card group border border-[var(--foreground)]/20 bg-[var(--second-bg)] rounded-3xl p-4 flex flex-col gap-y-4 hover:border-[var(--foreground)] transition-all duration-300 cursor-pointer shadow-xl hover:-translate-y-1.5"
              >
                <div className="w-full aspect-[2/3] rounded-2xl overflow-hidden bg-[var(--second-bg)] relative">
                  <img
                    src={game.capsule}
                    alt={game.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = game.header;
                    }}
                  />
                  {game.hours2wk && (
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/80 text-white text-[10px] 4xs:text-[11px] font-bold backdrop-blur-md border border-white/20">
                      {game.hours2wk} hrs past 2 weeks
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-y-1 px-1">
                  <h4 className="text-base 4xs:text-lg font-bold font-NeveraRegular text-[var(--second-text-color)] group-hover:text-[var(--foreground)] transition-colors truncate">
                    {game.name}
                  </h4>
                  <span className="text-xs opacity-75">
                    {game.hours} hrs total logged
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}