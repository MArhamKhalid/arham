import Banner from "../Components/banner/Banner";
import About from "../Components/About";
import InnerPage from "../Components/InnerPage";

export default function AboutPage() {
  return (
    <>
      <Banner heading="About Me" subheading="Learn more about who I am" textColor="text-[var(--text-color)]"/>
      <About />
      {/* <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/> */}
      <InnerPage/>
    </>
  );
}