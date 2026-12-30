"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DotsBackground from "../Components/background animations/Background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type CalloutProps = {
  profileUrl: string;
};

export default function CalloutSection({ profileUrl }: CalloutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const controllerRef = useRef<HTMLDivElement>(null);
  
  const [stickOffset, setStickOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".callout-banner-anim",
        { y: 35, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!controllerRef.current) return;
    const rect = controllerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 4;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    const distance = Math.min(Math.sqrt(dx * dx + dy * dy), 10);
    const angle = Math.atan2(dy, dx);

    setStickOffset({
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
    });
  };

  const handleMouseLeave = () => {
    setStickOffset({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      className="w-full relative py-12 md:py-16 px-4 4xs:px-6 mobile:px-10 md:px-14 lg:px-16 xl:px-20 2xl:px-24 bg-[var(--background)] overflow-hidden"
    >
      <DotsBackground />
      
      <div className="callout-banner-anim max-w-7xl 8xl:max-w-[1500px] mx-auto bg-[#d0ff38] text-black p-6 4xs:p-8 sm:p-12 md:p-16 rounded-[32px] flex flex-col lg:flex-row justify-between items-center gap-10 md:gap-12 shadow-2xl relative">
        
        <div className="flex flex-col gap-y-3 z-10 max-w-2xl text-left">
          <span className="text-[10px] 4xs:text-xs font-bold uppercase tracking-widest opacity-80 font-Rationale">
            GG — WHAT&apos;S NEXT?
          </span>
          <h3 className="text-3xl 4xs:text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold font-NeveraRegular uppercase tracking-wide leading-[0.95]">
            TEAM UP — <br /> IN CODE OR <br /> IN GAME.
          </h3>
        </div>

        <div className="flex flex-col items-center lg:items-center gap-6 z-10 w-full lg:w-auto relative">
          
              <div className="absolute -top-3 right-4  text-xl z-10">
                ✦
              </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            
            <div
              ref={controllerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-[260px] sm:w-[290px] aspect-[4/3] flex items-center justify-center border-2 border-black/80 rounded-3xl bg-[#c4f820] p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)] cursor-pointer select-none"
            >

              <div className="relative w-full h-full flex items-center justify-center">
                <svg
                  viewBox="0 0 240 160"
                  className="w-full h-full overflow-visible"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                >
                  <path
                    d="M70 20 C50 20 20 40 20 80 C20 110 35 135 60 135 C75 135 85 120 95 105 C100 95 140 95 145 105 C155 120 165 135 180 135 C205 135 220 110 220 80 C220 40 190 20 170 20 Z"
                    stroke="#111"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M90 20 C90 10 150 10 150 20" stroke="#111" strokeLinecap="round" />
                  
                  {/* Controller Ring */}
                  <circle cx="65" cy="75" r="18" stroke="#111" strokeWidth="3" />

                  {/* Perfectly aligned moving roller inside SVG */}
                  <circle
                    cx={65 + stickOffset.x}
                    cy={75 + stickOffset.y}
                    r="9"
                    fill="#111"
                    className="transition-transform duration-75 ease-out"
                  />

                  <line x1="110" y1="75" x2="130" y2="75" stroke="#111" strokeWidth="4" strokeLinecap="round" />
                </svg>

                <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
                  <span className="w-6 h-6 rounded-full bg-[#dcfc58] border-2 border-black flex items-center justify-center font-bold text-[9px] shadow-sm hover:scale-110 transition-transform cursor-pointer">
                    Y
                  </span>
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#00d2ff] border-2 border-black flex items-center justify-center font-bold text-[9px] shadow-sm hover:scale-110 transition-transform cursor-pointer text-white">
                      X
                    </span>
                    <span className="w-6 h-6 rounded-full bg-[#ff2a85] border-2 border-black flex items-center justify-center font-bold text-[9px] shadow-sm hover:scale-110 transition-transform cursor-pointer text-white">
                      B
                    </span>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-[#8c52ff] border-2 border-black flex items-center justify-center font-bold text-[9px] shadow-sm hover:scale-110 transition-transform cursor-pointer text-white">
                    A
                  </span>
                </div>
              </div>
            </div>

          </div>

          <span className="text-[10px] font-bold uppercase tracking-widest text-black/70 self-center lg:self-start">
            HOVER · TAP THE BUTTONS
          </span>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full">
            <Link
              href="../contact"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#111122] text-white font-bold font-NeveraRegular uppercase tracking-wider text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all text-center shadow-lg flex items-center justify-center gap-2"
            >
              START A PROJECT <i className="fa-solid fa-arrow-right" />
            </Link>

            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full border-2 border-black text-black font-bold font-NeveraRegular uppercase tracking-wider text-xs sm:text-sm hover:bg-black hover:text-[#d0ff38] active:scale-95 transition-all text-center shadow-md"
            >
              PING ME ON DISCORD
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}