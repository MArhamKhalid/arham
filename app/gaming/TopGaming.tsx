"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DotsBackground from "../Components/background animations/Background";
import SteamImage from "./SteamImage";
import { useGsapSection, show, zeroCounters, animateCounters } from "../Components/utils/animations";
import type { SteamData, SteamGame } from "@/lib/steam";

type HeroProps = {
  steamData: SteamData;
  cs2Game?: SteamGame;
  totalPlaytimeHours: number;
  genreBreakdown: { name: string; pct: string; hours: string }[];
};

const fmt = (n: number) => n.toLocaleString("en-US");

const popupPositions = [
  "-top-2 -right-1 sm:right-1",
  "bottom-2 -left-3 sm:-left-4",
  "bottom-5 -right-2 sm:-right-4",
];

export default function HeroSection({ steamData, cs2Game, totalPlaytimeHours, genreBreakdown }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const cs2Hours = Math.round(cs2Game?.hours || 3561);
  const gamesCount = steamData.gamesOwned ?? steamData.library.length;
  const steamLevel = steamData.level ?? 51;
  const totalHours = Math.round(totalPlaytimeHours);

  useGsapSection(
    sectionRef,
    ({ q, hide, onReady, onCleanup, desktop, lite }) => {
      const head = hide(q(".tg-head > *"), { y: 30 });
      const statEls = q(".stat-number");
      const genreEls = q(".genre-stat-pct, .genre-stat-hrs");
      const bars = q(".genre-progress-bar");
      const circle = q(".tg-circle")[0];
      const ring = q(".tg-ring")[0];
      const popups = hide(q(".game-popup-card"), { scale: 0 });
      const stats = q(".tg-stats")[0];
      const genre = q(".tg-genre")[0];
      const bottom = q(".tg-bottom")[0];

      zeroCounters(statEls);
      zeroCounters(genreEls);
      gsap.set(bars, { scaleX: 0, transformOrigin: "left center" });
      if (circle) hide([circle], { scale: 0.6 });

      onReady(() => {
        show(head, { stagger: 0.1, duration: 0.8 });

        // desktop: scroll ke saath (scrub). Mobile/tablet: ek baar normal count-up
        animateCounters(statEls, { trigger: stats, start: "top 92%", end: "top 40%", scrub: desktop });
        animateCounters(genreEls, { trigger: genre, start: "top 90%", end: "top 45%", scrub: desktop });

        gsap.to(bars, {
          scaleX: 1,
          ease: desktop ? "none" : "power3.out",
          duration: 1.2,
          stagger: desktop ? 0 : 0.12,
          scrollTrigger: desktop
            ? { trigger: genre, start: "top 90%", end: "top 45%", scrub: 1 }
            : { trigger: genre, start: "top 90%", once: true },
        });

        if (circle) {
          show([circle], { duration: 0.9, ease: "back.out(1.5)", trigger: bottom, start: "top 88%" });
        }
        show(popups, { duration: 0.6, delay: 0.25, stagger: 0.12, ease: "back.out(2)", trigger: bottom, start: "top 85%" });

        // Ring ki rotation: sirf mazboot desktop par, screen se bahar ho to ruk jaye
        if (ring && circle && !lite) {
          const spin = gsap.to(ring, { rotation: 360, duration: 22, repeat: -1, ease: "none" });

          ScrollTrigger.create({
            trigger: bottom,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => spin.paused(!self.isActive),
          });

          const faster = () => gsap.to(spin, { timeScale: 4.5, duration: 0.4 });
          const normal = () => gsap.to(spin, { timeScale: 1, duration: 0.6 });

          circle.addEventListener("mouseenter", faster);
          circle.addEventListener("mouseleave", normal);
          onCleanup(() => {
            circle.removeEventListener("mouseenter", faster);
            circle.removeEventListener("mouseleave", normal);
          });
        }
      });
    },
    []
  );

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

      <div className="flex flex-col items-center text-center gap-12 lg:gap-16 relative z-10 max-w-4xl 8xl:max-w-[1600px] mx-auto">
        <div className="w-full flex flex-col items-center text-center gap-y-6 md:gap-y-8">
          <div className="tg-head w-full flex flex-col items-center gap-y-6 md:gap-y-8">
            <h2 className="text-3xl xs:text-4xl  md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-[90px] font-bold font-NeveraRegular uppercase tracking-wide leading-[0.95] text-[var(--second-text-color)]">
              OFF THE CLOCK, <br />
              <span className="text-[var(--foreground)]">ON THE SERVER.</span>
            </h2>

            <p className="text-xs 4xs:text-sm md:text-base lg:text-lg opacity-85 leading-relaxed max-w-2xl mx-auto">
              I&apos;m <strong className="text-[var(--second-text-color)] font-bold">{steamData.persona}</strong> — developer by day and a competitive player by night, with <strong className="text-[var(--foreground)] font-bold">{totalHours.toLocaleString("en-US")}+ hours</strong> on record and <strong className="text-[var(--foreground)] font-bold">{gamesCount} games</strong> played on Steam.
            </p>
          </div>

          {/* Stat counters */}
          <div className="tg-stats w-full grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--foreground)]/15">
            <div className="flex flex-col items-center">
              <span data-value={cs2Hours} className="stat-number text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)] tabular-nums">
                {fmt(cs2Hours)}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 mt-1">
                HRS IN {cs2Game?.name || "MAIN GAME"}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span data-value={totalHours} className="stat-number text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)] tabular-nums">
                {fmt(totalHours)}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 mt-1">HRS ON STEAM</span>
            </div>

            <div className="flex flex-col items-center">
              <span data-value={gamesCount} className="stat-number text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)] tabular-nums">
                {fmt(gamesCount)}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 mt-1">GAMES PLAYED</span>
            </div>

            <div className="flex flex-col items-center">
              <span data-value={steamLevel} className="stat-number text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)] tabular-nums">
                {fmt(steamLevel)}
              </span>
              <span className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 mt-1">STEAM LEVEL</span>
            </div>
          </div>

          {/* Profile CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <div className="flex items-center gap-x-3 px-4 py-2.5 rounded-2xl border border-[var(--foreground)]/20 bg-[var(--second-bg)] shadow-md">
              <img src={steamData.avatar} alt={steamData.persona} width={32} height={32} className="w-8 h-8 rounded-lg object-cover" />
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
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs font-bold font-NeveraRegular uppercase tracking-wider rounded-2xl bg-[var(--foreground)] text-[var(--second-bg)] hover:scale-105 transition-transform duration-300"
            >
              ADD ON STEAM <i className="fa-solid fa-arrow-right" />
            </a>
          </div>
        </div>

        {/* Circle + Genre DNA */}
        <div className="tg-bottom w-full max-w-xl flex flex-col 6xl:max-w-6xl 6xl:flex-row items-center gap-y-10 6xl:gap-x-18 pt-4">
          <div className="tg-circle w-full aspect-square max-w-[270px] 4xs:max-w-[310px] sm:max-w-[350px] md:max-w-[380px] mx-auto relative flex items-center justify-center p-6 border border-[var(--foreground)]/20 rounded-full bg-[var(--second-bg)]/50 cursor-pointer transition-colors duration-300 hover:border-[var(--foreground)]/40 group">
            <div className="tg-ring absolute inset-3 border-2 border-dashed border-[var(--foreground)]/30 rounded-full pointer-events-none" />

            <div className="text-center flex flex-col items-center justify-center gap-y-2 z-10 pointer-events-none">
              <i className="fa-solid fa-gamepad text-4xl sm:text-5xl text-[var(--foreground)] transition-transform duration-300 group-hover:scale-110" />
              <span className="text-[10px] 4xs:text-xs uppercase tracking-widest font-bold text-[var(--second-text-color)]">
                STEAM ENGINE SYNC
              </span>
            </div>

            {/* Popup cards: bahar wala GSAP se aata hai, andar wala CSS se halka pulse karta hai */}
            {steamData.topGames.slice(0, 3).map((game, idx) => (
              <div key={game.appid} className={`game-popup-card absolute z-20 ${popupPositions[idx]}`}>
                <div
                  className="p-1.5 bg-[var(--second-bg)]/95 border border-[var(--foreground)]/30 rounded-xl shadow-xl flex items-center gap-x-2 text-[10px] font-bold transition-colors hover:border-[var(--foreground)] lg:animate-[soft-pulse_2.8s_ease-in-out_infinite] motion-reduce:animate-none"
                  style={{ animationDelay: `${idx * 0.45}s` }}
                >
                  <span className="relative w-8 h-6 sm:w-9 shrink-0 overflow-hidden rounded-md">
                    <SteamImage src={game.header} alt={game.name} sizes="40px" className="object-cover" />
                  </span>
                  <span className="pr-1 max-w-[65px] sm:max-w-[85px] truncate">{game.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Genre DNA */}
          <div className="tg-genre w-full border border-[var(--foreground)]/15 rounded-2xl p-5 sm:p-6 md:p-7 bg-[var(--second-bg)]/60 flex flex-col gap-y-5 text-left">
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
                    <div className="flex items-center gap-x-2 shrink-0 tabular-nums">
                      <span className="font-bold text-[var(--foreground)] text-sm sm:text-base md:text-lg">
                        <span data-value={numericPct} data-format="plain" className="genre-stat-pct">{numericPct}</span>%
                      </span>
                      <span className="opacity-60 text-xs sm:text-sm">
                        - <span data-value={numericHours} className="genre-stat-hrs">{fmt(numericHours)}</span>h
                      </span>
                    </div>
                  </div>

                  {/* Bar: width fix, animation scaleX se (layout nahi badalta) */}
                  <div className="w-full h-1.5 bg-[var(--foreground)]/10 rounded-full overflow-hidden relative">
                    <div
                      style={{ width: item.pct }}
                      className="genre-progress-bar h-full rounded-full bg-gradient-to-r from-violet-500 via-[var(--foreground)] to-cyan-400 origin-left"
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