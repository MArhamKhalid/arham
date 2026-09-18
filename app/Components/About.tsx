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
    <section className='w-full h-max 2xl:h-[82vh] px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-25 2xl:py-25 bg-[var(--second-bg)] '>
      <div className='w-full h-full flex flex-col items-center gap-y-15'>
          <div className='w-full h-full flex flex-col 2xl:flex-row 2xl:justify-between items-start gap-y-18 2xl:gap-y-0 text-[var(--text-color)]'>
            <div className='w-full xl:w-[90%] 2xl:w-[28%] h-max lg:h-full flex flex-col justify-between items-start gap-y-10 2xl:gap-y-0'>
              <div className='w-full flex flex-col gap-y-2 lg:gap-y-4 '>
                <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium">about me</span>
                <h2 className="heading text-4xl 4xs:text-5xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-7xl font-bold text-[var(--second-text-color)] capitalize leading-[30px] 4xs:leading-[40px] mobile:leading-[50px] md:leading-[82px] lg:leading-[110px] xl:leading-[60px] text-left xl:w-[60%] 2xl:w-full">Turning ideas into <span className='text-[var(--foreground)]'>reality</span></h2>
                <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl lg:font-bold text-[var(--background)] max-w-[250px] 4xs:max-w-[300px] 2xs:max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full 2xl:max-w-[530px] mt-5">I'm passionate Frontend Developer who loves creating modern, user-friendly and visually appealing websites. I enjoy turning ideas into real products and constantly learning new technologies to improve my skills.</p>
              </div>
              <div className='w-[80%] h-max flex flex-col gap-y-4 lg:px-2 lg:py-4 rounded-xl'>
                <span className='text-sm 4xs:text-base xs:text-lg md:text-xl lg:text-2xl xl:text-xl text-[var(--second-text-color)] flex items-center gap-x-3'><i className="text-lg 4xs:text-xl mobile:text-2xl lg:text-2xl fa-solid fa-location-dot"></i>Pakistan</span>
                <span className='text-sm 4xs:text-base xs:text-lg md:text-xl lg:text-2xl xl:text-xl text-[var(--second-text-color)] flex items-center gap-x-3'><i className="text-lg 4xs:text-xl mobile:text-2xl lg:text-2xl fa-solid fa-graduation-cap"></i>Software Engineering (Diploma)</span>
                <span className='text-sm 4xs:text-base xs:text-lg md:text-xl lg:text-2xl xl:text-xl text-[var(--second-text-color)] flex items-center gap-x-3'><i className="text-lg 4xs:text-xl mobile:text-2xl lg:text-2xl fa-regular fa-calendar-days"></i>Available for opportunities</span>
                <a href="#" className=' text-sm mobile:text-base md:text-lg lg:text-lg w-[150px] h-[40px] 4xs:h-[45px] mobile:w-[170px] md:w-[200px] md:h-[50px] lg:w-[200px] lg:h-[50px] bg-[var(--foreground)] text-[var(--text-color)] flex justify-between items-center rounded-xl px-4 font-bold'>Download CV <i className="fa-solid fa-arrow-right-to-bracket rotate-90 text-base mobile:text-lg md:text-xl lg:text-2xl"></i> </a>
              </div>
            </div>
            <div className='relative w-full lg:w-[35%] h-full hidden 2xl:flex flex-col justify-end items-center overflow-hidden'>
              <div className='absolute w-full h-[50%] rounded-xl bg-linear-to-b from-[var(--background)] to-[var(--foreground)] bottom-5'>
              </div>
              <div className='h-[70%] w-[80%] rounded-xl bg-linear-to-b from-[var(--background)] to-[var(--foreground)] absolute bottom-0'>
              <img src="/assets/img/arham3 no background.png" alt="" className='w-auto h-auto z-1 absolute bottom-0 ' />
              </div>
            </div>
            <div className='w-full 2xl:w-[28%] h-max 2xl:h-full rounded-xl 2xl:px-4 xl:py-4 gap-y-10 lg:gap-y-0 flex flex-col-reverse lg:flex-row 2xl:flex-col justify-between lg:justify-evenly xl:justify-between text-[var(--text-color)]'>
              <div className='w-full lg:w-[50%] 2xl:w-full h-max flex flex-col gap-y-3'>
                {aboutcards.map((aboutcard , i) => (
                <span className='w-full h-max 2xl:h-[8vh] border bg-[var(--background)] rounded-lg flex justify-start gap-x-4 items-center px-8 py-3 mobile:py-4 md:py-6 lg:py-3' key={i}>
                  <div className='w-[45px] h-[45px] 2xs:w-[50px] 2xs:h-[50px] md:w-[55px] md:h-[55px] 2xl:w-[15%] 2xl:h-[90%] bg-[var(--foreground)] flex justify-center items-center rounded-3xl'>
                    <i className={` ${aboutcard.cardIcon} text-base 4xs:text-lg 2xs:text-xl md:text-2xl lg:text-2xl`}></i>
                  </div>
                  <div className='w-[70%] h-full flex flex-col justify-start'>
                    <span className='text-sm 4xs:text-base 2xs:text-lg sm:text-xl md:text-2xl lg:text-xl'>{aboutcard.cardName}</span>
                    <p className='capitalize text-sm 2xs:text-base sm:text-lg md:text-xl lg:text-lg'>{aboutcard.cardDescription}</p>
                  </div>
                </span>
                ))}
              </div>
              <div className='w-full lg:w-[40%] 2xl:w-full h-max flex flex-col gap-y-6'>
                <p className='capitalize text-[var(--foreground)] text-lg  2xs:text-xl xs:text-xl mobile:text-2xl md:text-3xl lg:text-2xl font-bold'>What i do</p>
                <div className='w-full h-max flex flex-col gap-y-2 lg:gap-y-4 md:grid md:grid-cols-2 lg:flex'>
                  {items.map((item , i) => (
                  <span className='flex items-center gap-x-2 ' key={i}>
                    <i className="fa-solid fa-check text-[var(--foreground)]"></i>
                    <h3 className='text-[var(--second-text-color)] capitalize text-sm 4xs:text-base 2xs:text-lg mobile:text-xl lg:text-xl'>{item.cardDescription}</h3>
                  </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
      </div>
    </section>

    </>
  )
}

export default About
