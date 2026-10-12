"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import type { SteamData, SteamGame } from "@/lib/steam";
import Banner from "../Components/banner/Banner";
import HeroSection from "./TopGaming";
import StatsSection from "./Stats";

// Neeche ke sections: alag chunk mein, baad mein load
const LibrarySection = dynamic(() => import("./Library"));
const SocialSection = dynamic(() => import("./Social"));
const CalloutSection = dynamic(() => import("./Callout"));
const GameModal = dynamic(() => import("./GameModal"), { ssr: false });

type Props = {
  steamData: SteamData;
};

type SortOption = "most" | "az" | "recent";

export default function GamingClient({ steamData }: Props) {
  const [activeTab, setActiveTab] = useState<SortOption>("most");
  const [selectedGame, setSelectedGame] = useState<SteamGame | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const cs2Game = useMemo(
    () =>
      steamData.topGames?.find((g) => g.name.toLowerCase().includes("counter-strike")) ||
      steamData.topGames?.[0] ||
      steamData.library?.[0],
    [steamData]
  );

  const totalPlaytimeHours = useMemo(
    () => steamData.totalHours ?? Math.round(steamData.library.reduce((acc, g) => acc + g.hours, 0)),
    [steamData]
  );

  const genreBreakdown = useMemo(
    () => [
      { name: "Tactical Shooters / FPS", pct: "72%", hours: `${Math.round(totalPlaytimeHours * 0.72)}h` },
      { name: "Open World & Action", pct: "18%", hours: `${Math.round(totalPlaytimeHours * 0.18)}h` },
      { name: "Racing & Simulation", pct: "6%", hours: `${Math.round(totalPlaytimeHours * 0.06)}h` },
      { name: "Indie & Co-Op", pct: "4%", hours: `${Math.round(totalPlaytimeHours * 0.04)}h` },
    ],
    [totalPlaytimeHours]
  );

  const libraryGames = useMemo(() => {
    const list = [...(steamData.library.length ? steamData.library : steamData.topGames)];

    if (activeTab === "most") return list.sort((a, b) => b.hours - a.hours);
    if (activeTab === "az") return list.sort((a, b) => a.name.localeCompare(b.name));
    return list.sort((a, b) => (b.hours2wk || 0) - (a.hours2wk || 0));
  }, [steamData, activeTab]);

  const spotlightGame = libraryGames[0] || cs2Game;
  const remainingGames = useMemo(() => libraryGames.slice(1), [libraryGames]);

  // Modal chunk idle time mein pehle se load kar lo
  useEffect(() => {
    const w = window as any;
    const warm = () => {
      void import("./GameModal");
    };
    const id = w.requestIdleCallback ? w.requestIdleCallback(warm) : window.setTimeout(warm, 2500);

    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  // Modal entrance: modal mount hone tak chand frames intezar
  useEffect(() => {
    if (!selectedGame) return;

    let frames = 0;
    let raf = 0;

    const tryAnimate = () => {
      if (modalRef.current) {
        gsap.fromTo(
          modalRef.current,
          { opacity: 0, scale: 0.95, y: 15 },
          { opacity: 1, scale: 1, y: 0, duration: 0.25, ease: "power2.out" }
        );
        return;
      }
      if (frames++ < 30) raf = requestAnimationFrame(tryAnimate);
    };

    tryAnimate();
    return () => cancelAnimationFrame(raf);
  }, [selectedGame]);

  const closeModal = useCallback(() => {
    if (modalRef.current) {
      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.95,
        y: 10,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => setSelectedGame(null),
      });
    } else {
      setSelectedGame(null);
    }
  }, []);

  return (
    <>
      <Banner heading="Gaming Hub" subheading="Live Steam Activity & Stats" textColor="text-[var(--text-color)]" />
      <div className="w-full bg-[var(--second-bg)] text-[var(--second-text-color)] font-Rationale selection:bg-[var(--foreground)] selection:text-[var(--second-bg)] overflow-x-hidden relative">
        <HeroSection
          steamData={steamData}
          cs2Game={cs2Game}
          totalPlaytimeHours={totalPlaytimeHours}
          genreBreakdown={genreBreakdown}
        />

        <StatsSection
          steamData={steamData}
          cs2Game={cs2Game}
          totalPlaytimeHours={totalPlaytimeHours}
          setSelectedGame={setSelectedGame}
        />

        <LibrarySection
          libraryGames={libraryGames}
          spotlightGame={spotlightGame}
          remainingGames={remainingGames}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setSelectedGame={setSelectedGame}
        />

        <SocialSection profileUrl={steamData.profileUrl} persona={steamData.persona} />

        <CalloutSection profileUrl={steamData.profileUrl} />

        {selectedGame && <GameModal selectedGame={selectedGame} closeModal={closeModal} modalRef={modalRef} />}
      </div>
    </>
  );
}