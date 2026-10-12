"use client";

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { usePageReady } from './PageReadyContext'
import { getRealProjectCount } from './utils/projectCount'
import { useGsapSection, show, countUp, zeroCount } from './utils/animations'

const staticCards = [
  { cardIcon: "fa-solid fa-graduation-cap", value: 1, suffix: "+", cardDescription: "Internship" },
  { cardIcon: "fa-regular fa-star", value: 2, suffix: "+", cardDescription: "Months of Experience" },
  { cardIcon: "fa-regular fa-heart", value: 100, suffix: "%", cardDescription: "Passion" },
]

const items = [
  { cardDescription: "build responsive websites" },
  { cardDescription: "work with modern technologies" },
  { cardDescription: "create clean & modern UI" },
  { cardDescription: "Always learn & improve" },
]

const About = ({ initialProjectCount }: { initialProjectCount?: number }) => {
  const sectionRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  const [projectCount, setProjectCount] = useState(initialProjectCount ?? 0)
  const [loading, setLoading] = useState(initialProjectCount === undefined)

  // Server se count na aaya ho to Preloader tab tak rukega jab tak fetch na ho jaye
  usePageReady(loading)

  useEffect(() => {
    if (initialProjectCount !== undefined) return
    let cancelled = false

    getRealProjectCount()
      .then((count) => {
        if (!cancelled) setProjectCount(count)
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [initialProjectCount])

  const aboutcards = [
    { cardIcon: "fa-solid fa-code", value: projectCount, suffix: "+", cardDescription: "Real projects" },
    ...staticCards,
  ]

  // Animation 1: layout ki reveal (sirf ek baar). Kamzor device par halki
  useGsapSection(sectionRef, ({ q, hide, onReady, lite }) => {
    const head = hide(q(".ab-head > *"), { y: lite ? 24 : 36 })
    const info = hide(q(".ab-info"), lite ? { y: 24 } : { x: -50 })
    const photo = hide(q(".ab-photo"), { y: 60, scale: 0.94 })
    const todoBox = hide(q(".ab-todo-box"), lite ? { y: 24 } : { x: 50 })
    const todos: HTMLElement[] = lite ? [] : hide(q(".ab-todo"), { x: 30 })
    const stats = hide(q(".ab-stat"), lite ? { y: 24 } : { y: 40, scale: 0.92 })

    onReady(() => {
      const d = lite ? 0.6 : 0.9
      show(head, { stagger: lite ? 0.08 : 0.12, duration: d, trigger: q(".ab-left")[0], start: "top 82%" })
      show(info, { delay: 0.1, duration: d, trigger: q(".ab-info")[0], start: "top 90%" })
      show(photo, { duration: 1.1, trigger: q(".ab-photo")[0], start: "top 85%" })
      show(todoBox, { duration: d, trigger: q(".ab-right")[0], start: "top 88%" })
      show(todos, { stagger: 0.1, delay: 0.25, duration: 0.7, trigger: q(".ab-todo-box")[0], start: "top 88%" })
      show(stats, {
        stagger: lite ? 0.06 : 0.12,
        duration: lite ? 0.5 : 0.8,
        ease: lite ? "power2.out" : "back.out(1.5)",
        trigger: q(".ab-stats")[0],
        start: "top 90%",
      })
    })
  }, [])

  // Animation 2: numbers ka count-up (projectCount aane par dobara)
  useGsapSection(statsRef, ({ q, onReady }) => {
    const nums = q(".ab-num").filter((el) => Number(el.dataset.to) > 0)
    nums.forEach(zeroCount)

    onReady(() => {
      nums.forEach((el) => {
        countUp(el, Number(el.dataset.to), { trigger: el, start: "top 92%" })
      })
    })
  }, [projectCount])

  return (
    <>
      <section ref={sectionRef} id="about" className='w-full h-max px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-16 3xl:px-20 7xl:px-25 8xl:px-30 bg-[var(--second-bg)] overflow-hidden'>
        <div className='w-full max-w-[1600px] mx-auto h-full flex flex-col items-center gap-y-15'>
          
          <div className='w-full h-full flex flex-col 3xl:flex-row 3xl:justify-between items-center 3xl:items-start gap-y-12 3xl:gap-y-0 text-[var(--text-color)]'>
            
            {/* Left Column */}
            <div className='ab-left w-full 3xl:w-[32%] h-max flex flex-col justify-between items-start gap-y-8 4xl:gap-y-13 5xl:gap-y-21 '>
              <div className='ab-head w-full flex flex-col gap-y-2 lg:gap-y-3'>
                <span className="text-xs 4xs:text-sm md:text-base 2xl:text-sm 5xl:text-base capitalize text-[var(--foreground)] font-medium font-Rationale tracking-wide">
                  about me
                </span>

                <h2 className="heading text-3xl 4xs:text-4xl 2xs:text-[36px] xs:text-[40px] mobile:text-[40px] md:text-6xl lg:text-7xl xl:text-7xl 3xl:text-[46px] 4xl:text-[55px] 5xl:text-[50px] 7xl:text-6xl font-bold text-[var(--second-text-color)] capitalize leading-[36px] 4xs:leading-[44px] 2xs:leading-[48px] xs:leading-[52px] mobile:leading-[56px] md:leading-[68px] lg:leading-[78px] xl:leading-[68px] 3xl:leading-[52px] 4xl:leading-[56px] 5xl:leading-[64px] 8xl:leading-[76px] font-NeveraRegular">
                  Turning ideas<br/>into <span className='text-[var(--foreground)]'>reality</span>
                </h2>

                <p className="heading text-xs 4xs:text-sm mobile:text-base md:text-lg xl:text-base 3xl:text-xs 4xl:text-sm 5xl:text-base 8xl:text-lg text-[var(--second-text-color)] max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full mt-3 3xl:mt-1 leading-[18px] 4xs:leading-[20px] mobile:leading-[22px] md:leading-[26px] 3xl:leading-[20px] 5xl:leading-[24px] font-Rationale">
                  I'm a passionate Frontend Developer who loves creating modern, user-friendly and visually appealing websites. I enjoy turning ideas into real products and constantly learning new technologies to improve my skills.
                </p>
              </div>

              {/* Info Box (backdrop-blur hata diya: flat background par uska koi asar nahi tha) */}
              <div className='ab-info w-full flex flex-col gap-y-3.5 bg-[var(--background)]/5 px-5 4xs:px-6 py-4 rounded-2xl border border-[var(--foreground)]/50'>
                <div className='flex items-center gap-x-3 text-xs 4xs:text-sm md:text-base 2xl:text-sm 5xl:text-base text-[var(--second-text-color)] font-BebasNeue tracking-wide'>
                  <i className="text-[var(--foreground)] text-base md:text-lg fa-solid fa-location-dot"></i>
                  <span>Pakistan</span>
                </div>
                <div className='flex items-center gap-x-3 text-xs 4xs:text-sm md:text-base 2xl:text-sm 5xl:text-base text-[var(--second-text-color)] font-BebasNeue tracking-wide'>
                  <i className="text-[var(--foreground)] text-base md:text-lg fa-solid fa-graduation-cap"></i>
                  <span>Software Engineering (Diploma)</span>
                </div>
                <div className='flex items-center gap-x-3 text-xs 4xs:text-sm md:text-base 2xl:text-sm 5xl:text-base text-[var(--second-text-color)] font-BebasNeue tracking-wide'>
                  <i className="text-[var(--foreground)] text-base md:text-lg fa-regular fa-calendar-days"></i>
                  <span>Available for opportunities</span>
                </div>

                <div className='pt-2'>
                  <a 
                    href="#" 
                    className='group inline-flex items-center justify-between px-5 py-3 w-[160px] 4xs:w-[170px] md:w-[180px] rounded-xl bg-[var(--foreground)] text-[var(--background)] font-bold text-xs 4xs:text-sm md:text-base hover:shadow-[0_0_20px_var(--foreground)] transition-[transform,box-shadow] duration-300 ease-in-out hover:-translate-y-1'
                  >
                    <span>Download CV</span>
                    <i className="fa-solid fa-arrow-right-to-bracket rotate-90 text-base md:text-lg group-hover:translate-y-[-2px] transition-transform"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Center Column: Photo card (sirf 3xl+ par) */}
            <div className='ab-photo relative w-full 3xl:w-[30%] h-[480px] 4xl:h-[520px] 5xl:h-[560px] hidden 3xl:flex flex-col justify-end items-center overflow-hidden rounded-3xl border border-[var(--foreground)]/30 bg-gradient-to-b from-[var(--background)]/20 to-[var(--background)]/60 shadow-2xl p-6 pb-0 group'>
              <div className='absolute w-48 h-48 bg-[var(--foreground)]/20 rounded-full blur-3xl -top-10 -right-10 group-hover:bg-[var(--foreground)]/30 transition-colors duration-500'></div>
              <div className='absolute w-full h-[60%] rounded-2xl bg-gradient-to-t from-[var(--foreground)]/10 to-transparent bottom-0'></div>
              
              <Image 
                src="/assets/img/arham3 no background.png" 
                alt="Muhammad Arham Khalid, Frontend Developer"
                width={640}
                height={800}
                sizes="480px"
                className='w-auto h-[100%] object-cover object-bottom z-10 relative drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-500' 
              />
            </div>

            {/* Right Column */}
            <div className='ab-right w-full 3xl:w-[33%] h-max flex flex-col gap-y-8'>
              
              <div className='ab-todo-box w-full flex flex-col gap-y-4 bg-[var(--background)]/5 p-5 4xs:p-6 rounded-2xl border border-[var(--foreground)]/50'>
                <h3 className='capitalize text-[var(--foreground)] text-xl 4xs:text-2xl md:text-3xl 2xl:text-2xl 5xl:text-3xl font-bold font-BebasNeue tracking-wide'>
                  What I Do
                </h3>
                <div className='grid grid-cols-1 md:grid-cols-2 3xl:grid-cols-1 gap-3'>
                  {items.map((item, i) => (
                    <div className='ab-todo flex items-center gap-x-3 bg-[var(--second-bg)]/60 px-4 py-2.5 rounded-xl border border-[var(--foreground)]/40' key={i}>
                      <i className="fa-solid fa-check text-[var(--foreground)] text-xs 4xs:text-sm"></i>
                      <p className='text-[var(--second-text-color)] capitalize text-xs 4xs:text-sm md:text-base font-Rationale'>
                        {item.cardDescription}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div ref={statsRef} className='ab-stats w-full grid grid-cols-1 sm:grid-cols-2 gap-4'>
                {aboutcards.map((aboutcard, i) => (
                  <div 
                    className={`ab-stat group w-full border border-[var(--foreground)]/50 bg-[var(--background)]/10 hover:border-[var(--foreground)] rounded-2xl p-4 4xs:p-5 flex items-center gap-x-4 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg ${
                      i === 2
                      ? "flex 3xl:hidden 5xl:flex"
                      : i === 3
                      ? "flex 3xl:hidden 5xl:flex"
                      : "flex"
                    }`}
                    key={i}
                  >
                    <div className='w-10 h-10 4xs:w-12 4xs:h-12 md:w-14 md:h-14 bg-[var(--foreground)] text-[var(--background)] flex justify-center items-center rounded-2xl shadow-md group-hover:scale-110 transition-transform duration-300 shrink-0'>
                      <i className={`${aboutcard.cardIcon} text-lg 4xs:text-xl md:text-2xl`}></i>
                    </div>
                    <div className='flex flex-col justify-center'>
                      <span className='text-lg 4xs:text-xl md:text-2xl font-bold font-BebasNeue text-[var(--second-text-color)] group-hover:text-[var(--foreground)] transition-colors tabular-nums'>
                        <span className="ab-num" data-to={aboutcard.value}>{aboutcard.value}</span>{aboutcard.suffix}
                      </span>
                      <p className='capitalize text-[11px] 4xs:text-xs md:text-sm text-[var(--second-text-color)]/70 font-Rationale tracking-wide'>
                        {aboutcard.cardDescription}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  )
}

export default About