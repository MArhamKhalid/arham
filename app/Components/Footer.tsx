import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className="footer">
        <div className="footer-section">
            <div>
                

            <div className="img-social">
                <div className="footer-img">
                    <img src="./asessts/img/logo_black_transparent.png" alt='footer logo' className="footer-logo logos"/>
                    <p><b>Lorem ipsum dolor, sit amet consectetur adipisicing elit.<br/> Ipsa sit obcaecati libero quam et veritatis commodi.</b></p>
                </div>
                <div className="social">
                    <a href="https://www.linkedin.com/in/arhamkhalid2003/" ><i className='bx bxl-linkedin' ></i></a>
                    <a href="/" ><i className='bx bxl-instagram-alt' ></i></a>
                    <a href="https://www.facebook.com/"><i className='bx bxl-facebook' ></i></a>
                    <a href="https://github.com/arhamk12" ><i className='bx bxl-github' ></i></a>
                </div>
            </div>

            <div className="newsletter">
                <div className="sub-newsletter">
                    <h2>Newsletter</h2>
                    <div className="newsletter-form">
                        <input name="email" placeholder="Email" className="field" type="email" required/>
                      
                      <button className="newsletter-btn">Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="footer-list">
                <div>
                    
                    <h3>Quick Links</h3>
                    <a href="#home">Home</a>
                    <a href="#Skills">Skill</a>
                    <a href="#education">Education</a>
                    <a href="#Showcase">Showcase</a>
                    <a href="#services">Services</a>
                    <a href="#contact">Contact</a>
                </div>
                <div>
                    
                    <h3>Support</h3>
                    <a href="/">Support</a>
                    <a href="/">Terms & Condition</a>
                    <a href="/">FAQ</a>
                </div>
            </div>

            </div>

        </div>
        <div className="copyright">
            <div className="copyright-sub">&copy; All Copyrights reserved. This website made with <i className='bx bx-heart'></i> by <a href="#home">Arham</a></div>
        </div>
    </footer>
    </>
  )
}

export default Footer
