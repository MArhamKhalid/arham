import React from 'react'

const experiencecards = [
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
//   {
//     cardIcon:"fa-solid fa-graduation-cap",
//     cardName: "Aptech",
//     cardInfo: "Education",
//     cardDate:"2022 – 2025",
//     cardDescription:"Completed Diploma in Software Engineering. Gained a strong foundation in programming, web development and core computer science subjects."
//   },
]

const Experience = () => {
  return (
    <>
    <section className='w-full h-[65vh] px-25 py-25 bg-[var(--second-bg)] text-[var(--second-text-color)] '>
      <div className='w-full h-full flex flex-col items-center gap-y-15'>
          <div className='w-full h-full flex justify-between items-start text-[var(--text-color)]'>
            <div className='w-[28%] h-max flex flex-col justify-between items-start gap-y-8 '>
              <div className='w-full flex flex-col gap-y-4 '>
                <span className="heading text-2xl font-bold capitalize text-[var(--foreground)] font-medium">MY Journey</span>
                {/* <h2 className="heading text-8xl font-bold text-[var(--second-text-color)]">About</h2> */}
                <h2 className="heading text-8xl font-bold text-[var(--second-text-color)] capitalize text-left">Experience</h2>
                <p className="heading text-xl font-bold  text-[var(--background)] max-w-[530px] ">My professional journey so far, where I've gained hands-on experience, built real projects and continually grown my skills.</p>
              </div>
                <span className='w-[80px] h-[4px] bg-[var(--background)]'></span>
            </div>
            <div className='w-[55%] h-full rounded-xl px-4 flex justify-between text-[var(--second-text-color)]'>
                <div className='relative w-[2px] h-full bg-[var(--second-text-color)] hidden lg:flex justify-center items-center'>
                    <div className='absolute w-[30px] h-full flex flex-col justify-around'>
                    <span className=' w-full h-[30px] bg-[var(--second-bg)] border-4 border-[var(--background)] rounded-full '></span>
                    <span className=' w-full h-[30px] bg-[var(--second-bg)] border-4 border-[var(--background)] rounded-full '></span>
                    {/* <span className=' w-full h-[30px] bg-[var(--second-bg)] border-4 border-[var(--background)] rounded-full '></span> */}

                    </div>
                </div>
              <div className='w-full h-full flex flex-col gap-y-3 justify-between  items-end'>
                {experiencecards.map((experiencecard , i) => (
                <span className='group w-full lg:w-[90%] h-max border border-[var(--background)] rounded-lg flex justify-start gap-x-4 items-center px-8 py-6 hover:scale-110 duration-300 ease-out' key={i}>
                    <div className='w-[13%] h-full flex justify-center'>
                        <div className='w-full h-[60%] bg-[var(--foreground)] flex justify-center items-center rounded-3xl'>
                            <i className={` ${experiencecard.cardIcon} text-3xl`}></i>
                        </div>
                    </div>
                    <div className='w-[70%] h-full flex flex-col justify-start gap-y-4'>
                        <div className='w-max flex justify-center items-center gap-x-5'>
                            <h2 className='text-3xl text-[var(--background)]'>{experiencecard.cardName}</h2>
                            <span className='text-base border px-4 rounded-2xl text-[var(--second-text-color)] group-hover:text-[var(--text-color)] group-hover:bg-[var(--background)] duration-200 ease-out'>{experiencecard.cardInfo}</span>
                        </div>
                      <p className='capitalize text-base flex items-center gap-x-2'><i className="fa-regular fa-calendar-days"></i>{experiencecard.cardDate}</p>
                      <h4 className='capitalize text-lg leading-[22px]'>{experiencecard.cardDescription}</h4>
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

export default Experience
