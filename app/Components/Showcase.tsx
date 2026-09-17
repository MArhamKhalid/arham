import { basename } from 'path'
import React from 'react'

const showCards = [
    {
        projectLink: "https://mgboost.vercel.app/",
        imagePath: "assets/img/mgboost.png",
        projectName: "MGBoost",
        basename: "Web App",
    },
    {
        projectLink: "https://asl-tawny.vercel.app/",
        imagePath: "assets/img/asl.png",
        projectName: "ASL",
        basename: "Landing Page",
    },
    {
        projectLink: "https://adeel-khaleel.vercel.app/",
        imagePath: "assets/img/adeel-khaleel.png",
        projectName: "Adeel Khaleel",
        basename: "Landing Page",
    },
    {
        imagePath: "assets/img/background image.png",
        projectName: "Coming Soon",
        imageStyle: "h-[210.70px]",
        basename: "TBA",
    },
]


const Showcase = () => {
  return (
    <>
    <section className='w-full h-max xl:h-[105vh] px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-25 xl:py-25 bg-[var(--background)] text-[var(--second-text-color)] '>
        <div className='w-full h-full flex flex-col items-center gap-y-15'>
            <div className='w-full h-max flex flex-col gap-y-6'>
                <div className='w-full h-max flex flex-col xl:flex-row gap-y-6 xl:gap-y-0 xl:justify-between xl:items-center'>
                    <div className='max-w-[600px] text-[var(--foreground)] flex flex-col gap-y-2 lg:gap-y-4'>                
                        <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-2xl capitalize text-[var(--foreground)] font-medium">my portfolio</span>
                        <h2 className="heading text-4xl 4xs:text-5xl mobile:text-6xl md:text-7xl lg:text-8xl font-bold text-[var(--text-color)]">Showcase</h2>
                        <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-xl lg:font-bold max-w-[250px] 4xs:max-w-[300px] xs:max-w-[350px] mobile:max-w-[450px] md:max-w-[650px] lg:max-w-[530px]">Here are some of the projects I've worked on. Each one represent my step in my journey of learning. Building and growing as a developer.</p>
                    </div>
                    <div className='max-w-max lg:max-w-[400px] text-[var(--text-color)] flex flex-col gap-y-1 lg:gap-y-4'>
                        <h3 className='capitalize text-sm 3xs:text-base md:text-xl lg:text-xl flex items-center gap-x-2'><i className="fa-solid fa-star"></i>features</h3>
                        <p className='capitalize text-sm 3xs:text-base md:text-lg lg:text-base'>a few selected projects that showcase my skills and creativity</p>
                    </div>
                </div>
                <div className='w-[600px] h-[42px] hidden md:flex justify-between'>
                    <a href="/all" className='w-max px-6 h-full bg-[var(--second-bg)] text-[var(--second-text-color)] text-lg flex items-center rounded-3xl'>All</a>
                    <a href="/all" className='w-max px-6 h-full border border-[var(--second-bg)] text-[var(--second-bg)] text-lg flex items-center rounded-3xl hover:bg-[var(--second-bg)] hover:text-[var(--second-text-color)] duration-150 ease-in'>Web Apps</a>
                    <a href="/all" className='w-max px-6 h-full border border-[var(--second-bg)] text-[var(--second-bg)] text-lg flex items-center rounded-3xl hover:bg-[var(--second-bg)] hover:text-[var(--second-text-color)] duration-150 ease-in'>Landing Pages</a>
                    <a href="/all" className='w-max px-6 h-full border border-[var(--second-bg)] text-[var(--second-bg)] text-lg flex items-center rounded-3xl hover:bg-[var(--second-bg)] hover:text-[var(--second-text-color)] duration-150 ease-in'>UI/UX</a>
                </div>
            </div>
            <div className='w-full h-max flex flex-col xl:flex-row justify-between gap-y-6 md:gap-y-14 xl:gap-y-0 lg:grid lg:grid-cols-2 lg:justify-items-center lg:context-center'>
                {showCards.map((showCard, i) => (
                <div key={i}>
                <a  href={showCard.projectLink} target="_blank" className={`w-full h-max lg:w-[40vw] xl:w-[28vw] xl:h-[42vh] gap-y-4 md:gap-y-6 xl:gap-y-0 border border-[var(--second-bg)] text-[var(--second-bg)] rounded-2xl p-3 flex flex-col justify-between lg:hover:scale-90 duration-300 ease-out 
                ${i === 3 ? " hidden lg:flex xl:hidden " : ""} `} >
                    <div className="w-full h-[75%] rounded-2xl">
                        <img src={showCard.imagePath} alt={showCard.projectName} className='w-full h-full rounded-lg object-contain'/>
                    </div>
                    <div className='w-full h-[20%] flex justify-between items-center px-2 lg:px-4 '>
                        <div className='flex items-center gap-x-3'>
                            <i className="fa-solid fa-up-right-from-square text-xl 4xs:text-2xl mobile:text-3xl md:text-5xl lg:text-4xl"></i>
                            <div>
                                <h4 className='text-sm 4xs:text-base mobile:text-lg md:text-2xl lg:text-lg font-bold'>{showCard.projectName}</h4>
                                <p className='text-sm md:text-lg lg:text-sm'>{showCard.basename}</p>
                            </div>
                        </div>
                        <div className='hidden md:flex items-center gap-x-3'>
                            <p className='text-sm md:text-lg lg:text-sm'>View Project</p>
                            <i className="fa-solid fa-arrow-right"></i>
                        </div>
                    </div>
                </a>
                </div>
                ))}
            </div>
            <a href='#' className='px-6 py-3 mobile:px-8 lg:px-12 md:px-10 md:py-4 text-base 4xs:text-lg md:text-xl lg:text-xl text-center bg-foreground rounded-xl ' >Load More</a>

        </div>

    </section>
    </>
  )
}

export default Showcase
