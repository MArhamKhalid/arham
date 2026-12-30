"use client";

import { useState, useEffect } from "react";
import DotsBackground from "../background animations/Background";

export default function MaintenanceScreen() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock must start empty to match the server HTML
    setCurrentTime(new Date());
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  return (
    <main
      role="alert"
      className="w-full h-dvh overflow-hidden bg-[var(--background)] text-[var(--text-color)] flex flex-col justify-center items-center px-4 sm:px-6 relative select-none"
    >
      <DotsBackground />

      {/* Main Glass Card with 3D shadow depth */}
      <div className="max-w-xl w-full bg-[var(--second-bg)] text-[var(--second-text-color)] border-2 border-[var(--foreground)]/20 p-6 sm:p-10 rounded-[32px] shadow-[16px_16px_0px_0px_rgba(0,0,0,0.5)] flex flex-col items-center text-center relative z-10 gap-6">
        
        {/* Top Section: 3D Character Avatar & Tools */}
        <div className="flex items-center justify-center gap-4">
          {/* 3D Stylized Character / Mechanic Box */}
          <div className="w-20 h-20 rounded-2xl bg-[var(--background)] border-2 border-[var(--foreground)]/30 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] transform hover:rotate-3 transition-transform duration-300">
            <i className="fa-solid fa-user-astronaut text-3xl text-[var(--foreground)] animate-bounce"></i>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-[var(--background)] border border-[var(--foreground)]/20 flex items-center justify-center shadow-inner">
            <i className="fa-solid fa-wrench text-2xl text-[var(--foreground)] animate-spin" style={{ animationDuration: '6s' }}></i>
          </div>
        </div>

        {/* Heading & Description */}
        <div className="flex flex-col gap-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight uppercase font-NeveraRegular">
            System Update in Progress
          </h1>
          <p className="text-xs sm:text-sm text-[#16804A] leading-relaxed max-w-sm mx-auto">
            Sorry for the inconvenience. To improve our services, our system is undergoing scheduled maintenance.
          </p>
        </div>

        {/* Real-Time Live Date & Clock Box */}
        <div className="w-full max-w-sm bg-[var(--background)] p-4 rounded-2xl border border-[var(--foreground)]/20 shadow-inner flex flex-col items-center gap-1">
          <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Server Time
          </span>
          <div className="text-xl sm:text-2xl font-bold font-mono tracking-wider mt-1 text-[var(--text-color)]">
            {currentTime ? formatTime(currentTime) : "Loading..."}
          </div>
          <div className="text-xs text-[var(--text-color)] font-mono">
            {currentTime ? formatDate(currentTime) : ""}
          </div>
        </div>

        {/* Progress footer */}
        <div className="w-full pt-3 border-t border-[var(--foreground)]/10 flex items-center justify-between text-xs text-[var(--second-text-color)]">
          <span>Engine Tuning , Upgrades & Optimize</span>
          <span className="text-[11px] uppercase tracking-widest text-red-600 font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Offline
          </span>
        </div>

      </div>
    </main>
  );
}