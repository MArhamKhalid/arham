"use client";
import React, { useState } from 'react';

const Socialicons = [
    {
        iconPath: "fa-brands fa-linkedin-in",
        Sociallink: "https://www.linkedin.com/in/arhamkhalid2003/",
        iconName: "Linkedin"
    },
    {
        iconPath: "fa-brands fa-instagram",
        Sociallink: "#",
        iconName: "Instagram"
    },
    {
        iconPath: "fa-brands fa-facebook-f",
        Sociallink: "#",
        iconName: "Facebook"
    },
    {
        iconPath: "fa-brands fa-github",
        Sociallink: "https://github.com/arhamk12",
        iconName: "Github"
    },
];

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

      setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <section className="contact w-full h-max lg:h-dvh flex flex-col justify-center items-center px-6 py-16 md:px-14 lg:px-20 text-[var(--text-color)] bg-[var(--background)]" id="contact">
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-y-12">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start">
          <span className="text-sm uppercase tracking-widest text-[var(--foreground)] opacity-80 font-Rationale">Get in touch</span>
          <h2 className="text-6xl md:text-8xl font-bold font-BebasNeue tracking-wide">Contact Me</h2>
        </div>

        {/* Main Grid Container */}
        <div className="grid grid-cols-1 2xl:grid-cols-12 gap-8 items-stretch w-full">
          
          {/* Left Side: Social & Info Card */}
          <div className="2xl:col-span-5 relative border border-[var(--foreground)]/20 bg-[var(--foreground)]/5 p-8 md:p-12 rounded-3xl flex flex-col justify-between overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[var(--foreground)]/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex flex-col gap-y-8 z-10">
              <h1 className="text-4xl md:text-6xl font-bold font-BebasNeue tracking-wide leading-tight">
                Let's build something <span className="text-[var(--foreground)]">amazing</span> together.
              </h1>
              <p className="text-sm md:text-base opacity-75 font-Rationale">
                Feel free to reach out for collaborations, project inquiries, or just a friendly chat.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8 z-10">
              {Socialicons.map((Socialicon, i) => (
                <a 
                  key={i} 
                  href={Socialicon.Sociallink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-x-3 px-5 py-3 border border-[var(--foreground)]/30 rounded-full hover:border-[var(--foreground)] hover:bg-[var(--foreground)] transition-all duration-300"
                >
                  <i className={`${Socialicon.iconPath} text-sm text-[var(--foreground)] group-hover:text-[var(--background)] transition-colors`}></i>
                  <span className="text-sm font-medium font-Rationale text-[var(--foreground)] group-hover:text-[var(--background)]">{Socialicon.iconName}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Side: Modern Form Card */}
          <div className="2xl:col-span-7 border border-[var(--foreground)]/20 bg-[var(--foreground)]/5 p-8 md:p-12 rounded-3xl backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-y-6 w-full">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-y-2">
                  <label className="text-xs uppercase tracking-wider opacity-70 font-Rationale">Your Name</label>
                  <input 
                    name="name" 
                    placeholder="John Doe" 
                    className="w-full bg-transparent border-b border-[var(--foreground)]/30 focus:border-[var(--foreground)] outline-none py-3 text-base transition-colors" 
                    type="text" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required
                  />
                </div>
                <div className="flex flex-col gap-y-2">
                  <label className="text-xs uppercase tracking-wider opacity-70 font-Rationale">Your Email</label>
                  <input 
                    name="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-transparent border-b border-[var(--foreground)]/30 focus:border-[var(--foreground)] outline-none py-3 text-base transition-colors" 
                    type="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-y-2">
                <label className="text-xs uppercase tracking-wider opacity-70 font-Rationale">Subject</label>
                <input 
                  name="subject" 
                  placeholder="Project Inquiry" 
                  className="w-full bg-transparent border-b border-[var(--foreground)]/30 focus:border-[var(--foreground)] outline-none py-3 text-base transition-colors" 
                  type="text" 
                  value={formData.subject} 
                  onChange={handleChange} 
                  required
                />
              </div>

              <div className="flex flex-col gap-y-2">
                <label className="text-xs uppercase tracking-wider opacity-70 font-Rationale">Message</label>
                <textarea 
                  name="message" 
                  placeholder="Tell me about your project..." 
                  rows={4}
                  className="w-full bg-transparent border-b border-[var(--foreground)]/30 focus:border-[var(--foreground)] outline-none py-3 text-base resize-none scrollbar-none transition-colors" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required
                ></textarea>
              </div>

              {/* Submit Button with Inline Animation States */}
              <button 
                type="submit" 
                disabled={status === "loading" || status === "success"} 
                className={`w-full md:w-max min-w-[160px] px-8 py-4 font-medium rounded-2xl cursor-pointer transition-all duration-300 flex items-center justify-center gap-x-2 mt-2 ${
                  status === "success" 
                    ? "bg-green-600 text-white cursor-default scale-100" 
                    : status === "error"
                    ? "bg-red-600 text-white"
                    : "bg-[var(--foreground)] text-[var(--background)] hover:opacity-90 active:scale-95"
                } disabled:opacity-80`}
              >
                {status === "loading" && (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-[var(--background)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Sending...</span>
                  </>
                )}

                {status === "success" && (
                  <>
                    <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span>Sent Successfully!</span>
                  </>
                )}

                {status === "error" && (
                  <span>Failed! Try Again</span>
                )}

                {status === "idle" && (
                  <span>Send Message</span>
                )}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;