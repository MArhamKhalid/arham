import Banner from "../Components/banner/Banner";
import About from "../Components/About";

export default function AboutPage() {
  return (
    <>
      <Banner heading="About Me" subheading="Learn more about who I am" bannerStyle="bg-[var(--second-text-color)]" textColor="text-[var(--text-color)]"/>
      <About />
    </>
  );
}