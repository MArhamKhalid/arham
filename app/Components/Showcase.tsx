"use client";
import React, { useState } from 'react'

const items = [
    {
        itemName :"All",
        itemStyle:"",
    },
    {
        itemName :"Web Apps",
        itemStyle:"",
    },
    {
        itemName :"Landing Pages",
        itemStyle:"",
    },
    {
        itemName :"UI/UX",
        itemStyle:"",
    },
]

const showCards = [
    {
        projectLink: "https://mgboost.vercel.app/",
        imagePath: "assets/img/mgboost.png",
        projectName: "MGBoost",
        basename: "Web App",
        category: "Web Apps",
    },
    {
        projectLink: "https://asl-tawny.vercel.app/",
        imagePath: "assets/img/asl.png",
        projectName: "ASL",
        basename: "Landing Page",
        category: "Landing Pages",
    },
    {
        projectLink: "https://adeel-khaleel.vercel.app/",
        imagePath: "assets/img/adeel-khaleel.png",
        projectName: "Adeel Khaleel",
        basename: "Landing Page",
        category: "Landing Pages",
    },
    {
        imagePath: "assets/img/background image.png",
        projectName: "Coming Soon",
        // imageStyle: "h-[210.70px]",
        basename: "TBA",
        category: "UI/UX",
    },
]


const Showcase = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter logic
  const filteredCards = activeCategory === "All"
    ? showCards
    : showCards.filter((card) => card.category === activeCategory);

  return (
    <>
    <section className='w-full h-max 5xl:h-[105vh] px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 bg-[var(--background)] text-[var(--second-text-color)] '>
        <div className='w-full h-full flex flex-col items-center gap-y-15 5xl:gap-y-0 5xl:justify-between'>
            <div className='w-full h-max flex flex-col gap-y-6 '>
                <div className='w-full h-max flex flex-col xl:flex-row gap-y-6 xl:gap-y-0 xl:justify-between xl:items-center'>
                    <div className='w-full 2xl:max-w-[600px] text-[var(--foreground)] flex flex-col gap-y-2 lg:gap-y-4 2xl:gap-y-2 5xl:gap-y-4'>                
                        <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium">my portfolio</span>
                        <h2 className="heading text-4xl 4xs:text-5xl 3xs:text-6xl xs:text-7xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-7xl 2xl:text-8xl 5xl:text-7xl font-bold text-[var(--text-color)] font-BebasNeue tracking-wide">Showcase</h2>
                        <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl 2xl:text-lg 5xl:text-xl 5xl:font-bold max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full xl:max-w-[530px] 2xl:leading-[20px] 5xl:leading-[28px] font-Rationale">Here are some of the projects I've worked on. Each one represent my step in my journey of learning. Building and growing as a developer.</p>
                    </div>
                    <div className='max-w-max lg:max-w-[400px] text-[var(--text-color)] flex flex-col gap-y-1 lg:gap-y-4'>
                        <h3 className='capitalize text-sm 3xs:text-base md:text-xl lg:text-xl flex items-center gap-x-2'><i className="fa-solid fa-star"></i>features</h3>
                        <p className='capitalize text-sm 3xs:text-base md:text-lg lg:text-base 2xl:text-lg 5xl:text-lg 2xl:leading-[20px] 5xl:leading-[28px] font-Rationale'>a few selected projects that showcase my skills and creativity</p>
                    </div>
                </div>
            </div>
            <div className='w-full h-max flex flex-col gap-y-10 5xl:gap-y-0 2xl:h-[70%] xl:justify-between items-center'>
                <div className='w-full h-[42px] hidden md:flex justify-start gap-x-6'>
                    {items.map((item , l) => {
                        const isActive = activeCategory === item.itemName;
                        return (
                            <button key={l} onClick={() => setActiveCategory(item.itemName)}
                                 className={`w-max px-6 h-full text-lg flex items-center rounded-3xl
                                ${isActive ? "bg-[var(--second-bg)] text-[var(--second-text-color)]" : "border border-[var(--second-bg)] text-[var(--second-bg)] hover:bg-[var(--second-bg)] hover:text-[var(--second-text-color)] duration-150 ease-in font-Rationale font-bold tracking-wide"} `}>
                                {item.itemName}
                            </button>
                        )
                    })}
                </div>
                <div className='w-full h-max flex flex-col justify-between gap-y-6 md:gap-y-14 2xl:gap-y-0 lmd:grid lmd:grid-cols-2 lmd:justify-items-center lmd:context-center 2xl:w-max 2xl:gap-x-5 5xl:gap-x-10 2xl:flex 2xl:flex-row '>
                    {filteredCards.map((showCard, i) => (
                        <a key={i} href={showCard.projectLink} target="_blank" className={`w-full h-max lmd:w-[40vw] lmd:h-[38vh] lg:h-[50vh] 2xl:w-[30vw] 2xl:h-[38vh] 5xl:w-[28vw] 5xl:h-[42vh] gap-y-4 md:gap-y-6 xl:gap-y-0 border border-[var(--second-bg)] text-[var(--second-bg)] rounded-2xl p-3 flex flex-col justify-between lg:hover:scale-90 duration-300 ease-out 
                        ${i === 3 ? " hidden lmd:flex 2xl:hidden " : ""} `} >
                            <div className="w-full h-[75%] rounded-2xl">
                                <img src={showCard.imagePath} alt={showCard.projectName} className='w-full h-full rounded-lg bg-cover'/>
                            </div>
                            <div className='w-full h-[20%] flex justify-between items-center px-2 lg:px-4 '>
                                <div className='flex items-center gap-x-3'>
                                    <i className="fa-solid fa-up-right-from-square text-xl 4xs:text-2xl mobile:text-3xl md:text-5xl lmd:text-3xl lg:text-4xl"></i>
                                    <div>
                                        <h4 className='text-sm 4xs:text-base mobile:text-lg md:text-2xl lmd:text-lg lg:text-lg font-bold font-Rationale tracking-wider'>{showCard.projectName}</h4>
                                        <p className='text-sm md:text-lg lmd:text-sm lg:text-sm'>{showCard.basename}</p>
                                    </div>
                                </div>
                                <div className='hidden md:flex items-center gap-x-3'>
                                    <p className='text-sm md:text-lg lmd:text-base lg:text-sm'>View Project</p>
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
                <button className='w-max px-6 py-3 mobile:px-8 lg:px-12 md:px-10 md:py-4 text-base 4xs:text-lg md:text-xl lg:text-xl text-center bg-foreground rounded-xl ' >Load More</button>
            </div>

        </div>

    </section>
    </>
  )
}

export default Showcase
