import Banner from "../Components/banner/Banner";
import About from "../Components/About";
import InnerPage from "../Components/InnerPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Me",
  description: "Learn about Arham Khalid, a Frontend Developer from Pakistan with a Software Engineering diploma, and how he builds modern, user-friendly websites.",
  path: "/about",
});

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