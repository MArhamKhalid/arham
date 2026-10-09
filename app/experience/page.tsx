"use client";
import Banner from "../Components/banner/Banner";
import Experience from "../Components/Experience";
import InnerPage from "../Components/InnerPage";

export default function ExperiencePage() {
  return (
    <>
      <Banner heading="Experience" subheading="Check it out" textColor="text-[var(--text-color)]"/>
      <Experience />
      {/* <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/> */}
      <InnerPage/>
    </>
  );
}