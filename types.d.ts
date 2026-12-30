import type Lenis from "lenis";

declare global {
  interface Window {
    /** Set by SmoothScroll; the Preloader stops and starts it. */
    __lenis?: Lenis;
    __preloaderDone?: boolean;
  }
}
