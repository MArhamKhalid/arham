"use client";

import React, { useRef } from "react";
import SteamImage from "./SteamImage";
import { useGsapSection, show, zeroCounters, animateCounters } from "../Components/utils/animations";
import type { SteamData, SteamGame } from "@/lib/steam";

type StatsProps = {
  steamData: SteamData;
  cs2Game?: SteamGame;
  totalPlaytimeHours: number;
  setSelectedGame: (game: SteamGame) => void;
};

const fmt = (n: number) => n.toLocaleString("en-US");

export default function StatsSection({ steamData, cs2Game, totalPlaytimeHours, setSelectedGame }: StatsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const cs2Hours = Math.round(cs2Game?.hours || 1055);
  const totalHours = Math.round(totalPlaytimeHours);
  const gamesCount = steamData.gamesOwned ?? steamData.library.length;
  const memberYear = parseInt(String(steamData.memberYear)) || 2019;
  const steamLevel = steamData.level ?? 15;

  const recentGames = steamData.recent.length ? steamData.recent : steamData.topGames.slice(0, 2);

  useGsapSection(
    sectionRef,
    ({ root, q, hide, onReady, desktop, lite }) => {
      const heads = hide(q(".stats-heading-text"), { y: 25 });
      const nums = q(".stats-stat-number");
      const cards = hide(q(".played-lately-card"), { y: 30, scale: lite ? 1 : 0.95 });

      zeroCounters(nums);

      onReady(() => {
        show(heads, { stagger: 0.1, duration: 0.6, trigger: root, start: "top 85%" });

        // desktop: scroll ke saath. Mobile/tablet: ek baar normal count-up
        animateCounters(nums, { trigger: q(".stats-list")[0], start: "top 90%", end: "top 40%", scrub: desktop });

        show(cards, {
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
          trigger: q(".played-lately-grid")[0],
          start: "top 90%",
        });
      });
    },
    []
  );

  // Click aur keyboard (Enter/Space) dono se game khule
  const activate = (game: SteamGame) => ({
    role: "button" as const,
    tabIndex: 0,
    onClick: () => setSelectedGame(game),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setSelectedGame(game);
      }
    },
  });

  return (
    <section
      ref={sectionRef}
      className="w-full relative py-16 md:py-20 px-4 4xs:px-6 mobile:px-10 md:px-14 lg:px-16 xl:px-20 2xl:px-24 border-b border-[var(--foreground)]/10 overflow-hidden"
    >
      <div className="max-w-5xl xl:max-w-6xl 8xl:max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center justify-center justify-items-center">
        {/* Left Column: Stats */}
        <div className="lg:col-span-5 flex flex-col gap-y-6 md:gap-y-8">
          <h2 className="stats-heading-text text-3xl 4xs:text-4xl md:text-5xl lg:text-6xl font-bold font-NeveraRegular uppercase tracking-wide leading-tight text-[var(--second-text-color)]">
            THE <span className="text-[var(--foreground)]">HOURS</span> <br />
            DON&apos;T LIE
          </h2>

          <div className="stats-list flex flex-col gap-y-5 pt-2">
            <div className="border-b border-[var(--foreground)]/15 pb-3">
              <span data-value={cs2Hours} className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block tabular-nums">
                {fmt(cs2Hours)}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">
                HOURS IN {cs2Game?.name || "MAIN TITLE"}
              </span>
            </div>

            <div className="border-b border-[var(--foreground)]/15 pb-3">
              <span data-value={totalHours} className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block tabular-nums">
                {fmt(totalHours)}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">TOTAL HOURS PLAYED</span>
            </div>

            <div className="border-b border-[var(--foreground)]/15 pb-3">
              <span data-value={gamesCount} className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block tabular-nums">
                {fmt(gamesCount)}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">GAMES IN THE LIBRARY</span>
            </div>

            <div className="border-b border-[var(--foreground)]/15 pb-3">
              <span data-value={memberYear} data-format="plain" className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block tabular-nums">
                {memberYear}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">ON STEAM SINCE</span>
            </div>

            <div>
              <span data-value={steamLevel} className="stats-stat-number text-3xl 4xs:text-4xl md:text-5xl font-bold font-NeveraRegular text-[var(--second-text-color)] block tabular-nums">
                {fmt(steamLevel)}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest opacity-70">STEAM LEVEL</span>
            </div>
          </div>
        </div>

        {/* Right Column: Played Lately */}
        <div className="lg:col-span-7 flex flex-col gap-y-6">
          <h3 className="stats-heading-text text-xl 4xs:text-2xl md:text-3xl font-bold font-NeveraRegular uppercase tracking-wider text-[var(--second-text-color)]">
            PLAYED LATELY
          </h3>

          <div className="played-lately-grid grid grid-cols-1 sm:grid-cols-2 8xl:grid-cols-3 gap-6">
            {recentGames.map((game) => (
              <div
                key={game.appid}
                {...activate(game)}
                aria-label={`${game.name} ki details kholein`}
                className="played-lately-card group border border-[var(--foreground)]/20 bg-[var(--second-bg)] rounded-3xl p-4 flex flex-col gap-y-4 hover:border-[var(--foreground)] transition-[transform,border-color] duration-300  cursor-pointer shadow-xl hover:-translate-y-1.5"
              >
                <div className="w-full aspect-[2/3] rounded-2xl overflow-hidden bg-[var(--second-bg)] relative">
                  <SteamImage
                    src={game.capsule}
                    fallback={game.header}
                    alt={game.name}
                    sizes="(max-width: 640px) 90vw, (max-width: 1280px) 40vw, 30vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {game.hours2wk && (
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/80 text-white text-[10px] 4xs:text-[11px] font-bold border border-white/20">
                      {game.hours2wk} hrs past 2 weeks
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-y-1 px-1">
                  <h4 className="text-base 4xs:text-lg font-bold font-NeveraRegular text-[var(--second-text-color)] group-hover:text-[var(--foreground)] transition-colors truncate">
                    {game.name}
                  </h4>
                  <span className="text-xs opacity-75">{game.hours} hrs total logged</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}