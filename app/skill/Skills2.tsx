"use client"
import {useEffect, useRef, useState} from 'react'
import DotsBackground from '../Components/background animations/Background';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCards = [
    {
        imagePath: "/assets/img/languages/html.png",
        imageName: "HTML"
    },
    {
        imagePath: "/assets/img/languages/css.png",
        imageName: "CSS"
    },
    {
        imagePath: "/assets/img/languages/javascript.png",
        imageName: "JavaScript"
    },
    {
        imagePath: "/assets/img/languages/bootstrap.png",
        imageName: "Bootstrap"
    },
    {
        imagePath: "/assets/img/languages/next.png",
        imageName: "NEXT"
    },
    {
        imagePath: "/assets/img/languages/tailwind.png",
        imageName: "Tailwind"
    },
    {
        imagePath: "/assets/img/languages/react.png",
        imageName: "React"
    },
    {
        imagePath: "/assets/img/languages/node.png",
        imageName: "Node"
    },
    {
        imagePath: "/assets/img/languages/gsap.png",
        imageName: "Gsap"
    },
    {
        imagePath: "/assets/img/languages/typscript.png",
        imageName: "TypeScript"
    },
    {
        imagePath: "/assets/img/languages/figma.png",
        imageName: "Figma"
    },
    {
        imagePath: "/assets/img/logo_dark_theme.png",
        imageName: "Coming Soon"
    },
]

const Skills = () => {

    const sectionRef = useRef<HTMLDivElement>(null)
    const cardsRef = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
        if (!isDesktop) return;
        const cards = gsap.utils.toArray(".skill-card-inner");
        gsap.set(cards, { rotateY: 180 });
        
        gsap.to(cards, {
          rotateY: 0,
          duration: 2,
          stagger: 0.15,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",
          },
        });
    }, []);

    // Mobile auto-flip
    useEffect(() => {
        const isMobile = window.matchMedia("(max-width: 1023px)").matches;
        if (!isMobile) return;

        let currentIndex = 0;
        let isFlippedBack = false;

        const flipInterval = setInterval(() => {
            const card = cardsRef.current[currentIndex];
            if (card) {
                gsap.to(card, {
                    rotateY: isFlippedBack ? 0 : 180,
                    duration: 0.7,
                    ease: "power2.inOut",
                });
            }

            if (isFlippedBack) {
                currentIndex = (currentIndex + 1) % skillCards.length;
            }
            isFlippedBack = !isFlippedBack;
        }, 1500);

        return () => clearInterval(flipInterval);
    }, []);

  return (
    <>
    <section ref={sectionRef} className="relative Skills w-full h-max 8xl:h-dvh bg-[var(--second-bg)] text-[var(--second-text-color)] flex flex-col justify-between items-center px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 gap-y-10 8xl:gap-y-0" id="Skills">
      
      {/* Main Title Updated: font-BebasNeue -> font-NeveraRegular */}
      <span className='h-max flex flex-col justify-center items-center z-10'>
        <h2 className="heading text-3xl 4xs:text-4xl 2xs:text-5xl mobile:text-6xl md:text-7xl lg:text-7xl 2xl:text-[84px] 5xl:text-[96px] 8xl:text-[108px] font-bold font-NeveraRegular tracking-wide leading-tight">
          Skills
        </h2>
      </span>

      <h2 className='hidden capitalize text-5xl 2xl:text-6xl absolute font-bold left-0 top-[45%] -rotate-90 border-b-5 border-[var(--foreground)] font-NeveraRegular'>
        What i Do
      </h2>

      {/* Grid Container Intact */}
      <div className="w-full h-max 8xl:w-[85%] 8xl:h-[75%] grid grid-cols-2 2xs:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 justify-items-center content-evenly 2xs:py-10 2xs:px-0 lg:px-10 xl:px-6 2xl:px-10 xl:bg-[var(--second-bg)] rounded-xl gap-y-10 8xl:gap-y-0 z-10">
        {skillCards.map((skillCard, i) => (
        <div
          ref={(el) => { cardsRef.current[i] = el; }}
          className='skill-card-inner group w-[100px] h-[100px] 4xs:w-[120px] 4xs:h-[130px] 2xs:w-[100px] 2xs:h-[100px] xs:w-[160px] xs:h-[180px] xl:h-[160px] 8xl:w-[18vh] 8xl:h-[18vh] border border-[var(--background)] bg-[var(--second-bg)] xl:bg-transparent rounded-full md:rounded-xl xl:hover:scale-110 2xl:hover:scale-120 duration-300 ease-out [perspective:1000px] [transform-style:preserve-3d] relative'
          key={i}>
            <div className='absolute inset-0 [backface-visibility:hidden] flex flex-col justify-center md:justify-between xl:justify-evenly items-center h-full px-2 py-6 gap-y-2'>
                <div className='w-[75%] h-auto flex items-center'>
                    <img src={skillCard.imagePath} alt={skillCard.imageName} className={`w-full ${
                    i === 0 
                    ? "px-2 md:px-4"
                    : i === 1 
                    ? "px-2 md:px-4"
                    : i === 2 
                    ? "px-2 md:px-3"
                    : i === 3 
                    ? "px 2xs:px-0 md:px"
                    : i === 4 
                    ? "px-0 md:px-3"
                    : i === 5 
                    ? "xl:px-2"
                    : i === 7 
                    ? "px-2 md:px-4.5"
                    : "px-0 md:px-3"
                    }`}/>
                </div>
                <span className='hidden md:block text-xs 4xs:text-sm md:text-base xl:text-sm 2xl:text-base 5xl:text-lg text-[var(--second-text-color)] h-auto xl:opacity-0 xl:translate-y-5 xl:group-hover:opacity-100 xl:group-hover:translate-y-0 duration-300 ease-in-out font-Rationale'>
                  {skillCard.imageName}
                </span>
            </div>

            {/* BACK FACE - Mobile Flip Card Text */}
            <div className='absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex justify-center items-center rounded-full md:rounded-xl bg-[var(--second-bg)] text-[var(--second-text-color)] lg:hidden'>
                <p className='text-xs 4xs:text-sm 2xs:text-base xs:text-lg text-center px-2 font-Rationale font-bold'>
                  {skillCard.imageName}
                </p>
            </div>
        </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Skills