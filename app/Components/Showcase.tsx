"use client";
import DotsBackground from './background animations/Background';
import gsap from 'gsap';
import { flushSync } from 'react-dom';
import { useState, useEffect, useRef } from 'react'
import { usePageReady } from './PageReadyContext';

type Project = {
  id: number;
  projectName: string;
  projectLink: string | null;
  imagePath: string;
  basename: string;
  category: string;
  status: string;
};

// Tabs ka preferred order (jo category isme nahi hogi wo end mein aayegi)
const CATEGORY_ORDER = ["Web Apps", "Landing Pages", "Responsive Design", "UI/UX", "Coming Soon"];

// Purane paths ("assets/img/...") ko bhi sahi bana deta hai, Blob URLs ko waisa hi rehne deta hai
const resolveImage = (path: string) =>
  path.startsWith("http") || path.startsWith("/") ? path : `/${path}`;

const Showcase = () => {
  const [showCards, setShowCards] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);

  // Preloader tab tak wait karega jab tak projects fetch na ho jayein
  usePageReady(loading);

  // Database se projects fetch karo
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects", { cache: "no-store" });
        const data: Project[] = await res.json();
        setShowCards(data.filter((p) => p.status === "Published"));
      } catch (error) {
        console.error("Failed to fetch projects", error);
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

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

  // Filter tabs ab data se bante hain: sirf wahi categories jo kisi project mein hain
  const categories = Array.from(new Set(showCards.map((p) => p.category))).sort((a, b) => {
    const ai = CATEGORY_ORDER.indexOf(a);
    const bi = CATEGORY_ORDER.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
  const items = ["All", ...categories];

  const filteredCards = activeCategory === "All"
    ? showCards
    : showCards.filter((card) => card.category === activeCategory);

  const totalPages = Math.ceil(filteredCards.length / itemsPerPage);

  // Resize ya category change ke baad page out-of-range na ho jaye
  useEffect(() => {
    if (page > 0 && page > totalPages - 1) {
      setPage(Math.max(0, totalPages - 1));
    }
  }, [totalPages, page]);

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

    gsap.to(container, {
      x: outX,
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        flushSync(() => {
          setPage(newPage);
        });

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
    <section className='relative w-full h-max 10xl:h-[105vh] px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 bg-[var(--background)] text-[var(--second-text-color)] flex justify-center'>
      <DotsBackground/>
      <div className='w-full 9xl:max-w-[1600px] h-full flex flex-col items-center gap-y-15 5xl:gap-y-10 5xl:justify-between relative z-10'>
        <div className='w-full h-max flex flex-col gap-y-6 '>
                <div className='w-full h-max flex flex-col xl:flex-row gap-y-6 xl:gap-y-0 xl:justify-between xl:items-center'>
                    <div className='w-full 2xl:max-w-[600px] text-[var(--text-color)] flex flex-col gap-y-2 lg:gap-y-3 2xl:gap-y-2 5xl:gap-y-0'>               
                        <span className="text-xs 4xs:text-sm md:text-base capitalize text-[var(--foreground)] font-medium font-Rationale">my portfolio</span>
                        
                        <h2 className="heading text-3xl 4xs:text-4xl 2xs:text-5xl mobile:text-6xl md:text-7xl lg:text-7xl  2xl:text-[63px] 4xl:text-[70px] 5xl:text-[65px] 6xl:text-[63px] 8xl:text-[87px] font-bold text-[var(--text-color)] font-NeveraRegular tracking-wide leading-tight">
                          Showcase
                        </h2>
                        
                        <p className="heading text-xs 4xs:text-sm mobile:text-base md:text-lg lg:text-xl xl:text-lg 2xl:text-base 5xl:text-lg max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full xl:max-w-[530px] 2xl:leading-[20px] 5xl:leading-[26px] font-Rationale">
                          Here are some of the projects I've worked on. Each one represent my step in my journey of learning. Building and growing as a developer.
                        </p>
                    </div>

                    <div className='max-w-max lg:max-w-[400px] text-[var(--text-color)] flex flex-col gap-y-1 lg:gap-y-3'>
                        <h3 className='capitalize text-xs 3xs:text-sm md:text-base lg:text-lg flex items-center gap-x-2 font-NeveraRegular font-bold tracking-wide'>
                          <i className="fa-solid fa-star text-[var(--foreground)]"></i>
                          features
                        </h3>
                        <p className='capitalize text-xs 3xs:text-sm md:text-base lg:text-sm 2xl:text-base 5xl:text-base 2xl:leading-[20px] 5xl:leading-[24px] font-Rationale'>
                          a few selected projects that showcase my skills and creativity
                        </p>
                    </div>
                </div>
            </div>

            <div className='w-full h-max flex flex-col gap-y-10 2xl:h-[70%] xl:justify-between items-center'>
                {/* Filter Items */}
                <div className='w-max h-[38px] lg:w-full lg:h-[42px] hidden md:flex justify-start gap-x-4 lg:gap-x-6 overflow-hidden '>
                    {items.map((item , l) => {
                        const isActive = activeCategory === item;
                        return (
                            <button key={l} onClick={() => handleCategoryChange(item)}
                                 className={`w-max px-3 lg:px-5 h-full text-xs md:text-sm lg:text-base flex items-center rounded-3xl font-Rationale font-medium tracking-wide border border-[var(--foreground)]
                                ${isActive ? "bg-[var(--foreground)] text-[var(--background)] " : " text-[var(--text-color)] hover:bg-[var(--foreground)] hover:text-[var(--background)] duration-150 ease-in "} `}>
                                {item}
                            </button>
                        )
                    })}
                </div>

                {/* Cards Container */}
                <div className='w-full overflow-hidden'>
                    {!loading && filteredCards.length === 0 ? (
                        <p className='w-full text-center py-16 text-sm md:text-base font-Rationale text-[var(--text-color)] opacity-70'>
                            No projects to show yet.
                        </p>
                    ) : (
                    <div
                        ref={cardsContainerRef}
                        className='w-full h-max flex flex-col justify-center items-center gap-y-6 md:gap-y-14 lg:flex-row lg:gap-x-6 2xl:gap-x-5 5xl:gap-x-10 8xl:justify-between 8xl:gap-x-6 lg:p-6'
                    >
                        {paginatedCards.map((showCard) => {
                            const hasLink = !!showCard.projectLink;

                            return (
                            <a key={`${page}-${showCard.id}`}
                                href={showCard.projectLink ?? undefined}
                                target={hasLink ? "_blank" : undefined}
                                rel={hasLink ? "noopener noreferrer" : undefined}
                                className={`group w-full h-[230px] 4xs:h-[270px] 2xs:h-[300px] md:h-[450px] lmd:w-[40vw] lmd:h-[38vh] lg:w-[45vw] lg:h-[50vh] 2xl:w-[30vw] 2xl:h-[320px] 5xl:w-[28vw] 5xl:h-[42vh] 8xl:w-[30vw] 8xl:h-[380px] 9xl:h-[400px] gap-y-4 md:gap-y-6 xl:gap-y-0 border border-[var(--foreground)]/60 text-[var(--text-color)] bg-[var(--background)] rounded-2xl p-3 flex flex-col justify-between  hover:border-[var(--foreground)] duration-300 ease-out ${hasLink ? "" : "cursor-default"}`}
                            >
                                <div className="w-full h-[75%] rounded-2xl overflow-hidden">
                                    <img src={resolveImage(showCard.imagePath)} alt={showCard.projectName} className='w-full h-full rounded-lg group-hover:scale-105 group-hover:border-[var(--foreground)] duration-300 ease-out'/>
                                </div>
                                <div className='w-full h-[20%] flex justify-between items-center px-2 lg:px-4'>
                                    <div className='flex items-center gap-x-3'>
                                        <i className="fa-solid fa-up-right-from-square text-lg 4xs:text-2xl mobile:text-2xl md:text-3xl lg:text-3xl"></i>
                                        <div>
                                            <h4 className='text-xs 4xs:text-sm mobile:text-base md:text-xl lg:text-lg font-bold font-Rationale tracking-wider'>{showCard.projectName}</h4>
                                            <p className='text-xs md:text-sm lg:text-xs font-Rationale '>{showCard.basename}</p>
                                        </div>
                                    </div>
                                    <div className='hidden md:flex items-center gap-x-2 text-xs md:text-sm font-Rationale'>
                                        {hasLink ? (
                                            <>
                                                <p>View Project</p>
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </>
                                        ) : (
                                            <p className='opacity-70'>Coming Soon</p>
                                        )}
                                    </div>
                                </div>
                            </a>
                            );
                        })}
                    </div>
                    )}
                </div>

                {/* Pagination Controls */}
                <div className='w-full h-[40px] lg:h-[70px] flex justify-between items-center bg-[var(--foreground)]/10 rounded-full '>
                    <button
                        onClick={handlePrev}
                        disabled={page === 0}
                        className='cursor-pointer w-[40px] lg:w-[70px] h-full rounded-full bg-[var(--foreground)] lg:bg-transparent text-[var(--background)] border border-[var(--foreground)] lg:text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] flex justify-center items-center disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--foreground)] transition-colors duration-200 '
                    >
                        <i className="text-sm lg:text-xl fa-solid fa-arrow-left"></i>
                    </button>

                    <span className='text-[var(--text-color)] font-medium font-Rationale text-sm md:text-base'>
                        {page + 1} / {totalPages || 1}
                    </span>

                    <button
                        onClick={handleNext}
                        disabled={page >= totalPages - 1}
                        className='cursor-pointer w-[40px] lg:w-[70px] h-full rounded-full bg-[var(--foreground)] lg:bg-transparent text-[var(--background)] border border-[var(--foreground)] lg:text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] flex justify-center items-center disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--foreground)] transition-colors duration-200'
                    >
                        <i className="text-sm lg:text-xl fa-solid fa-arrow-right"></i>
                    </button>
                </div>
        </div>

      </div>

    </section>
    </>
  )
}

export default Showcase