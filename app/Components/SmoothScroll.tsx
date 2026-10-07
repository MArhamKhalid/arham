// "use client";

// import { useEffect } from "react";
// import Lenis from "lenis";

// declare global {
//   interface Window {
//     lenis?: Lenis;
//   }
// }

// const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
//   useEffect(() => {
//     const lenis = new Lenis({
//       duration: 1.2,
//       smoothWheel: true,
//     });

//     window.lenis = lenis;

//     function raf(time: number) {
//       lenis.raf(time);
//       requestAnimationFrame(raf);
//     }
//     requestAnimationFrame(raf);

//     return () => {
//       lenis.destroy();
//       window.lenis = undefined;
//     };
//   }, []);

//   return <>{children}</>;
// };

// export default SmoothScroll;
"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    lenis?: Lenis;
  }
}

const SmoothScroll = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    window.lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      window.lenis = undefined;
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;