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
    <section className="home w-full h-max lg:h-dvh bg-[var(--background)] flex justify-center items-center lg:items-end px-4 pt-4 pb-14 xs:py-14 mobile:px-10 lg:py-25 lg:px-25 overflow-hidden" id="home">
        <div className=' w-full h-max lg:h-[92%] flex flex-col-reverse lg:flex-row justify-end lg:justify-between items-center gap-y-10 xs:gap-y-15 '>
            <div  className="home-content w-full h-max lg:w-[40vw] flex flex-col gap-y-8 lg:mt-25 text-[var(--text-color)]">
                <div>
                    <h1 className='text-4xl 4xs:text-5xl xs:text-6xl mobile:text-7xl lg:text-8xl font-bold'>Hi, It's <span>Arham</span></h1>
                    <h3  className="text-animation text-2xl 4xs:text-3xl xs:text-4xl lg:text-5xl flex flex-col lg:flex-row lg:gap-x-2">And I'm a <span className='typinSpan text-[var(--foreground)] font-bold'>Software Engineer</span></h3>
                </div>
                <div className='w-full mobile:max-w-[450px] lg:max-w-[34vw]'>
                    <p className='text-sm 4xs:text-base mobile:text-lg mobile:leading-[24px]'>My journey began with Aptech Institute, where I developed my skills in HTML5, CSS3, JavaScript, Bootstrap.
                        On this website, you'll find a <a href="#Showcase" className='text-[var(--foreground)] font-bold'>Showcase</a> section to see my previous project, which demonstrate my skills and enthusiasm. I'm always excited to explore new ideas and collaborations.
                        Join me on this journey and let's see what we can achieve together!
                    </p>
                </div>

                <div className=" max-w-max h-[44px] flex items-center gap-x-4 lg:gap-x-10 " >
                    {Socialicons.map((Socialicon , i) => (
                    <a href={Socialicon.Sociallink} target="_blank" className='group w-[35px] h-[35px] 4xs:w-[40px] 4xs:h-[40px] lg:w-12 lg:h-12 flex justify-center items-center border-2 border-[var(--foreground)] rounded-full hover:bg-[var(--foreground)] hover:-translate-y-[10px] duration-300 ease-in-out '  key={i}>
                        <i className={`${Socialicon.iconPath} text-sm 4xs:text-base lg:text-lg text-[var(--foreground)] group-hover:text-[var(--background)] rounded-full `}></i>
                    </a>
                    ))}
                </div>
                
                <div  className="btn-group w-full h-[60px] flex ">
                    <a href="./assets/" className="btn text-sm 4xs:text-base lg:text-lg w-[140px] h-[40px] 4xs:h-[45px] mobile:w-[170px] lg:w-[200px] lg:h-[50px] bg-[var(--foreground)]  rounded-xl flex justify-center items-center hover:scale-110 hover:bg-[var(--text-color)] hover:text-[var(--foreground)] hover:shadow-[0_0_30px_var(--foreground)] duration-200 ease-in">Download CV</a>
                </div>
            </div>
            
            <div  className="w-[300px] h-[300px] 4xs:w-[350px] 4xs:h-[350px] xs:w-[390px] xs:h-[390px] mobile:w-[450px] mobile:h-[450px] lg:w-[40vw] lg:h-full flex justify-center items-center" >
                <div  className=" lg:w-[44vw] w-full h-full lg:h-[74vh] bg-[var(--foreground)] rounded-full flex justify-center items-center">
                    <img src="/assets/img/arham3-removebg-preview.png" alt='Profile img' className='w-full h-full lg:w-[98%] lg:h-[98%] object-cover object-top rounded-full' />
                </div>
            </div>
        </div>
            
    </section >
    </>
  )
}

export default Hero
