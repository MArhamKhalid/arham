import React from 'react'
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

const ContactSocialLinks = () => {
  return (
    <>
    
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
    </>
  )
}

export default ContactSocialLinks
