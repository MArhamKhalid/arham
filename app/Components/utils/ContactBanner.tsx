import React from 'react'
import ContactSocialLinks from './ContactSocialLinks'

const ContactBanner = () => {
  return (
    <>
      <div className="2xl:col-span-5 relative border border-[var(--foreground)]/20 bg-[var(--foreground)]/5 p-6 4xs:p-8 md:p-12 rounded-3xl flex flex-col justify-between overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[var(--foreground)]/10 rounded-full blur-3xl pointer-events-none"></div>
          
        <div className="flex flex-col gap-y-6 md:gap-y-8 z-10">
          {/* Main Heading Updated: font-NeveraRegular & Proportional Responsive Font Sizes */}
          <h1 className="text-xl 4xs:text-2xl 2xs:text-3xl xs:text-3xl mobile:text-3xl md:text-4xl 2xl:text-4xl 5xl:text-5xl 8xl:text-5xl font-bold font-NeveraRegular tracking-wide leading-snug md:leading-tight">
            Let&apos;s build something <span className="text-[var(--foreground)]">amazing</span> together.
          </h1>
          
          <p className="text-xs 4xs:text-sm md:text-base opacity-75 font-Rationale">
            Feel free to reach out for collaborations, project inquiries, or just a friendly chat.
          </p>
        </div>

        {/* Social Links Container Intact */}
        <ContactSocialLinks 
          style='mt-8 grid grid-cols-2 justify-items-center 2xs:flex 2xs:flex-wrap 2xs:gap-4' 
          AnchorStyle='px-3 2xs:px-5 py-3' 
          IconStyle='' 
          NameText='hidden 2xs:block'
        />
      </div>
    </>
  )
}

export default ContactBanner