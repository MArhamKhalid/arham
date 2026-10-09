"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import type { SteamData, SteamGame } from "@/lib/steam";
import Banner from "../Components/banner/Banner";
import DotsBackground from "../Components/background animations/Background";
import HeroSection from "./TopGaming";
import StatsSection from "./Stats";
import LibrarySection from "./Library";
import SocialSection from "./Social";
import CalloutSection from "./Callout";
import GameModal from "./GameModal";

type Props = {
  steamData: SteamData;
};

type SortOption = "most" | "az" | "recent";

export default function GamingClient({ steamData }: Props) {
  const [activeTab, setActiveTab] = useState<SortOption>("most");
  const [selectedGame, setSelectedGame] = useState<SteamGame | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const cs2Game =
    steamData.topGames?.find((g) =>
      g.name.toLowerCase().includes("counter-strike")
    ) || steamData.topGames?.[0] || steamData.library?.[0];

  const totalPlaytimeHours =
    steamData.totalHours ??
    Math.round(steamData.library.reduce((acc, g) => acc + g.hours, 0));

  const genreBreakdown = [
    { name: "Tactical Shooters / FPS", pct: "72%", hours: `${Math.round(totalPlaytimeHours * 0.72)}h` },
    { name: "Open World & Action", pct: "18%", hours: `${Math.round(totalPlaytimeHours * 0.18)}h` },
    { name: "Racing & Simulation", pct: "6%", hours: `${Math.round(totalPlaytimeHours * 0.06)}h` },
    { name: "Indie & Co-Op", pct: "4%", hours: `${Math.round(totalPlaytimeHours * 0.04)}h` },
  ];

  const getLibraryGames = (): SteamGame[] => {
    let list = [...(steamData.library.length ? steamData.library : steamData.topGames)];

    if (activeTab === "most") {
      return list.sort((a, b) => b.hours - a.hours);
    } else if (activeTab === "az") {
      return list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      return list.sort((a, b) => (b.hours2wk || 0) - (a.hours2wk || 0));
    }
  };

  const libraryGames = getLibraryGames();
  const spotlightGame = libraryGames[0] || cs2Game;
  const remainingGames = libraryGames.slice(1);

  // Global Section Animation Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Library Stagger Re-animation on Tab Switch
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stagger-card",
        { y: 25, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.03,
          ease: "power2.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [activeTab]);

  // Modal Animation Logic
  useEffect(() => {
    if (selectedGame && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.92, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.2)" }
      );
    }
  }, [selectedGame]);

  const closeModal = () => {
    if (modalRef.current) {
      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.95,
        y: 15,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => setSelectedGame(null),
      });
    } else {
      setSelectedGame(null);
    }
  };

  return (
    <>
      <Banner heading="Gaming Hub" subheading="Live Steam Activity & Stats" textColor="text-[var(--text-color)]" />
    <div
      ref={containerRef}
      className="w-full bg-[var(--second-bg)] text-[var(--second-text-color)] font-Rationale selection:bg-[var(--foreground)] selection:text-[var(--second-bg)] overflow-x-hidden relative"
    >
        <DotsBackground/>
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