"use client";
import DotsBackground from './background animations/Background';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const centercards = [
  {
    imagePath: "/assets/img/languages/html.png",
    percent: "92%",
    bar: "92%"
  },
  {
    imagePath: "/assets/img/languages/next.png",
    percent: "40%",
    bar: "40%"
  },
  {
    imagePath: "/assets/img/languages/css.png",
    percent: "90%",
    bar: "90%"
  },
]
const leftcards = [
  {
    imagePath: "/assets/img/languages/html.png",
    percent: "92%",
    bar: "92%"
  },
  {
    imagePath: "/assets/img/languages/javascript.png",
    percent: "40%",
    bar: "40%"
  },
  {
    imagePath: "/assets/img/languages/css.png",
    percent: "90%",
    bar: "90%"
  },
  {
    imagePath: "/assets/img/languages/typscript.png",
    percent: "40%",
    bar: "40%"
  },
]
const middlecards = [
  {
    imagePath: "/assets/img/languages/gsap.png",
    percent: "75%",
    bar: "75%"
  },
  {
    imagePath: "/assets/img/languages/react.png",
    percent: "40%",
    bar: "40%"
  },
  {
    imagePath: "/assets/img/languages/bootstrap.png",
    percent: "95%",
    bar: "95%"
  },
]
const rightcards = [
  {
    imagePath: "/assets/img/languages/tailwind.png",
    percent: "90%",
    bar: "90%"
  },
  {
    imagePath: "/assets/img/languages/next.png",
    percent: "30%",
    bar: "30%"
  },
]

const Skills = () => {

const sectionRef = useRef<HTMLElement>(null)
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>(".progress").forEach((bar) => {
      const target = parseInt(bar.dataset.width ?? "0", 10)
      const count = bar
        .closest(".progress-bar")
        ?.querySelector<HTMLElement>(".count")
      const state = { val: 0 }

      gsap.set(bar, { width: "0%" })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: bar,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })

      tl.to(
        bar, 
        { 
          width: `${target}%`, 
          duration: 0.9, 
          ease: "power2.out" 
      });
      if (count) {
        tl.to(
          state,
          {
            val: target,
            duration: 0.9,
            ease: "power2.out",
            onUpdate: () => {
              count.textContent = String(Math.round(state.val))
            },
          },
          "<"
        )
      }
    });
    
  }, sectionRef)

  return () => ctx.revert();

}, []);
  return (
    <>
    <section ref={sectionRef} className="Skills w-full h-max 5xl:h-[800px] bg-[var(--background)] text-[var(--text-color)] flex flex-col 5xl:justify-between items-center px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 gap-y-10 8xl:gap-y-0 relative" id="Skills">
      <DotsBackground/>

      {/* Top Center Cards Row (5xl+) */}
      <div className="w-full h-full 5xl:h-[40%] hidden 5xl:flex justify-center ">
        <div className="skills-main-center w-full h-full flex justify-around items-center gap-y-10" >
          {centercards.map((centercard, i) => (
            <div className="progress-bar h-[100px] w-full 5xl:w-[25%] flex flex-col justify-start border-b border-[var(--foreground)]" key={i}>
              <div className="skill-info h-[55%] w-full flex justify-between items-center">
                  <span className='w-[50px] h-[50px] bg-[var(--second-bg)] rounded-full flex justify-center items-center'><img src={centercard.imagePath} alt={centercard.imagePath} className={` ${
                    i === 0 
                    ? 'p-3' 
                    :i === 2 
                    ? 'p-3'
                    : 'p-1.5'
                  }
                    `}/></span>
                    <span className="percentage font-NeveraRegular font-bold text-sm md:text-base 5xl:text-lg"><span className="count">0</span>%</span>
              </div>
              <div className="bar relative h-[15%] bg-[var(--second-bg)] rounded-full mt-2">
                  <span className="progress absolute h-full bg-[var(--foreground)] shadow-[0_0_20px_var(--foreground)] rounded-full" data-width={centercard.bar} ></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Main Grid */}
      <div className="hidden h-full lg:grid grid-cols-2 justify-items-center 5xl:flex 5xl:justify-center w-full  z-10">
        
        {/* Languages Column */}
        <div className="skills-main-left w-full lg:w-[70%] 5xl:w-full h-[90%] flex flex-col gap-y-5 5xl:gap-y-10 items-center justify-between" >
          <h3 className='text-xl 4xs:text-2xl 5xl:text-3xl 8xl:text-4xl text-left w-full 5xl:w-[70%] font-bold font-NeveraRegular tracking-wide'>
            Languages
          </h3>
          <div className='w-full flex flex-col items-center h-[90%] justify-evenly gap-y-10 8xl:gap-y-0'>
          {leftcards.map((leftcard, i) => (
            <div className="progress-bar h-[70px] w-full 5xl:w-[70%] flex flex-col justify-between" key={i}>
                <div className="skill-info h-[75%] w-full flex justify-between items-center">
                    <span className='w-[50px] h-[50px] bg-[var(--second-bg)] rounded-full flex justify-center items-center'><img src={leftcard.imagePath} alt={leftcard.imagePath} className={` ${
                      i === 3 
                      ? 'p-1.5'
                      : 'p-3'
                    }
                      `} /></span>
                    <span className="percentage font-NeveraRegular font-bold text-xs 4xs:text-sm md:text-base"><span className="count">0</span>%</span>
                </div>
                <div className="bar relative h-[20%] bg-[var(--second-bg)] rounded-full">
                    <span className="progress absolute h-full bg-[var(--foreground)] shadow-[0_0_20px_var(--foreground)] rounded-full" data-width={leftcard.bar} ></span>
                </div>
            </div>
          ))}
          </div>
        </div>

        {/* Libraries Column */}
        <div className="skills-main-middle w-full lg:w-[70%] 5xl:w-full h-[90%] flex flex-col gap-y-5 5xl:gap-y-10 items-center justify-start 5xl:border-l border-[var(--foreground)]">
          <h3 className='text-xl 4xs:text-2xl 5xl:text-3xl 8xl:text-4xl text-left w-full 5xl:w-[70%] font-bold font-NeveraRegular tracking-wide'>
            Libraries
          </h3>
          <div className='w-full flex flex-col items-center h-[90%] justify-evenly gap-y-10 8xl:gap-y-0'>
          {middlecards.map((middlecard, i) => (
            <div className="progress-bar h-[70px] w-full 5xl:w-[70%] flex flex-col justify-between" key={i}>
                <div className="skill-info h-[75%] w-full flex justify-between items-center">
                    <span className='w-[50px] h-[50px] bg-[var(--second-bg)] rounded-full flex justify-center items-center'><img src={middlecard.imagePath} alt={middlecard.imagePath} className=' p-2' /></span>
                    <span className="percentage font-NeveraRegular font-bold text-xs 4xs:text-sm md:text-base"><span className="count">0</span>%</span>
                </div>
                <div className="bar relative h-[20%] bg-[var(--second-bg)] rounded-full">
                    <span className="progress absolute h-full bg-[var(--foreground)] shadow-[0_0_20px_var(--foreground)] rounded-full" data-width={middlecard.bar}></span>
                </div>
            </div>
          ))}
          </div>
        </div>

        {/* Frameworks Column */}
        <div className="skills-main-left w-full lg:w-[70%] 5xl:w-full h-[90%] flex flex-col gap-y-5 5xl:gap-y-10 items-center justify-start 5xl:border-l border-[var(--foreground)]">
          <h3 className='text-xl 4xs:text-2xl 5xl:text-3xl 8xl:text-4xl text-left w-full 5xl:w-[70%] font-bold font-NeveraRegular tracking-wide'>
            Frameworks
          </h3>
          <div className='w-full flex flex-col items-center h-[90%] justify-evenly gap-y-10 8xl:gap-y-0'>
          {rightcards.map((rightcard, i) => (
            <div className="progress-bar h-[70px] w-full 5xl:w-[70%] flex flex-col justify-between" key={i}>
                <div className="skill-info h-[75%] w-full flex justify-between items-center">
                    <span className='w-[50px] h-[50px] bg-[var(--second-bg)] rounded-full flex justify-center items-center'><img src={rightcard.imagePath} alt={rightcard.imagePath} className=' p-2' /></span>
                    <span className="percentage font-NeveraRegular font-bold text-xs 4xs:text-sm md:text-base"><span className="count">0</span>%</span>
                </div>
                <div className="bar relative h-[20%] bg-[var(--second-bg)] rounded-full">
                    <span className="progress absolute h-full bg-[var(--foreground)] shadow-[0_0_20px_var(--foreground)] rounded-full" data-width={rightcard.bar}></span>
                </div>
            </div>
          ))}
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex flex-col w-full h-max gap-y-20 z-10 lg:hidden">
        
        {/* Languages (Mobile) */}
        <div className="skills-main-left w-full h-max flex flex-col gap-y-7 items-center justify-between " >
          <h3 className='text-lg 4xs:text-xl 2xs:text-2xl text-left w-full 5xl:w-[70%] font-bold font-NeveraRegular tracking-wide'>
            Languages
          </h3>
          <div className='w-full flex flex-col items-center h-max justify-evenly gap-y-10 8xl:gap-y-0'>
          {leftcards.map((leftcard, i) => (
            <div className="progress-bar h-[50px] 2xs:h-[55px] sm:h-[60px] w-full flex justify-between items-end relative " key={i}>
              <div className="skill-info w-[50px] 2xs:w-[55px] sm:w-[60px] h-full flex justify-between items-center">
                <span className='w-full h-full bg-[var(--second-bg)] rounded-full flex justify-center items-center'>
                  <img src={leftcard.imagePath} alt={leftcard.imagePath} className={` ${
                  i === 3 
                  ? 'p-1.5'
                  : 'p-3'
                  }`} />
                </span>
              </div>
              <div className="bar relative h-[10px] 2xs:h-[14px] bg-[var(--second-bg)] rounded-full w-[75%] 2xs:w-[80%] sm:w-[85%] mb-2">
                  <span className="progress absolute h-full bg-[var(--foreground)] shadow-[0_0_20px_var(--foreground)] rounded-full" data-width={leftcard.bar} ></span>
              </div>
              <span className="percentage absolute top-0 right-0 font-NeveraRegular font-bold text-xs 4xs:text-sm"><span className="count">0</span>%</span>
            </div>
          ))}
          </div>
        </div>

        {/* Libraries (Mobile) */}
        <div className="skills-main-middle w-full h-[90%] flex flex-col gap-y-7 items-center justify-start 5xl:border-l border-[var(--foreground)]">
          <h3 className='text-lg 4xs:text-xl 2xs:text-2xl text-left w-full 5xl:w-[70%] font-bold font-NeveraRegular tracking-wide'>
            Libraries
          </h3>
          <div className='w-full flex flex-col items-center h-[90%] justify-evenly gap-y-10 8xl:gap-y-0'>
          {middlecards.map((middlecard, i) => (
            <div className="progress-bar h-[50px] 2xs:h-[55px] sm:h-[60px] w-full flex justify-between items-end relative " key={i}>
              <div className="skill-info w-[50px] 2xs:w-[55px] sm:w-[60px] h-full flex justify-between items-center">
                <span className='w-full h-full bg-[var(--second-bg)] rounded-full flex justify-center items-center'>
                  <img src={middlecard.imagePath} alt={middlecard.imagePath} className=' p-2' />
                </span>
                </div>
              <div className="bar relative h-[14px] bg-[var(--second-bg)] rounded-full w-[75%] 2xs:w-[80%] sm:w-[85%] mb-2">
                    <span className="progress absolute h-full bg-[var(--foreground)] shadow-[0_0_20px_var(--foreground)] rounded-full" data-width={middlecard.bar}></span>
                </div>
              <span className="percentage absolute top-0 right-0 font-NeveraRegular font-bold text-xs 4xs:text-sm"><span className="count">0</span>%</span>
            </div>
          ))}
          </div>
        </div>

        {/* Frameworks (Mobile) */}
        <div className="skills-main-left w-full h-[90%] flex flex-col gap-y-7 items-center justify-start 5xl:border-l border-[var(--foreground)]">
          <h3 className='text-lg 4xs:text-xl 2xs:text-2xl text-left w-full 5xl:w-[70%] font-bold font-NeveraRegular tracking-wide'>
            Frameworks
          </h3>
          <div className='w-full flex flex-col items-center h-[90%] justify-evenly gap-y-10 8xl:gap-y-0'>
          {rightcards.map((rightcard, i) => (
            <div className="progress-bar h-[50px] 2xs:h-[55px] sm:h-[60px] w-full flex justify-between items-end relative " key={i}>
              <div className="skill-info w-[50px] 2xs:w-[55px] sm:w-[60px] h-full flex justify-between items-center">
                <span className='w-full h-full bg-[var(--second-bg)] rounded-full flex justify-center items-center'>
                  <img src={rightcard.imagePath} alt={rightcard.imagePath} className=' p-2' />
                </span>
              </div>
              <div className="bar relative h-[14px] bg-[var(--second-bg)] rounded-full w-[75%] 2xs:w-[80%] sm:w-[85%] mb-2">
                  <span className="progress absolute h-full bg-[var(--foreground)] shadow-[0_0_20px_var(--foreground)] rounded-full" data-width={rightcard.bar}></span>
              </div>
              <span className="percentage absolute top-0 right-0 font-NeveraRegular font-bold text-xs 4xs:text-sm"><span className="count">0</span>%</span>
            </div>
          ))}
          </div>
        </div>

      </div>
    </section>
    </>
  )
}

export default Skills