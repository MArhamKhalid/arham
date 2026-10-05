"use client";


import { useState , useEffect } from 'react'
import { useTheme } from "../ThemeContext";


const Preloader = () => {
  
    const { theme } = useTheme();
    const [loaderCount, setLoaderCount] = useState(0);
    useEffect(() => {
    const interval = setInterval(() => {
        setLoaderCount(prev => {
            if (prev >= 100) {
                clearInterval(interval);
                return 100;
            }
            return prev + 1;
        });
    }, 15);

    return () => clearInterval(interval);
}, []);

  return (

    <>
     {/* <div className='w-full h-dvh bg-[var(--second-bg)] z-30'> */}
    <div className='w-full h-dvh bg-[var(--second-bg)] z-30 fixed allpreloader overflow-hidden'>
        <div className='w-full h-full flex justify-center items-center relative'>
            <div className='w-[160px] h-[160px] 2xs:w-[200px] 2xs:h-[200px] lg:w-[300px] lg:h-[300px] rounded-full bg-[var(--background)] flex justify-center items-center'>
                <div className='w-[95%] h-[95%] flex px-4 py-4 relative'>
                    <div id="preloader" className='w-full h-full bg-amber-400'>
                      {/* <img src="/assets/img/logo_dark_theme.png" alt="" className='w-full h-full px-10 pt-2 pb-10 loadericon'/> */}
                      <img src={
                          theme === "dark"
                            ? "/assets/img/logo_light_theme.png"
                            : theme === "custom"
                            ? "/logos/logo-custom.svg"
                            : "/assets/img/logo_dark_theme.png"
                        } alt="" className='w-full h-full px-5 2xs:px-8 xs:px-10 pt-2 pb-7 2xs:pb-4 xs:pb-10 loadericon'/>
                    </div>


                </div>
            </div>
            <div className='absolute bottom-10 w-[400px] h-[150px] lg:border-b-5 border-[var(--background)] text-[var(--background)] flex justify-center items-center'>
                {/* <h1 className='text-8xl w-max'>0%</h1> */}
                <span className={`text-4xl lg:text-8xl w-max `}>{loaderCount}%</span>
            </div>
        </div>

    </div>
    {/* </div> */}
    </>
  )
}

export default Preloader