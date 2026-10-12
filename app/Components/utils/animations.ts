"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* Desktop = badi screen + mouse. Touch wale tablet/phone desktop nahi gine jate */
export function isDesktopEnv() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
}

/* Kamzor device: touch device, ya 4 GB se kam RAM, ya 4 se kam CPU cores */
export function isLiteDevice() {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowMemory = nav.deviceMemory !== undefined && nav.deviceMemory <= 4;
  const fewCores = (nav.hardwareConcurrency || 8) <= 4;
  return !isDesktopEnv() || lowMemory || fewCores;
}

/* Preloader khatam hone ka intezar. Client-side navigation par turant chal jata hai */
export function whenPreloaderDone(cb: () => void) {
  if (typeof window === "undefined") return () => {};

  if ((window as any).__preloaderDone) {
    cb();
    return () => {};
  }

  let finished = false;
  let timer = 0;

  const run = () => {
    if (finished) return;
    finished = true;
    window.removeEventListener("preloader:done", run);
    window.clearTimeout(timer);
    cb();
  };

  timer = window.setTimeout(run, 15000); // failsafe
  window.addEventListener("preloader:done", run);

  return () => {
    finished = true;
    window.removeEventListener("preloader:done", run);
    window.clearTimeout(timer);
  };
}

export type SectionApi = {
  root: HTMLElement;
  desktop: boolean;
  lite: boolean;
  q: (selector: string) => HTMLElement[];
  hide: (els: HTMLElement[], from?: gsap.TweenVars) => HTMLElement[];
  onReady: (fn: () => void) => void;
  onCleanup: (fn: () => void) => void;
};

/*
  build() mein:
    hide(...)    -> elements ko foran chhupa do (preloader ke peeche)
    onReady(...) -> preloader ke baad chalne wali animations
    onCleanup()  -> event listeners saaf karne ke liye
*/
export function useGsapSection(
  scope: RefObject<HTMLElement | null>,
  build: (api: SectionApi) => void,
  deps: unknown[] = []
) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const touched = new Set<HTMLElement>();
    const ready: Array<() => void> = [];
    const cleanups: Array<() => void> = [];

    const api: SectionApi = {
      root,
      desktop: isDesktopEnv(),
      lite: isLiteDevice(),
      q: (selector) => Array.from(root.querySelectorAll<HTMLElement>(selector)),
      hide: (els, from = {}) => {
        els.forEach((el) => {
          el.style.transition = "none";
          touched.add(el);
        });
        if (els.length) gsap.set(els, { autoAlpha: 0, ...from });
        return els;
      },
      onReady: (fn) => {
        ready.push(fn);
      },
      onCleanup: (fn) => {
        cleanups.push(fn);
      },
    };

    const teardown = () => {
      cleanups.forEach((fn) => fn());
      touched.forEach((el) => {
        el.style.transition = "";
      });
    };

    let failed = false;
    const ctx = gsap.context(() => {
      try {
        build(api);
      } catch (error) {
        failed = true;
        console.error("[gsap] build error:", error);
      }
    }, root);

    if (failed) {
      ctx.revert();
      teardown();
      return;
    }

    const cancel = whenPreloaderDone(() => {
      ctx.add(() => {
        ready.forEach((fn) => {
          try {
            fn();
          } catch (error) {
            console.error("[gsap] animation error:", error);
          }
        });
      });
    });

    return () => {
      cancel();
      ctx.revert();
      teardown();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

type ShowOpts = {
  duration?: number;
  delay?: number;
  ease?: string;
  stagger?: number | gsap.StaggerVars;
  trigger?: Element | null;
  start?: string;
};

/* hide() ki hui elements ko wapis normal state mein animate karta hai */
export function show(
  els: HTMLElement[],
  { duration = 0.9, delay = 0, ease = "power3.out", stagger = 0, trigger, start = "top 85%" }: ShowOpts = {}
) {
  if (!els.length) return;

  return gsap.to(els, {
    autoAlpha: 1,
    x: 0,
    y: 0,
    scale: 1,
    duration,
    delay,
    ease,
    stagger,
    clearProps: "transform,opacity,visibility",
    scrollTrigger: trigger ? { trigger, start, once: true } : undefined,
    onComplete: () => {
      els.forEach((el) => {
        el.style.transition = "";
      });
    },
  });
}

/* Click ke baad (tab badalna, "show more") foran halka fade-in. Preloader ka intezar nahi */
export function fadeInNow(
  els: HTMLElement[],
  { y = 20, duration = 0.4, stagger = 0.03 }: { y?: number; duration?: number; stagger?: number } = {}
) {
  if (!els.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  els.forEach((el) => {
    el.style.transition = "none";
  });

  gsap.fromTo(
    els,
    { autoAlpha: 0, y },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      stagger,
      ease: "power2.out",
      clearProps: "transform,opacity,visibility",
      onComplete: () => {
        els.forEach((el) => {
          el.style.transition = "";
        });
      },
    }
  );
}

/* ---------- Counters ---------- */

/* Single number: React ki text node ko hi update karta hai (replace nahi) */
export function zeroCount(el: HTMLElement) {
  if (el.firstChild) el.firstChild.nodeValue = "0";
}

export function countUp(el: HTMLElement, to: number, st?: { trigger: Element; start?: string }) {
  const node = el.firstChild;
  if (!node) return;

  const state = { v: 0 };
  return gsap.to(state, {
    v: to,
    duration: 1.8,
    ease: "power2.out",
    scrollTrigger: st ? { ...st, once: true } : undefined,
    onUpdate: () => {
      node.nodeValue = String(Math.round(state.v));
    },
    onComplete: () => {
      node.nodeValue = String(to);
    },
  });
}

/* Group counters: elements par data-value="123" (aur data-format="plain" jahan comma nahi chahiye) */
export function zeroCounters(els: HTMLElement[]) {
  els.forEach(zeroCount);
}

export function animateCounters(
  els: HTMLElement[],
  { trigger, start = "top 85%", end = "top 35%", scrub = false }: { trigger?: Element; start?: string; end?: string; scrub?: boolean }
) {
  if (!trigger) return;

  const items = els
    .map((el) => ({
      node: el.firstChild,
      to: Number(el.dataset.value) || 0,
      plain: el.dataset.format === "plain",
      last: -1,
    }))
    .filter((item) => item.node);

  if (!items.length) return;

  // Sirf tab DOM likho jab integer value badle (scroll ke har frame par nahi)
  const render = (p: number) => {
    for (const item of items) {
      const v = Math.floor(item.to * p);
      if (v !== item.last) {
        item.last = v;
        item.node!.nodeValue = item.plain ? String(v) : v.toLocaleString("en-US");
      }
    }
  };

  const state = { p: 0 };

  return gsap.to(state, {
    p: 1,
    duration: 1.8,
    ease: scrub ? "none" : "power2.out",
    scrollTrigger: scrub
      ? { trigger, start, end, scrub: 1 } // sirf desktop: scroll ke saath
      : { trigger, start, once: true },   // mobile/tablet: ek baar, time se
    onUpdate: () => render(state.p),
    onComplete: () => render(1),
  });
}