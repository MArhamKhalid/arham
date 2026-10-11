"use client";
import React, { useState } from 'react';
import DotsBackground from './background animations/Background';
import ContactBanner from './utils/ContactBanner';
import Form from './utils/Form';

const Contact = () => {
  return (
    <section className="contact w-full h-max flex flex-col justify-center items-center px-6 py-16 md:px-14 lg:px-20 lg:py-25 text-[var(--text-color)] bg-[var(--background)] relative" id="contact">
      <DotsBackground/>
      <div className="w-full max-w-7xl 9xl:max-w-[1600px] mx-auto flex flex-col gap-y-6 z-1">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start gap-y-2">
          {/* Sub-label font size adjusted */}
          <span className="text-xs 4xs:text-sm md:text-base capitalize text-[var(--foreground)] font-medium font-Rationale">
            Get in touch
          </span>

          {/* Main Heading Updated: font-BebasNeue -> font-NeveraRegular */}
          <h2 className="text-3xl 4xs:text-4xl 2xs:text-5xl mobile:text-6xl md:text-7xl lg:text-7xl  2xl:text-[63px] 4xl:text-[70px] 5xl:text-[65px] 6xl:text-[63px]  8xl:text-[87px] font-bold font-NeveraRegular tracking-wide leading-tight">
            Contact Me
          </h2>
        </div>

        {/* Main Grid Container Intact */}
        <div className="grid grid-cols-1 2xl:grid-cols-12 gap-8 items-stretch w-full">
          
          {/* Left Side: Social & Info Card */}
          <ContactBanner/>

          {/* Right Side: Modern Form Card */}
          <Form style=''/>

        </div>
      </div>
    </section>
  );
};

export default Contact;