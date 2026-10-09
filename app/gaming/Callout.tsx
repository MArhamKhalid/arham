"use client";

import React from "react";
import Link from "next/link";
import DotsBackground from "../Components/background animations/Background";

type CalloutProps = {
  profileUrl: string;
};

export default function CalloutSection({ profileUrl }: CalloutProps) {
  return (
    <section className="w-full relative py-12 md:py-16 px-4 4xs:px-6 mobile:px-10 md:px-14 lg:px-16 xl:px-20 2xl:px-24 bg-[var(--background)] ">
        <DotsBackground/>
      <div className="max-w-7xl mx-auto bg-[#d0ff38] text-black p-6 4xs:p-8 sm:p-12 md:p-16 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col gap-y-2 z-10 max-w-xl">
          <span className="text-[10px] 4xs:text-xs font-bold uppercase tracking-widest opacity-80">
            GG — WHAT'S NEXT?
          </span>
          <h3 className="text-2xl 4xs:text-3xl md:text-5xl lg:text-6xl font-bold font-NeveraRegular uppercase tracking-wide leading-tight">
            TEAM UP — IN CODE OR IN GAME.
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full md:w-auto z-10">
          <Link
            href="../contact"
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-2xl bg-black text-white font-bold font-NeveraRegular uppercase tracking-wider text-xs sm:text-sm hover:scale-105 transition-all text-center"
          >
            START A PROJECT →
          </Link>

          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-2xl border border-black text-black font-bold font-NeveraRegular uppercase tracking-wider text-xs sm:text-sm hover:bg-black hover:text-[#d0ff38] transition-all text-center"
          >
            PING ME ON DISCORD
          </a>
        </div>
      </div>
    </section>
  );
}