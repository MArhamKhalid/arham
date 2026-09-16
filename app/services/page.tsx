import Banner from "../Components/banner/Banner";
import Services from "../Components/Services";

export default function ServicesPage() {
  return (
    <>
      <Banner heading="Services" subheading="Check it out" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/>
      <Services />
    </>
  );
}