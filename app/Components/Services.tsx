"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles including Grid & Pagination
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';

type ServiceCard = {
  id: number;
  cardIcon: string;
  cardName: string;
  cardDescription: string;
};

const Services = () => {
  const [servicecards, setServicecards] = useState<ServiceCard[]>([]);
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    fetchServices();
    fetchProjectCount();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/services");
      const data = await res.json();
      const published = data.filter((s: any) => s.status === "Published");
      setServicecards(published);
    } catch (error) {
      console.error("Failed to fetch services", error);
    }
  };

  const fetchProjectCount = async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      const published = data.filter((p: any) => p.status === "Published");
      setProjectCount(published.length);
    } catch (error) {
      console.error("Failed to fetch project count", error);
    }
  };

  return (
    <>
      <section className='w-full h-max py-16 px-4 mobile:px-10 md:px-14  lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 bg-[var(--second-bg)] text-[var(--second-text-color)] overflow-hidden'>
        <div className='w-full 9xl:max-w-[1600px] 2xl:h-[540px] mx-auto flex flex-col 2xl:flex-row justify-between items-center 2xl:items-start gap-12 2xl:gap-16'>
          
          {/* Left Side: Title, Description & Highlights */}
          <div className='w-full 2xl:w-[35%] lg:h-full flex flex-col justify-between items-start gap-y-6'>
            <div className='w-full flex flex-col gap-y-0'>
              <span className="text-xs 4xs:text-sm md:text-base capitalize text-[var(--foreground)] font-medium font-Rationale">
                WHAT I OFFER
              </span>

              {/* Main Title Updated: font-BebasNeue -> font-NeveraRegular */}
              <h2 className="text-3xl 4xs:text-4xl 2xs:text-5xl mobile:text-6xl md:text-7xl lg:text-7xl  2xl:text-[63px] 4xl:text-[70px] 5xl:text-[65px] 6xl:text-[63px]  8xl:text-[87px] font-bold text-[var(--second-text-color)] uppercase font-NeveraRegular tracking-wide leading-tight">
                Services
              </h2>

              <p className="text-xs 4xs:text-sm mobile:text-base md:text-lg text-[var(--second-text-color)]/85 font-Rationale leading-relaxed max-w-xl">
                I provide modern web solutions with clean code, beautiful design and a focus on performance. Whether it's a website, UI/UX or custom project, I'm here to help bring your ideas to life.
              </p>
              <div className='w-20 h-1 bg-[var(--foreground)] rounded-full mt-4'></div>
            </div>

            {/* Highlights / Stats */}
            <div className='w-full grid grid-cols-2 gap-4 py-4 border-y border-[var(--foreground)]/60'>
              <div className='flex flex-col'>
                {/* Stat Number Updated: font-BebasNeue -> font-NeveraRegular */}
                <span className='text-xl 4xs:text-2xl md:text-3xl font-bold font-NeveraRegular text-[var(--foreground)]'>
                  {projectCount}+
                </span>
                <span className='text-xs sm:text-sm font-Rationale text-[var(--second-text-color)]/70'>
                  Projects Completed
                </span>
              </div>
              <div className='flex flex-col'>
                {/* Stat Number Updated: font-BebasNeue -> font-NeveraRegular */}
                <span className='text-xl 4xs:text-2xl md:text-3xl font-bold font-NeveraRegular text-[var(--foreground)]'>
                  90%
                </span>
                <span className='text-xs sm:text-sm font-Rationale text-[var(--second-text-color)]/70'>
                  Client Satisfaction
                </span>
              </div>
            </div>

            <Link 
              href="/services" 
              className='text-xs 4xs:text-sm sm:text-base h-10 4xs:h-12 px-6 4xs:px-8 rounded-xl flex justify-center items-center hover:scale-105 transition-all duration-200 ease-in-out bg-[var(--foreground)] text-[var(--background)] font-semibold hover:shadow-[0_0_30px_var(--foreground)]'
            >
              All Services
            </Link>
          </div>

          {/* Right Side: Grid Slider */}
          <div className='w-full 2xl:w-[62%] 3xl:h-full relative'>
            <Swiper
              modules={[Grid, Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              grid={{
                rows: 1,
                fill: 'row',
              }}
              pagination={{
                clickable: true,
                el: '.custom-swiper-pagination',
              }}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                  grid: {
                    rows: 1,
                    fill: 'row',
                  },
                },
                1152: {
                  slidesPerView: 3,
                  grid: {
                    rows: 1,
                    fill: 'row',
                  },
                },
                1280: {
                  slidesPerView: 1,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                1360: {
                  slidesPerView: 2,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
              }}
              className="w-full pb-6"
            >
              {servicecards.map((servicecard) => (
                <SwiperSlide key={servicecard.id} className="h-auto mt-2 lg:mt-0">
                  <div className='w-full h-full min-h-[260px] flex flex-col justify-between p-6 border border-[var(--foreground)]/50 rounded-2xl bg-[var(--background)]/5 hover:border-[var(--foreground)]/50 transition-all duration-300 group'>
                    
                    {/* Top Icon */}
                    <div className='w-12 h-12 bg-[var(--foreground)] text-[var(--background)] flex justify-center items-center rounded-xl group-hover:scale-110 transition-transform duration-300'>
                      <i className={`${servicecard.cardIcon} text-xl`}></i>
                    </div>

                    {/* Content */}
                    <div className='w-full flex flex-col gap-y-2 mt-4'>
                      {/* Card Title Updated: font-BebasNeue -> font-NeveraRegular */}
                      <h3 className='text-lg 4xs:text-xl md:text-2xl font-NeveraRegular font-bold text-[var(--foreground)] tracking-wide'>
                        {servicecard.cardName}
                      </h3>
                      <p className='text-xs 4xs:text-sm font-Rationale text-[var(--second-text-color)]/80 line-clamp-2 leading-relaxed'>
                        {servicecard.cardDescription}
                      </p>
                    </div>

                    {/* Bottom Arrow */}
                    <div className='pt-3 flex items-center text-[var(--foreground)]'>
                      <i className="fa-solid fa-arrow-right text-base lg:text-lg group-hover:translate-x-2 transition-transform duration-300"></i>
                    </div>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Pagination container */}
            <div className="custom-swiper-pagination relative flex justify-center items-center gap-2 mt-6 z-10"></div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Services;