import React from 'react'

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

const Hero = () => {
  return (
    <>
    <section className="home w-full h-dvh bg-[var(--background)] flex items-end  py-25 px-25 overflow-hidden" id="home">
        <div className=' w-full h-[92%] flex justify-between items-center  '>
            <div  className="home-content w-[40vw] h-[50vh] flex flex-col gap-y-8 py-20 text-[var(--text-color)]">
                <div>
                    <h1 className='text-8xl font-bold '>Hi, It's <span>Arham</span></h1>
                    <h3  className="text-animation text-5xl">And I'm a <span className='typinSpan text-[var(--foreground)] font-bold'>Software Engineer</span></h3>
                </div>
                <div className='max-w-[34vw]'>
                    <p className='text-lg'>My journey began with Aptech Institute, where I developed my skills in HTML5,CSS3,JavaScript,Bootstrap.
                        On this website, you'll find a <a href="#Showcase" className='text-[var(--foreground)] font-bold'>Showcase</a> section to see my previous project, which demonstrate my skills and enthusiasm. I'm always excited to explore new ideas and collaborations.
                        Join me on this journey and let's see what we can achieve together!
                    </p>
                </div>

                <div className=" max-w-max h-[44px] flex items-center gap-x-10 " >
                    {Socialicons.map((Socialicon , i) => (
                    <a href={Socialicon.Sociallink} className='group w-12 h-12 flex justify-center items-center border-2 border-[var(--foreground)] rounded-full hover:bg-[var(--foreground)] hover:-translate-y-[10px] duration-300 ease-in-out '  key={i}>
                        {/* <img src={Socialicon.imagePath} alt="" className='object-cover w-10 h-10 p-1.5 hover:filler-foreground rounded-full'/> */}
                        <i className={`${Socialicon.iconPath} text-lg text-[var(--foreground)] group-hover:text-[var(--background)] rounded-full `}></i>
                    </a>
                    ))}
                </div>
                
                <div  className="btn-group w-full h-[60px] flex ">
                    <a href="./asessts/Arham's resume.pdf" className="btn text-lg bg-[var(--foreground)] rounded-[24px] w-[200px] h-[50px] flex justify-center items-center">Download CV</a>
                </div>
            </div>
            
            <div  className=" w-[40vw] h-full flex justify-center items-center" >
                <div  className=" w-[44vw] h-[74vh] bg-[var(--foreground)] rounded-full flex justify-center items-center">
                    <img src="/assets/img/arham3-removebg-preview.png" alt='Profile img' className=' w-[98%] h-[98%] object-cover object-top rounded-full' />
                </div>
            </div>
        </div>
            
    </section >
    </>
  )
}

export default Hero
