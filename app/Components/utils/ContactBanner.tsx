import React from 'react'
import ContactSocialLinks from './ContactSocialLinks'


const ContactBanner = () => {
  return (
    <>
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
              <ContactSocialLinks style='mt-8 grid grid-cols-2 justify-items-center 2xs:flex 2xs:flex-wrap 2xs:gap-4' AnchorStyle='px-3 2xs:px-5 py-3' IconStyle='' NameText='hidden 2xs:block'/>

          </div>
      
    </>
  )
}

export default ContactBanner
