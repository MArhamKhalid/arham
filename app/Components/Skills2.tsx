import React from 'react'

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
  return (
    <>
    <section className="relative Skills w-full h-max lg:h-dvh bg-[var(--background)] text-[var(--text-color)] flex flex-col justify-between items-center px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:py-25 lg:px-25 gap-y-10 lg:gap-y-0" id="Skills">
      <span className='h-max flex flex-col justify-center items-center'>
        <h2 className="heading text-5xl 4xs:text-6xl 2xs:text-7xl mobile:text-8xl lg:text-8xl font-bold ">Skills</h2>
        {/* <p className=" text-3xl ">Skills</p> */}
      </span>
      <h2 className='hidden lg:block capitalize text-6xl absolute font-bold left-0 top-[45%] -rotate-90 border-b-5 border-[var(--foreground)]'>What i Do</h2>
      <div className="w-full h-max lg:w-[85%] lg:h-[75%] grid grid-cols-1 2xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 justify-items-center content-evenly py-10 px-10 2xs:px-0 lg:px-10 lg:bg-[var(--second-bg)] rounded-xl  gap-y-10 lg:gap-y-0">
        {skillCards.map((skillCard, i) => (
        <div className='group w-[200px] h-[200px] 2xs:w-[140px] 2xs:h-[150px] xs:w-[160px] xs:h-[180px] lg:w-[18vh] lg:h-[18vh] border-[1px] border-[var(--background)] bg-[var(--second-bg)] lg:bg-transparent px-2 py-6 rounded-xl hover:scale-120 duration-300 ease-out' key={i}>
            <div className='flex flex-col xs:justify-between lg:justify-evenly items-center h-full gap-y-2'>
                <div className='w-[75%] h-auto flex items-center '>
                    <img src={skillCard.imagePath} alt={skillCard.imagePath} className={` w-full ${
                    i === 0
                    ? "px-4"
                    : i === 1
                    ? "px-4"
                    : i === 2
                    ? "px-3"
                    : i === 3
                    ? "px"
                    : i === 4
                    ? "px-3"
                    : i === 5
                    ? "lg:px-2"
                    : i === 7
                    ? "px-4.5"
                    : "px-3"
                    }`}/>
                </div>
                <span className='text-sm 4xs:text-base 2xs:text-lg xs:text-xl sm:text-2xl md:text-xl lg:text-2xl text-[var(--second-text-color)] h-auto lg:opacity-0 lg:translate-y-5 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 duration-300 ease-in-out'>{skillCard.imageName}</span>
            </div>
        </div>
        ))}
      </div>
    </section>
    
    </>
  )
}

export default Skills
