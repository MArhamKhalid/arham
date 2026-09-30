import Banner from "../Components/banner/Banner";
import Skills2 from "./Skills2";
import Skills from "../Components/Skills";
import SecondBanner from "../Components/secondbanner/SecondBanner";

export default function SkillsPage() {
  return (
    <>
      <Banner heading="My Skills" subheading="Check it out" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
      <Skills2 />
      <Skills/>
      {/* <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/> */}
    </>
  );
}