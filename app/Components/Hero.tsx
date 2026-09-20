import React from 'react'
import Link from "next/link";

const Socialicons = [
    {
        iconPath: "fa-brands fa-facebook-f",
        Sociallink: "https://www.linkedin.com/in/arhamkhalid2003/"
    },
    {
        iconPath: "fa-brands fa-instagram",
        Sociallink: "#"
    },
    {
        iconPath: "fa-brands fa-linkedin-in",
        Sociallink: "#"
    },
    {
        iconPath: "fa-brands fa-github",
        Sociallink: "https://github.com/arhamk12"
    },
]

const btnItems = [
    {
        btnName: "Skills",
        href: "/skill",
        btnStyle: "bg-[var(--foreground)]  hover:border  hover:shadow-[0_0_30px_var(--second-bg)] "
    },
    {
        btnName: "Experience",
        href: "/experience",
        btnStyle: " text-[var(--foreground)] hover:bg-[var(--second-text-color)] hover:text-[var(--foreground)] hover:shadow-[0_0_30px_var(--foreground)] border"
    },
]

const Hero = () => {
  return (
    <>
    <section className="home w-full h-max 2xl:h-dvh bg-[var(--background)] flex justify-center items-center lg:items-end px-4 pt-4 pb-14 xs:py-14 mobile:px-10 md:px-14 md:pb-20 lg:pt-50 lg:pb-25 lg:px-10 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 overflow-hidden" id="home">
        <div className=' w-full h-max 2xl:h-[92%] 4xl:h-[82%] 5xl:h-[92%] flex flex-col-reverse 2xl:flex-row justify-end 2xl:justify-between items-center 5xl:items-center gap-y-10 xs:gap-y-15 '>
            <div  className="home-content w-full h-max 2xl:w-[40vw] 5xl:w-[40vw] flex flex-col gap-y-8 2xl:gap-y-5 5xl:gap-y-8 2xl:mt-25 text-[var(--text-color)]">
                <div>
                    <h1 className='text-4xl 4xs:text-6xl xs:text-7xl mobile:text-7xl md:text-8xl lg:text-8xl 2xl:text-[80px] 7xl:text-9xl font-bold font-BebasNeue tracking-wide'>Hi, It's <span>Arham</span></h1>
                    <h3  className="text-animation text-2xl 4xs:text-3xl xs:text-4xl md:text-5xl lg:text-6xl 2xl:text-3xl 7xl:text-5xl flex flex-col md:flex-row md:mt-4 2xl:mt-0 md:items-center md:gap-x-2 font-BebasNeue tracking-wider">And I'm a <span className=' text-2xl 4xs:text-3xl xs:text-4xl md:text-5xl lg:text-5xl  2xl:text-3xl 5xl:text-5xl text-[var(--foreground)] font-bold'></span></h3>
                </div>
                <div className='w-full mobile:max-w-[450px] sm:max-w-[700px] md:max-w-[650px] lg:max-w-full 7xl:max-w-[34vw]'>
                    <p className='text-sm 4xs:text-base mobile:text-lg md:text-xl 2xl:text-base 5xl:text-lg 4xs:leading-[20px] mobile:leading-[24px] 2xl:leading-[20px] 5xl:leading-[24px] font-Rationale'>
                        I build digital experiences that don’t just look good — they feel good to use. Clean design, smooth interactions, and modern technology come together in every project I create.
                        On this website, you'll find a <Link href="/showcase" className='text-[var(--foreground)] font-bold'>Showcase</Link> section to see my previous project, which demonstrate my skills and enthusiasm. I'm always excited to explore new ideas and collaborations.
                        Join me on this journey and let's see what we can achieve together!
                    </p>
                </div>

                <div className=" max-w-max md:h-max lg:h-[44px] flex items-center gap-x-4 lg:gap-x-10 2xl:gap-x-7 5xl:gap-x-10 " >
                    {Socialicons.map((Socialicon , i) => (
                    <a href={Socialicon.Sociallink} target="_blank" className='group w-[35px] h-[35px] 4xs:w-[40px] 4xs:h-[40px] md:w-[50px] md:h-[50px] lg:w-12 lg:h-12 2xl:w-8 2xl:h-8 5xl:w-12 5xl:h-12 flex justify-center items-center border-2 
                    border-[var(--foreground)] rounded-full hover:bg-[var(--foreground)] hover:-translate-y-[10px] duration-300 ease-in-out '  key={i}>
                        <i className={`${Socialicon.iconPath} text-sm 4xs:text-base md:text-xl lg:text-lg 2xl:text-base 5xl:text-xl text-[var(--foreground)] group-hover:text-[var(--background)] rounded-full `}></i>
                    </a>
                    ))}
                </div>
                
                <div  className="btn-group max-w-[250px] 4xs:max-w-[300px] md:max-w-[410px] 2xl:max-w-[300px] 7xl:max-w-[410px] h-max flex flex-row justify-between 2xl:justify-start 2xl:gap-x-8 7xl:gap-x-0 7xl:justify-between">
                    {btnItems.map((btnItem , i) => (
                    <Link key={i} href={btnItem.href} className={`btn text-sm 4xs:text-base md:text-lg lg:text-lg h-[40px] 4xs:h-[45px] md:h-[50px] lg:h-[50px] 2xl:h-[42px] 7xl:h-[50px] px-8 4xs:px-10 md:px-15 2xl:px-8 7xl:px-15 rounded-xl flex justify-center items-center ${btnItem.btnStyle} hover:scale-110 duration-200 ease-in`}>{btnItem.btnName}</Link>
                    ))}
                </div>
            </div>
            
            <div  className="w-[300px] h-[300px] 4xs:w-[350px] 4xs:h-[350px] xs:w-[390px] xs:h-[390px] mobile:w-[450px] mobile:h-[450px] md:w-[660px] md:h-[660px] lg:w-[800px] lg:h-[800px] 2xl:w-[500px] 2xl:h-[500px] 4xl:w-[50%] 4xl:h-full 5xl:w-[40vw] 5xl:h-full flex justify-center items-center" >
                <div  className=" w-full h-full 4xl:h-[100%] 4xl:w-[90%] 5xl:w-[44vw] bg-[var(--foreground)] rounded-full flex justify-center items-center">
                    <img src="/assets/img/arham3-removebg-preview.png" alt='Profile img' className='w-full h-full md:w-[98%] md:h-[98%] object-cover object-top rounded-full' />
                </div>
            </div>
        </div>
            
    </section >
    </>
  )
}

export default Hero
