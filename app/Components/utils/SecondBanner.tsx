// import Form from "../utils/Form";

// type BannerProps = {
//   bannerStyle: string;
//   heading: string;
//   subheading?: string;
//   textColor: string;
// };

// const Banner = ({bannerStyle, heading, subheading, textColor }: BannerProps) => {
//   return (
//     <section className={`banner w-full px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 lg:h-max flex flex-col justify-center  text-center  ${bannerStyle} text-[var(--text-color)] relative px-4 lg:px-25`}>
//       <div className="flex flex-col 2xl:flex-row justify-between">
//         <div className="w-full 2xl:w-[40%]">
//           <h1 className={` text-4xl 4xs:text-5xl 2xs:text-6xl xs:text-7xl lg:text-[120px] font-extrabold ${textColor}`}>{heading}</h1>
//           {subheading && (
//             <p className={`text-base 4xs:text-lg 3xs:text-xl 2xs:text-2xl xs:text-3xl lg:text-4xl xs:mt-3 opacity-80 font-medium ${textColor}`}>{subheading}</p>
//           )}

//         </div>
//         <div className="w-full 2xl:w-[50%]">
//           <Form/>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Banner;
"use client";
import React from 'react';
import Form from "../utils/Form";

type BannerProps = {
  bannerStyle?: string;
  heading: string;
  subheading?: string;
  textColor?: string;
  badgeText?: string;
};

const Banner = ({ 
  bannerStyle = "", 
  heading, 
  subheading, 
  textColor = "text-[var(--text-color)]",
  badgeText = "Get in Touch"
}: BannerProps) => {
  return (
    <section className={`banner w-full h-max relative overflow-hidden px-4 py-16 mobile:px-10 md:px-14 md:py-24 lg:px-16 lg:py-28 xl:px-20 2xl:px-24 5xl:px-32 flex flex-col justify-center bg-[var(--background)] text-[var(--text-color)] border-b border-[var(--foreground)]/10 ${bannerStyle}`}>
      
      {/* Background Decorative Glow Effect */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-15 overflow-hidden z-0">
        <div className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-[var(--foreground)] blur-[140px]"></div>
      </div>

      {/* Main Grid / Flex Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col 2xl:flex-row justify-between items-center gap-12 2xl:gap-16">
        
        {/* Left Side: Rich Contact Info & Headings */}
        <div className="w-full 2xl:w-[45%] flex flex-col items-start text-left gap-y-6 bg-[var(--second-bg)]/10 p-6  rounded-3xl border border-[var(--foreground)]/15 shadow-2xl backdrop-blur-md">
          
          <span className="px-4 py-1.5 rounded-full text-xs md:text-sm font-medium border border-[var(--foreground)]/30 bg-[var(--background)]/40 backdrop-blur-md text-[var(--foreground)] tracking-wider uppercase font-Rationale shadow-sm">
            {badgeText}
          </span>

          {/* Heading */}
          <h1 className={`text-4xl 4xs:text-5xl 2xs:text-6xl xs:text-7xl md:text-8xl 2xl:text-7xl lg:text-[100px] font-extrabold uppercase font-BebasNeue tracking-wide leading-none ${textColor}`}>
            {heading}
          </h1>

          {/* Subheading */}
            <p className={`text-sm 4xs:text-base 3xs:text-lg 2xs:text-xl xs:text-2xl lg:text-3xl font-Rationale font-normal opacity-85 leading-relaxed max-w-xl ${textColor}`}>
              {subheading}
            </p>

          {/* Accent Line */}
          <div className="w-20 h-1 bg-[var(--foreground)] rounded-full my-2"></div>

          {/* Naya Content: Quick Info Cards / Details */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            
            {/* Location Card */}
            <div className="flex items-center gap-x-3.5 p-4 rounded-2xl bg-[var(--second-bg)]/50 border border-[var(--foreground)]/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-location-dot text-base"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-[var(--second-text-color)]/70 uppercase font-Rationale">Location</span>
                <span className="text-sm font-semibold font-BebasNeue tracking-wide text-[var(--second-text-color)]">Karachi, Pakistan</span>
              </div>
            </div>

            {/* Availability Status Card */}
            <div className="flex items-center gap-x-3.5 p-4 rounded-2xl bg-[var(--second-bg)]/50 border border-[var(--foreground)]/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center shrink-0 relative">
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse "></span>
                <i className="fa-solid fa-briefcase text-base"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-[var(--second-text-color)]/70 uppercase font-Rationale">Status</span>
                <span className="text-sm font-semibold font-BebasNeue tracking-wide text-[var(--second-text-color)]">Open for Projects</span>
              </div>
            </div>

          </div>

          {/* Quick Social / Direct Contact Links Strip */}
          <div className="flex items-center gap-x-4 pt-2">
            <span className="text-xs md:text-sm font-Rationale text-[var(--text-color)]/70 uppercase tracking-wider">Connect:</span>
            <div className="flex items-center gap-x-3">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl border border-[var(--foreground)]/20 bg-[var(--second-bg)]/60 flex items-center justify-center hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300">
                <i className="fa-brands fa-github text-sm"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl border border-[var(--foreground)]/20 bg-[var(--second-bg)]/60 flex items-center justify-center hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300">
                <i className="fa-brands fa-linkedin-in text-sm"></i>
              </a>
              <a href="mailto:contact@example.com" className="w-9 h-9 rounded-xl border border-[var(--foreground)]/20 bg-[var(--second-bg)]/60 flex items-center justify-center hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300">
                <i className="fa-solid fa-envelope text-sm"></i>
              </a>
            </div>
          </div>

        </div>

        {/* Right Side: Modern Glassmorphic Form Container */}
        <div className="w-full 2xl:w-[50%] bg-[var(--second-bg)]/10 p-2 rounded-3xl border border-[var(--foreground)]/15 shadow-2xl backdrop-blur-md">
          <Form />
        </div>

      </div>
    </section>
  );
};

export default Banner;