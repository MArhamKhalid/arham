import React from 'react'
import blackimg from '/img/logo_black_transparent.png'
// import whiteimg from '../img/logo_white_transparent.png'
import themeswitch from '/img/moon2.png'

const Header = () => {
  return (
    <>
    <div className='fixed bottom-5 left-25 border border-foreground rounded-3xl w-[120px] h-[44px] flex justify-between items-center px-3 bg-background z-10'>
      <div>
        <svg  xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 24 24" >
        <path d="M12.2 22c4.53 0 8.45-2.91 9.76-7.24a1.002 1.002 0 0 0-1.25-1.25c-.78.23-1.58.35-2.38.35-4.52 0-8.2-3.68-8.2-8.2 0-.8.12-1.6.35-2.38.11-.35.01-.74-.25-1s-.64-.36-1-.25A10.17 10.17 0 0 0 2 11.8C2 17.42 6.57 22 12.2 22M8.18 4.65c-.03.34-.05.68-.05 1.02 0 5.62 4.57 10.2 10.2 10.2.34 0 .68-.02 1.02-.05C17.93 18.38 15.23 20 12.2 20 7.68 20 4 16.32 4 11.8a8.15 8.15 0 0 1 4.18-7.15"></path>
        </svg>
      </div>
      <div>
        <svg  xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 24 24" >
        <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m0 6c-1.08 0-2-.92-2-2s.92-2 2-2 2 .92 2 2-.92 2-2 2"></path><path d="m20.42 13.4-.51-.29c.05-.37.08-.74.08-1.11s-.03-.74-.08-1.11l.51-.29c.96-.55 1.28-1.78.73-2.73l-1-1.73a2.006 2.006 0 0 0-2.73-.73l-.53.31c-.58-.46-1.22-.83-1.9-1.11v-.6c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v.6c-.67.28-1.31.66-1.9 1.11l-.53-.31c-.96-.55-2.18-.22-2.73.73l-1 1.73c-.55.96-.22 2.18.73 2.73l.51.29c-.05.37-.08.74-.08 1.11s.03.74.08 1.11l-.51.29c-.96.55-1.28 1.78-.73 2.73l1 1.73c.55.95 1.77 1.28 2.73.73l.53-.31c.58.46 1.22.83 1.9 1.11v.6c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2v-.6a8.7 8.7 0 0 0 1.9-1.11l.53.31c.95.55 2.18.22 2.73-.73l1-1.73c.55-.96.22-2.18-.73-2.73m-2.59-2.78c.11.45.17.92.17 1.38s-.06.92-.17 1.38a1 1 0 0 0 .47 1.11l1.12.65-1 1.73-1.14-.66c-.38-.22-.87-.16-1.19.14-.68.65-1.51 1.13-2.38 1.4-.42.13-.71.52-.71.96v1.3h-2v-1.3c0-.44-.29-.83-.71-.96-.88-.27-1.7-.75-2.38-1.4a1.01 1.01 0 0 0-1.19-.15l-1.14.66-1-1.73 1.12-.65c.39-.22.58-.68.47-1.11-.11-.45-.17-.92-.17-1.38s.06-.93.17-1.38A1 1 0 0 0 5.7 9.5l-1.12-.65 1-1.73 1.14.66c.38.22.87.16 1.19-.14.68-.65 1.51-1.13 2.38-1.4.42-.13.71-.52.71-.96v-1.3h2v1.3c0 .44.29.83.71.96.88.27 1.7.75 2.38 1.4.32.31.81.36 1.19.14l1.14-.66 1 1.73-1.12.65c-.39.22-.58.68-.47 1.11Z"></path>
        </svg>
      </div>
    </div>
    <header className="header absolute w-full h-max top-2">
      <nav className="navbar w-full h-[120px] flex justify-between items-center px-25 py-4 bg-background">
        <div className='w-[120px] h-auto '>
          <a href="/home" className="logo flex justify-start items-center w-full h-full">
            <img className="logos object-contain w-full h-full" src="/assets/img/logo_brown_theme.png" alt='portfolio-logo'/>
          </a>
        </div>
        <div className='flex justify-end w-max h-[84%]  '>
          <div className="links-container text-xl font-light w-max gap-x-15 flex justify-between items-center px-8 rounded-[50px] shadow-[0_0_30px_var(--foreground)] " >
            {/* <img  src="/img/logo_black_transparent.png" className="logo_sidebar logos" alt='logo-black' /> */}
            <a href="/home" className="active border-b-2 border-foreground text-foreground">Home</a>
            <a href="/Skills">Skills</a>
            <a href="/Showcase">Showcase 
              <ul className="dropdown hidden">
                <li><a href="/">Project</a></li>
                <li><a href="/">Calculater</a></li>
                <li><a href="/">Random Picker</a></li>
                <li><a href="/">green</a></li>
              </ul>
            </a>
            <a href="/Education">Education</a>
            <a href="/services" className="nav-anchor">Services</a>
            <a href="/contact"  className="nav-anchor">Contact</a>
            <a href="/About"  className="nav-anchor">About</a>
          </div>
        </div>
      </nav>
    </header>
                {/* <div className=" flex lg:hidden">
                  <img src="/img/moon2.png" id="themeswitch" alt='theme-black'/>
                          <i className='bx bxs-cog bx-spin bx-rotate-90' id="multi-themes"></i>
                </div>
                <div className="social-nav">
                      <a href="https://www.linkedin.com/in/arhamkhalid2003/"  ><i className='bx bxl-linkedin' ></i></a>
                      <a href="/"  ><i className='bx bxl-instagram-alt' ></i></a>
                      <a href="https://www.facebook.com/"  ><i className='bx bxl-facebook' ></i></a>
                      <a href="https://github.com/arhamk12"  ><i className='bx bxl-github' ></i></a>
                </div>
                  <h4 className="website-version">Website Version is 13.7</h4> */}
    </>
  )
}

export default Header
