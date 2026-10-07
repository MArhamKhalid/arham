"use client";
import { useState, useRef, useEffect } from 'react';
import DotsBackground from './background animations/Background';
import Link from "next/link";
import gsap from 'gsap';
import ContactSocialLinks from './utils/ContactSocialLinks';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
    <section className="relative home w-full h-max 2xl:h-dvh bg-[var(--background)] flex justify-center items-center lg:items-end px-4 pt-30 pb-15 3xs:pt-35 sm:pt-40 mobile:px-10 md:px-14 md:pb-20 lg:pt-50 lg:pb-25 lg:px-10 xl:px-20 2xl:pt-30 2xl:pb-20 2xl:px-10 3xl:pt-48 3xl:px-14 3xl:pb-22 4xl:pt-50 4xl:px-18 4xl:pb-24 5xl:pt-52 5xl:px-25 5xl:pb-25 6xl:pt-54 6xl:px-28 6xl:pb-27 7xl:pt-56 7xl:px-30 7xl:pb-29 8xl:pt-45 8xl:px-32 8xl:pb-32 overflow-hidden" id="hero">
        <DotsBackground/>
    <div className='w-full h-max 2xl:h-[85%] 3xl:h-[85%] 4xl:h-[82%] 5xl:h-[85%] 6xl:h-[85%] 7xl:h-[85%] 8xl:h-[85%] flex flex-col-reverse 2xl:flex-row justify-end 2xl:justify-between items-center 5xl:items-center gap-y-10 xs:gap-y-15 relative'>
        <div className="home-content w-full h-max 2xl:w-[42vw] 5xl:w-[40vw] flex flex-col gap-y-8 2xl:gap-y-2 3xl:gap-y-6 4xl:gap-y-7 5xl:gap-y-8 8xl:xl:gap-y-6 text-[var(--text-color)] 2xl:mt-10 ">
            <div>
                <h1 className='text-4xl 4xs:text-6xl xs:text-7xl mobile:text-7xl md:text-8xl lg:text-8xl 2xl:text-[70px] 3xl:text-[88px] 4xl:text-[96px] 5xl:text-[104px] 6xl:text-[112px] 8xl:text-9xl 11xl:text-[136px] font-bold font-BebasNeue tracking-wide'>Hi, It's <span className='text-[var(--foreground)]'>Arham</span></h1>
                <h3 className="text-animation text-2xl 4xs:text-3xl xs:text-4xl md:text-5xl lg:text-6xl 2xl:text-3xl 3xl:text-[34px] 4xl:text-4xl 5xl:text-[40px] 6xl:text-[44px] flex flex-col md:flex-row md:mt-4 2xl:mt-0 md:items-center md:gap-x-2 font-BebasNeue tracking-wider">And I'm a 
                    <span className='text-2xl 4xs:text-3xl xs:text-4xl md:text-5xl lg:text-5xl 2xl:text-3xl 3xl:text-[34px] 4xl:text-4xl 5xl:text-[40px] 6xl:text-[44px] text-[var(--foreground)] font-bold'></span></h3>
            </div>
            <div className='w-full mobile:max-w-[450px] sm:max-w-[700px] md:max-w-[650px] lg:max-w-full 5xl:max-w-[38vw] 6xl:max-w-[36vw] 7xl:max-w-[34vw] 8xl:max-w-[32vw]'>
                <p className='text-sm 4xs:text-base mobile:text-lg md:text-xl 2xl:text-sm 8xl:text-lg 4xs:leading-[20px] mobile:leading-[24px] 2xl:leading-[20px] 5xl:leading-[24px] font-Rationale'>
                    I build digital experiences that don't just look good — they feel good to use. Clean design, smooth interactions, and modern technology come together in every project I create.
                    On this website, you'll find a <Link href="/showcase" className='text-[var(--foreground)] font-bold'>Showcase</Link> section to see my previous project, which demonstrate my skills and enthusiasm. I'm always excited to explore new ideas and collaborations.
                    Join me on this journey and let's see what we can achieve together!
                </p>
            </div>

            {/* <div className="max-w-max md:h-max lg:h-[44px] flex items-center gap-x-4 lg:gap-x-10 2xl:gap-x-7 3xl:gap-x-8 4xl:gap-x-9 5xl:gap-x-10 7xl:gap-x-12 8xl:gap-x-8">
                {Socialicons.map((Socialicon, i) => (
                <a href={Socialicon.Sociallink} target="_blank" className='group w-[35px] h-[35px] 4xs:w-[40px] 4xs:h-[40px] md:w-[50px] md:h-[50px] lg:w-12 lg:h-12 2xl:w-8 2xl:h-8 3xl:w-9 3xl:h-9 4xl:w-10 4xl:h-10 5xl:w-12 5xl:h-12 7xl:w-14 7xl:h-14 8xl:w-[40px] 8xl:h-[40px] flex justify-center items-center border-2 border-[var(--foreground)] rounded-full hover:bg-[var(--foreground)] hover:-translate-y-[10px] duration-300 ease-in-out' key={i}>
                    <i className={`${Socialicon.iconPath} text-sm 4xs:text-base md:text-xl lg:text-lg 2xl:text-base 4xl:text-lg 5xl:text-xl 7xl:text-2xl 8xl:text-xl text-[var(--foreground)] group-hover:text-[var(--background)] rounded-full`}></i>
                </a>
                ))}
            </div> */}
            <ContactSocialLinks style='mt-0' AnchorStyle=' px-3 2xs:px-5 py-3' IconStyle='' NameText='hidden'/>

            <div className="btn-group max-w-[250px] 4xs:max-w-[300px] md:max-w-[410px] 2xl:max-w-[300px] 3xl:max-w-[330px] 4xl:max-w-[360px] 5xl:max-w-[390px] 6xl:max-w-[400px] 7xl:max-w-[410px] 8xl:max-w-[450px] h-max flex flex-row justify-between 2xl:justify-start 2xl:gap-x-8 3xl:gap-x-7 4xl:gap-x-6 5xl:gap-x-4 6xl:gap-x-2 7xl:gap-x-0 7xl:justify-between">
                {btnItems.map((btnItem, i) => (
                <Link key={i} href={btnItem.href} className={`btn text-sm 4xs:text-base md:text-lg lg:text-lg 2xl:text-base 8xl:text-lg h-[40px] 4xs:h-[45px] md:h-[50px] lg:h-[50px] 2xl:h-[35px] 3xl:h-[44px] 4xl:h-[46px] 5xl:h-[48px] 6xl:h-[49px] 7xl:h-[50px] 8xl:h-[54px] px-8 4xs:px-10 md:px-15 2xl:px-6 3xl:px-9 4xl:px-10 5xl:px-11 6xl:px-12 7xl:px-15 8xl:px-16 rounded-xl flex justify-center items-center ${btnItem.btnStyle} hover:scale-110 duration-200 ease-in`}>{btnItem.btnName}</Link>
                ))}
            </div>
        </div>

        <div className="w-[300px] h-[300px] 4xs:w-[350px] 4xs:h-[350px] xs:w-[390px] xs:h-[390px] mobile:w-[450px] mobile:h-[450px] md:w-[660px] md:h-[660px] lg:w-[800px] lg:h-[800px] 2xl:w-[480px] 2xl:h-[480px] 3xl:w-[460px] 3xl:h-[460px] 4xl:w-[500px] 4xl:h-[500px] 5xl:w-[540px] 5xl:h-[540px] 6xl:w-[570px] 6xl:h-[570px] 7xl:w-[600px] 7xl:h-[600px] 8xl:w-[680px] 8xl:h-[680px] flex justify-center items-center aspect-square shrink-0">
            <div className="w-full h-full bg-[var(--foreground)] rounded-full flex justify-center items-center aspect-square overflow-hidden">
                <img src="/assets/img/arham3-removebg-preview.png" alt='Profile img' className='w-full h-full md:w-[98%] md:h-[98%] object-cover object-top rounded-full' />
            </div>
        </div>
    </div>
</section>
    {/* <section className="home w-full h-max 2xl:h-dvh bg-[var(--background)] flex justify-center items-center lg:items-end px-4 pt-4 pb-14 xs:py-14 mobile:px-10 md:px-14 md:pb-20 lg:pt-50 lg:pb-25 lg:px-10 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 overflow-hidden" id="home">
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
            
    </section > */}
    </>
  )
}

export default Hero
