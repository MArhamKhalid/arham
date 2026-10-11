"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { useTheme } from "../ThemeContext";
import DotsBackground from "../background animations/Background";
import { usePendingLoads } from "../PageReadyContext";

const Preloader = () => {
  const { theme } = useTheme();
  const [progress, setProgress] = useState(0);
  const [isWindowLoaded, setIsWindowLoaded] = useState(false);
  const [forceReady, setForceReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const pending = usePendingLoads(); // kitne pages abhi data load kar rahe hain
  const preloaderRef = useRef<HTMLDivElement>(null);
  const exitStarted = useRef(false);

  // Ready tab hoga jab window load ho chuka ho AUR koi page pending na ho
  const isReady = forceReady || (isWindowLoaded && pending === 0);

  // 1. Asal page load hone ka signal
  useEffect(() => {
    const handleLoad = () => setIsWindowLoaded(true);

    if (document.readyState === "complete") {
      setIsWindowLoaded(true);
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  // 2. Failsafe: agar koi fetch atak jaye to 12 second baad zabardasti hata do
  useEffect(() => {
    const t = setTimeout(() => setForceReady(true), 12000);
    return () => clearTimeout(t);
  }, []);

  // 3. Counter: ready hone tak 90% pe hold, phir tezi se 100%
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (!isReady) {
          if (prev < 90) return Math.min(prev + Math.random() * 4 + 0.5, 90);
          return 90;
        }
        if (prev < 100) return Math.min(prev + 4, 100);
        return 100;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isReady]);

  // 4. Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pre-item", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, preloaderRef);

    return () => ctx.revert();
  }, []);

  // 5. 100% ho jaye to curtain upar slide kar ke hat jaye
  useEffect(() => {
    if (progress >= 100 && isReady && !exitStarted.current) {
      exitStarted.current = true;

      const timer = setTimeout(() => {
        gsap.to(preloaderRef.current, {
          y: "-100%",
          duration: 0.9,
          ease: "power4.inOut",
          onStart: () => {
            (window as any).__preloaderDone = true;
            window.dispatchEvent(new Event("preloader:done"));
          },
          onComplete: () => {
            setIsLoading(false);
          },
        });
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [progress, isReady]);

  // 6. Scroll lock: body + html + Lenis teeno
  useEffect(() => {
    const lenis = (window as any).lenis;

    if (isLoading) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      lenis?.stop?.();
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      lenis?.start?.();
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      (window as any).lenis?.start?.();
    };
  }, [isLoading]);

  if (!isLoading) return null;

  const statusText = !isWindowLoaded
    ? "Loading assets..."
    : pending > 0
    ? "Loading content..."
    : progress >= 100
    ? "Welcome"
    : "Preparing experience...";

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[100] bg-[var(--second-bg)] text-[var(--second-text-color)] flex flex-col justify-between overflow-hidden will-change-transform px-4 py-5 sm:px-8 sm:py-8 lg:px-12 lg:py-10"
    >
      <DotsBackground />

      {/* Top Bar Tag */}
      <div className="pre-item relative z-10 flex justify-between items-center border-b border-[var(--second-text-color)]/20 pb-3 sm:pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--foreground)] animate-pulse" />
          {/* Top Brand Name Updated: font-BebasNeue -> font-NeveraRegular */}
          <span className="font-NeveraRegular font-bold text-[10px] 4xs:text-xs sm:text-sm tracking-[0.2em] uppercase">
            Arham Khalid
          </span>
        </div>
        <span className="font-Rationale text-[10px] sm:text-xs tracking-widest uppercase text-[var(--foreground)] font-bold">
          Frontend Developer
        </span>
      </div>

      {/* Middle Graphic & Main Name */}
      <div className="relative z-10 my-auto flex flex-col items-center gap-y-5 sm:gap-y-7 text-center">
        <div className="pre-item relative flex justify-center items-center">
          <span className="absolute w-[160px] h-[160px] 2xs:w-[200px] 2xs:h-[200px] sm:w-[240px] sm:h-[240px] lg:w-[300px] lg:h-[300px] rounded-full border-2 border-dashed border-[var(--foreground)]/40 animate-[spin_10s_linear_infinite]" />
          <div className="w-[140px] h-[140px] 2xs:w-[180px] 2xs:h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[280px] lg:h-[280px] rounded-full bg-[var(--background)] shadow-2xl flex justify-center items-center">
            <img
              src={
                theme === "dark"
                  ? "/assets/img/logo_dark_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_light_theme.png"
              }
              alt="Logo"
              className="w-[60%] h-[60%] object-contain"
            />
          </div>
        </div>

        <div className="pre-item flex flex-col gap-y-2">
          {/* Main Title Updated: font-BebasNeue -> font-NeveraRegular */}
          <h1 className="font-NeveraRegular font-bold text-2xl 4xs:text-3xl 2xs:text-4xl sm:text-6xl lg:text-7xl 2xl:text-8xl uppercase tracking-wide leading-none select-none">
            Arham Khalid
          </h1>
          <p className="font-Rationale text-[10px] sm:text-sm tracking-[0.3em] uppercase opacity-70">
            Portfolio &middot; Web Developer
          </p>
        </div>
      </div>

      {/* Bottom Progress Bar & Percentage Counter */}
      <div className="pre-item relative z-10 w-full max-w-xl mx-auto flex flex-col gap-y-3 sm:gap-y-4">
        <div className="flex justify-between items-end">
          <span className="font-Rationale text-[10px] sm:text-xs uppercase tracking-wider font-bold opacity-70">
            {statusText}
          </span>
          {/* Counter Updated: font-BebasNeue -> font-NeveraRegular */}
          <span className="font-NeveraRegular font-bold text-3xl 4xs:text-4xl sm:text-5xl lg:text-6xl leading-none text-[var(--foreground)] tabular-nums">
            {Math.floor(progress)}%
          </span>
        </div>

        <div className="w-full h-1.5 sm:h-2 bg-[var(--background)] rounded-full overflow-hidden p-0.5">
          <div
            className="h-full bg-[var(--foreground)] rounded-full transition-all duration-150 ease-out shadow-[0_0_12px_var(--foreground)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Preloader;