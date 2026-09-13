"use client";

import { useState, useEffect } from 'react'

const Preloader = () => {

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
        }, 20);

        return () => clearInterval(interval);
    }, []);

    return (

        <>
            <div className='w-full h-dvh bg-[var(--second-bg)] z-30 fixed allpreloader'>
                <div className='w-full h-full flex justify-center items-center'>
                    <div className=' w-[300px] h-[300px] rounded-full bg-[var(--background)] flex justify-center items-center'>
                        <div className='w-[95%] h-[95%] flex px-4 py-4 relative'>
                            <div id="preloader" className='w-full h-full bg-amber-400 relative'>
                                {/* Default / main theme */}
                                <img
                                    src="/assets/img/logo_dark_theme.png"
                                    alt=""
                                    className='w-full h-full px-10 pt-2 pb-10 loadericon absolute inset-0
                                        [html[data-theme="dark"]_&]:hidden
                                        [html[data-theme="custom"]_&]:hidden'
                                />
                                {/* Dark theme */}
                                <img
                                    src="/assets/img/logo_light_theme.png"
                                    alt=""
                                    className='w-full h-full px-10 pt-2 pb-10 loadericon absolute inset-0 hidden
                                        [html[data-theme="dark"]_&]:block'
                                />
                                {/* Custom theme */}
                                <img
                                    src="/logos/logo-custom.svg"
                                    alt=""
                                    className='w-full h-full px-10 pt-2 pb-10 loadericon absolute inset-0 hidden
                                        [html[data-theme="custom"]_&]:block'
                                />
                            </div>
                        </div>
                    </div>
                    <div className='absolute bottom-10 w-[400px] h-[150px] border-b-5 border-[var(--background)] text-[var(--background)] flex justify-center items-center'>
                        <span className={`text-8xl w-max `}>{loaderCount}%</span>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Preloader