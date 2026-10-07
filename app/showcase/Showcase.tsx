"use client";
import React, { useState, useEffect } from 'react'

const items = [
    { itemName: "All", itemStyle: "" },
    { itemName: "Web Apps", itemStyle: "" },
    { itemName: "Landing Pages", itemStyle: "" },
    { itemName: "Responsive Design", itemStyle: "" },
    { itemName: "UI/UX", itemStyle: "" },
    // { itemName: "UI/UX", itemStyle: "" },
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

const Showcase = () => {
  const [showCards, setShowCards] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(3);

  // Database se projects fetch karo
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const res = await fetch("/api/projects");
    const data = await res.json();
    // Sirf "Published" status wale projects dikhao, "Draft" wale nahi
    const publishedOnly = data.filter((p: Project) => p.status === "Published");
    setShowCards(publishedOnly);
  };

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
    // Smooth scroll wapis section ke top pe (optional, better UX)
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
                    <div className='w-full 2xl:max-w-[600px] text-[var(--foreground)] flex flex-col gap-y-2 lg:gap-y-4 2xl:gap-y-2 5xl:gap-y-4'>
                        <span className="heading text-lg 4xs:text-xl md:text-2xl lg:text-3xl xl:text-2xl capitalize text-[var(--foreground)] font-medium">my portfolio</span>
                        <h2 className="heading text-4xl 4xs:text-5xl 3xs:text-6xl xs:text-7xl mobile:text-6xl md:text-8xl lg:text-9xl xl:text-7xl 2xl:text-8xl 5xl:text-7xl font-bold text-[var(--second-text-color)] font-BebasNeue tracking-wide">Showcase</h2>
                        <p className="heading text-sm 4xs:text-base mobile:text-lg md:text-xl lg:text-2xl xl:text-xl 2xl:text-lg 5xl:text-xl 5xl:font-bold max-w-full mobile:max-w-[450px] md:max-w-[650px] lg:max-w-full xl:max-w-[530px] 2xl:leading-[20px] 5xl:leading-[28px] font-Rationale">Here are some of the projects I've worked on. Each one represent my step in my journey of learning. Building and growing as a developer.</p>
                    </div>
                    <div className='max-w-max lg:max-w-[400px] flex flex-col gap-y-1 lg:gap-y-4'>
                        <h3 className='capitalize text-sm 3xs:text-base md:text-xl lg:text-xl flex items-center gap-x-2'><i className="fa-solid fa-star"></i>features</h3>
                        <p className='capitalize text-sm 3xs:text-base md:text-lg lg:text-base 2xl:text-lg 5xl:text-lg 2xl:leading-[20px] 5xl:leading-[28px] font-Rationale'>a few selected projects that showcase my skills and creativity</p>
                    </div>
                </div>
            </div>

            <div className='w-full h-max flex flex-col gap-y-10 xl:justify-between items-center'>
                <div className='w-full h-[42px] hidden md:flex justify-start gap-x-6'>
                    {items.map((item, l) => {
                        const isActive = activeCategory === item.itemName;
                        return (
                            <button
                                key={l}
                                onClick={() => handleCategoryChange(item.itemName)}
                                className={`w-max px-5 py-2 lg:px-6 h-full lg:text-lg flex items-center rounded-3xl font-bold font-Rationale tracking-wide border border-[var(--background)]
                                ${isActive ? "bg-[var(--background)] text-[var(--text-color)]" : "text-[var(--second-text-color)] hover:bg-[var(--background)] hover:text-[var(--text-color)] duration-150 ease-in"}`}
                            >
                                {item.itemName}
                            </button>
                        )
                    })}
                </div>

                <div className='w-full h-max grid grid-cols-1 lmd:grid-cols-2 2xl:grid-cols-3 gap-6 md:gap-10 2xl:gap-5 5xl:gap-10'>
                    {visibleCards.map((showCard, i) => (
                        <a
                            key={showCard.id}
                            href={showCard.projectLink || "#"}
                            target="_blank"
                            className='w-full aspect-[4/5] sm:aspect-[16/11] gap-y-4 md:gap-y-6 border border-[var(--background)] text-[var(--second-text-color)] rounded-2xl p-3 flex flex-col justify-between lg:hover:scale-95 duration-300 ease-out'
                        >
                            <div className="w-full h-[75%] rounded-2xl overflow-hidden">
                                <img src={showCard.imagePath} alt={showCard.projectName} className='w-full h-full rounded-lg'/>
                            </div>
                            <div className='w-full h-[20%] flex justify-between items-center px-2 lg:px-4'>
                                <div className='flex items-center gap-x-3'>
                                    <i className="fa-solid fa-up-right-from-square text-xl 4xs:text-2xl mobile:text-3xl md:text-4xl lmd:text-2xl lg:text-3xl"></i>
                                    <div>
                                        <h4 className='text-sm 4xs:text-base mobile:text-lg md:text-xl lmd:text-lg lg:text-lg font-bold font-Rationale tracking-wider'>{showCard.projectName}</h4>
                                        <p className='text-sm md:text-lg lmd:text-sm lg:text-sm'>{showCard.basename}</p>
                                    </div>
                                </div>
                                <div className='hidden md:flex items-center gap-x-3'>
                                    <p className='text-sm md:text-lg lmd:text-base lg:text-sm'>View Project</p>
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Load More / Show Less buttons */}
                <div className="flex items-center gap-x-4">
                    {hasMore && (
                        <button
                            onClick={handleLoadMore}
                            className='w-max px-6 py-3 mobile:px-8 lg:px-12 md:px-10 md:py-4 text-base 4xs:text-lg md:text-xl lg:text-xl text-center bg-foreground rounded-xl cursor-pointer hover:scale-105 duration-200 ease-in'
                        >
                            Load More
                        </button>
                    )}

                    {isExpanded && (
                        <button
                            onClick={handleShowLess}
                            className='w-max px-6 py-3 mobile:px-8 lg:px-12 md:px-10 md:py-4 text-base 4xs:text-lg md:text-xl lg:text-xl text-center border border-[var(--background)] text-[var(--second-text-color)] rounded-xl cursor-pointer hover:bg-[var(--background)] hover:text-[var(--text-color)] duration-200 ease-in'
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