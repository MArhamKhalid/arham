import Banner from "../Components/banner/Banner";
import Showcase from "../Components/Showcase";

export default function ShowcasePage() {
  return (
    <>
      <Banner heading="Showcase" subheading="Check it out" bannerStyle="bg-linear-to-t from-[var(--second-bg)] to-[var(--second-text-color)]" textColor="text-[var(--second-text-color)]"/>
      <Showcase />
    </>
  );
}