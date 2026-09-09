import React from 'react'
import blackimg from '/img/logo_black_transparent.png'
// import whiteimg from '../img/logo_white_transparent.png'
import themeswitch from '/img/moon2.png'

const Header = () => {
  return (
    <>
    <header className="header absolute w-full h-max">

        <nav className="navbar w-full h-[120px] flex items-center px-20 py-4">
          <div className='w-[120px] h-full'>
            <a href="/home" className="logo flex justify-start items-center w-full h-full">
              <img className="logos object-contain w-full h-full" src="/assets/img/logo_black_transparent.png" alt='portfolio-logo'/>
            </a>
          </div>
          <div className='flex justify-end w-[90%] h-[90%]'>
            <div className="links-container text-black text-xl w-[70%] flex justify-between items-center px-8 rounded-[50px] shadow-2xl shadow-around shadow-foreground" >
              {/* <img  src="/img/logo_black_transparent.png" className="logo_sidebar logos" alt='logo-black' /> */}
              <a href="/home" className="active">Home</a>
              <a href="/Skills">Skills</a>
              <a href="/Projects">Projects</a>
              <a href="/Education">Education</a>
              {/* <ul className="">
                  <li className="dropdown-menu" >
                      <a href="/Showcase" className="Show">Showcase<i className='bx bx-chevron-down '></i></a>
                      <ul className="dropdown">
                          <li><a href="/">Project</a></li>
                          <li><a href="/">Calculater</a></li>
                          <li><a href="/">Random Picker</a></li>
                          <li><a href="/">green</a></li>
                      </ul>
                  </li>
              </ul> */}
              <a href="/services" className="nav-anchor">Services</a>
              <a href="/contact"  className="nav-anchor">Contact</a>
              <a href="/About"  className="nav-anchor">About</a>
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
            </div>

          </div>
            
        </nav>
         
    </header>
    </>
  )
}

export default Header
