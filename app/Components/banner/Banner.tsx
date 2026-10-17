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
    <section className={`banner w-full h-max relative overflow-hidden pt-30 pb-15 3xs:pt-40 2xs:pt-40 sm:pt-55 md:pt-65 md:pb-20 lmd:pt-70 lg:pt-50 8xl:pt-50 8xl:pb-30 xl:px-20 2xl:px-24 5xl:px-32 flex flex-col justify-center items-center text-center ${bannerStyle} bg-[var(--background)] text-[var(--text-color)] border-b border-[var(--foreground)]/10 px-2 2xs:px-4 xs:px-5`}>
      <DotsBackground />
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-y-3 md:gap-y-6">
        
        {/* Breadcrumb Navigation Sub-component */}
        <nav className="flex items-center gap-x-2 text-xs md:text-sm font-Rationale tracking-widest text-[var(--second-text-color)]/70 bg-[var(--second-bg)]/70 px-2 py-1 rounded-3xl uppercase">
          <Link href="/" className="hover:text-[var(--foreground)] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[var(--foreground)] font-semibold">{pageName}</span>
        </nav>

        {/* Main Heading Updated: font-BebasNeue -> font-NeveraRegular & Proportional Font Sizes */}
        <h1 className={`text-2xl 4xs:text-3xl 2xs:text-4xl xs:text-5xl mobile:text-5xl md:text-6xl lg:text-7xl 2xl:text-[72px] 5xl:text-[84px] 8xl:text-[96px] font-bold uppercase font-NeveraRegular tracking-wide leading-tight ${textColor}`}>
          {heading}
        </h1>

        {/* Subheading / Description */}
        {subheading && (
          <p className={`text-xs 4xs:text-sm 3xs:text-base 2xs:text-lg xs:text-xl lg:text-2xl max-w-2xl font-Rationale font-normal opacity-85 leading-relaxed ${textColor}`}>
            {subheading}
          </p>
        )}

        <div className="w-20 h-1 bg-[var(--foreground)] rounded-full "></div>

      </div>
    </section>
  );
};

export default Banner;