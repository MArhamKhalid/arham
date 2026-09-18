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
    <section className='w-full h-max 2xl:h-[75vh] px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-25 2xl:py-25 bg-[var(--second-bg)] text-[var(--second-text-color)] '>
      <div className='w-full h-full flex flex-col items-center gap-y-15'>
          <div className='w-full h-full flex flex-col 2xl:flex-row 2xl:justify-between gap-y-10 2xl:gap-y-0 items-start text-[var(--text-color)]'>
            <div className='w-full 4xl:w-max h-max xl:h-full flex flex-col justify-between items-start gap-y-8 '>
              <div className='w-full flex flex-col gap-y-2 lg:gap-y-4 '>
                <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium ">WHAT I OFFER</span>
                <h2 className="heading text-4xl 4xs:text-5xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-7xl font-bold text-[var(--second-text-color)] capitalize text-left">Services</h2>
                <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl lg:font-bold  text-[var(--background)] max-w-[250px] 4xs:max-w-[300px] 2xs:max-w-full mobile:max-w-[450px] lg:max-w-full xl:w-[80%] 2xl:max-w-[530px] ">I provide modern web solutions with clean code, beautiful design and a focus on performance. Whether it's a website, UI/UX or custom project, I'm here to help bring your ideas to life.</p>
                <span className='w-[80px] h-[4px] bg-[var(--background)] mt-2'></span>
              </div>
              <Link href="/services" className='btn text-sm 4xs:text-base md:text-lg lg:text-lg h-[35px] 4xs:h-[40px] 2xs:h-[45px] md:h-[50px] lg:h-[50px] px-8 4xs:px-6 md:px-15 rounded-xl flex justify-center items-center hover:scale-110 duration-200 ease-in bg-[var(--foreground)] hover:shadow-[0_0_30px_var(--foreground)] '>Services</Link>
            </div>
            <div className='w-full h-max 2xl:w-[65%] 2xl:h-full rounded-xl flex justify-between text-[var(--second-text-color)]'>
              <div className='w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 justify-items-center content-between 2xl:gap-y-3 '>
                {servicecards.map((servicecard , i) => (
                <span className='w-full h-max md:h-[320px] md:w-[300px] lg:h-[300px] lg:w-[280px] 2xl:w-[17vw] 2xl:h-[26vh] border border-[var(--background)] rounded-lg flex flex-col gap-y-4 2xl:gap-y-0 md:justify-between px-4 py-6 md:px-5 2xl:px-4 lg:hover:scale-110 duration-300 ease-out' key={i}>
                    <div className='w-[65px] h-[65px] bg-[var(--foreground)] flex justify-center items-center rounded-full'>
                        <i className={` ${servicecard.cardIcon} text-2xl`}></i>
                    </div>
                    <div className='w-full h-max flex flex-col justify-start gap-y-1 md:gap-y-3 2xl:gap-y-4 '>
                      <h2 className='w-max md:w-full 2xl:w-max text-lg 4xs:text-xl mobile:text-2xl lg:text-2xl text-[var(--background)] md:text-wrap'>{servicecard.cardName}</h2>
                      <h4 className='capitalize text-sm 3xs:text-base mobile:text-lg lg:text-base leading-[22px] '>{servicecard.cardDescription}</h4>
                      <i className="fa-solid fa-arrow-right text-base 4xs:text-lg 3xs:text-2xl mt-3 md:mt-0"></i>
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
