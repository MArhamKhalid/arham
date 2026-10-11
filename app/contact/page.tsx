import Banner from "../Components/banner/Banner";
import Contact from "./Contact";
import CalloutSection from "../gaming/Callout";

export default function ContactPage() {
  return (
    <>
      <Banner heading="Contact Me" subheading="Check it out" textColor="text-[var(--text-color)]"/>
      <Contact />
      <CalloutSection profileUrl=""/>
    </>
  );
}