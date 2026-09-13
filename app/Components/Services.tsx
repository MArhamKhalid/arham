import React from 'react'

const servicecards = [
  {
    cardIcon:"fa-solid fa-code",
    cardName: "Cloud Nine Webbers",
    cardInfo: "Internship",
    cardDate:"Aug 2026 – Sep 2026",
    cardDescription:"Worked on real-world projects, improved my development skills and learned from an experienced team."
  },
  {
    cardIcon:"fa-solid fa-code",
    cardName: "Self Projects",
    cardInfo: "Personal",
    cardDate:"Aug 2022 – Present",
    cardDescription:"Built multiple websites including Habitat, MGBoost and Adeel Khaleel, focusing on modern web technologies and responsive design."
  },
  {
    cardIcon:"fa-solid fa-graduation-cap",
    cardName: "Aptech",
    cardInfo: "Education",
    cardDate:"2022 – 2025",
    cardDescription:"Completed Diploma in Software Engineering. Gained a strong foundation in programming, web development and core computer science subjects."
  },
  {
    cardIcon:"fa-solid fa-code",
    cardName: "Cloud Nine Webbers",
    cardInfo: "Internship",
    cardDate:"Aug 2026 – Sep 2026",
    cardDescription:"Worked on real-world projects, improved my development skills and learned from an experienced team."
  },
  {
    cardIcon:"fa-solid fa-code",
    cardName: "Self Projects",
    cardInfo: "Personal",
    cardDate:"Aug 2022 – Present",
    cardDescription:"Built multiple websites including Habitat, MGBoost and Adeel Khaleel, focusing on modern web technologies and responsive design."
  },
  {
    cardIcon:"fa-solid fa-graduation-cap",
    cardName: "Aptech",
    cardInfo: "Education",
    cardDate:"2022 – 2025",
    cardDescription:"Completed Diploma in Software Engineering. Gained a strong foundation in programming, web development and core computer science subjects."
  },
]

const Services = () => {
  return (
    <>
    <section className='w-full h-[80vh] px-25 py-25 bg-[var(--second-bg)] text-[var(--second-text-color)] '>
      <div className='w-full h-full flex flex-col items-center gap-y-15'>
          <div className='w-full h-full flex justify-between items-start text-[var(--text-color)]'>
            <div className='w-[28%] h-max flex flex-col justify-between items-start gap-y-8 '>
              <div className='w-full flex flex-col gap-y-4 '>
                <span className="heading text-2xl font-bold capitalize text-[var(--foreground)] font-medium ">WHAT I OFFER</span>
                {/* <h2 className="heading text-8xl font-bold text-[var(--second-text-color)]">About</h2> */}
                <h2 className="heading text-8xl font-bold text-[var(--second-text-color)] capitalize text-left">Services</h2>
                <p className="heading text-xl font-bold  text-[var(--background)] max-w-[530px] ">I provide modern web solutions with clean code, beautiful design and a focus on performance. Whether it's a website, UI/UX or custom project, I'm here to help bring your ideas to life.</p>
              </div>
                <span className='w-[80px] h-[4px] bg-[var(--background)]'></span>
            </div>
            <div className='w-[75%] h-full rounded-xl flex justify-between text-[var(--second-text-color)]'>
              <div className='w-full h-full  grid grid-cols-1 md:grid-cols-3 justify-items-center content-between gap-y-3 '>
                {servicecards.map((servicecard , i) => (
                <span className='w-[18vw] h-[28vh] border border-[var(--background)] rounded-lg flex flex-col justify-between px-3 py-4 hover:scale-110 duration-300 ease-out' key={i}>
                    
                    <div className='w-[80px] h-[80px] bg-[var(--foreground)] flex justify-center items-center rounded-3xl'>
                        <i className={` ${servicecard.cardIcon} text-3xl`}></i>
                    </div>
                    <div className='w-full h-max flex flex-col justify-start gap-y-4'>
                        <div className='w-max flex justify-center items-center gap-x-5'>
                            <h2 className='text-3xl text-[var(--background)]'>{servicecard.cardName}</h2>
                            {/* <span className='text-base border px-4 rounded-2xl text-[var(--second-text-color)]'>{servicecard.cardInfo}</span> */}
                        </div>
                      <p className='capitalize text-base flex items-center gap-x-2'><i className="fa-regular fa-calendar-days"></i>{servicecard.cardDate}</p>
                      <h4 className='capitalize text-lg leading-[22px]'>{servicecard.cardDescription}</h4>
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
