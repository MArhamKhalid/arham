import Banner from "../Components/banner/Banner";
import Showcase from "./Showcase";
import InnerPage from "../Components/InnerPage";

export default function ShowcasePage() {
  return (
    <>
      <Banner heading="Showcase" subheading="Check it out" textColor="text-[var(--text-color)]"/>
      <Showcase/>
      <InnerPage/>
    </>
  );
}