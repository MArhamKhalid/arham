import React from 'react'
import Proimg from '../img/arham3.png'

const Hero = () => {
  return (
    <>
    <section className="home w-full h-dvh bg-background flex justify-between items-center px-20 pt-30 pb-25 overflow-hidden" id="home">
        <div className=' w-[40vw] h-full flex items-center'>
            <div  className="home-content w-[40vw] h-[44vh] flex flex-col justify-between gap-y-4 ">
                <div>
                    <h1 className='text-8xl font-bold text-color'>Hi, It's <span>Arham</span></h1>
                    <h3  className="text-animation text-5xl">And I'm a <span></span></h3>
                </div>
                <div>
                    <p className='text-lg'>My journey began with Aptech Institute, where I developed my skills in HTML5,CSS3,JavaScript,Bootstrap.
                        On this website, you'll find a <b><a href="#Showcase">Showcase</a></b>(coming soon) section to see my previous project, which demonstrate my skills and enthusiasm. I'm always excited to explore new ideas and collaborations.
                        Join me on this journey and let's see what we can achieve together!
                    </p>
                </div>

                <div  className="social-icons max-w-max h-[44px] flex justify-evenly items-center gap-x-10">
                    <a href="https://www.linkedin.com/in/arhamkhalid2003/" className='cursor-pointer w-max h-full flex justify-center items-center border-2 rounded-full '><img src="assets/icons/linkedin.svg" alt="" className='object-cover w-10 h-10 p-1.5 stroke-white'/></a>
                    <a href="/" className='cursor-pointer w-max h-full flex justify-center items-center border-2 rounded-full '><img src="assets/icons/instagram.svg" alt=""  className='object-cover w-10 h-10 p-1.5'/></a>
                    <a href="https://www.facebook.com/" className='cursor-pointer w-max h-full flex justify-center items-center border-2 rounded-full '><img src="assets/icons/facebook.svg" alt=""  className='object-cover w-10 h-10 p-1.5'/></a>
                    <a href="https://github.com/arhamk12" className='cursor-pointer w-max h-full flex justify-center items-center border-2 rounded-full '><img src="assets/icons/github.svg" alt=""  className='object-cover w-10 h-10 p-1.5'/></a>
                </div>

                <div  className="btn-group w-full h-[60px] flex ">
                    <a href="./asessts/Arham's resume.pdf" className="btn text-lg bg-foreground rounded-[24px] w-[200px] h-[50px] text-white flex justify-center items-center">Download CV</a>
                </div>
            </div>

        </div>
        {/* <!-- From Uiverse.io by bhaveshxrawat -->  */}
        <div  className=" w-[50%] h-full flex justify-center items-center " >
            <div  className=" w-[34vw] h-[64vh] bg-foreground rounded-full flex justify-center items-center">
                <img src="/assets/img/arham3.png" alt='Profile img' className=' w-[98%] h-[98%] object-cover object-top rounded-full' />
            </div>
        </div>
            {/* <!-- <div  className="home-img">
                <img src="./asessts/img/arham3.png"  className="img2">
            </div> --> */}
            
    </section >
    </>
  )
}

export default Hero
