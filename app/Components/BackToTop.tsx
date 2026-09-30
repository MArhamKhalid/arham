"use client"
import { ScrollBehavior } from 'next/dist/client/components/router-reducer/router-reducer-types'
import React from 'react'
import { useEffect, useState } from 'react'

const BackToTop = () => {
    const [isVisible , setVisible] = useState(false) 

    useEffect(() => {
        const toggleVisibility = () => {
            if(window.scrollY > 300) {
                setVisible(true);
            }
            else{
                setVisible(false);
            }
        };
        
        window.addEventListener("scroll" , toggleVisibility, { passive:true});
        return () => window.removeEventListener("scroll" , toggleVisibility);

    }, []);
    const scrollToTop =() => {
        window.scrollTo({top: 0, behavior: "smooth"});
    };

  return (
    <>
    <button onClick={scrollToTop} className={`fixed right-3 bottom-8 4xs:bottom-4 2xs:bottom-10 8xl:right-5 8xl:bottom-5 w-[40px] h-[40px] 8xl:w-[50px] 8xl:h-[50px] rounded-full bg-[var(--foreground)] flex justify-center items-center z-50 backtotop duration-300 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <i className="fa-solid fa-arrow-up text-lg 8xl:text-xl text-[var(--second-bg)]"></i>
    </button>
    </>
  )
}

export default BackToTop
