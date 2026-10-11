"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import type { SteamData, SteamGame } from "@/lib/steam";
import Banner from "../Components/banner/Banner";
import DotsBackground from "../Components/background animations/Background";

// Dynamic Imports for Code Splitting & Performance
const HeroSection = dynamic(() => import("./TopGaming"), { ssr: true });
const StatsSection = dynamic(() => import("./Stats"), { ssr: true });
const LibrarySection = dynamic(() => import("./Library"), { ssr: true });
const SocialSection = dynamic(() => import("./Social"), { ssr: true });
const CalloutSection = dynamic(() => import("./Callout"), { ssr: true });
const GameModal = dynamic(() => import("./GameModal"), { ssr: false });

type Props = {
  steamData: SteamData;
};

type SortOption = "most" | "az" | "recent";

export default function GamingClient({ steamData }: Props) {
  const [activeTab, setActiveTab] = useState<SortOption>("most");
  const [selectedGame, setSelectedGame] = useState<SteamGame | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Memoized values to prevent unnecessary re-computations on every render
  const cs2Game = useMemo(
    () =>
      steamData.topGames?.find((g) =>
        g.name.toLowerCase().includes("counter-strike")
      ) || steamData.topGames?.[0] || steamData.library?.[0],
    [steamData]
  );

  const totalPlaytimeHours = useMemo(
    () =>
      steamData.totalHours ??
      Math.round(steamData.library.reduce((acc, g) => acc + g.hours, 0)),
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

  // Cached sorting logic
  const libraryGames = useMemo(() => {
    let list = [...(steamData.library.length ? steamData.library : steamData.topGames)];

    if (activeTab === "most") {
      return list.sort((a, b) => b.hours - a.hours);
    } else if (activeTab === "az") {
      return list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      return list.sort((a, b) => (b.hours2wk || 0) - (a.hours2wk || 0));
    }
  }, [steamData, activeTab]);

  const spotlightGame = libraryGames[0] || cs2Game;
  const remainingGames = useMemo(() => libraryGames.slice(1), [libraryGames]);

  // Optimized Global Entrance Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "all",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Modal Animation Logic
  useEffect(() => {
    if (selectedGame && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.95, y: 15 },
        { opacity: 1, scale: 1, y: 0, duration: 0.25, ease: "power2.out" }
      );
    }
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
      <div
        ref={containerRef}
        className="w-full bg-[var(--second-bg)] text-[var(--second-text-color)] font-Rationale selection:bg-[var(--foreground)] selection:text-[var(--second-bg)] overflow-x-hidden relative"
      >
        <DotsBackground />
        
        <div className="gsap-reveal">
          <HeroSection
            steamData={steamData}
            cs2Game={cs2Game}
            totalPlaytimeHours={totalPlaytimeHours}
            genreBreakdown={genreBreakdown}
          />
        </div>

        <div className="gsap-reveal">
          <StatsSection
            steamData={steamData}
            cs2Game={cs2Game}
            totalPlaytimeHours={totalPlaytimeHours}
            setSelectedGame={setSelectedGame}
          />
        </div>

        <div className="gsap-reveal">
          <LibrarySection
            libraryGames={libraryGames}
            spotlightGame={spotlightGame}
            remainingGames={remainingGames}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            setSelectedGame={setSelectedGame}
          />
        </div>

        <div className="gsap-reveal">
          <SocialSection
            profileUrl={steamData.profileUrl}
            persona={steamData.persona}
          />
        </div>

        <div className="gsap-reveal">
          <CalloutSection profileUrl={steamData.profileUrl} />
        </div>

        <GameModal
          selectedGame={selectedGame}
          closeModal={closeModal}
          modalRef={modalRef}
        />
      </div>
    </>
  );
}