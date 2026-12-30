"use client";

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePageReady } from './PageReadyContext';
import { useGsapSection, show } from './utils/animations';

type ExperienceCard = {
  id: number;
  cardIcon: string;
  cardName: string;
  cardInfo: string;
  cardDate: string;
  cardDescription: string;
};

const Experience = ({ initialExperience }: { initialExperience?: ExperienceCard[] }) => {
  const [experiencecards, setExperiencecards] = useState<ExperienceCard[]>(initialExperience ?? []);
  const [loading, setLoading] = useState(!initialExperience);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  usePageReady(loading);

  useEffect(() => {
    if (initialExperience) return;
    let cancelled = false;

    const fetchExperience = async () => {
      try {
        const res = await fetch("/api/experience");
        const data = await res.json();
        if (!cancelled && Array.isArray(data)) {
          setExperiencecards(data.filter((e: { status: string }) => e.status === "Published"));
        }
      } catch {
        /* fetch fail ho to khali list */
      }
      if (!cancelled) setLoading(false);
    };

    fetchExperience();
    return () => {
      cancelled = true;
    };
  }, [initialExperience]);

  // Animation 1: left column
  useGsapSection(sectionRef, ({ root, q, hide, onReady }) => {
    const head = hide(q(".ex-head > *"), { y: 36 });
    const btn = hide(q(".ex-btn"), { y: 30 });

    onReady(() => {
      show(head, { stagger: 0.12, trigger: root, start: "top 78%" });
      show(btn, { delay: 0.3, trigger: root, start: "top 70%" });
    });
  }, []);

  // Animation 2: cards (data aane par)
  useGsapSection(listRef, ({ root, q, hide, onReady }) => {
    const cards = hide(q(".ex-card"), { y: 50 });
    const bars = hide(q(".ex-bar"), { autoAlpha: 1, scaleX: 0, transformOrigin: "left center" });

    onReady(() => {
      show(cards, { stagger: 0.15, duration: 0.9, trigger: root, start: "top 85%" });
      show(bars, { stagger: 0.15, duration: 0.9, delay: 0.5, ease: "power2.inOut", trigger: root, start: "top 85%" });
    });
  }, [experiencecards.length]);

  return (
    <>
    <section ref={sectionRef} id="experience" className='w-full h-max px-4 py-15 8xl:h-[68vh] 9xl:h-[60vh] mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 bg-[var(--second-bg)] text-[var(--second-text-color)]'>
      <div className='w-full  h-full 2xl:h-[400px] 5xl:h-[500px] 8xl:h-full flex flex-col items-center gap-y-15'>
        <div className='w-full 9xl:max-w-[1600px] h-full 8xl:h-full flex flex-col 2xl:flex-row gap-y-10 xl:gap-y-14 3xl:gap-y-10 lg:justify-between items-start text-[var(--text-color)]'>
          
          {/* Left Column */}
          <div className='w-full xl:w-[90%] 2xl:w-[35%] 4xl:w-max h-full xl:h-full flex flex-col justify-between items-start gap-y-8'>
            <div className='ex-head w-full flex flex-col gap-y-2 xl:gap-y-0'>
              <span className="text-xs 4xs:text-sm md:text-base capitalize text-[var(--foreground)] font-medium font-Rationale">
                My Journey
              </span>

              <h2 className="heading text-3xl 4xs:text-4xl 2xs:text-5xl mobile:text-6xl md:text-7xl lg:text-7xl 2xl:text-[63px] 4xl:text-[70px] 5xl:text-[65px] 6xl:text-[63px] 8xl:text-[87px] font-bold text-[var(--second-text-color)] capitalize text-left font-NeveraRegular tracking-wide leading-tight">
                Experience
              </h2>

              <p className="heading text-xs 4xs:text-sm mobile:text-base md:text-lg lg:text-xl xl:text-lg 2xl:text-base 5xl:text-lg text-[var(--second-text-color)] max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full 2xl:max-w-[530px] font-Rationale 2xl:leading-[20px] 5xl:leading-[26px]">
                My professional journey so far, where I&apos;ve gained hands-on experience, built real projects and continually grown my skills.
              </p>
              <span className='w-[80px] h-[4px] bg-[var(--foreground)] mt-4'></span>
            </div>
            
            <Link href="/experience" className='ex-btn text-xs 4xs:text-sm sm:text-base h-10 4xs:h-12 px-6 4xs:px-8 rounded-xl flex justify-center items-center hover:scale-105 transition-all duration-200 ease-in-out bg-[var(--foreground)] text-[var(--background)] font-semibold hover:shadow-[0_0_30px_var(--foreground)]'>
              Experience
            </Link>
          </div>

          {/* Right Column: Cards */}
          <div className='w-full 2xl:w-[60%] 5xl:w-[75%] xl:pl-0 8xl:w-[60%] h-full rounded-xl flex justify-between text-[var(--second-text-color)]'>
            <div ref={listRef} className='w-full 8xl:w-full h-full flex flex-col gap-y-10 md:grid md:grid-cols-2 md:justify-items-center md:gap-x-8 lg:flex lg:flex-row lg:justify-between items-end 3xs:px-0 8xl:gap-x-10'>
              {experiencecards.map((experiencecard) => (
              <span className='ex-card group w-full h-max md:h-[400px] lg:h-[500px] xl:h-[400px] 5xl:h-full 8xl:h-full border border-[var(--foreground)] lg:border-[var(--foreground)]/50 bg-[var(--background)]/5 rounded-2xl flex flex-col justify-start 2xl:justify-start gap-y-8 lg:gap-x-4 2xl:items-start px-3 md:px-5 py-6 xl:px-8 2xl:px-4 2xl:py-4 5xl:px-8 5xl:py-6 5xl:gap-y-15 hover:border-[var(--foreground)] hover:scale-102 duration-300 ease-out backdrop-blur-sm' key={experiencecard.id}>
                  <div className='w-full lg:w-[90px] lg:h-[90px] flex xl:justify-center '>
                      <div className='w-[60px] h-[60px] lg:h-[80px] lg:w-full bg-[var(--foreground)] text-[var(--background)] flex justify-center items-center rounded-3xl group-hover:translate-y-3 group-hover:scale-110 duration-300 ease-in-out'>
                          <i className={`${experiencecard.cardIcon} text-xl lg:text-3xl`}></i>
                      </div>
                  </div>
                  <div className='w-full xl:w-[80%] 5xl:w-full h-full flex flex-col justify-start gap-y-4 2xl:gap-y-3 5xl:gap-y-4'>
                      <div className='w-max flex flex-col-reverse  justify-between 5xl:justify-center items-start  gap-y-3 gap-x-15'>
                          <h3 className='lg:leading-[26px] text-lg 2xs:text-xl mobile:text-xl lg:text-2xl 5xl:text-3xl text-[var(--second-text-color)] font-NeveraRegular tracking-wide font-bold'>
                            {experiencecard.cardName}
                          </h3>
                          
                          <span className='w-max text-xs xs:text-sm border-[1px] border-[var(--foreground)] px-3 xs:px-4 py-0.5 rounded-2xl text-[var(--second-text-color)] group-hover:text-[var(--second-bg)] group-hover:bg-[var(--foreground)] duration-300 ease-in-out font-Rationale'>
                            {experiencecard.cardInfo}
                          </span>
                      </div>

                    <p className='capitalize text-xs xs:text-sm flex items-center gap-x-2 font-Rationale'>
                      <i className="fa-regular fa-calendar-days text-[var(--foreground)]"></i>
                      {experiencecard.cardDate}
                    </p>

                    <p className='capitalize text-xs 3xs:text-sm mobile:text-base lg:text-base leading-[20px] lg:leading-[22px] font-Rationale'>
                      {experiencecard.cardDescription}
                    </p>
                  </div>
                  <div className='ex-bar w-full h-[1px] lg:h-1 rounded-lg bg-[var(--foreground)] lg:bg-[var(--foreground)]/50 group-hover:bg-[var(--foreground)] duration-300 ease-in-out'></div>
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