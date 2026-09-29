import React from 'react'
import Link from 'next/link'

const servicecards = [
  {
    cardIcon:"fa-solid fa-code",
    cardName: "Web Development",
    cardDescription:"Modern, responsive and fast websites using the latest technologies."
  },
  {
    cardIcon:"fa-solid fa-bezier-curve",
    cardName: "UI/UX Design",
    cardDescription:"Clean, user-friendly and visually appealing interfaces."
  },
  {
    cardIcon:"fa-solid fa-mobile-screen",
    cardName: "Responsive Design",
    cardDescription:"Perfect experience on all devices, from mobile to desktop."
  },
  {
    cardIcon:"fa-solid fa-gear",
    cardName: "Custom Solutions",
    cardDescription:"Tailored solutions to fit your specific needs and goals."
  },
  {
    cardIcon:"fa-solid fa-bolt",
    cardName: "Performance Optimization",
    cardDescription:"Faster load times and better user experience."
  },
  {
    cardIcon:"fa-solid fa-layer-group",
    cardName: "Website Maintenance",
    cardDescription:"Keep your site secure, updated and running smoothly."
  },
]

const Services = () => {
  return (
    <>
    <section className='w-full h-max 8xl:h-[79vh] px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 7xl:py-25 bg-[var(--second-bg)] text-[var(--second-text-color)] '>
      <div className='w-full h-full flex flex-col items-center '>
          <div className='w-full h-full flex flex-col 2xl:flex-row 2xl:justify-between gap-y-10 2xl:gap-y-0 items-start text-[var(--text-color)]'>
            <div className='w-full xl:w-[90%] 2xl:w-[32%] h-max xl:h-full 2xl:h-[510px] 8xl:h-full flex flex-col xl:justify-between items-start gap-y-8 '>
              <div className='w-full flex flex-col gap-y-2 lg:gap-y-4 2xl:gap-y-2 5xl:gap-y-4 '>
                <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium ">WHAT I OFFER</span>
                <h2 className="heading text-4xl 4xs:text-5xl 3xs:text-6xl xs:text-7xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-7xl 2xl:text-[90px] 5xl:text-7xl 8xl:text-8xl  font-bold text-[var(--second-text-color)] capitalize text-left font-BebasNeue tracking-wide">Services</h2>
                <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl 2xl:text-base 5xl:text-xl text-[var(--background)] max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full 2xl:max-w-[530px] 2xl:leading-[20px] 5xl:leading-[28px] font-Rationale text-[var(--second-text-color)]">I provide modern web solutions with clean code, beautiful design and a focus on performance. Whether it's a website, UI/UX or custom project, I'm here to help bring your ideas to life.</p>
                <span className='w-[80px] h-[4px] bg-[var(--background)] mt-2 font-Rationale 2xl:leading-[20px] 5xl:leading-[28px]'></span>
              </div>
              <Link href="/services" className='btn text-sm 4xs:text-base md:text-lg lg:text-lg 2xl:text-base 8xl:text-lg h-[35px] 4xs:h-[40px] 2xs:h-[45px] md:h-[50px] lg:h-[50px] 2xl:h-[38px] 5xl:h-[50px] px-8 4xs:px-6 md:px-15 2xl:px-6 8xl:px-15 rounded-xl 2xl:rounded-lg 8xl:rounded-xl flex justify-center items-center hover:scale-110 duration-200 ease-in bg-[var(--foreground)] hover:shadow-[0_0_30px_var(--foreground)] '>Services</Link>
            </div>
            <div className='w-full h-max 2xl:w-[65%] 2xl:h-full rounded-xl flex justify-between text-[var(--second-text-color)]'>
              <div className='w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 justify-items-center 2xl:gap-y-5 2xl:p-1 5xl:p-0'>
                {servicecards.map((servicecard , i) => (
                <span className='w-full h-max md:h-[320px] md:w-[300px] lg:h-[300px] lg:w-[280px] 2xl:h-[240px] 2xl:w-[240px] 6xl:h-[100%] 6xl:w-[95%] 7xl:h-[26vh] 7xl:w-[240px] 8xl:h-[100%] 8xl:w-[18vw] border border-[var(--background)] rounded-lg flex flex-col gap-y-4 7xl:gap-y-0 md:justify-between px-4 py-6 md:px-5 2xl:px-3 2xl:py-3 5xl:px-4 5xl:py-6 lg:hover:scale-110 2xl:hover:scale-105 duration-300 ease-out' key={i}>
                    <div className='w-[65px] h-[65px] 2xl:w-[45px] 2xl:h-[45px] 5xl:w-[65px] 5xl:h-[65px] bg-[var(--foreground)] flex justify-center items-center rounded-full'>
                        <i className={` ${servicecard.cardIcon} text-2xl 2xl:text-xl 5xl:text-2xl`}></i>
                    </div>
                    <div className='w-full h-max flex flex-col justify-start gap-y-1 md:gap-y-2 5xl:gap-y-4 8xl:gap-y-3'>
                      <h2 className='w-max md:w-full 2xl:w-max text-lg 4xs:text-xl 2xs:text-2xl mobile:text-4xl lg:text-2xl text-[var(--background)] md:text-wrap font-BebasNeue' >{servicecard.cardName}</h2>
                      <h4 className='capitalize text-sm 3xs:text-base mobile:text-lg lg:text-base 2xl:text-sm 5xl:text-base leading-[22px] 8xl:leading-[16px] font-Rationale'>{servicecard.cardDescription}</h4>
                      <i className="fa-solid fa-arrow-right text-base 4xs:text-lg 3xs:text-2xl 2xl:text-xl 5xl:text-2xl mt-3 md:mt-0"></i>
                    </div>
                </span>
                ))}
              </div>
            </div>
          </div>
      </div>
    </section>

    </>
  )
}

export default Services
