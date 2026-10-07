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
    <section className='w-full h-max px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 7xl:px-25 7xl:py-25 bg-[var(--second-bg)] '>
      <div className='w-full h-full flex flex-col items-center gap-y-15'>
          <div className='w-full h-full flex flex-col 2xl:flex-row 2xl:justify-between items-start gap-y-18 2xl:gap-y-0 text-[var(--text-color)]'>
            <div className='w-full xl:w-[90%] 2xl:w-[28%] h-max lg:h-full flex flex-col justify-between items-start gap-y-10 2xl:gap-y-10'>
              <div className='w-full flex flex-col gap-y-2 lg:gap-y-4 '>
                <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl 2xl:text-xl 5xl:text-2xl capitalize text-[var(--foreground)] font-medium">about me</span>
                <h2 className="heading text-5xl 4xs:text-6xl xs:text-7xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-7xl 2xl:text-6xl 6xl:text-7xl 7xl:text-7xl font-bold text-[var(--second-text-color)] capitalize leading-[44px] 4xs:leading-[54px] xs:leading-[64px] mobile:leading-[50px] md:leading-[82px] lg:leading-[110px] xl:leading-[60px] 2xl:leading-[50px] 6xl:leading-[60px] 7xl:leading-[60px] 8xl:text-8xl 8xl:leading-[80px] text-left xl:w-[60%] 2xl:w-full font-BebasNeue tracking-wide">Turning ideas<br/>into <span className='text-[var(--foreground)]'>reality</span></h2>
                <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl 2xl:text-base 7xl:text-xl text-[var(--second-text-color)] max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full 2xl:max-w-[530px] mt-5 2xl:mt-0 5xl:mt-5 8xl:mt-0 font-Rationale">I'm passionate Frontend Developer who loves creating modern, user-friendly and visually appealing websites. I enjoy turning ideas into real products and constantly learning new technologies to improve my skills.</p>
              </div>
              {/* <div className='w-full flex flex-col gap-y-4 bg-[var(--background)]/5 p-6 rounded-2xl border border-[var(--foreground)]/10 backdrop-blur-sm'>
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
              </div> */}
              <div className='w-[80%] xl:w-full 2xl:w-[90%] 5xl:w-[80%] h-max flex flex-col xl:grid xl:grid-cols-2 2xl:flex 2xl:flex-col gap-y-4 lg:px-0 lg:py-4 xl:py-0 2xl:py-0 rounded-xl'>
                <span className='text-sm 2xs:text-lg 4xs:text-base xs:text-lg md:text-xl lg:text-2xl xl:text-xl text-[var(--second-text-color)] flex items-center gap-x-3 font-BebasNeue tracking-wide'><i className="text-lg 4xs:text-xl mobile:text-2xl lg:text-2xl 2xl:text-xl 5xl:text-2xl fa-solid fa-location-dot"></i>Pakistan</span>
                <span className='text-sm 2xs:text-lg 4xs:text-base xs:text-lg md:text-xl lg:text-2xl xl:text-xl text-[var(--second-text-color)] flex items-center gap-x-3 font-BebasNeue tracking-wide'><i className="text-lg 4xs:text-xl mobile:text-2xl lg:text-2xl 2xl:text-xl 5xl:text-2xl fa-solid fa-graduation-cap"></i>Software Engineering (Diploma)</span>
                <span className='text-sm 2xs:text-lg 4xs:text-base xs:text-lg md:text-xl lg:text-2xl xl:text-xl text-[var(--second-text-color)] flex items-center gap-x-3 font-BebasNeue tracking-wide'><i className="text-lg 4xs:text-xl mobile:text-2xl lg:text-2xl 2xl:text-xl 5xl:text-2xl fa-regular fa-calendar-days"></i>Available for opportunities</span>
                <a href="#" className=' text-sm mobile:text-base md:text-lg lg:text-lg 2xl:text-base 5xl:text-lg w-[150px] h-[40px] 4xs:h-[45px] mobile:w-[170px] md:w-[200px] md:h-[50px] lg:w-[200px] lg:h-[50px] 2xl:w-[170px] 2xl:h-[42px] 5xl:w-[200px] 5xl:h-[50px] bg-[var(--foreground)] text-[var(--text-color)] flex justify-between items-center rounded-xl px-4 font-bold'>Download CV <i className="fa-solid fa-arrow-right-to-bracket rotate-90 text-base mobile:text-lg md:text-xl lg:text-2xl 2xl:text-xl 5xl:text-2xl"></i> </a>
              </div>
            </div>
            <div className='relative w-full lg:w-[35%] h-full hidden 8xl:flex flex-col justify-end items-center overflow-hidden'>
              <div className='absolute w-full h-[50%] rounded-xl bg-linear-to-b from-[var(--background)] to-[var(--foreground)] bottom-5'>
              </div>
              <div className='h-[70%] w-[80%] rounded-xl bg-linear-to-b from-[var(--background)] to-[var(--foreground)] absolute bottom-0'>
              <img src="/assets/img/arham3 no background.png" alt="" className='w-auto h-auto z-1 absolute bottom-0 ' />
              </div>
            </div>
          <div className='w-full 2xl:w-[32%] h-max flex flex-col gap-y-8'>
            
            {/* What I Do Checklist Box */}
            <div className='w-full flex flex-col gap-y-4 bg-[var(--background)]/5 p-6 rounded-2xl border border-[var(--foreground)]/50 backdrop-blur-sm'>
              <h3 className='capitalize text-[var(--foreground)] text-2xl 3xs:text-3xl font-bold font-BebasNeue tracking-wide'>
                What I Do
              </h3>
              <div className='grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-1 gap-3'>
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
