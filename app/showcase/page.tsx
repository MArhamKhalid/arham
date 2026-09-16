import Banner from "../Components/banner/Banner";
import Showcase from "./Showcase";
import SecondBanner from "../Components/secondbanner/SecondBanner"

export default function ShowcasePage() {
  return (
    <>
      <Banner heading="Showcase" subheading="Check it out" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
      <Showcase/>
      <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
    </>
  );
}