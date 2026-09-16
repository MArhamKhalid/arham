import Banner from "../Components/banner/Banner";
import Skills2 from "../Components/Skills2";
import Skills from "../Components/Skills";

export default function SkillsPage() {
  return (
    <>
      <Banner heading="My Skills" subheading="Check it out" bannerStyle="bg-linear-to-t from-[var(--second-bg)] to-[var(--second-text-color)]" textColor="text-[var(--second-text-color)]"/>
      <Skills2 />
      {/* <Skills/> */}
    </>
  );
}