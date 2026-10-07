// "use client";

// import { useState, useEffect, useRef } from 'react';
// import { useTheme } from "../ThemeContext";
// import gsap from 'gsap';

// const Preloader = () => {
//   const { theme } = useTheme();
//   const [loaderCount, setLoaderCount] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);
  
//   // Preloader container ka reference taaki GSAP is par direct animation laga sake
//   const preloaderRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     let rafId: number;
//     let targetProgress = 0;

//     // Website ke actual load progress ko track karo
//     const calculateProgress = () => {
//       const images = Array.from(document.images);
//       const totalImages = images.length;
//       const loadedImages = images.filter((img) => img.complete).length;

//       const docReady = document.readyState === "complete";

//       const imageProgress = totalImages > 0 ? (loadedImages / totalImages) * 70 : 70;
//       const docProgress = docReady ? 30 : 0;

//       targetProgress = Math.min(imageProgress + docProgress, 100);
//     };

//     // Smoothly counter ko targetProgress tak le jao
//     const animate = () => {
//       setLoaderCount((prev) => {
//         if (prev >= targetProgress) return prev;
//         return prev + 1;
//       });
//       rafId = requestAnimationFrame(animate);
//     };

//     const progressInterval = setInterval(calculateProgress, 100);

//     const handleFullLoad = () => {
//       targetProgress = 100;
//     };

//     if (document.readyState === "complete") {
//       handleFullLoad();
//     } else {
//       window.addEventListener("load", handleFullLoad);
//     }

//     calculateProgress();
//     rafId = requestAnimationFrame(animate);

//     return () => {
//       clearInterval(progressInterval);
//       cancelAnimationFrame(rafId);
//       window.removeEventListener("load", handleFullLoad);
//     };
//   }, []);

//   // Jab counter 100 pahunch jaye, GSAP ke zariye upar slide karo
//   useEffect(() => {
//     if (loaderCount >= 100) {
//       const timer = setTimeout(() => {
//         if (preloaderRef.current) {
//           gsap.to(preloaderRef.current, {
//             y: "-100%",
//             duration: 0.8,
//             ease: "power4.inOut",
//             onComplete: () => {
//               setIsLoading(false);
//             }
//           });
//         }
//       }, 400);
//       return () => clearTimeout(timer);
//     }
//   }, [loaderCount]);

//   // Scroll lock - body + html + Lenis sab stop karo jab tak loading hai
//   useEffect(() => {
//     if (isLoading) {
//       document.body.style.overflow = "hidden";
//       document.documentElement.style.overflow = "hidden";
//       window.lenis?.stop();
//     } else {
//       document.body.style.overflow = "";
//       document.documentElement.style.overflow = "";
//       window.lenis?.start();
//     }

//     return () => {
//       document.body.style.overflow = "";
//       document.documentElement.style.overflow = "";
//       window.lenis?.start();
//     };
//   }, [isLoading]);

//   if (!isLoading) return null;

//   return (
//     <div 
//       ref={preloaderRef}
//       className="w-full h-dvh bg-[var(--second-bg)] z-50 fixed inset-0 overflow-hidden"
//     >
//       <div className='w-full h-full flex justify-center items-center relative'>
//         <div className='w-[160px] h-[160px] 2xs:w-[200px] 2xs:h-[200px] lg:w-[300px] lg:h-[300px] rounded-full bg-[var(--background)] flex justify-center items-center shadow-2xl'>
//           <div className='w-[95%] h-[95%] flex px-4 py-4 relative'>
//             <div id="preloader" className='w-full h-full bg-amber-400 rounded-full flex items-center justify-center overflow-hidden'>
//               <img 
//                 src="/assets/img/logo_light_theme.png" 
//                 alt="Logo" 
//                 className='w-full h-full object-contain px-5 2xs:px-8 xs:px-10 pt-2 pb-7 2xs:pb-4 xs:pb-10 loadericon'
//               />
//             </div>
//           </div>
//         </div>
//         <div className='absolute bottom-10 w-[400px] h-[150px] flex justify-center items-center'>
//           <span className='text-4xl lg:text-8xl w-max font-BebasNeue tracking-wider text-[var(--foreground)] opacity-90'>
//             {loaderCount}%
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Preloader;

"use client";

import { useState, useEffect, useRef } from 'react';
import { useTheme } from "../ThemeContext";
import DotsBackground from '../background animations/Background';
import gsap from 'gsap';

const Preloader = () => {
  const { theme } = useTheme();
  const [loaderCount, setLoaderCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  const preloaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    let targetProgress = 0;

    const calculateProgress = () => {
      const images = Array.from(document.images);
      const totalImages = images.length;
      const loadedImages = images.filter((img) => img.complete).length;

      const docReady = document.readyState === "complete";

      const imageProgress = totalImages > 0 ? (loadedImages / totalImages) * 70 : 70;
      const docProgress = docReady ? 30 : 0;

      targetProgress = Math.min(imageProgress + docProgress, 100);
    };

    const animate = () => {
      setLoaderCount((prev) => {
        if (prev >= targetProgress) return prev;
        return prev + 1;
      });
      rafId = requestAnimationFrame(animate);
    };

    const progressInterval = setInterval(calculateProgress, 100);

    const handleFullLoad = () => {
      targetProgress = 100;
    };

    if (document.readyState === "complete") {
      handleFullLoad();
    } else {
      window.addEventListener("load", handleFullLoad);
    }

    calculateProgress();
    rafId = requestAnimationFrame(animate);

    return () => {
      clearInterval(progressInterval);
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", handleFullLoad);
    };
  }, []);

  // Jab counter 100 pahunch jaye, GSAP ke zariye upar slide karo
  useEffect(() => {
    if (loaderCount >= 100) {
      const timer = setTimeout(() => {
        if (preloaderRef.current) {
          gsap.to(preloaderRef.current, {
            y: "-100%",
            duration: 0.8,
            ease: "power4.inOut",
            onComplete: () => {
              setIsLoading(false);
            }
          });
        }
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [loaderCount]);

  // Scroll lock & Lenis control safely using any cast
  useEffect(() => {
    const lenisInstance = (window as any).lenis;
    if (isLoading) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      lenisInstance?.stop?.();
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      lenisInstance?.start?.();
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      (window as any).lenis?.start?.();
    };
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div 
      ref={preloaderRef}
      className="w-full h-dvh bg-[var(--second-bg)] z-50 fixed inset-0 overflow-hidden"
    >
        <DotsBackground/>
      <div className='w-full h-full flex justify-center items-center relative'>
        <div className='w-[160px] h-[160px] 2xs:w-[200px] 2xs:h-[200px] lg:w-[300px] lg:h-[300px] rounded-full bg-[var(--background)] flex justify-center items-center shadow-2xl'>
          <div className='w-[95%] h-[95%] flex px-4 py-4 relative'>
            <div id="preloader" className='w-full h-full bg-amber-400 rounded-full flex items-center justify-center overflow-hidden'>
              <img 
                src="/assets/img/logo_light_theme.png" 
                alt="Logo" 
                className='w-full h-full object-contain px-5 2xs:px-8 xs:px-10 pt-2 pb-7 2xs:pb-4 xs:pb-10 loadericon'
              />
            </div>
          </div>
        </div>
        <div className='absolute bottom-10 w-[400px] h-[150px] flex justify-center items-center'>
          <span className='text-4xl lg:text-8xl w-max font-BebasNeue tracking-wider text-[var(--foreground)] opacity-90'>
            {loaderCount}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;