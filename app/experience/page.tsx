import Banner from "../Components/banner/Banner";
import Experience from "../Components/Experience";

export default function ExperiencePage() {
  return (
    <>
      <Banner heading="Experience" subheading="Check it out" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
      <Experience />
    </>
  );
}