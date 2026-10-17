
import Banner from "../Components/banner/Banner";
import Experience from "./Experience";
import InnerPage from "../Components/InnerPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Experience",
  description: "Work experience and hands-on projects of Arham Khalid: internship, personal projects and real-world website builds.",
  path: "/experience",
});
export default function ExperiencePage() {
  return (
    <>
      <Banner heading="Experience" subheading="My professional journey so far, where I've gained hands-on experience, built real projects and continually grown my skills." textColor="text-[var(--text-color)]"/>
      <Experience />
      {/* <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/> */}
      <InnerPage/>
    </>
  );
}