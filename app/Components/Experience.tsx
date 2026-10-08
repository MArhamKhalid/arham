"use client";

import { useState, useEffect } from 'react'
import Link from 'next/link'

type ExperienceCard = {
  id: number;
  cardIcon: string;
  cardName: string;
  cardInfo: string;
  cardDate: string;
  cardDescription: string;
};

const Experience = () => {
  const [experiencecards, setExperiencecards] = useState<ExperienceCard[]>([]);

  useEffect(() => {
    fetchExperience();
  }, []);

  const fetchExperience = async () => {
    const res = await fetch("/api/experience");
    const data = await res.json();
    const published = data.filter((e: any) => e.status === "Published");
    setExperiencecards(published);
  };

  return (
    <>
    <section className='w-full h-max px-4 py-15 8xl:h-[68vh] mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 bg-[var(--second-bg)] text-[var(--second-text-color)]'>
      <div className='w-full h-full 2xl:h-[400px] 5xl:h-full flex flex-col items-center gap-y-15'>
        <div className='w-full h-full  8xl:h-full flex flex-col 2xl:flex-row gap-y-10 xl:gap-y-14 3xl:gap-y-10 lg:justify-between items-start text-[var(--text-color)]'>
          <div className='w-full xl:w-[90%] 2xl:w-[35%] 4xl:w-max h-full xl:h-full flex flex-col justify-between items-start gap-y-8'>
            <div className='w-full flex flex-col gap-y-2 xl:gap-y-4'>
              <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium">My Journey</span>
              <h2 className="heading text-4xl 4xs:text-5xl 3xs:text-6xl xs:text-7xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-8xl 8xl:text-8xl font-bold text-[var(--second-text-color)] capitalize text-left font-BebasNeue tracking-wide">Experience</h2>
              <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl 2xl:text-lg 5xl:text-xl text-[var(--second-text-color)] max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full 2xl:max-w-[530px] font-Rationale 2xl:leading-[20px] 5xl:leading-[28px]">My professional journey so far, where I've gained hands-on experience, built real projects and continually grown my skills.</p>
              <span className='w-[80px] h-[4px] bg-[var(--foreground)] mt-4'></span>
            </div>
            <Link href="/experience" className='text-sm sm:text-base h-12 px-8 rounded-xl flex justify-center items-center hover:scale-105 transition-all duration-200 ease-in-out bg-[var(--foreground)] text-[var(--background)] font-semibold hover:shadow-[0_0_30px_var(--foreground)]'>Experience</Link>
          </div>
          <div className='w-full 2xl:w-[60%] 5xl:w-[75%] xl:pl-0 8xl:w-[60%] h-full rounded-xl flex justify-between text-[var(--second-text-color)]'>
            {/* <div className='relative w-[2px] h-[400px] 2xl:h-[330px] 8xl:h-full bg-[var(--second-text-color)] hidden  justify-center items-center mt-1'>
                <div className='absolute w-[30px] h-full flex flex-col justify-around'>
                <span className='w-full h-[30px] bg-[var(--second-bg)] border-6 border-[var(--foreground)] shadow-[0_0_30px_var(--foreground)] rounded-full beeprate'></span>
                <span className='w-full h-[30px] bg-[var(--second-bg)] border-6 border-[var(--foreground)] shadow-[0_0_30px_var(--foreground)] rounded-full beeprate'></span>
                </div>
            </div> */}
            <div className='w-full  8xl:w-full h-full flex flex-col gap-y-10 md:grid md:grid-cols-2 md:justify-items-center md:gap-x-8 lg:flex lg:flex-row lg:justify-between items-end  3xs:px-0 8xl:gap-x-10'>
              {experiencecards.map((experiencecard) => (
              <span className={`group w-full h-max md:h-[400px] lg:h-[500px] xl:h-[400px] 5xl:h-full 8xl:h-full border border-[var(--foreground)] lg:border-[var(--background)]/50 bg-[var(--background)]/5 rounded-2xl flex flex-col justify-start  2xl:justify-start gap-y-8 lg:gap-x-4 2xl:items-start px-3 md:px-5 py-6 xl:px-8 2xl:px-4 2xl:py-4 5xl:px-8 5xl:py-6 5xl:gap-y-15 hover:border-[var(--foreground)]/50 hover:scale-105 duration-300 ease-out backdrop-blur-sm  `} key={experiencecard.id}>
                  <div className='w-full lg:w-[90px] lg:h-[90px] flex xl:justify-center '>
                      <div className='w-[60px] h-[60px] lg:h-[80px] lg:w-full bg-[var(--foreground)] flex justify-center items-center rounded-3xl group-hover:translate-y-3 group-hover:scale-110 duration-300 ease-in-out'>
                          <i className={`${experiencecard.cardIcon} text-xl lg:text-3xl`}></i>
                      </div>
                  </div>
                  <div className='w-full xl:w-[80%] 5xl:w-full h-full flex flex-col justify-start gap-y-4 2xl:gap-y-3 5xl:gap-y-4'>
                      <div className='w-max flex flex-col-reverse 5xl:flex-row justify-between 5xl:justify-center items-start 5xl:items-center gap-y-3 gap-x-15'>
                          <h2 className='lg:leading-[26px] text-xl 2xs:text-2xl mobile:text-2xl lg:text-3xl text-[var(--second-text-color)] font-BebasNeue tracking-wide'>{experiencecard.cardName}</h2>
                          <span className='w-max text-sm xs:text-base border-[1px] border-[var(--foreground)] px-3 xs:px-4 rounded-2xl text-[var(--second-text-color)] group-hover:text-[var(--second-bg)] group-hover:bg-[var(--foreground)] duration-300 ease-in-out'>{experiencecard.cardInfo}</span>
                      </div>
                    <p className='capitalize text-base flex items-center gap-x-2'><i className="fa-regular fa-calendar-days"></i>{experiencecard.cardDate}</p>
                    <h4 className='capitalize text-sm 3xs:text-base mobile:text-base lg:text-lg leading-[22px] font-Rationale'>{experiencecard.cardDescription}</h4>
                  </div>
                  <div className='w-full h-[1px] lg:h-1 rounded-lg bg-[var(--foreground)] lg:bg-[var(--background)]/50 group-hover:bg-[var(--foreground)] duration-300 ease-in-out'></div>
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