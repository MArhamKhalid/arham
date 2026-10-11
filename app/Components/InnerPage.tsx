import React from 'react'
import DotsBackground from './background animations/Background'
import SmallBanner from './utils/SmallBanner'
import Form from './utils/Form'
import ContactSocialLinks from '../Components/utils/ContactSocialLinks'

const InnerPage = () => {
  return (
    <section className="banner w-full h-max relative overflow-hidden px-4 py-16 sm:px-10 md:px-14 md:py-24 lg:px-16 lg:py-28 xl:px-20 2xl:px-24 flex flex-col justify-center bg-[var(--background)] text-[var(--text-color)] border-b border-[var(--foreground)]/10">
      <DotsBackground />
      
      {/* Background Decorative Glow Effect - Hidden on mobile to save performance */}
      <div className="absolute inset-0 hidden md:flex justify-center items-center pointer-events-none opacity-15 overflow-hidden z-0">
        <div className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-[var(--foreground)] blur-[140px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col 2xl:flex-row justify-between items-center gap-12 2xl:gap-16">
        
        {/* Left Side */}
        <div className="group w-full 2xl:w-[45%] flex flex-col items-start text-left gap-y-3 md:gap-y-6 bg-[var(--second-bg)]/10 p-6 rounded-3xl border border-[var(--foreground)]/15 shadow-2xl md:backdrop-blur-md">
          
          <span className="px-4 py-1.5 rounded-full text-xs md:text-sm font-medium border border-[var(--foreground)]/30 bg-[var(--background)]/40 md:backdrop-blur-md text-[var(--foreground)] tracking-wider uppercase font-Rationale shadow-sm group-hover:bg-[var(--foreground)] group-hover:text-[var(--second-bg)] cursor-pointer transition-all duration-200">
            Get in Touch
          </span>

          {/* Heading Updated: font-BebasNeue -> font-NeveraRegular */}
          <h1 className="text-2xl 4xs:text-3xl 2xs:text-4xl md:text-5xl lg:text-6xl 2xl:text-5xl 5xl:text-6xl 8xl:text-7xl font-bold uppercase font-NeveraRegular tracking-wide leading-tight">
            Lets Build Something
          </h1>

          {/* Subheading */}
          <p className="text-sm 4xs:text-base 3xs:text-lg 2xs:text-xl xs:text-2xl lg:text-2xl font-Rationale font-normal opacity-85 leading-relaxed max-w-xl">
            Any Idea?
          </p>

          {/* Accent Line */}
          <div className="w-20 h-1 bg-[var(--foreground)] rounded-full my-2"></div>

          {/* Quick Info Cards */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 6xl:mt-10">
            
            {/* Location Card */}
            <div className="flex items-center gap-x-3.5 p-4 rounded-2xl bg-[var(--second-bg)]/50 border border-[var(--foreground)]/10 md:backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-location-dot text-base"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] 4xs:text-xs text-[var(--second-text-color)]/70 uppercase font-Rationale">Location</span>
                <span className="text-xs 4xs:text-sm md:text-base font-bold font-NeveraRegular tracking-wide text-[var(--second-text-color)]">Karachi, Pakistan</span>
              </div>
            </div>

            {/* Availability Status Card */}
            <div className="flex items-center gap-x-3.5 p-4 rounded-2xl bg-[var(--second-bg)]/50 border border-[var(--foreground)]/10 md:backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center shrink-0 relative">
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
                <i className="fa-solid fa-briefcase text-base"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] 4xs:text-xs text-[var(--second-text-color)]/70 uppercase font-Rationale">Status</span>
                <span className="text-xs 4xs:text-sm md:text-base font-bold font-NeveraRegular tracking-wide text-[var(--second-text-color)]">Open for Projects</span>
              </div>
            </div>

          </div>

          {/* Quick Social / Direct Contact Links Strip */}
          <div className="flex items-center gap-x-4 pt-2">
            <span className="text-xs md:text-sm font-Rationale text-[var(--text-color)]/70 uppercase tracking-wider">Connect:</span>

            <ContactSocialLinks 
              style='' 
              AnchorStyle='grid grid-cols-2 4xs:flex 4xs:flex-wrap 4xs:gap-4 px-2 py-2 border border-[var(--foreground)]/20 bg-[var(--second-bg)]/60 hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300 rounded-xl' 
              IconStyle='text-[var(--foreground)]' 
              NameText='hidden'
            />

            {/* <a href="mailto:contact@example.com" className="hidden w-9 h-9 rounded-xl text-[var(--foreground)] border border-[var(--foreground)]/20 bg-[var(--second-bg)]/60 xs:flex items-center justify-center hover:bg-[var(--foreground)] transition-all hover:-translate-y-2 hover:scale-[1.03] duration-300">
              <i className="fa-solid fa-envelope text-sm"></i>
            </a> */}
          </div>

        </div>

        {/* Right Side Form Wrapper */}
        <div className="w-full 2xl:w-[50%] bg-[var(--second-bg)]/10 rounded-3xl border border-[var(--foreground)]/15 shadow-2xl md:backdrop-blur-md">
          <Form style=''/>
        </div>

      </div>
    </section>
  )
}

export default InnerPage