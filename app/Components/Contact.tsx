"use client";
import React, { useState } from 'react';
import DotsBackground from './background animations/Background';
import ContactBanner from './utils/ContactBanner';
import Form from './utils/Form';


// const Socialicons = [
//     {
//         iconPath: "fa-brands fa-linkedin-in",
//         Sociallink: "https://www.linkedin.com/in/arhamkhalid2003/",
//         iconName: "Linkedin"
//     },
//     {
//         iconPath: "fa-brands fa-instagram",
//         Sociallink: "#",
//         iconName: "Instagram"
//     },
//     {
//         iconPath: "fa-brands fa-facebook-f",
//         Sociallink: "#",
//         iconName: "Facebook"
//     },
//     {
//         iconPath: "fa-brands fa-github",
//         Sociallink: "https://github.com/arhamk12",
//         iconName: "Github"
//     },
// ];

const Contact = () => {
  // const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  // const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  //   setFormData({ ...formData, [e.target.name]: e.target.value });
  // };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setStatus("loading");

  //   try {
  //     const res = await fetch("/api/contact", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(formData),
  //     });
  //     await fetch("/api/messages", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(formData),
  //     });

  //     if (!res.ok) throw new Error("Failed to send");

  //     setStatus("success");
  //     setFormData({ name: "", email: "", subject: "", message: "" });

  //     setTimeout(() => setStatus("idle"), 3000);
  //   } catch (error) {
  //     setStatus("error");
  //     setTimeout(() => setStatus("idle"), 3000);
  //   }
  // };

  return (
    <section className="contact w-full h-max  flex flex-col justify-center items-center px-6 py-16 md:px-14 lg:px-20 lg:py-25 text-[var(--text-color)] bg-[var(--background)] relative" id="contact">
      <DotsBackground/>
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-y-6 z-1">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start">
          <span className="text-sm uppercase tracking-widest text-[var(--foreground)] opacity-80 font-Rationale">Get in touch</span>
          <h2 className="text-6xl md:text-8xl font-bold font-BebasNeue tracking-wide">Contact Me</h2>
        </div>

        {/* Main Grid Container */}
        <div className="grid grid-cols-1 2xl:grid-cols-12 gap-8 items-stretch w-full">
          
          {/* Left Side: Social & Info Card */}
          <ContactBanner/>

          {/* Right Side: Modern Form Card */}
          <Form/>

        </div>
      </div>
    </section>
  );
};

export default Contact;