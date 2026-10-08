"use client";
import DotsBackground from './background animations/Background';
import gsap from 'gsap';
import { flushSync } from 'react-dom';
import { useState, useEffect, useRef } from 'react'

const items = [
    {
        itemName :"All",
        itemStyle:"",
    },
    {
        itemName :"Web Apps",
        itemStyle:"",
    },
    {
        itemName :"Landing Pages",
        itemStyle:"",
    },
    {
        itemName :"Responsive Design",
        itemStyle:"",
    },
    {
        itemName :"UI/UX",
        itemStyle:"",
    },
    {
        itemName :"Coming Soon",
        itemStyle:"",
    },
]

const showCards = [
    {
        projectLink: "https://mgboost.vercel.app/",
        imagePath: "assets/img/mgboost.png",
        projectName: "MGBoost",
        basename: "Web App",
        category: "Web Apps",
    },
    {
        projectLink: "https://asl-tawny.vercel.app/",
        imagePath: "assets/img/asl.png",
        projectName: "ASL",
        basename: "Landing Page",
        category: "Landing Pages",
    },
    {
        projectLink: "https://adeel-khaleel.vercel.app/",
        imagePath: "assets/img/adeel-khaleel.png",
        projectName: "Adeel Khaleel",
        basename: "Responsive Design",
        category: "Responsive Design",
    },
    {
        imagePath: "assets/img/background image.png",
        projectName: "Courier Service",
        // imageStyle: "h-[210.70px]",
        basename: "TBA",
        category: "Coming Soon",
    },
    {
        imagePath: "assets/img/background image.png",
        projectName: "Gym Web",
        // imageStyle: "h-[210.70px]",
        basename: "TBA",
        category: "Coming Soon",
    },
    {
        imagePath: "assets/img/background image.png",
        projectName: "Habittat",
        // imageStyle: "h-[210.70px]",
        basename: "TBA",
        category: "Coming Soon",
    },
    {
        imagePath: "assets/img/background image.png",
        projectName: "Beba Yerba",
        // imageStyle: "h-[210.70px]",
        basename: "TBA",
        category: "Coming Soon",
    },
]


const Showcase = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);

  useEffect(() => {
    const updateItemsPerPage = () => {
      const width = window.innerWidth;
      if (width >= 1280) {
        setItemsPerPage(3);
      }
      else if (width >= 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };


    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const filteredCards = activeCategory === "All"
    ? showCards
    : showCards.filter((card) => card.category === activeCategory);

  const totalPages = Math.ceil(filteredCards.length / itemsPerPage);

  const paginatedCards = filteredCards.slice(
    page * itemsPerPage,
    (page + 1) * itemsPerPage
  );

  const changePage = (newPage: number, direction: "left" | "right") => {
    if (isAnimating.current) return;
    const container = cardsContainerRef.current;
    if (!container) return;

    isAnimating.current = true;

    const outX = direction === "right" ? "-100%" : "100%";
    const inX = direction === "right" ? "100%" : "-100%";

    // Step 1: Purana content slide-out
    gsap.to(container, {
      x: outX,
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        // Step 2: React ko FORCE karo turant update karne ke liye (flash rokne ke liye)
        flushSync(() => {
          setPage(newPage);
        });

        // Step 3: Ab DOM already naye cards ke sath update ho chuka hai
        // Turant sahi starting position pe le jao (invisible), phir animate in
        gsap.set(container, { x: inX, opacity: 0 });

        gsap.to(container, {
          x: "0%",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            isAnimating.current = false;
          },
        });
      },
    });
  };


  const handlePrev = () => {
    if (page === 0) return;
    changePage(page - 1, "left");
  };

  const handleNext = () => {
    if (page >= totalPages - 1) return;
    changePage(page + 1, "right");
  };

  const handleCategoryChange = (categoryName: string) => {
    setActiveCategory(categoryName);
    setPage(0);
  };


  return (
    <>
    <section className='relative w-full h-max 10xl:h-[105vh] px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 bg-[var(--background)] text-[var(--second-text-color)] '>
        <DotsBackground/>
        <div className='max-w-7xl mx-auto h-full flex flex-col items-center gap-y-15 5xl:gap-y-10 5xl:justify-between relative z-10'>
            <div className='w-full h-max flex flex-col gap-y-6 '>
                <div className='w-full h-max flex flex-col xl:flex-row gap-y-6 xl:gap-y-0 xl:justify-between xl:items-center'>
                    <div className='w-full 2xl:max-w-[600px] text-[var(--text-color)] flex flex-col gap-y-2 lg:gap-y-4 2xl:gap-y-2 5xl:gap-y-4'>                
                        <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium">my portfolio</span>
                        <h2 className="heading text-4xl 4xs:text-5xl 3xs:text-6xl xs:text-7xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-7xl 2xl:text-8xl 5xl:text-7xl 8xl:text-8xl font-bold text-[var(--text-color)] font-BebasNeue tracking-wide">Showcase</h2>
                        <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl 2xl:text-lg 5xl:text-xl  max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full xl:max-w-[530px] 2xl:leading-[20px] 5xl:leading-[28px] font-Rationale">Here are some of the projects I've worked on. Each one represent my step in my journey of learning. Building and growing as a developer.</p>
                    </div>
                    <div className='max-w-max lg:max-w-[400px] text-[var(--text-color)] flex flex-col gap-y-1 lg:gap-y-4'>
                        <h3 className='capitalize text-sm 3xs:text-base md:text-xl lg:text-xl flex items-center gap-x-2'><i className="fa-solid fa-star"></i>features</h3>
                        <p className='capitalize text-sm 3xs:text-base md:text-lg lg:text-base 2xl:text-lg 5xl:text-lg 2xl:leading-[20px] 5xl:leading-[28px] font-Rationale'>a few selected projects that showcase my skills and creativity</p>
                    </div>
                </div>
            </div>
            <div className='w-full h-max flex flex-col gap-y-10  2xl:h-[70%] xl:justify-between items-center'>
                <div className='w-max h-[38px] lg:w-full lg:h-[42px] hidden md:flex justify-start gap-x-6 overflow-hidden '>
                    {items.map((item , l) => {
                        const isActive = activeCategory === item.itemName;
                        return (
                            <button key={l} onClick={() => handleCategoryChange(item.itemName)}
                                 className={`w-max px-3 lg:px-6 h-full md:text-base lg:text-lg flex items-center rounded-3xl font-Rationale font-medium tracking-wide border border-[var(--foreground)]
                                ${isActive ? "bg-[var(--foreground)] text-[var(--background)] " : " text-[var(--text-color)] hover:bg-[var(--foreground)] hover:text-[var(--background)] duration-150 ease-in "} `}>
                                {item.itemName}
                            </button>
                        )
                    })}
                </div>
                <div className='w-full overflow-hidden'>
                    <div
                        ref={cardsContainerRef}
                        className='w-full h-max flex flex-col justify-center items-center gap-y-6 md:gap-y-14 lg:flex-row  lg:gap-x-6 2xl:gap-x-5 5xl:gap-x-10 8xl:justify-between 8xl:gap-x-6'
                    >
                        {paginatedCards.map((showCard, i) => (
                            
                            <a    key={`${page}-${i}`}
                                href={showCard.projectLink}
                                target="_blank"
                                className='w-full h-[230px] 4xs:h-[270px] 2xs:h-[300px] md:h-[450px] lmd:w-[40vw] lmd:h-[38vh] lg:w-[45vw] lg:h-[50vh] 2xl:w-[30vw] 2xl:h-[320px] 5xl:w-[28vw] 5xl:h-[42vh] 8xl:w-full 8xl:h-[35vh] gap-y-4 md:gap-y-6 xl:gap-y-0 border border-[var(--second-bg)] text-[var(--text-color)] bg-[var(--background)] rounded-2xl p-3 flex flex-col justify-between lg:hover:scale-90 duration-300 ease-out'
                            >
                                <div className="w-full h-[75%] rounded-2xl">
                                    <img src={showCard.imagePath} alt={showCard.projectName} className='w-full h-full rounded-lg bg-cover'/>
                                </div>
                                <div className='w-full h-[20%] flex justify-between items-center px-2 lg:px-4'>
                                    <div className='flex items-center gap-x-3'>
                                        <i className="fa-solid fa-up-right-from-square text-xl 4xs:text-3xl mobile:text-3xl md:text-5xl lmd:text-3xl lg:text-4xl"></i>
                                        <div>
                                            <h4 className='text-sm 4xs:text-base mobile:text-lg md:text-2xl lmd:text-lg lg:text-lg font-bold font-Rationale tracking-wider'>{showCard.projectName}</h4>
                                            <p className='text-sm md:text-lg lmd:text-sm lg:text-sm'>{showCard.basename}</p>
                                        </div>
                                    </div>
                                    <div className='hidden md:flex items-center gap-x-3'>
                                        <p className='text-base md:text-lg lmd:text-base lg:text-sm'>View Project</p>
                                        <i className="fa-solid fa-arrow-right"></i>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                <div className='w-full h-[40px] lg:h-[70px] flex justify-between items-center  bg-[var(--background)] '>
                    <button
                        onClick={handlePrev}
                        disabled={page === 0}
                        className='w-[40px] lg:w-[70px] h-full rounded-full bg-[var(--foreground)] lg:bg-transparent text-[var(--background)] border border-[var(--foreground)] lg:text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] flex justify-center items-center disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--foreground)] transition-colors duration-200 '
                    >
                        <i className="text-lg lg:text-2xl fa-solid fa-arrow-left"></i>
                    </button>

                    <span className='text-[var(--text-color)] font-medium'>
                        {page + 1} / {totalPages || 1}
                    </span>

                    <button
                        onClick={handleNext}
                        disabled={page >= totalPages - 1}
                        className='w-[40px] lg:w-[70px] h-full rounded-full bg-[var(--foreground)] lg:bg-transparent text-[var(--background)] border border-[var(--foreground)] lg:text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] flex justify-center items-center disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--foreground)] transition-colors duration-200'
                    >
                        <i className="text-lg lg:text-2xl fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>

        </div>

    </section>
    </>
  )
}

export default Showcase
