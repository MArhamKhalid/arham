"use client";
import { useState, useEffect } from 'react';
import DotsBackground from './background animations/Background';
import Link from "next/link";
import ContactSocialLinks from './utils/ContactSocialLinks';

const btnItems = [
    {
        btnName: "Skills",
        href: "/skill",
        btnStyle: "bg-[var(--foreground)] text-[var(--second-bg)] tracking-wide font-bold hover:shadow-[0_0_30px_var(--second-bg)] "
    },
    {
        btnName: "Experience",
        href: "/experience",
        btnStyle: "tracking-wide font-bold text-[var(--foreground)] hover:bg-[var(--second-bg)]/40 hover:shadow-[0_0_30px_var(--foreground)] border"
    },
]

const DEFAULT_IMAGE = "/assets/img/arham3-removebg-preview.png";

const Hero = () => {
  const [profileImage, setProfileImage] = useState(DEFAULT_IMAGE);

  useEffect(() => {
    const fetchProfileImage = async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        const data = await res.json();
        if (data.profileImage) {
          setProfileImage(data.profileImage);
        }
      } catch {
        /* fallback to default image */
      }
    };
    fetchProfileImage();
  }, []);

  return (
    <>
    <section className="relative home w-full h-max 2xl:h-dvh bg-[var(--background)] flex justify-center items-center lg:items-end px-4 pt-30 pb-15 2xs:pt-35 sm:pt-40 mobile:px-10 md:pt-45 md:px-14 md:pb-20 lg:pt-50 lg:pb-25 lg:px-10 xl:px-20 2xl:pt-20 2xl:pb-20 2xl:px-20 3xl:pt-36 3xl:px-14 3xl:pb-22 4xl:pt-50 4xl:px-18 4xl:pb-24 5xl:pt-52 5xl:px-25 5xl:pb-25 6xl:pt-35 6xl:px-28 6xl:pb-25 7xl:pt-56 7xl:px-30 7xl:pb-29 8xl:pt-55 8xl:px-32 8xl:pb-32 overflow-hidden" id="hero">
        <DotsBackground/>
    <div className='w-full h-max 2xl:h-[85%] 3xl:h-[85%] 4xl:h-[82%] 5xl:h-[85%] 6xl:h-[85%] 7xl:h-[85%] flex flex-col-reverse 2xl:flex-row justify-end 2xl:justify-between items-center 5xl:items-center gap-y-10 xs:gap-y-15 8xl:h-full 8xl:w-full relative '>
        <div className="home-content w-full h-max 2xl:w-[42vw] 5xl:w-[40vw] flex flex-col gap-y-4 2xl:gap-y-2 3xl:gap-y-6 8xl:gap-y-6 text-[var(--text-color)] 2xl:mt-10 ">
            <div>
                {/* Main Heading Font Sizing Adjusted */}
                <h1 className='text-3xl 4xs:text-4xl 3xs:text-4xl 2xs:text-[42px] xs:text-[46px] mobile:text-5xl sm:text-6xl md:text-7xl lg:text-7xl 2xl:text-[56px] 3xl:text-[64px] 4xl:text-[72px] 5xl:text-[76px] 6xl:text-[78px] 7xl:text-[96px]  font-bold font-NeveraRegular'>
                  Hi, It's <span className='text-[var(--foreground)]'>Arham</span>
                </h1>

                {/* Subheading Font Sizing Adjusted */}
                <h3 className="text-animation text-lg 4xs:text-xl 2xs:text-2xl mobile:text-3xl md:text-4xl lg:text-4xl 2xl:text-2xl 3xl:text-[26px] 4xl:text-[28px] 5xl:text-[30px] 8xl:text-[36px]  flex flex-col md:flex-row md:mt-4 2xl:mt-0 md:items-center md:gap-x-2 font-NeveraRegular">
                  And I'm a 
                  <span className='text-lg 4xs:text-xl 2xs:text-2xl mobile:text-3xl md:text-4xl lg:text-4xl 2xl:text-2xl 3xl:text-[26px] 4xl:text-[28px] 5xl:text-[30px] 8xl:text-[36px] text-[var(--foreground)] font-bold'></span>
                </h3>
            </div>

            {/* Paragraph Font Sizing & Line Heights Adjusted */}
            <div className='w-full mobile:max-w-[450px] sm:max-w-[700px] md:max-w-[650px] lg:max-w-full 5xl:max-w-[38vw] 6xl:max-w-[36vw] 7xl:max-w-[34vw] 8xl:max-w-[32vw]'>
                <p className='text-xs 4xs:text-sm mobile:text-base md:text-lg 2xl:text-sm 4xl:text-base 7xl:text-lg leading-[18px] 4xs:leading-[20px] mobile:leading-[22px] md:leading-[26px] 2xl:leading-[20px] 4xl:leading-[24px] 7xl:leading-[28px] font-Rationale'>
                    I build digital experiences that don't just look good — they feel good to use. Clean design, smooth interactions, and modern technology come together in every project I create.
                    On this website, you'll find a <Link href="/showcase" className='text-[var(--foreground)] font-bold'>Showcase</Link> section to see my previous project, which demonstrate my skills and enthusiasm. I'm always excited to explore new ideas and collaborations.
                    Join me on this journey and let's see what we can achieve together!
                </p>
            </div>

            <ContactSocialLinks style='mt-0' AnchorStyle=' px-3 2xs:px-5 py-3' IconStyle='' NameText='hidden'/>

            {/* Button Text Font Sizing Adjusted */}
            <div className="btn-group max-w-[250px] 4xs:max-w-[300px] md:max-w-[410px] 2xl:max-w-[300px] 3xl:max-w-[330px] 4xl:max-w-[360px] 5xl:max-w-[390px] 6xl:max-w-[400px] 7xl:max-w-[410px] 8xl:max-w-[450px] h-max flex flex-row justify-between 2xl:justify-start gap-x-4 2xl:gap-x-8 3xl:gap-x-7 4xl:gap-x-6 7xl:justify-between">
                {btnItems.map((btnItem, i) => (
                <Link key={i} href={btnItem.href} className={`btn text-xs 4xs:text-sm md:text-base 2xl:text-sm 5xl:text-base 8xl:text-lg h-[40px] 4xs:h-[45px] md:h-[50px] lg:h-[50px] 2xl:h-[40px] 3xl:h-[44px] 4xl:h-[46px] 5xl:h-[48px] 6xl:h-[49px] 7xl:h-[50px] 8xl:h-[54px] px-8 4xs:px-10 md:px-15 2xl:px-6 3xl:px-9 4xl:px-10 5xl:px-11 6xl:px-12 7xl:px-15 8xl:px-16 rounded-xl flex justify-center items-center ${btnItem.btnStyle} hover:scale-110 duration-200 ease-in`}>{btnItem.btnName}</Link>
                ))}
            </div>
        </div>

        {/* Image Container Structure Kept Completely Intact */}
        <div className="w-[300px] h-[300px] 4xs:w-[350px] 4xs:h-[350px] xs:w-[390px] xs:h-[390px] mobile:w-[450px] mobile:h-[450px] md:w-[660px] md:h-[660px] lg:w-[800px] lg:h-[800px] 2xl:w-[480px] 2xl:h-[480px] 3xl:w-[460px] 3xl:h-[460px] 4xl:w-[500px] 4xl:h-[500px] 5xl:w-[540px] 5xl:h-[540px] 6xl:w-[570px] 6xl:h-[570px] 7xl:w-[600px] 7xl:h-[600px] 8xl:w-[680px] 8xl:h-[680px] flex justify-center items-center aspect-square shrink-0">
            <div className="w-full h-full bg-[var(--foreground)] rounded-full flex justify-center items-center aspect-square overflow-hidden">
                <img src={profileImage} alt='Profile img' className='w-full h-full md:w-[98%] md:h-[98%] object-cover object-top rounded-full' />
            </div>
        </div>
    </div>
</section>
    </>
  )
}

export default Hero