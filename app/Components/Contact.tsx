"use client"
import React from 'react'
import { useState, useLayoutEffect, useRef } from 'react';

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
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus("loading");

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) throw new Error("Failed to send");

    setStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });

    // 4 second baad message hide ho jayega
    setTimeout(() => setStatus("idle"), 2000);
  } catch (error) {
    setStatus("error");
    setTimeout(() => setStatus("idle"), 2000);
  }
};
  return (
    <>
    <section className="contact w-full h-max 8xl:h-dvh flex flex-col gap-y-10 8xl:gap-y-0 2xl:justify-between items-center px-4 py-15 mobile:px-10 md:px-14 md:py-20 lg:px-10 lg:py-25 xl:px-20 2xl:px-10 2xl:py-20 5xl:px-25 5xl:py-25 text-[var(--text-color)] bg-[var(--background)]" id="contact">
      <h2 className="heading text-5xl 4xs:text-6xl 2xs:text-7xl mobile:text-8xl lg:text-8xl 2xl:text-[100px] 5xl:text-9xl font-bold font-BebasNeue tracking-wide">Contact</h2>
      <div className="sub-contact w-full h-max 2xl:h-[500px] 8xl:h-[65vh] flex flex-col 2xl:flex-row 2xl:justify-between gap-y-10 md:gap-y-14 2xl:gap-y-0">
        <div className="end-details relative w-full h-max 2xl:w-[50%] 2xl:h-full border border-[var(--foreground)] rounded-4xl flex flex-col 2xl:justify-around   items-center">
          <span className='absolute w-[95%] h-[16vh] 4xs:h-[13vh] mobile:h-[16vh] md:h-[16vh]  lg:h-[32vh] xl:h-[24vh] lg:w-[97%] 2xl:h-[20vh] bg-[var(--foreground)] rounded-xl lg:rounded-4xl top-6 -rotate-3'>
          </span>
          <div className='z-1 w-[90%] lg:h-full py-12 2xs:py-14 md:py-12 lg:py-15 2xl:py-10 8xl:py-15 flex flex-col gap-y-6 2xs:gap-y-10 2xl:gap-y-0 2xl:justify-between'>
            <h1 className='text-5xl 4xs:text-6xl mobile:text-7xl md:text-9xl lg:text-9xl 2xl:text-[110px] 6xl:text-[130px] 7xl:text-[160px] font-bold z-1 text-[var(--second-text-color)] font-BebasNeue tracking-wide'>
                Get in Touch
            </h1>
            <div className="sub-end-details w-max lg:w-full xl:w-max h-max mt-6 flex 2xl:flex-col justify-between gap-x-5 lg:gap-x-0 2xl:gap-y-3 7xl:gap-y-5">
              {Socialicons.map((Socialicon , i) => (
              <div className='flex justify-start items-center gap-x-5 w-full'  key={i}>
                <a href={Socialicon.Sociallink} className='group w-[35px] h-[35px] 2xl:w-[40px] 2xl:h-[40px] 7xl:w-12 7xl:h-12 flex justify-center items-center border-2 border-[var(--foreground)] rounded-full hover:bg-[var(--foreground)] hover:-translate-y-[10px] duration-300 ease-in-out ' >
                  <i className={`${Socialicon.iconPath} text-base lg:text-lg 2xl:text-xl text-[var(--foreground)] group-hover:text-[var(--background)] rounded-full `}></i>
                </a>
                <p className='hidden lg:block text-base lg:text-xl font-Rationale'>{Socialicon.iconName}</p>
              </div>
              ))}
            </div>
            <div className='hidden 2xl:block'>
              <p className='capitalize text-xl  font-BebasNeue tracking-wide'> you can also send a Message on <span className='text-[var(--foreground)]'>Contact</span> <i className='bx bx-right-arrow-alt bx-flashing' ></i></p>
            </div>
          </div>
        </div>


        <div className="form-card1 w-full 2xl:w-[40%] h-max 2xl:h-full">
          <div className="w-full h-max 2xl:h-full flex flex-col px-2 md:px-0 2xl:justify-between gap-y-6 md:gap-y-8 2xl:gap-y-0">
            <h1 className='h-max 2xl:h-[10%] text-2xl 4xs:text-3xl mobile:text-4xl md:text-5xl lg:text-5xl font-bold z-1 capitalize text-[var(--text-color)] flex flex-col 2xl:flex-row 2xl:items-center leading-[28px] mobile:leading-[32px] md:leading-[44px] 2xl:leading-0 2xl:gap-x-2 font-BebasNeue tracking-wide'>
                <span>wanna chat?</span> <span className='text-[var(--foreground)]'>Message</span> <span>me</span>
            </h1>
            <form onSubmit={handleSubmit} className="form h-max flex flex-col justify-between gap-y-6 md:gap-y-18 2xl:gap-y-0 w-full 2xl:h-[80%]" id="form">
              <div className="form-field w-full 2xl:w-[80%] h-[50px] flex items-center border-b border-[var(--foreground)]">
                <input name="name" placeholder="Name" className="input-field outline-none w-full h-[90%] md:text-xl lg:text-lg" type="text" value={formData.name} onChange={handleChange} required/>
              </div>
              <div className="form-field w-full 2xl:w-[80%] h-[50px] flex items-center border-b border-[var(--foreground)]">
                <input name="email" placeholder="Email" className="input-field outline-none w-full h-[90%] md:text-xl lg:text-lg" type="email" value={formData.email} onChange={handleChange} required/>
              </div>
              <div className="form-field w-full 2xl:w-[80%] h-[50px] flex items-center border-b border-[var(--foreground)]">
                <input name="subject" placeholder="Subject" className="input-field outline-none w-full h-[90%] md:text-xl lg:text-lg" type="text" value={formData.subject} onChange={handleChange} required/>
              </div>
              <div className="form-field1 w-full 2xl:w-[80%] h-[150px] flex items-center border-b border-[var(--foreground)]">
                <textarea name="message" placeholder="Message" className="input-field outline-none w-full h-[90%] md:text-xl lg:text-lg scrollbar-none" value={formData.message} onChange={handleChange} required></textarea>
              </div>
              {status === "success" && <p className="text-green-600 text-sm">Message sent successfully!</p>}
              {status === "error" && <p className="text-red-600 text-sm">Something went wrong. Try again.</p>}
              <button type="submit" disabled={status === "loading"} className="sendMessage-btn w-[150px] h-[40px] 4xs:h-[45px] mobile:w-[180px] mobile:h-[53px] lg:w-[220px] lg:h-[60px] 2xl:w-[140px] 2xl:h-[38px] 5xl:w-[220px] 5xl:h-[60px] text-sm mobile:text-base lg:text-lg 2xl:text-base 5xl:text-lg  bg-[var(--foreground)] text-[var(--second-text-color)] rounded-xl cursor-pointer disabled:opacity-60">
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
          
    </section>
    </>
  )
}

export default Contact
