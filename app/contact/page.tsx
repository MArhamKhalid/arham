import Banner from "../Components/banner/Banner";
import Contact from "./Contact";
import CalloutSection from "../gaming/Callout";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Arham Khalid for web development projects, collaborations and freelance opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Banner heading="Contact Me" subheading="Check it out" textColor="text-[var(--text-color)]"/>
      <Contact />
      <CalloutSection profileUrl=""/>
    </>
  );
}