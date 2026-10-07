import React from 'react'
import DotsBackground from './background animations/Background'
import SmallBanner from './utils/SmallBanner'
import Form from './utils/Form'

const InnerPage = () => {
  return (
    
    <section className={`banner w-full h-max relative overflow-hidden px-4 py-16 mobile:px-10 md:px-14 md:py-24 lg:px-16 lg:py-28 xl:px-20 2xl:px-24 5xl:px-32 flex flex-col justify-center bg-[var(--background)] text-[var(--text-color)] border-b border-[var(--foreground)]/10 relative`}>
        <DotsBackground/>
      
      {/* Background Decorative Glow Effect */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-15 overflow-hidden z-0">
        <div className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-[var(--foreground)] blur-[140px]"></div>
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col 2xl:flex-row justify-between items-center gap-12 2xl:gap-16">
        {/* Left Side*/}
        <SmallBanner/>

        {/* Right Side*/}
        <div className="w-full 2xl:w-[50%] bg-[var(--second-bg)]/10 p-2 rounded-3xl border border-[var(--foreground)]/15 shadow-2xl backdrop-blur-md">
          <Form />
        </div>
      </div>
    </section>
  )
}

export default InnerPage
