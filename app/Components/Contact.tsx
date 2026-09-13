import React from 'react'

const Socialicons = [
    {
        iconPath: "fa-brands fa-facebook-f",
        Sociallink: "https://www.linkedin.com/in/arhamkhalid2003/",
        iconName: "Linkedin"
    },
    {
        iconPath: "fa-brands fa-instagram",
        Sociallink: "#",
        iconName: "Instagram"
    },
    {
        iconPath: "fa-brands fa-linkedin-in",
        Sociallink: "#",
        iconName: "Facebook"
    },
    {
        iconPath: "fa-brands fa-github",
        Sociallink: "https://github.com/arhamk12",
        iconName: "Github"
    },
]

const Contact = () => {
  return (
    <>
    <section className="contact w-full h-dvh flex flex-col justify-between items-center py-25 px-25 text-[var(--text-color)] bg-[var(--background)]" id="contact">
      <h2 className="heading text-8xl font-bold">Contact</h2>
      <div className="sub-contact w-full h-[65vh] flex justify-between ">
        <div className="end-details relative w-[50%] h-full border border-[var(--foreground)] rounded-4xl flex flex-col justify-around items-center">
          <span className='absolute w-[97%] h-[22vh] bg-[var(--foreground)] rounded-4xl top-6 -rotate-3'>
          </span>
          <div className='z-1 w-[90%] h-[100%] py-15 flex flex-col justify-between'>
            <h1 className=' text-[110px] font-bold z-1 text-[var(--second-text-color)]'>
                Get in Touch
            </h1>
            <div className="sub-end-details w-max h-max mt-6 flex flex-col justify-between gap-y-5">
              {Socialicons.map((Socialicon , i) => (
              <div className='flex justify-start items-center gap-x-5'  key={i}>
                <a href={Socialicon.Sociallink} className='group w-12 h-12 flex justify-center items-center border-2 border-[var(--foreground)] rounded-full hover:bg-[var(--foreground)] hover:-translate-y-[10px] duration-300 ease-in-out ' >
                    {/* <img src={Socialicon.iconPath} alt="" className='object-cover w-10 h-10 p-1.5 hover:filler-foreground rounded-full'/> */}
                  <i className={`${Socialicon.iconPath} text-xl text-[var(--foreground)] group-hover:text-[var(--background)] rounded-full `}></i>
                </a>
                <p className='text-xl'>{Socialicon.iconName}</p>
              </div>
              ))}
            </div>
            <div>
              <p className='capitalize text-xl'> you can also send a Message on <span className='text-[var(--foreground)]'>Contact</span> <i className='bx bx-right-arrow-alt bx-flashing' ></i></p>
            </div>
          </div>
        </div>

        <div className="form-card1 w-[40%] h-full flex flex-col justify-between ">
          <h1 className=' text-[50px] font-bold z-1 capitalize text-[var(--text-color)]'>
              <span>wanna chat?</span> <span className='text-[var(--foreground)]'>Message</span> <span>me</span>
          </h1>
            <div className=" w-full h-[60vh]">
              <form className="form flex flex-col justify-between w-full h-[90%]" id="form" method="POST">
                <div id="result"></div>
                <input type="hidden" name="access_key" value="#"/>
                <div className="form-field w-[80%] h-[50px] flex items-center border-b border-[var(--foreground)]">
                  <input name="name" placeholder="Name" className="input-field outline-none w-full h-[90%]" type="text" required/>
                </div>
            
                <div className="form-field w-[80%] h-[50px] flex items-center border-b border-[var(--foreground)]">
                  <input
                    name="email"
                    placeholder="Email"
                    className="input-field outline-none w-full h-[90%]"
                    type="email"
                    required
                  />
                </div>
            
                 <div className="form-field w-[80%] h-[50px] flex items-center border-b border-[var(--foreground)]">
                  <input
                    name="Subject"
                    placeholder="Subject"
                    className="input-field outline-none w-full h-[90%]"
                    type="text"
                    required
                  />
                </div> 
            
                <div className="form-field1 w-[80%] h-[150px] flex items-center border-b border-[var(--foreground)]">
                  <textarea
                    name="Message"
                    placeholder="Message"
                    className="input-field outline-none w-full h-[90%] scrollbar-none"
                    required
                  ></textarea>
                </div>
              </form>
            </div>
          <button className="sendMessage-btn w-[220px] h-[60px] font-bold bg-[var(--foreground)] text-[var(--second-text-color)] rounded-xl cursor-pointer text-lg">Send Message</button>
        </div>
      </div>
          
    </section>
    </>
  )
}

export default Contact
