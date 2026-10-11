"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SteamGame } from "@/lib/steam";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type SortOption = "most" | "az" | "recent";

type LibraryProps = {
  libraryGames: SteamGame[];
  spotlightGame?: SteamGame;
  remainingGames: SteamGame[];
  activeTab: SortOption;
  setActiveTab: (tab: SortOption) => void;
  setSelectedGame: (game: SteamGame) => void;
};

export default function LibrarySection({
  libraryGames,
  spotlightGame,
  remainingGames,
  activeTab,
  setActiveTab,
  setSelectedGame,
}: LibraryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scroll-driven Left-to-Right Text Opacity Reveal
      gsap.fromTo(
        ".lib-text-reveal",
        { opacity: 0.2, x: -30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 35%",
            scrub: 1, // Scroll down increases opacity left-to-right
          },
        }
      );

      // 2. Spotlight Banner Scale & Fade Entrance
      gsap.fromTo(
        ".spotlight-banner-anim",
        { opacity: 0, scale: 0.94, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".spotlight-banner-anim",
            start: "top 85%",
          },
        }
      );

      // 3. Initial Library Cards Entrance Animation
      gsap.set(
        ".stagger-lib-card",
        { opacity: 0, yPercent: 20, scale: 0.70 },
      );
      
        const tl = gsap.timeline({
            
            scrollTrigger: {
                trigger:gridRef.current,
                start: "top center ",
                // end: "bottom bottom",
                // scrub: ,
                // pin: false,
                toggleActions: "play none none reverse",
                // markers: true,
            }
        });
      
      tl.to(
        ".stagger-lib-card",
        {
          opacity: 1,
          yPercent: 0,
          scale: 1,
          duration: 0.2,
          stagger: 0.035,
          ease:"power2.inOut",
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 4. Smooth Re-animation on Tab Switch (Most Played / A-Z / Recent)
  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stagger-lib-card",
        { opacity: 0, y: 20, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.025,
          ease: "power2.out",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section
      ref={sectionRef}
      className="w-full relative py-16 md:py-20 px-4 4xs:px-6 mobile:px-10 md:px-14 lg:px-16 xl:px-20 2xl:px-24 border-b border-[var(--foreground)]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-y-10">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[var(--foreground)]/15 pb-6">
          <div className="flex flex-col">
            <span className="lib-text-reveal text-[10px] 4xs:text-xs font-bold uppercase tracking-widest text-[var(--foreground)]">
              THE LIBRARY / {libraryGames.length} UNLOCKED
            </span>
            <h2 className="lib-text-reveal text-2xl 4xs:text-3xl md:text-5xl lg:text-6xl font-bold font-NeveraRegular uppercase tracking-wide text-[var(--second-text-color)] mt-1">
              GAMES I'VE <span className="text-[var(--foreground)]">PLAYED</span>
            </h2>
          </div>

          {/* Filter Tab Buttons */}
          <div className="flex items-center gap-x-2 flex-wrap">
            <button
              onClick={() => setActiveTab("most")}
              className={`px-3.5 py-2 rounded-xl text-[10px] 4xs:text-xs font-bold font-NeveraRegular uppercase transition-all duration-300 cursor-pointer active:scale-95 ${
                activeTab === "most"
                  ? "bg-[var(--foreground)] text-[var(--second-bg)] shadow-md"
                  : "bg-[var(--second-bg)] text-[var(--second-text-color)] border border-[var(--foreground)]/20 hover:border-[var(--foreground)]/50"
              }`}
            >
              Most played
            </button>

            <button
              onClick={() => setActiveTab("az")}
              className={`px-3.5 py-2 rounded-xl text-[10px] 4xs:text-xs font-bold font-NeveraRegular uppercase transition-all duration-300 cursor-pointer active:scale-95 ${
                activeTab === "az"
                  ? "bg-[var(--foreground)] text-[var(--second-bg)] shadow-md"
                  : "bg-[var(--second-bg)] text-[var(--second-text-color)] border border-[var(--foreground)]/20 hover:border-[var(--foreground)]/50"
              }`}
            >
              A - Z
            </button>

            <button
              onClick={() => setActiveTab("recent")}
              className={`px-3.5 py-2 rounded-xl text-[10px] 4xs:text-xs font-bold font-NeveraRegular uppercase transition-all duration-300 cursor-pointer active:scale-95 ${
                activeTab === "recent"
                  ? "bg-[var(--foreground)] text-[var(--second-bg)] shadow-md"
                  : "bg-[var(--second-bg)] text-[var(--second-text-color)] border border-[var(--foreground)]/20 hover:border-[var(--foreground)]/50"
              }`}
            >
              Recent
            </button>
          </div>
        </div>

        {/* Spotlight Feature Game Banner */}
        {spotlightGame && (
          <div
            onClick={() => setSelectedGame(spotlightGame)}
            className="spotlight-banner-anim w-full border border-[var(--foreground)]/25 rounded-3xl overflow-hidden bg-[var(--second-bg)] relative group cursor-pointer shadow-2xl transition-all duration-300 hover:border-[var(--foreground)]/50 active:scale-[0.99]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 h-56 sm:h-72 lg:h-96 relative overflow-hidden bg-[var(--second-bg)]">
                <img
                  src={spotlightGame.hero || spotlightGame.header}
                  alt={spotlightGame.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = spotlightGame.header;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[var(--second-bg)] hidden lg:block" />
              </div>

              <div className="lg:col-span-5 p-5 sm:p-6 md:p-8 flex flex-col gap-y-3 md:gap-y-4">
                <span className="px-3 py-1 text-[10px] font-bold font-NeveraRegular uppercase tracking-widest border border-[var(--foreground)]/30 rounded-full w-max text-[var(--foreground)]">
                  SPOTLIGHT FEATURE
                </span>
                <h3 className="text-xl 4xs:text-2xl md:text-3xl lg:text-4xl font-bold font-NeveraRegular text-[var(--second-text-color)]">
                  {spotlightGame.name}
                </h3>
                <div className="flex flex-col gap-y-1 text-xs opacity-80 border-t border-[var(--foreground)]/10 pt-3">
                  <span>
                    Logged Hours: <strong className="text-[var(--foreground)]">{spotlightGame.hours} hrs</strong>
                  </span>
                  <span>App ID: #{spotlightGame.appid}</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)] group-hover:underline pt-2 flex items-center gap-x-1">
                  VIEW ON STEAM <i className="fa-solid fa-arrow-right"/>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Library Grid */}
        <div className="flex flex-col gap-y-4 pt-4">
          <span className="lib-text-reveal text-[10px] 4xs:text-xs uppercase font-bold tracking-widest opacity-60">
            THE REST OF THE LIBRARY ({remainingGames.length})
          </span>

          <div
            ref={gridRef}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4"
          >
            {remainingGames.map((game) => (
              <div
                key={game.appid}
                onClick={() => setSelectedGame(game)}
                className="stagger-lib-card group border border-[var(--foreground)]/15 bg-[var(--second-bg)] hover:bg-[var(--second-bg)]/80 rounded-2xl p-2.5 flex flex-col gap-y-2 transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95 shadow-lg cursor-pointer"
              >
                <div className="w-full aspect-[2/3] rounded-xl overflow-hidden bg-[var(--second-bg)] relative">
                  <img
                    src={game.capsule}
                    alt={game.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = game.header;
                    }}
                  />
                </div>
                <h4 className="text-xs font-bold font-NeveraRegular text-[var(--second-text-color)] truncate group-hover:text-[var(--foreground)] transition-colors">
                  {game.name}
                </h4>
                <span className="text-[10px] opacity-70">
                  {game.hours} hrs
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}