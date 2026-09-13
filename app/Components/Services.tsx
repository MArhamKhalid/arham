import React from 'react'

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
    <section className='w-full h-[75vh] px-25 py-25 bg-[var(--second-bg)] text-[var(--second-text-color)] '>
      <div className='w-full h-full flex flex-col items-center gap-y-15'>
          <div className='w-full h-full flex justify-between items-start text-[var(--text-color)]'>
            <div className='w-max h-max flex flex-col justify-between items-start gap-y-8 '>
              <div className='w-full flex flex-col gap-y-4 '>
                <span className="heading text-2xl font-bold capitalize text-[var(--foreground)] font-medium ">WHAT I OFFER</span>
                {/* <h2 className="heading text-8xl font-bold text-[var(--second-text-color)]">About</h2> */}
                <h2 className="heading text-8xl font-bold text-[var(--second-text-color)] capitalize text-left">Services</h2>
                <p className="heading text-xl font-bold  text-[var(--background)] max-w-[530px] ">I provide modern web solutions with clean code, beautiful design and a focus on performance. Whether it's a website, UI/UX or custom project, I'm here to help bring your ideas to life.</p>
              </div>
                <span className='w-[80px] h-[4px] bg-[var(--background)]'></span>
            </div>
            <div className='w-[65%] h-full rounded-xl flex justify-between text-[var(--second-text-color)]'>
              <div className='w-full h-full  grid grid-cols-1 md:grid-cols-3 justify-items-center content-between gap-y-3 '>
                {servicecards.map((servicecard , i) => (
                <span className='w-[17vw] h-[26vh] border border-[var(--background)] rounded-lg flex flex-col justify-between px-4 py-6 hover:scale-110 duration-300 ease-out' key={i}>
                    <div className='w-[65px] h-[65px] bg-[var(--foreground)] flex justify-center items-center rounded-full'>
                        <i className={` ${servicecard.cardIcon} text-2xl`}></i>
                    </div>
                    <div className='w-full h-max flex flex-col justify-start gap-y-4'>
                      <h2 className='w-max text-2xl text-[var(--background)]'>{servicecard.cardName}</h2>
                      <h4 className='capitalize text-base leading-[22px]'>{servicecard.cardDescription}</h4>
                      <i className="fa-solid fa-arrow-right text-2xl"></i>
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
