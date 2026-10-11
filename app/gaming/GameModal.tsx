"use client";

import React, { useEffect, RefObject } from "react";
import type { SteamGame } from "@/lib/steam";

type ModalProps = {
  selectedGame: SteamGame | null;
  closeModal: () => void;
  modalRef: RefObject<HTMLDivElement | null>;
};

export default function GameModal({ selectedGame, closeModal, modalRef }: ModalProps) {
  // Body Scroll Lock & Unlock Logic with Smooth Transition
  useEffect(() => {
    if (selectedGame) {
      // Store original overflow and scrollbar width to prevent layout shift
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [selectedGame]);

  if (!selectedGame) return null;

  return (
    <div data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md transition-opacity duration-300 ease-out"
    >
      <div
        ref={modalRef}
        className="w-full max-w-2xl bg-[var(--background)] border border-[var(--foreground)]/30 rounded-3xl p-5 4xs:p-6 md:p-8 flex flex-col gap-y-5 shadow-2xl relative overflow-hidden text-[var(--second-text-color)] font-Rationale will-change-transform"
      >
        <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden relative bg-[var(--second-bg)]">
          <img
            src={selectedGame.header}
            alt={selectedGame.name}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = selectedGame.capsule;
            }}
          />
          <button
            onClick={closeModal}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer text-sm active:scale-90"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-y-1">
          <span className="text-[10px] 4xs:text-xs text-[var(--foreground)] uppercase tracking-widest font-bold">
            Steam App ID: #{selectedGame.appid}
          </span>
          <h3 className="text-xl 4xs:text-2xl md:text-3xl font-bold font-NeveraRegular text-[var(--text-color)]">
            {selectedGame.name}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="p-3.5 sm:p-4 rounded-xl border border-[var(--foreground)]/15 bg-[var(--second-bg)]/80 flex flex-col">
            <span className="text-[10px] 4xs:text-xs opacity-70 uppercase">Total Playtime Logged</span>
            <span className="text-lg md:text-xl font-bold font-NeveraRegular text-[var(--foreground)] mt-1">
              {selectedGame.hours} Hours
            </span>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl border border-[var(--foreground)]/15 bg-[var(--second-bg)]/80 flex flex-col">
            <span className="text-[10px] 4xs:text-xs opacity-70 uppercase">Past 2 Weeks Session</span>
            <span className="text-lg md:text-xl font-bold font-NeveraRegular text-[var(--foreground)] mt-1">
              {selectedGame.hours2wk ? `${selectedGame.hours2wk} Hours` : "No recent activity"}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={selectedGame.link}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-3 text-center text-xs sm:text-sm font-NeveraRegular font-bold rounded-xl bg-[var(--foreground)] text-[var(--second-bg)] hover:opacity-90 active:scale-[0.98] transition-all"
          >
            View on Steam Store
          </a>

          <a
            href={`steam://run/${selectedGame.appid}`}
            className="flex-1 py-3 text-center text-xs sm:text-sm font-NeveraRegular font-bold rounded-xl border border-[var(--foreground)]/30 hover:bg-[var(--foreground)]/10 text-[var(--text-color)] active:scale-[0.98] transition-all"
          >
            Launch via Steam Desktop
          </a>
        </div>
      </div>
    </div>
  );
}