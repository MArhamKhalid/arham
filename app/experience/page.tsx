import Banner from "../Components/banner/Banner";
import Experience from "../Components/Experience";
import SecondBanner from "../Components/secondbanner/SecondBanner";

export default function ExperiencePage() {
  return (
    <>
      <Banner heading="Experience" subheading="Check it out" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
      <Experience />
      <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
    </>
  );
}