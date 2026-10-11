"use client";

import { useRef } from 'react'
import Image from 'next/image'
import DotsBackground from './background animations/Background';
import { useGsapSection, show } from './utils/animations';

const skillCards = [
    { imagePath: "/assets/img/languages/html.png", imageName: "HTML" },
    { imagePath: "/assets/img/languages/css.png", imageName: "CSS" },
    { imagePath: "/assets/img/languages/javascript.png", imageName: "JavaScript" },
    { imagePath: "/assets/img/languages/bootstrap.png", imageName: "Bootstrap" },
    { imagePath: "/assets/img/languages/next.png", imageName: "NEXT" },
    { imagePath: "/assets/img/languages/tailwind.png", imageName: "Tailwind" },
    { imagePath: "/assets/img/languages/react.png", imageName: "React" },
    { imagePath: "/assets/img/languages/node.png", imageName: "Node" },
    { imagePath: "/assets/img/languages/gsap.png", imageName: "Gsap" },
    { imagePath: "/assets/img/languages/typscript.png", imageName: "TypeScript" },
    { imagePath: "/assets/img/languages/figma.png", imageName: "Figma" },
    { imagePath: "/assets/img/logo_dark_theme.png", imageName: "Coming Soon" },
]

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapSection(sectionRef, ({ root, q, hide, onReady }) => {
    const head = hide(q(".sk-head > :not(.sk-bar)"), { y: 30 });
    const bar = hide(q(".sk-bar"), { autoAlpha: 1, scaleX: 0, transformOrigin: "center center" });
    const grid = q(".sk-grid")[0];
    const cards = hide(q(".sk-card"), { y: 40, scale: 0.7 });

    onReady(() => {
      show(head, { stagger: 0.12, trigger: root, start: "top 75%" });
      show(bar, { duration: 0.8, delay: 0.35, ease: "power2.inOut", trigger: root, start: "top 75%" });
      show(cards, {
        duration: 0.7,
        stagger: { each: 0.05, from: "start" },
        ease: "back.out(1.6)",
        trigger: grid,
        start: "top 82%",
      });
    });
  }, []);

  return (
    <>
    <section ref={sectionRef} className="relative Skills w-full h-max 8xl:h-dvh bg-[var(--background)] text-[var(--text-color)] flex flex-col justify-between items-center px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 gap-y-10 8xl:gap-y-0" id="Skills">
        <DotsBackground/>
        <div className='sk-head h-max flex flex-col justify-center items-center z-10 text-center gap-y-2'>
          <span className="text-xs 4xs:text-sm md:text-base uppercase tracking-widest text-[var(--foreground)] font-medium font-Rationale">
            Expertise
          </span>

          <h2 className="heading text-3xl 4xs:text-4xl 2xs:text-5xl mobile:text-6xl md:text-7xl lg:text-7xl 2xl:text-[84px] 5xl:text-[96px] 8xl:text-[108px] font-bold font-NeveraRegular tracking-wide">
            My Skills
          </h2>
          <span className='sk-bar w-16 h-1 bg-[var(--foreground)] rounded-full mt-2'></span>
        </div>

      <div className="sk-grid w-full h-max 8xl:w-[85%] 8xl:h-[75%] grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 justify-items-center content-evenly 2xs:py-5 2xs:px-2 lg:px-10 xl:px-6 2xl:px-10 bg-[var(--foreground)]/20 rounded-xl gap-y-10 8xl:gap-y-0 z-10">
        {skillCards.map((skillCard, i) => (
        <div className='sk-card group w-[75px] h-[75px] 2xs:w-[90px] 2xs:h-[90px] xs:w-[100px] xs:h-[100px] md:w-[150px] md:h-[160px] xl:h-[160px] 8xl:w-[18vh] 8xl:h-[18vh] border-[1px] border-[var(--foreground)]/40 bg-[var(--second-bg)]/30 xl:bg-transparent p-1 md:px-2 md:py-6 rounded-full md:rounded-xl xl:hover:scale-110 2xl:hover:scale-120 duration-300 ease-out' key={i}>
            <div className='flex flex-col justify-center md:justify-between xl:justify-evenly items-center h-full gap-y-2'>
                <div className='w-[75%] h-auto flex items-center '>
                    <img
                      src={skillCard.imagePath}
                      alt={`${skillCard.imageName} logo`}
                      width={128}
                      height={128}
                      sizes="(max-width: 767px) 60px, 120px"
                      className={`w-full h-auto ${
                        i === 0
                        ? "px-2 md:px-4"
                        : i === 1
                        ? "px-2 md:px-4"
                        : i === 2
                        ? "px-2 md:px-3"
                        : i === 3
                        ? "px"
                        : i === 4
                        ? "md:px-3"
                        : i === 5
                        ? "xl:px-2"
                        : i === 7
                        ? "px-1 md:px-4.5"
                        : "md:px-3"
                      }`}
                    />
                </div>
                
                <span className='hidden md:block text-xs 4xs:text-sm md:text-base xl:text-sm 2xl:text-base 5xl:text-lg text-[var(--text-color)] h-auto xl:opacity-0 xl:translate-y-5 xl:group-hover:opacity-100 xl:group-hover:translate-y-0 duration-300 ease-in-out font-Rationale'>
                  {skillCard.imageName}
                </span>
            </div>
        </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Skills