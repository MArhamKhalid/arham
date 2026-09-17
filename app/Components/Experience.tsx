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
    <section className='w-full h-max px-4 py-15 xl:h-[65vh] mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-25 xl:py-25 bg-[var(--second-bg)] text-[var(--second-text-color)] '>
      <div className='w-full h-full flex flex-col items-center gap-y-15'>
        <div className='w-full h-full flex flex-col xl:flex-row gap-y-10 lg:justify-between items-start text-[var(--text-color)]'>
          <div className='w-full h-max flex flex-col justify-between items-start gap-y-8 '>
            <div className='w-full flex flex-col gap-y-2 xl:gap-y-4 '>
              <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium">My Journey</span>
              <h2 className="heading text-4xl 4xs:text-5xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-8xl font-bold text-[var(--second-text-color)] capitalize text-left">Experience</h2>
              <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl lg:font-bold  text-[var(--background)] max-w-[250px] 4xs:max-w-[300px] xs:max-w-[350px] mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full xl:max-w-[530px] ">My professional journey so far, where I've gained hands-on experience, built real projects and continually grown my skills.</p>
            </div>
              <span className='w-[80px] h-[4px] bg-[var(--background)]'></span>
          </div>
          <div className='w-full xl:w-[55%] xl:px-4 h-full rounded-xl flex justify-between text-[var(--second-text-color)]'>
            <div className='relative w-[2px] h-full bg-[var(--second-text-color)] hidden xl:flex justify-center items-center'>
                <div className='absolute w-[30px] h-full flex flex-col justify-around'>
                <span className=' w-full h-[30px] bg-[var(--second-bg)] border-4 border-[var(--background)] rounded-full '></span>
                <span className=' w-full h-[30px] bg-[var(--second-bg)] border-4 border-[var(--background)] rounded-full '></span>
                {/* <span className=' w-full h-[30px] bg-[var(--second-bg)] border-4 border-[var(--background)] rounded-full '></span> */}
                </div>
            </div>
            <div className='w-full xl:w-[90%] h-full flex flex-col gap-y-10 xl:gap-y-3 md:grid md:grid-cols-2 md:justify-items-center md:gap-x-8 xl:gap-x-0 xl:flex xl:justify-between items-end px-3 3xs:px-0'>
              {experiencecards.map((experiencecard , i) => (
              <span className='group w-full h-max md:h-[380px] md:w-[300px] lg:h-[360px] lg:w-[450px] xl:w-full xl:h-max border border-[var(--background)] rounded-lg flex flex-col xl:flex-row justify-start md:justify-between xl:justify-start gap-y-8 lg:gap-x-4 xl:items-center px-3 xl:px-8 py-6 hover:scale-110 duration-300 ease-out' key={i}>
                  <div className='w-full lg:w-[90px] lg:h-full flex xl:justify-center'>
                      <div className='w-[60px] h-[60px] lg:h-[80px] lg:w-full bg-[var(--foreground)] flex justify-center items-center rounded-3xl'>
                          <i className={` ${experiencecard.cardIcon} text-3xl`}></i>
                      </div>
                  </div>
                  <div className='w-full xl:w-[70%] h-full flex flex-col justify-start gap-y-4'>
                      <div className='w-max flex flex-col-reverse xl:flex-row justify-center xl:items-center gap-y-3 gap-x-5'>
                          <h2 className='text-xl mobile:text-2xl lg:text-3xl text-[var(--background)]'>{experiencecard.cardName}</h2>
                          <span className='w-max text-base border px-4 rounded-2xl text-[var(--second-text-color)] group-hover:text-[var(--text-color)] group-hover:bg-[var(--background)] duration-200 ease-out'>{experiencecard.cardInfo}</span>
                      </div>
                    <p className='capitalize text-base flex items-center gap-x-2'><i className="fa-regular fa-calendar-days"></i>{experiencecard.cardDate}</p>
                    <h4 className='capitalize text-sm mobile:text-base lg:text-lg leading-[22px]'>{experiencecard.cardDescription}</h4>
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
