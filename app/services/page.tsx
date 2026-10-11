import Banner from "../Components/banner/Banner";
import Services from "../Components/Services";
import InnerPage from "../Components/InnerPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description: "Web development, UI/UX design, responsive design, performance optimization and website maintenance services by Arham Khalid.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Banner heading="Services" subheading="Check it out" textColor="text-[var(--text-color)]"/>
      <Services />
      {/* <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/> */}
      <InnerPage/>
    </>
  );
}