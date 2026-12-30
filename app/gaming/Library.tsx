"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import SteamImage from "./SteamImage";
import { useGsapSection, show, fadeInNow } from "../Components/utils/animations";
import type { SteamGame } from "@/lib/steam";

type SortOption = "most" | "az" | "recent";

type LibraryProps = {
  libraryGames: SteamGame[];
  spotlightGame?: SteamGame;
  remainingGames: SteamGame[];
  activeTab: SortOption;
  setActiveTab: (tab: SortOption) => void;
  setSelectedGame: (game: SteamGame) => void;
};

const PAGE_SIZE = 24;

const tabs: { id: SortOption; label: string }[] = [
  { id: "most", label: "Most played" },
  { id: "az", label: "A - Z" },
  { id: "recent", label: "Recent" },
];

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

  const [visible, setVisible] = useState(PAGE_SIZE);
  const prevVisible = useRef(PAGE_SIZE);
  const firstTabRender = useRef(true);

  const shownGames = remainingGames.slice(0, visible);
  const hiddenCount = Math.max(0, remainingGames.length - visible);

  // Section ki entrance (sirf ek baar)
  useGsapSection(
    sectionRef,
    ({ root, q, hide, onReady, desktop, lite }) => {
      const texts = q(".lib-text-reveal");
      if (desktop) gsap.set(texts, { opacity: 0.2, x: -30 });
      else hide(texts, { y: 20 });

      const spotlight = hide(q(".spotlight-banner-anim"), { y: 30, scale: 0.94 });
      const cards: HTMLElement[] = lite ? [] : hide(q(".stagger-lib-card").slice(0, 18), { y: 24, scale: 0.8 });
      const gridWrap: HTMLElement[] = lite ? hide(q(".lib-grid"), { y: 30 }) : [];

      onReady(() => {
        if (desktop) {
          // desktop: scroll ke saath left se right opacity
          gsap.to(texts, {
            opacity: 1,
            x: 0,
            stagger: 0.15,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top 85%", end: "top 35%", scrub: 1 },
          });
        } else {
          show(texts, { stagger: 0.1, duration: 0.6, trigger: root, start: "top 85%" });
        }

        show(spotlight, { duration: 0.8, trigger: q(".spotlight-banner-anim")[0], start: "top 88%" });

        const grid = q(".lib-grid")[0];
        show(cards, { duration: 0.35, stagger: 0.03, ease: "power2.out", trigger: grid, start: "top 88%" });
        show(gridWrap, { duration: 0.6, trigger: grid, start: "top 90%" });
      });
    },
    []
  );

  // Tab badalne par: wapis pehle PAGE_SIZE games, halka fade-in
  useEffect(() => {
    if (firstTabRender.current) {
      firstTabRender.current = false;
      return;
    }
    prevVisible.current = PAGE_SIZE;
    const cards = Array.from(gridRef.current?.querySelectorAll<HTMLElement>(".stagger-lib-card") ?? []).slice(0, 30);
    fadeInNow(cards, { y: 20, duration: 0.4, stagger: 0.025 });
  }, [activeTab]);

  // "Show more" par sirf naye cards fade-in hon
  useEffect(() => {
    if (visible === PAGE_SIZE) return;
    const cards = Array.from(gridRef.current?.querySelectorAll<HTMLElement>(".stagger-lib-card") ?? []).slice(
      prevVisible.current
    );
    fadeInNow(cards, { y: 20, duration: 0.4, stagger: 0.03 });
  }, [visible]);

  const handleTab = (tab: SortOption) => {
    if (tab === activeTab) return;
    setVisible(PAGE_SIZE);
    setActiveTab(tab);
  };

  const showMore = () => {
    prevVisible.current = visible;
    setVisible((v) => v + PAGE_SIZE);
  };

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
      <div className="max-w-7xl mx-auto flex flex-col gap-y-10">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[var(--foreground)]/15 pb-6">
          <div className="flex flex-col">
            <span className="lib-text-reveal text-[10px] 4xs:text-xs font-bold uppercase tracking-widest text-[var(--foreground)]">
              THE LIBRARY / {libraryGames.length} UNLOCKED
            </span>
            <h2 className="lib-text-reveal text-2xl 4xs:text-3xl md:text-5xl lg:text-6xl font-bold font-NeveraRegular uppercase tracking-wide text-[var(--second-text-color)] mt-1">
              GAMES I&apos;VE <span className="text-[var(--foreground)]">PLAYED</span>
            </h2>
          </div>

          <div className="flex items-center gap-x-2 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTab(tab.id)}
                aria-pressed={activeTab === tab.id}
                className={`px-3.5 py-2 rounded-xl text-[10px] 4xs:text-xs font-bold font-NeveraRegular uppercase transition-[background-color,border-color,transform] duration-300 cursor-pointer active:scale-95 ${
                  activeTab === tab.id
                    ? "bg-[var(--foreground)] text-[var(--second-bg)] shadow-md"
                    : "bg-[var(--second-bg)] text-[var(--second-text-color)] border border-[var(--foreground)]/20 hover:border-[var(--foreground)]/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Spotlight Feature Game Banner */}
        {spotlightGame && (
          <div
            {...activate(spotlightGame)}
            aria-label={`${spotlightGame.name} ki details kholein`}
            className="spotlight-banner-anim w-full border border-[var(--foreground)]/25 rounded-3xl overflow-hidden bg-[var(--second-bg)] relative group cursor-pointer shadow-2xl transition-[border-color,transform] duration-300 hover:border-[var(--foreground)]/50 active:scale-[0.99]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 h-56 sm:h-72 lg:h-96 relative overflow-hidden bg-[var(--second-bg)]">
                <SteamImage
                  src={spotlightGame.hero || spotlightGame.header}
                  fallback={spotlightGame.header}
                  alt={spotlightGame.name}
                  sizes="(max-width: 1023px) 100vw, 60vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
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
                  VIEW ON STEAM <i className="fa-solid fa-arrow-right" />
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
            className="lib-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4"
          >
            {shownGames.map((game) => (
              <div
                key={game.appid}
                {...activate(game)}
                aria-label={`${game.name} ki details kholein`}
                className="stagger-lib-card group border border-[var(--foreground)]/15 bg-[var(--second-bg)] hover:bg-[var(--second-bg)]/80 rounded-2xl p-2.5 flex flex-col gap-y-2 transition-[transform,background-color] duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95 shadow-lg cursor-pointer"
              >
                <div className="w-full aspect-[2/3] rounded-xl overflow-hidden bg-[var(--second-bg)] relative">
                  <SteamImage
                    src={game.capsule}
                    fallback={game.header}
                    alt={game.name}
                    sizes="(max-width: 640px) 45vw, (max-width: 1280px) 20vw, 15vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <h3 className="text-xs font-bold font-NeveraRegular text-[var(--second-text-color)] truncate group-hover:text-[var(--foreground)] transition-colors">
                  {game.name}
                </h3>
                <span className="text-[10px] opacity-70">{game.hours} hrs</span>
              </div>
            ))}
          </div>

          {hiddenCount > 0 && (
            <button
              onClick={showMore}
              className="self-center mt-4 px-6 py-3 rounded-xl border border-[var(--foreground)]/40 text-xs font-bold font-NeveraRegular uppercase tracking-wider text-[var(--second-text-color)] hover:bg-[var(--foreground)] hover:text-[var(--second-bg)] transition-colors duration-300 cursor-pointer"
            >
              Show more ({hiddenCount})
            </button>
          )}
        </div>
      </div>
    </section>
  );
}