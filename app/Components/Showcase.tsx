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
        imagePath: "assets/img/logo_dark_theme.png",
        projectName: "Adeel Khaleel",
        basename: "Landing Page",
    },
]

const Showcase = () => {
  return (
    <>
    <section className='w-full h-[105vh]  px-25 py-25 bg-[var(--background)] text-[var(--second-text-color)]'>
        <div className='w-full h-full flex flex-col items-center gap-y-15'>
            <div className='w-full h-max flex flex-col gap-y-6'>
                <div className='w-full h-max flex justify-between items-center'>
                    <div className='max-w-[600px] text-[var(--foreground)]'>                
                        <span className="heading text-2xl font-bold capitalize text-[var(--foreground)] font-medium">my portfolio</span>
                        <h2 className="heading text-8xl font-bold text-[var(--text-color)]">Showcase</h2>
                        <p className="heading text-xl font-bold ">Here are some of the projects I've worked on. Each one represent my step in my journey of learning. Building and growing as a developer.</p>
                    </div>
                    <div className='max-w-[400px] text-[var(--text-color)]'>
                        <h3 className='capitalize text-xl flex items-center gap-x-2'><i className="fa-solid fa-star"></i>features</h3>
                        <p className='capitalize text-base'>a few selected projects that showcase my skills and creativity</p>
                    </div>
                </div>
                <div className='w-[600px] h-[42px] flex justify-between '>
                    <a href="/all" className='w-max px-6 h-full bg-[var(--second-bg)] text-[var(--second-text-color)] text-lg flex items-center rounded-3xl'>All</a>
                    <a href="/all" className='w-max px-6 h-full border border-[var(--second-bg)] text-[var(--second-bg)] text-lg flex items-center rounded-3xl hover:bg-[var(--second-bg)] hover:text-[var(--second-text-color)] duration-150 ease-in'>Web Apps</a>
                    <a href="/all" className='w-max px-6 h-full border border-[var(--second-bg)] text-[var(--second-bg)] text-lg flex items-center rounded-3xl hover:bg-[var(--second-bg)] hover:text-[var(--second-text-color)] duration-150 ease-in'>Landing Pages</a>
                    <a href="/all" className='w-max px-6 h-full border border-[var(--second-bg)] text-[var(--second-bg)] text-lg flex items-center rounded-3xl hover:bg-[var(--second-bg)] hover:text-[var(--second-text-color)] duration-150 ease-in'>UI/UX</a>
                </div>
            </div>
            <div className='w-full h-max flex justify-between '>
                {showCards.map((showCard, i) => (
                <a href={showCard.projectLink} target="_blank"  className='w-[28vw] h-[42vh] border border-[var(--second-bg)] text-[var(--second-bg)] rounded-2xl p-3 flex flex-col justify-between hover:scale-90 duration-300 ease-out' key={i}>
                    <div className='w-full h-[75%] rounded-2xl'>
                        <img src={showCard.imagePath} alt={showCard.projectName} className='w-full h-full rounded-lg bg-cover'/>
                    </div>
                    <div className='w-full h-[20%] flex justify-between items-center px-4 '>
                        <div className='flex items-center gap-x-3'>
                            <i className="fa-solid fa-up-right-from-square text-4xl"></i>
                            <div>
                                <h4 className='text-lg font-bold'>{showCard.projectName}</h4>
                                <p className='text-sm'>{showCard.basename}</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-x-3'>
                            <p >View Project</p>
                            <i className="fa-solid fa-arrow-right"></i>
                        </div>
                    </div>
                </a>
                ))}
            </div>
            <a href='#' className='px-12 py-3 text-xl text-center bg-foreground rounded-xl ' >Load More</a>

        </div>

    </section>
    </>
  )
}

export default Showcase
