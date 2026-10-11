import Banner from "../Components/banner/Banner";
import Skills2 from "./Skills2";
import Skills from "../Components/Skills";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skills & Technologies",
  description: "Technologies Arham Khalid works with: HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, GSAP and Figma.",
  path: "/skill",
});

export default function SkillsPage() {
  return (
    <>
      <Banner heading="My Skills" subheading="Check it out" textColor="text-[var(--text-color)]"/>
      <Skills2 />
      <Skills/>
      {/* <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/> */}
    </>
  );
}