import Banner from "../Components/banner/Banner";
import Services from "./Services";
import InnerPage from "../Components/InnerPage";
import { pageMetadata } from "@/lib/seo";
import { getPublishedProjects, getPublishedServices, getPublishedExperience, getProfileImage } from "@/lib/data";

export const metadata = pageMetadata({
  title: "Services",
  description: "Web development, UI/UX design, responsive design, performance optimization and website maintenance services by Arham Khalid.",
  path: "/services",
});

export default async function ServicesPage() {
  const [projects, services] = await Promise.all([
    getPublishedProjects(),
    getPublishedServices(),
    
  ]);
const realProjectCount = projects?.filter((p) => p.category !== "Coming Soon").length;
  return (
    <>
      <Banner heading="Services" subheading="I provide modern web solutions with clean code, beautiful design and a focus on performance. Whether it's a website, UI/UX or custom project, I'm here to help bring your ideas to life." textColor="text-[var(--text-color)]"/>
      <Services initialServices={services} initialProjectCount={realProjectCount} />
      {/* <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/> */}
      <InnerPage/>
    </>
  );
}