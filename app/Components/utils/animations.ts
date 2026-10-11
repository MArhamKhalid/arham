"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* Preloader khatam hone ka intezar. Client-side navigation par turant chal jata hai. */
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

  timer = window.setTimeout(run, 15000); // failsafe: content kabhi hamesha ke liye chhupa na rahe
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
  q: (selector: string) => HTMLElement[];
  hide: (els: HTMLElement[], from?: gsap.TweenVars) => HTMLElement[];
  onReady: (fn: () => void) => void;
};

/*
  build() do kaam karta hai:
    1. hide(...)  -> elements ko foran chhupa deta hai (preloader ke peeche)
    2. onReady()  -> preloader ke baad chalne wali animations register karta hai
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

    const api: SectionApi = {
      root,
      desktop: window.matchMedia("(min-width: 1024px)").matches,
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

    const restore = () => touched.forEach((el) => (el.style.transition = ""));

    if (failed) {
      ctx.revert();
      restore();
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
      restore();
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

/* Count-up: React ki text node ko hi update karta hai (replace nahi), is liye React kharab nahi hota */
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