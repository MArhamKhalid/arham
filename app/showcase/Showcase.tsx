"use client";
import React, { useState, useEffect } from 'react'

const items = [
    { itemName: "All", itemStyle: "" },
    { itemName: "Web Apps", itemStyle: "" },
    { itemName: "Landing Pages", itemStyle: "" },
    { itemName: "Responsive Design", itemStyle: "" },
    { itemName: "UI/UX", itemStyle: "" },
]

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

const Showcase = () => {
  const [showCards, setShowCards] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(3);

  // Database se projects fetch karo
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (Array.isArray(data)) {
        const publishedOnly = data.filter((p: Project) => p.status === "Published");
        setShowCards(publishedOnly);
      }
    } catch {
      /* fallback on fetch error */
    }
  };

  
  const categories = Array.from(new Set(showCards.map((p) => p.category))).sort((a, b) => {
    const ai = CATEGORY_ORDER.indexOf(a);
    const bi = CATEGORY_ORDER.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
  const items = ["All", ...categories];

  // Filter logic
  const filteredCards = activeCategory === "All"
    ? showCards
    : showCards.filter((card) => card.category === activeCategory);

  const visibleCards = filteredCards.slice(0, visibleCount);

  const handleCategoryChange = (categoryName: string) => {
    setActiveCategory(categoryName);
    setVisibleCount(3);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const handleShowLess = () => {
    setVisibleCount(3);
    document.getElementById("Showcase")?.scrollIntoView({ behavior: "smooth" });
  };

  const hasMore = visibleCount < filteredCards.length;
  const isExpanded = visibleCount > 3;

  return (
    <>
    <section id="Showcase" className='w-full h-max px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 bg-[var(--second-bg)] text-[var(--second-text-color)]'>
        <div className='w-full h-max flex flex-col items-center gap-y-15'>
            <div className='w-full h-max flex flex-col gap-y-6'>
                <div className='w-full h-max flex flex-col xl:flex-row gap-y-6 xl:gap-y-0 xl:justify-between xl:items-center'>
                    <div className='w-full 2xl:max-w-[600px] text-[var(--foreground)] flex flex-col gap-y-2 lg:gap-y-3 2xl:gap-y-2 5xl:gap-y-0'>
                        <span className="heading text-xs 4xs:text-sm md:text-base capitalize text-[var(--foreground)] font-medium font-Rationale">
                          my portfolio
                        </span>
                        
                        {/* Main Heading Updated: font-BebasNeue -> font-NeveraRegular */}
                        <h2 className="heading text-3xl 4xs:text-4xl 2xs:text-5xl mobile:text-6xl md:text-7xl lg:text-7xl 2xl:text-[72px] 5xl:text-[84px] 8xl:text-[96px] font-bold text-[var(--second-text-color)] font-NeveraRegular tracking-wide leading-tight">
                          Showcase
                        </h2>
                        
                        <p className="heading text-xs 4xs:text-sm mobile:text-base md:text-lg lg:text-xl xl:text-lg 2xl:text-base 5xl:text-lg max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full xl:max-w-[530px] 2xl:leading-[20px] 5xl:leading-[26px] font-Rationale">
                          Here are some of the projects I've worked on. Each one represent my step in my journey of learning. Building and growing as a developer.
                        </p>
                    </div>

                    <div className='max-w-max lg:max-w-[400px] flex flex-col gap-y-1 lg:gap-y-3'>
                        {/* Features Sub-heading Updated */}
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

            <div className='w-full h-max flex flex-col gap-y-10 xl:justify-between items-center'>
                {/* Filter Buttons */}
                <div className='w-full h-[42px] hidden md:flex justify-start gap-x-4 lg:gap-x-6'>
                    {items.map((item, l) => {
                        const isActive = activeCategory === item;
                        return (
                            <button
                                key={l}
                                onClick={() => handleCategoryChange(item)}
                                className={`w-max px-4 py-2 lg:px-6 h-full text-xs md:text-sm lg:text-base flex items-center rounded-3xl font-Rationale font-medium tracking-wide border border-[var(--foreground)]
                                ${isActive ? "bg-[var(--foreground)] text-[var(--text-color)]" : "text-[var(--second-text-color)] hover:bg-[var(--foreground)] hover:text-[var(--text-color)] duration-150 ease-in"}`}
                            >
                                {item}
                            </button>
                        )
                    })}
                </div>

                {/* Cards Grid */}
                <div className='w-full h-max grid grid-cols-1 lmd:grid-cols-2 2xl:grid-cols-3 gap-6 md:gap-10 2xl:gap-5 5xl:gap-10'>
                    {visibleCards.map((showCard) => (
                        <a
                            key={showCard.id}
                            href={showCard.projectLink || "#"}
                            target="_blank"
                            className='group w-full sm:aspect-[16/11] gap-y-4 md:gap-y-6 border border-[var(--foreground)]/60 text-[var(--second-text-color)] rounded-2xl p-3 flex flex-col justify-between'
                        >
                            <div className="w-full h-[75%] rounded-2xl overflow-hidden">
                                <img src={showCard.imagePath} alt={showCard.projectName} className='w-full h-full rounded-lg group-hover:scale-105 duration-300 ease-out'/>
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
                                    <p>View Project</p>
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Load More / Show Less Buttons */}
                <div className="flex items-center gap-x-4">
                    {hasMore && (
                        <button
                            onClick={handleLoadMore}
                            className='w-max px-6 py-2.5 mobile:px-8 lg:px-10 md:px-8 md:py-3.5 text-xs 4xs:text-sm md:text-base text-center bg-foreground  font-NeveraRegular font-bold rounded-xl cursor-pointer hover:scale-105 duration-200 ease-in text-[var(--text-color)]'
                        >
                            Load More
                        </button>
                    )}

                    {isExpanded && (
                        <button
                            onClick={handleShowLess}
                            className='w-max px-6 py-2.5 mobile:px-8 lg:px-10 md:px-8 md:py-3.5 text-xs 4xs:text-sm md:text-base text-center border border-[var(--background)] text-[var(--second-text-color)] font-NeveraRegular font-bold rounded-xl cursor-pointer hover:bg-[var(--background)] hover:text-[var(--text-color)] duration-200 ease-in'
                        >
                            Show Less
                        </button>
                    )}
                </div>
            </div>

        </div>

    </section>
    </>
  )
}

export default Showcase