// import DotsBackground from "../background animations/Background";
// type BannerProps = {
//   // bannerStyle: string;
//   heading: string;
//   subheading?: string;
//   textColor: string;
// };

// const Banner = ({ heading, subheading, textColor }: BannerProps) => {
//   return (
//     <>
//     {/* <DotsBackground/> */}
//     <div className={`banner w-full pt-35 pb-15 3xs:pt-40 2xs:pt-50 sm:pt-55 md:pt-65 md:pb-20  lmd:pt-70 lg:p-0 8xl:pt-30 lg:h-[700px] flex flex-col justify-center items-center bg-[var(--background)]  relative px-4 lg:px-25`}>
//       <DotsBackground/>
//       <h1 className={`text-4xl 4xs:text-5xl 2xs:text-6xl xs:text-7xl lg:text-[120px] text-[var(--text-color)] font-extrabold z-1 ${textColor}`}>{heading}</h1>
//       {subheading && (
//         <p className={`text-base 4xs:text-lg 3xs:text-xl 2xs:text-2xl xs:text-3xl lg:text-4xl xs:mt-3 opacity-80 text-[var(--text-color)] font-medium z-1 ${textColor}`}>{subheading}</p>
//       )}
//     </div>
//     </>
//   );
// };

      // <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-20 overflow-hidden z-0">
      //   <div className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-[var(--foreground)] blur-[140px]"></div>
      // </div>
// export default Banner;"use client";
"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DotsBackground from "../background animations/Background";

type BannerProps = {
  bannerStyle?: string;
  heading: string;
  subheading?: string;
  textColor?: string;
};

const Banner = ({ 
  bannerStyle = "", 
  heading, 
  subheading, 
  textColor = "text-[var(--text-color)]",
}: BannerProps) => {
  const pathname = usePathname();
  const pageName = pathname === "/" ? "Home" : pathname.replace("/", "").toUpperCase();

  return (
    <section className={`banner w-full h-max relative overflow-hidden pt-30 pb-15 3xs:pt-40 2xs:pt-40 sm:pt-55 md:pt-65 md:pb-20  lmd:pt-70 lg:pt-50 8xl:pt-50 8xl:pb-30 xl:px-20 2xl:px-24 5xl:px-32 flex flex-col justify-center items-center text-center ${bannerStyle} bg-[var(--background)] text-[var(--text-color)] border-b border-[var(--foreground)]/10`}>
      <DotsBackground />
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-y-3 md:gap-y-6">
        
        {/* Breadcrumb Navigation Sub-component */}
        <nav className="flex items-center gap-x-2 text-xs md:text-sm font-Rationale tracking-widest text-[var(--text-color)]/70 uppercase">
          <Link href="/" className="hover:text-[var(--foreground)] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[var(--foreground)] font-semibold">{pageName}</span>
        </nav>

        {/* Main Heading */}
        <h1 className={`text-4xl 4xs:text-5xl 2xs:text-6xl xs:text-7xl md:text-8xl lg:text-[110px] xl:text-[130px] font-extrabold uppercase font-BebasNeue tracking-wide leading-none ${textColor}`}>
          {heading}
        </h1>

        {/* Subheading / Description */}
        {subheading && (
          <p className={`text-sm 4xs:text-base 3xs:text-lg 2xs:text-xl xs:text-2xl lg:text-3xl max-w-2xl font-Rationale font-normal opacity-85 leading-relaxed ${textColor}`}>
            {subheading}
          </p>
        )}

        <div className="w-20 h-1 bg-[var(--foreground)] rounded-full mt-4"></div>

      </div>
    </section>
  );
};

export default Banner;