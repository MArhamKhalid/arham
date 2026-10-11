"use client";
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from "next/link";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DotsBackground from './background animations/Background';
import ContactSocialLinks from './utils/ContactSocialLinks';
import { usePageReady } from './PageReadyContext';
import { useGsapSection, show } from './utils/animations';
import { getSettings } from './utils/settingsClient';

const btnItems = [
    {
        btnName: "Skills",
        href: "/skill",
        btnStyle: "bg-[var(--foreground)] text-[var(--second-bg)] tracking-wide font-bold hover:shadow-[0_0_30px_var(--foreground)] "
    },
    {
        btnName: "Experience",
        href: "/experience",
        btnStyle: "tracking-wide font-bold text-[var(--foreground)] border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--second-bg)] hover:shadow-[0_0_30px_var(--foreground)] border"
    },
]

const DEFAULT_IMAGE = "/assets/img/arham3-removebg-preview.png";

type HeroProps = {
  // string = custom image, null = default image, undefined = client se fetch karo
  initialProfileImage?: string | null;
};

const Hero = ({ initialProfileImage }: HeroProps) => {
  const hasInitial = initialProfileImage !== undefined;
  const [profileImage, setProfileImage] = useState(initialProfileImage || DEFAULT_IMAGE);
  const [loading, setLoading] = useState(!hasInitial);
  const sectionRef = useRef<HTMLElement>(null);

  // Preloader tab tak rukega jab tak profile image pata na chal jaye
  usePageReady(loading);

  useEffect(() => {
    if (hasInitial) return;
    let cancelled = false;

    getSettings()
      .then((data) => {
        if (!cancelled && data?.profileImage) setProfileImage(data.profileImage);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [hasInitial]);

  useGsapSection(sectionRef, ({ root, q, hide, onReady, desktop }) => {
    const items = hide(q(".hero-item"), { y: 40 });
    const imageWrap = hide(q(".hero-image"), { scale: 0.85 });
    const img = q(".hero-img");
    const circle = q(".hero-circle")[0];
    const parallax = q(".hero-parallax")[0];

    gsap.set(img, { scale: 1.25 });

    onReady(() => {
      show(items, { duration: 0.9, stagger: 0.1 });
      show(imageWrap, { duration: 1.2, delay: 0.15 });
      gsap.to(img, { scale: 1, duration: 1.8, delay: 0.15, ease: "power2.out" });

      // Halka float, jab hero screen se bahar ho to ruk jaye
      if (circle) {
        const float = gsap.to(circle, {
          y: -12,
          duration: 3,
          delay: 1.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => float.paused(!self.isActive),
        });
      }

      // Parallax sirf desktop par
      if (desktop && parallax) {
        gsap.to(parallax, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
        });
      }
    });
  }, []);

  return (
    <>
    <section ref={sectionRef} className="relative home w-full h-max 2xl:h-dvh bg-[var(--background)] flex justify-center items-center lg:items-end px-4 pt-30 pb-15 2xs:pt-35 sm:pt-40 mobile:px-10 md:pt-45 md:px-14 md:pb-20 lg:pt-50 lg:pb-25 lg:px-10 xl:px-20 2xl:pt-20 2xl:pb-20 2xl:px-20 3xl:pt-36 3xl:px-14 3xl:pb-22 4xl:pt-50 4xl:px-18 4xl:pb-24 5xl:pt-52 5xl:px-25 5xl:pb-25 6xl:pt-35 6xl:px-28 6xl:pb-25 7xl:pt-56 7xl:px-30 7xl:pb-29 8xl:pt-55 8xl:px-32 8xl:pb-32 overflow-hidden" id="hero">
        <DotsBackground/>
    <div className='w-full 9xl:max-w-[1600px] h-max 2xl:h-[85%] 3xl:h-[85%] 4xl:h-[82%] 5xl:h-[85%] 6xl:h-[85%] 7xl:h-[85%] flex flex-col-reverse 2xl:flex-row justify-end 2xl:justify-between items-center 5xl:items-center gap-y-10 xs:gap-y-15 8xl:h-full 8xl:w-full relative '>
        <div className="home-content w-full h-max 2xl:w-[42vw] 5xl:w-[40vw] 9xl:w-[50%] flex flex-col gap-y-4 2xl:gap-y-2 3xl:gap-y-6 8xl:gap-y-6 text-[var(--text-color)] 2xl:mt-10 ">
            <div className="hero-item">
                <h1 className='text-3xl 4xs:text-4xl 3xs:text-4xl 2xs:text-[42px] xs:text-[46px] mobile:text-5xl sm:text-6xl md:text-7xl lg:text-7xl 2xl:text-[56px] 3xl:text-[64px] 4xl:text-[72px] 5xl:text-[76px] 6xl:text-[78px] 7xl:text-[96px]  font-bold font-NeveraRegular'>
                  Hi, It's <span className='text-[var(--foreground)]'>Arham</span>
                  <span className="sr-only"> – Frontend Developer from Pakistan</span>
                </h1>

                {/* text-animation class aur khali span ko mat chhedna: typing script inhi ko dhoondhta hai */}
                <h3 className="text-animation text-lg 4xs:text-xl 2xs:text-2xl mobile:text-3xl md:text-4xl lg:text-4xl 2xl:text-2xl 3xl:text-[26px] 4xl:text-[28px] 5xl:text-[30px] 8xl:text-[36px]  flex flex-col md:flex-row md:mt-4 2xl:mt-0 md:items-center md:gap-x-2 font-NeveraRegular">
                  And I'm a 
                  <span className='text-lg 4xs:text-xl 2xs:text-2xl mobile:text-3xl md:text-4xl lg:text-4xl 2xl:text-2xl 3xl:text-[26px] 4xl:text-[28px] 5xl:text-[30px] 8xl:text-[36px] text-[var(--foreground)] font-bold'></span>
                </h3>
            </div>

            <div className='hero-item w-full mobile:max-w-[450px] sm:max-w-[700px] md:max-w-[650px] lg:max-w-full 5xl:max-w-[38vw] 6xl:max-w-[36vw] 7xl:max-w-[34vw] 8xl:max-w-[32vw]'>
                <p className='text-xs 4xs:text-sm mobile:text-base md:text-lg 2xl:text-sm 4xl:text-base 7xl:text-lg 9xl:text-xl leading-[18px] 4xs:leading-[20px] mobile:leading-[22px] md:leading-[26px] 2xl:leading-[20px] 4xl:leading-[24px] 7xl:leading-[28px] font-Rationale'>
                    I build digital experiences that don't just look good — they feel good to use. Clean design, smooth interactions, and modern technology come together in every project I create.
                    On this website, you'll find a <Link href="/showcase" className='text-[var(--foreground)] font-bold'>Showcase</Link> section to see my previous project, which demonstrate my skills and enthusiasm. I'm always excited to explore new ideas and collaborations.
                    Join me on this journey and let's see what we can achieve together!
                </p>
            </div>

            <ContactSocialLinks style='mt-0 hero-item' AnchorStyle=' px-3 2xs:px-5 py-3' NameText='' IconStyle=''/>

            <div className="hero-item btn-group max-w-[250px] 4xs:max-w-[300px] md:max-w-[410px] 2xl:max-w-[300px] 3xl:max-w-[330px] 4xl:max-w-[360px] 5xl:max-w-[390px] 6xl:max-w-[400px] 7xl:max-w-[410px] 8xl:max-w-[450px] h-max flex flex-row justify-between 2xl:justify-start gap-x-4 2xl:gap-x-8 3xl:gap-x-7 4xl:gap-x-6 7xl:justify-between">
                {btnItems.map((btnItem, i) => (
                <Link key={i} href={btnItem.href} className={`btn text-xs 4xs:text-sm md:text-base 2xl:text-sm 5xl:text-base 8xl:text-lg h-[40px] 4xs:h-[45px] md:h-[50px] lg:h-[50px] 2xl:h-[40px] 3xl:h-[44px] 4xl:h-[46px] 5xl:h-[48px] 6xl:h-[49px] 7xl:h-[50px] 8xl:h-[54px] px-8 4xs:px-10 md:px-15 2xl:px-6 3xl:px-9 4xl:px-10 5xl:px-11 6xl:px-12 7xl:px-15 8xl:px-16 rounded-xl flex justify-center items-center ${btnItem.btnStyle} hover:scale-105 duration-200 ease-in`}>{btnItem.btnName}</Link>
                ))}
            </div>
        </div>

        {/* Image container: entrance > parallax > float > photo, har layer alag element par taake animations ladein nahi */}
        <div className="hero-image w-[300px] h-[300px] 4xs:w-[350px] 4xs:h-[350px] xs:w-[390px] xs:h-[390px] mobile:w-[450px] mobile:h-[450px] md:w-[660px] md:h-[660px] lg:w-[800px] lg:h-[800px] 2xl:w-[480px] 2xl:h-[480px] 3xl:w-[460px] 3xl:h-[460px] 4xl:w-[500px] 4xl:h-[500px] 5xl:w-[540px] 5xl:h-[540px] 6xl:w-[570px] 6xl:h-[570px] 7xl:w-[600px] 7xl:h-[600px] 8xl:w-[680px] 8xl:h-[680px] 9xl:w-[50%] 9xl:h-[800px] flex justify-center items-center aspect-square shrink-0">
          <div className="hero-parallax w-full h-full">
            <div className="hero-circle w-full h-full bg-[var(--foreground)] rounded-full flex justify-center items-center aspect-square overflow-hidden">
                <div className="relative w-full h-full md:w-[98%] md:h-[98%] rounded-full overflow-hidden">
                  {/* Next 16 mein priority ka naya naam preload hai. priority abhi bhi chalta hai */}
                  <Image
                    src={profileImage}
                    alt="Arham Khalid, Frontend Developer"
                    fill
                    priority
                    sizes="(max-width: 767px) 450px, (max-width: 1023px) 660px, (max-width: 1279px) 800px, 680px"
                    className="hero-img object-cover object-top"
                  />
                </div>
            </div>
          </div>
        </div>
    </div>
</section>
    </>
  )
}

export default Hero

// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import gsap from "gsap";
// import DotsBackground from "./background animations/Background";
// import Link from "next/link";
// import ContactSocialLinks from "./utils/ContactSocialLinks";

// const btnItems = [
//   {
//     btnName: "Skills",
//     href: "/skill",
//     btnStyle:
//       "bg-[var(--foreground)] text-[var(--second-bg)] tracking-wide font-bold hover:shadow-[0_0_30px_var(--foreground)] border border-[var(--foreground)]",
//   },
//   {
//     btnName: "Experience",
//     href: "/experience",
//     btnStyle:
//       "tracking-wide font-bold text-[var(--foreground)] hover:bg-[var(--foreground)]/10 hover:shadow-[0_0_30px_var(--foreground)]/30 border border-[var(--foreground)]/30",
//   },
// ];

// const DEFAULT_IMAGE = "/assets/img/arham3-removebg-preview.png";
// const ROLES = ["Full-Stack Developer", "Creative UI/UX Designer", "Generative AI Specialist", "Problem Solver"];

// const Hero = () => {
//   const [profileImage, setProfileImage] = useState(DEFAULT_IMAGE);
//   const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
//   const [displayedText, setDisplayedText] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);

//   const heroRef = useRef<HTMLElement>(null);
//   const imageContainerRef = useRef<HTMLDivElement>(null);

//   // Fetch Settings Image
//   useEffect(() => {
//     const fetchProfileImage = async () => {
//       try {
//         const res = await fetch("/api/settings", { cache: "no-store" });
//         const data = await res.json();
//         if (data.profileImage) {
//           setProfileImage(data.profileImage);
//         }
//       } catch {
//         /* fallback to default image */
//       }
//     };
//     fetchProfileImage();
//   }, []);

//   // Typing Effect Loop Logic
//   useEffect(() => {
//     const currentRole = ROLES[currentRoleIndex];
//     let typingSpeed = isDeleting ? 50 : 100;

//     if (!isDeleting && displayedText === currentRole) {
//       typingSpeed = 2000; // Pause at full word
//     } else if (isDeleting && displayedText === "") {
//       setIsDeleting(false);
//       setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
//       typingSpeed = 500;
//     }

//     const timer = setTimeout(() => {
//       if (!isDeleting) {
//         setDisplayedText(currentRole.substring(0, displayedText.length + 1));
//         if (displayedText === currentRole) setIsDeleting(true);
//       } else {
//         setDisplayedText(currentRole.substring(0, displayedText.length - 1));
//       }
//     }, typingSpeed);

//     return () => clearTimeout(timer);
//   }, [displayedText, isDeleting, currentRoleIndex]);

//   // GSAP Entrance Animations
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Staggered reveal for left textual content
//       gsap.fromTo(
//         ".hero-anim-item",
//         { y: 50, opacity: 0 },
//         {
//           y: 0,
//           opacity: 1,
//           duration: 0.9,
//           stagger: 0.15,
//           ease: "power3.out",
//         }
//       );

//       // Image Container Scale Entrance
//       if (imageContainerRef.current) {
//         gsap.fromTo(
//           imageContainerRef.current,
//           { scale: 0.75, opacity: 0 },
//           {
//             scale: 1,
//             opacity: 1,
//             duration: 1.1,
//             ease: "back.out(1.4)",
//             delay: 0.2,
//           }
//         );
//       }
//     }, heroRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={heroRef}
//       className="relative home w-full h-max 2xl:min-h-dvh bg-[var(--background)] flex justify-center items-center px-4 pt-28 pb-16 2xs:pt-32 sm:pt-36 mobile:px-10 md:pt-40 md:px-14 md:pb-20 lg:pt-44 lg:px-16 xl:px-20 2xl:pt-24 2xl:pb-20 2xl:px-20 3xl:px-24 overflow-hidden"
//       id="hero"
//     >
//       <DotsBackground />

//       {/* Main Container */}
//       <div className="w-full max-w-[1550px] h-max flex flex-col-reverse 2xl:flex-row justify-between items-center gap-y-12 2xl:gap-y-0 gap-x-8 relative z-10">
        
//         {/* Left Content Wrapper */}
//         <div className="home-content w-full 2xl:w-[50vw] flex flex-col gap-y-5 2xl:gap-y-6 text-[var(--text-color)] text-left">
          
//           {/* Status Badge */}
//           <div className="hero-anim-item flex items-center gap-x-2.5 px-4 py-1.5 rounded-full border border-[var(--foreground)]/25 bg-[var(--second-bg)]/80 backdrop-blur-md w-max shadow-sm">
//             <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
//             <span className="text-xs font-bold font-Rationale uppercase tracking-widest text-[var(--foreground)]">
//               Available for New Opportunities
//             </span>
//           </div>

//           {/* Headings */}
//           <div className="flex flex-col gap-y-2">
//             <h1 className="hero-anim-item text-4xl 4xs:text-5xl 2xs:text-[50px] xs:text-[56px] mobile:text-6xl sm:text-7xl md:text-8xl 2xl:text-[68px] 3xl:text-[76px] 4xl:text-[84px] font-bold font-NeveraRegular uppercase tracking-wide leading-[0.95] text-[var(--text-color)]">
//               Hi, It's <span className="text-[var(--foreground)]">Arham</span>
//             </h1>

//             <h3 className="hero-anim-item text-xl 4xs:text-2xl mobile:text-3xl md:text-4xl 2xl:text-3xl 4xl:text-[36px] font-NeveraRegular flex flex-wrap items-center gap-x-2 text-[var(--text-color)] min-h-[44px]">
//               <span>And I'm a</span>
//               <span className="text-[var(--foreground)] font-bold underline decoration-[var(--foreground)]/30 underline-offset-8">
//                 {displayedText}
//               </span>
//               <span className="w-0.5 h-7 bg-[var(--foreground)] animate-ping inline-block -ml-1" />
//             </h3>
//           </div>

//           {/* Paragraph */}
//           <div className="hero-anim-item w-full max-w-2xl">
//             <p className="text-xs 4xs:text-sm mobile:text-base md:text-lg 2xl:text-base 4xl:text-lg text-[var(--text-color)]/85 leading-relaxed font-Rationale">
//               I build digital experiences that don't just look good — they feel good to use. Clean design, smooth interactions, and modern technology come together in every project I create.
//               On this website, you'll find a{" "}
//               <Link
//                 href="/showcase"
//                 className="text-[var(--foreground)] font-bold hover:underline transition-all"
//               >
//                 Showcase
//               </Link>{" "}
//               section to see my previous projects, which demonstrate my skills and enthusiasm.
//             </p>
//           </div>

//           {/* Social Links Component */}
//           <div className="hero-anim-item pt-1">
//             <ContactSocialLinks
//               style="mt-0"
//               AnchorStyle="px-3.5 py-3 rounded-2xl hover:bg-[var(--foreground)]/10 transition-colors"
//               IconStyle="text-xl"
//               NameText="hidden"
//             />
//           </div>

//           {/* CTA Buttons Group */}
//           <div className="hero-anim-item flex flex-wrap items-center gap-4 pt-2">
//             {btnItems.map((btnItem, i) => (
//               <Link
//                 key={i}
//                 href={btnItem.href}
//                 className={`btn text-xs 4xs:text-sm md:text-base 2xl:text-sm 4xl:text-base h-[46px] md:h-[52px] px-8 md:px-12 rounded-2xl flex justify-center items-center ${btnItem.btnStyle} hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer`}
//               >
//                 {btnItem.btnName}
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Right Image Display Container */}
//         <div
//           ref={imageContainerRef}
//           className="w-[280px] h-[280px] 4xs:w-[330px] 4xs:h-[330px] xs:w-[370px] xs:h-[370px] mobile:w-[420px] mobile:h-[420px] md:w-[540px] md:h-[540px] lg:w-[600px] lg:h-[600px] 2xl:w-[480px] 2xl:h-[480px] 3xl:w-[540px] 3xl:h-[540px] 4xl:w-[600px] 4xl:h-[600px] flex justify-center items-center aspect-square shrink-0 relative group"
//         >
//           {/* Decorative Outer Glow Ring */}
//           <div className="absolute inset-0 bg-[var(--foreground)]/20 rounded-full blur-3xl group-hover:bg-[var(--foreground)]/30 transition-all duration-700 pointer-events-none" />

//           {/* Circular Frame */}
//           <div className="w-full h-full bg-[var(--foreground)] rounded-full flex justify-center items-center aspect-square overflow-hidden border-2 border-[var(--foreground)]/40 shadow-2xl relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
//             <img
//               src={profileImage}
//               alt="Arham Profile"
//               className="w-full h-full md:w-[98%] md:h-[98%] object-cover object-top rounded-full transition-transform duration-700 group-hover:scale-105"
//             />
//           </div>

//           {/* Floating Floating Info Pill */}
//           <div className="absolute -bottom-2 right-4 md:right-8 bg-[var(--second-bg)]/90 backdrop-blur-md border border-[var(--foreground)]/30 px-4 py-2.5 rounded-2xl shadow-2xl z-20 flex items-center gap-x-3 hover:scale-105 transition-transform duration-300">
//             <i className="fa-solid fa-code text-xl text-[var(--foreground)]" />
//             <div className="flex flex-col text-left">
//               <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--foreground)]">
//                 Passionate
//               </span>
//               <span className="text-xs font-bold text-[var(--second-text-color)] font-NeveraRegular">
//                 CREATIVE DEVELOPER
//               </span>
//             </div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;