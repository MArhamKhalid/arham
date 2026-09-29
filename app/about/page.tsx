import Banner from "../Components/banner/Banner";
import About from "../Components/About";
import SecondBanner from "../Components/secondbanner/SecondBanner"

export default function AboutPage() {
  return (
    <>
      <Banner heading="About Me" subheading="Learn more about who I am" bannerStyle="bg-[var(--second-text-color)]" textColor="text-[var(--text-color)]"/>
      <About />
      <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
    </>
  );
}