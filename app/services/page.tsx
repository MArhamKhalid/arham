import Banner from "../Components/banner/Banner";
import Services from "../Components/Services";
import SecondBanner from "../Components/secondbanner/SecondBanner";

export default function ServicesPage() {
  return (
    <>
      <Banner heading="Services" subheading="Check it out" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
      <Services />
      <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
    </>
  );
}