"use client";

import { useTheme } from "../ThemeContext";
import { useState, useEffect } from "react";

const Preloader = () => {
  const { theme } = useTheme();
  const [loaderCount, setLoaderCount] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setLoaderCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          document.body.style.overflow = "unset";
          return 100;
        }
        return prev + 1;
      });
    }, 10);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "unset";
    };
  }, []);
  if (loaderCount >= 100) return null;

  return (
    <>
      <div className="w-full h-dvh bg-[var(--second-bg)] blur-sm z-100 fixed inset-0 allpreloader touch-none select-none">
        <div className="w-full h-full flex justify-center items-center">
          <div className="w-[160px] h-[160px] 2xs:w-[200px] 2xs:h-[200px] lg:w-[300px] lg:h-[300px] rounded-full bg-[var(--background)] flex justify-center items-center relative z-10">
            <div className="w-[95%] h-[95%] flex px-4 py-4 relative">
              <div id="preloader" className="w-full h-full bg-amber-400">
                <img
                  src={
                    theme === "dark"
                      ? "/assets/img/logo_light_theme.png"
                      : theme === "custom"
                      ? "/logos/logo-custom.svg"
                      : "/assets/img/logo_dark_theme.png"
                  }
                  alt=""
                  className="w-full h-full px-5 2xs:px-8 xs:px-10 pt-2 pb-7 2xs:pb-4 xs:pb-10 loadericon"
                />
              </div>
            </div>
          </div>
          <div className="hidden lg:flex absolute bottom-10 w-[300px] lg:w-[400px] h-[150px] border-b-5 border-[var(--background)] text-[var(--background)] justify-center items-center">
            <span className={`text-4xl lg:text-8xl w-max `}>
              {loaderCount}%
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Preloader;