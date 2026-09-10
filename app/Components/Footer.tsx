import React from 'react'
const Socialicons = [
    {
        imagePath: "assets/icons/linkedin.svg",
        Sociallink: "https://www.linkedin.com/in/arhamkhalid2003/"
    },
    {
        imagePath: "assets/icons/instagram.svg",
        Sociallink: "#"
    },
    {
        imagePath: "assets/icons/facebook.svg",
        Sociallink: "#"
    },
    {
        imagePath: "assets/icons/github.svg",
        Sociallink: "https://github.com/arhamk12"
    },
]

const Footer = () => {
  return (
    <>
    <footer className="footer w-full flex flex-col items-center relative bg-gray-200">
        <div className='flex justify-center  absolute inset-0 opacity-8'>
            <img src="/assets/img/logo_black_transparent.png" alt='footer logo' className="footer-logo logos"/>

        </div>
        <div className="footer-section flex justify-between w-full px-25 py-30 relative z-1">
            {/* <div className='flex justify-center'> */}
                <div className="flex flex-col gap-y-4" >
                    <div className="footer-img">
                        <img src="/assets/img/logo_black_transparent.png" alt='footer logo' className="footer-logo logos w-12 "/>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.<br/> Ipsa sit obcaecati libero quam et veritatis commodi.</p>
                    </div>
                    <div className="max-w-max h-[34px] flex items-center gap-x-7" >
                        {Socialicons.map((Socialicon , i) => (
                        <a href={Socialicon.Sociallink} className='cursor-pointer w-[34px] h-full flex justify-center items-center border-2 border-foreground rounded-full hover:bg-foreground hover:-translate-y-[10px] duration-300 ease-in-out '  key={i}>
                            <img src={Socialicon.imagePath} alt="" className='object-cover w-7 h-7 p-1 stroke-white'/>
                        </a>
                        ))}
                    </div>
                </div>

                {/* <div className="newsletter bg-amber-400 w-[33%] flex flex-col items-start">
                    <h2 className='w-full text-center'>Newsletter</h2>
                    <div className="newsletter-form">
                        <input name="email" placeholder="Email" className="outline-none " type="email" required/>
                      <button className="newsletter-btn cursor-pointer">Subscribe</button>
                    </div>
                </div> */}

                <div className="footer-list grid grid-cols-2">
                    <div className='flex flex-col '>
                        <h3 className='font-semibold'>Quick Links</h3>
                        <a href="#home">Home</a>
                        <a href="#Skills">Skill</a>
                        <a href="#education">Education</a>
                        <a href="#Showcase">Showcase</a>
                        <a href="#services">Services</a>
                        <a href="#contact">Contact</a>
                    </div>
                    <div className='flex flex-col'>
                        <h3 className='font-semibold'>Support</h3>
                        <a href="/">Support</a>
                        <a href="/">Terms & Condition</a>
                        <a href="/">FAQ</a>
                    </div>
                </div>
            {/* </div> */}

        </div>
        <div className="copyright h-[5vh]">
            <div className="copyright-sub">&copy; All Copyrights reserved. This website made with <i className='bx bx-heart'></i> by <a href="#home">Arham</a></div>
        </div>
    </footer>
    </>
  )
}

export default Footer
