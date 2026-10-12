import Banner from "../Components/banner/Banner";
import About from "../Components/About";
import InnerPage from "../Components/InnerPage";
import { pageMetadata } from "@/lib/seo";
import { getPublishedProjects, getPublishedServices} from "@/lib/data";

export const revalidate = 300; // har 5 minute mein fresh (admin change par turant, neeche dekhein)

export const metadata = pageMetadata({
  title: "About Me",
  description: "Learn about Arham Khalid, a Frontend Developer from Pakistan with a Software Engineering diploma, and how he builds modern, user-friendly websites.",
  path: "/about",
});

export default async function AboutPage() {
  const [projects, services] = await Promise.all([
    getPublishedProjects(),
    getPublishedServices(),
    
  ]);
const realProjectCount = projects?.filter((p) => p.category !== "Coming Soon").length;
  return (
    <>
      <Banner heading="About Me" subheading="Learn more about who I am" textColor="text-[var(--text-color)]"/>
      <About initialProjectCount={realProjectCount} />
      {/* <SecondBanner heading="Lets Build Something" subheading="Any Idea?" bannerStyle="bg-[var(--background)]" textColor="text-[var(--text-color)]"/> */}
      <InnerPage/>
    </>
  );
}