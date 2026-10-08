import React from 'react'

const aboutcards = [
  {
    cardIcon:"fa-solid fa-code",
    cardName: "3+",
    cardDescription:"Real projects"
  },
  {
    cardIcon:"fa-solid fa-graduation-cap",
    cardName: "1+",
    cardDescription:"Internship"
  },
  {
    cardIcon:"fa-regular fa-star",
    cardName: "2+",
    cardDescription:"Months of Experience"
  },
  {
    cardIcon:"fa-regular fa-heart",
    cardName: "100%",
    cardDescription:"Passion"
  },
]

const items = [
  {
    cardDescription:"build responsive websites"
  },
  {
    cardDescription:"work with modern technologies"
  },
  {
    cardDescription:"create clean & modern UI"
  },
  {
    cardDescription:"Always learn & improve"
  },
]

const About = () => {
  return (
    <>
      <section className='w-full h-max px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-16 3xl:px-20 7xl:px-25 8xl:px-30 bg-[var(--second-bg)]'>
        <div className='w-full max-w-[1700px] mx-auto h-full flex flex-col items-center gap-y-15'>
          
          {/* Main Grid Container: Switches to 3 columns from 3xl onwards to eliminate empty space */}
          <div className='w-full h-full flex flex-col 3xl:flex-row 3xl:justify-between items-center 3xl:items-start gap-y-12 3xl:gap-y-0 text-[var(--text-color)]'>
            
            {/* Left Column: Heading & Description */}
            <div className='w-full 3xl:w-[32%] h-max flex flex-col justify-between items-start gap-y-8 4xl:gap-y-21 '>
              <div className='w-full flex flex-col gap-y-2 lg:gap-y-4'>
                <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium">
                  about me
                </span>
                <h2 className="heading text-5xl 4xs:text-6xl xs:text-7xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-7xl 3xl:text-6xl 7xl:text-7xl font-bold text-[var(--second-text-color)] capitalize leading-[44px] 4xs:leading-[54px] xs:leading-[64px] mobile:leading-[50px] md:leading-[82px] lg:leading-[110px] xl:leading-[60px] 3xl:leading-[60px] tracking-wide font-BebasNeue">
                  Turning ideas<br/>into <span className='text-[var(--foreground)]'>reality</span>
                </h2>
                <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl 3xl:text-base text-[var(--second-text-color)] max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full mt-5 3xl:mt-0 font-Rationale">
                  I'm a passionate Frontend Developer who loves creating modern, user-friendly and visually appealing websites. I enjoy turning ideas into real products and constantly learning new technologies to improve my skills.
                </p>
              </div>

              {/* Info Box */}
              <div className='w-full flex flex-col gap-y-4 bg-[var(--background)]/5 px-6 py-4 rounded-2xl border border-[var(--foreground)]/50 backdrop-blur-sm'>
                <div className='flex items-center gap-x-3 text-sm 2xs:text-base md:text-lg text-[var(--second-text-color)] font-BebasNeue tracking-wide'>
                  <i className="text-[var(--foreground)] text-lg fa-solid fa-location-dot"></i>
                  <span>Pakistan</span>
                </div>
                <div className='flex items-center gap-x-3 text-sm 2xs:text-base md:text-lg text-[var(--second-text-color)] font-BebasNeue tracking-wide'>
                  <i className="text-[var(--foreground)] text-lg fa-solid fa-graduation-cap"></i>
                  <span>Software Engineering (Diploma)</span>
                </div>
                <div className='flex items-center gap-x-3 text-sm 2xs:text-base md:text-lg text-[var(--second-text-color)] font-BebasNeue tracking-wide'>
                  <i className="text-[var(--foreground)] text-lg fa-regular fa-calendar-days"></i>
                  <span>Available for opportunities</span>
                </div>

                <div className='pt-2'>
                  <a 
                    href="#" 
                    className='group inline-flex items-center justify-between px-6 py-3.5 w-[180px] rounded-xl bg-[var(--foreground)] text-[var(--background)] font-bold text-sm md:text-base hover:shadow-[0_0_20px_var(--foreground)] transition-all duration-300 ease-in-out hover:-translate-y-1'
                  >
                    <span>Download CV</span>
                    <i className="fa-solid fa-arrow-right-to-bracket rotate-90 text-lg group-hover:translate-y-[-2px] transition-transform"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Center Column: Redesigned Image Card (Visible from 3xl and above to fill blank space nicely) */}
            <div className='relative w-full 3xl:w-[30%] h-[480px] 4xl:h-[520px] 5xl:h-[560px] hidden 3xl:flex flex-col justify-end items-center overflow-hidden rounded-3xl border border-[var(--foreground)]/30 bg-gradient-to-b from-[var(--background)]/20 to-[var(--background)]/60 shadow-2xl backdrop-blur-md p-6 pb-0 group'>
              {/* Decorative background glow & shapes */}
              <div className='absolute w-48 h-48 bg-[var(--foreground)]/20 rounded-full blur-3xl -top-10 -right-10 group-hover:bg-[var(--foreground)]/30 transition-all duration-500'></div>
              <div className='absolute w-full h-[60%] rounded-2xl bg-gradient-to-t from-[var(--foreground)]/10 to-transparent bottom-0'></div>
              
              {/* Character Image */}
              <img 
                src="/assets/img/arham3 no background.png" 
                alt="Muhammad Arham Khalid" 
                className='w-auto h-[100%] object-cover object-bottom z-10 relative drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-500' 
              />
            </div>

            {/* Right Column: What I Do & Stats Cards */}
            <div className='w-full 3xl:w-[33%] h-max flex flex-col gap-y-8'>
              
              {/* What I Do Checklist Box */}
              <div className='w-full flex flex-col gap-y-4 bg-[var(--background)]/5 p-6 rounded-2xl border border-[var(--foreground)]/50 backdrop-blur-sm'>
                <h3 className='capitalize text-[var(--foreground)] text-2xl 3xs:text-3xl font-bold font-BebasNeue tracking-wide'>
                  What I Do
                </h3>
                <div className='grid grid-cols-1 md:grid-cols-2 3xl:grid-cols-1 gap-3'>
                  {items.map((item, i) => (
                    <div className='flex items-center gap-x-3 bg-[var(--second-bg)]/60 px-4 py-2.5 rounded-xl border border-[var(--foreground)]/40' key={i}>
                      <i className="fa-solid fa-check text-[var(--foreground)] text-sm"></i>
                      <h4 className='text-[var(--second-text-color)] capitalize text-sm md:text-base font-Rationale'>
                        {item.cardDescription}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stat Cards Grid */}
              <div className='w-full grid grid-cols-1 sm:grid-cols-2 gap-4'>
                {aboutcards.map((aboutcard, i) => (
                  <div 
                    className='group w-full border border-[var(--foreground)]/50 bg-[var(--background)]/10 hover:border-[var(--foreground)] rounded-2xl p-5 flex items-center gap-x-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl backdrop-blur-sm'
                    key={i}
                  >
                    <div className='w-12 h-12 md:w-14 md:h-14 bg-[var(--foreground)] text-[var(--background)] flex justify-center items-center rounded-2xl shadow-md group-hover:scale-110 transition-transform duration-300 shrink-0'>
                      <i className={`${aboutcard.cardIcon} text-xl md:text-2xl`}></i>
                    </div>
                    <div className='flex flex-col justify-center'>
                      <span className='text-xl md:text-2xl font-bold font-BebasNeue text-[var(--second-text-color)] group-hover:text-[var(--foreground)] transition-colors'>
                        {aboutcard.cardName}
                      </span>
                      <p className='capitalize text-xs md:text-sm text-[var(--second-text-color)]/70 font-Rationale tracking-wide'>
                        {aboutcard.cardDescription}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  )
}

export default About