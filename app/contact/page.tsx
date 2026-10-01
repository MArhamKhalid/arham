import Banner from "../Components/banner/Banner";
import Contact from "../Components/Contact";

export default function ContactPage() {
  return (
    <>
      <Banner heading="Contact Me" subheading="Check it out" textColor="text-[var(--second-text-color)]"/>
      <Contact />
    </>
  );
}