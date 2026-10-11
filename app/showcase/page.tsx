import Banner from "../Components/banner/Banner";
import Showcase from "./Showcase";
import InnerPage from "../Components/InnerPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Project Showcase",
  description: "Selected web apps, landing pages and responsive websites built by Arham Khalid. Browse live projects.",
  path: "/showcase",
});

export default function ShowcasePage() {
  return (
    <>
      <Banner heading="Showcase" subheading="Check it out" textColor="text-[var(--text-color)]"/>
      <Showcase/>
      <InnerPage/>
    </>
  );
}