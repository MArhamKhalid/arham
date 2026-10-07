"use client";

import { useState, useEffect } from "react";

type ContactSocialLinksProps = {
  style: string;
  AnchorStyle: string;
  IconStyle: string;
  NameText: string;
};

type Settings = {
  socialLinkedin: string | null;
  socialGithub: string | null;
  socialInstagram: string | null;
  socialFacebook: string | null;
};

const ContactSocialLinks = ({ style, AnchorStyle, IconStyle, NameText }: ContactSocialLinksProps) => {
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      const res = await fetch("/api/settings");
      const data = await res.json();
      setSettings(data);
    };
    fetchSettings();
  }, []);

  // Agar link database se nahi aaya (null/khali), "#" fallback use karo - icon phir bhi dikhega
  const socialIcons = [
    {
      iconPath: "fa-brands fa-linkedin-in",
      Sociallink: settings?.socialLinkedin || "#",
      iconName: "Linkedin",
    },
    {
      iconPath: "fa-brands fa-instagram",
      Sociallink: settings?.socialInstagram || "#",
      iconName: "Instagram",
    },
    {
      iconPath: "fa-brands fa-facebook-f",
      Sociallink: settings?.socialFacebook || "#",
      iconName: "Facebook",
    },
    {
      iconPath: "fa-brands fa-github",
      Sociallink: settings?.socialGithub || "#",
      iconName: "Github",
    },
  ];

  return (
    <div className={`flex flex-wrap gap-4 ${style} z-10`}>
      {socialIcons.map((Socialicon, i) => (
        <a
          key={i}
          href={Socialicon.Sociallink}
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex items-center gap-x-3 ${AnchorStyle} border border-[var(--foreground)]/30 rounded-full hover:border-[var(--foreground)] hover:bg-[var(--foreground)] transition-all hover:-translate-y-2 hover:scale-103 duration-300`}
        >
          <i className={`${Socialicon.iconPath} text-lg text-[var(--foreground)] group-hover:text-[var(--second-bg)] transition-colors ${IconStyle}`}></i>
          
          <span className={`text-sm font-medium font-Rationale text-[var(--foreground)] group-hover:text-[var(--second-bg)] ${NameText}`}>
            {Socialicon.iconName}
          </span>
        </a>
      ))}
    </div>
  );
};

export default ContactSocialLinks;