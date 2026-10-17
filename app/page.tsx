import Image from "next/image";
// import Floating3DBox from "./Components/utils/Floating3DBox"
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills2 from "./Components/Skills2";
// import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Showcase from "./Components/Showcase";
import Services from "./Components/Services";
import Contact from "./Components/Contact";

import { getPublishedProjects, getPublishedServices, getPublishedExperience, getProfileImage } from "@/lib/data";

export const revalidate = 300; // har 5 minute mein fresh (admin change par turant, neeche dekhein)

export default async function HomePage() {
  const [projects, services, experience, profileImage] = await Promise.all([
    getPublishedProjects(),
    getPublishedServices(),
    getPublishedExperience(),
    getProfileImage(),
    
  ]);
const realProjectCount = projects?.filter((p) => p.category !== "Coming Soon").length;
  return (
    <>
      {/* <Floating3DBox/> */}
      <Hero initialProfileImage={profileImage} />
      <About initialProjectCount={realProjectCount} />
      <Skills2 />
      <Experience initialExperience={experience} />
      <Showcase initialProjects={projects} />
      <Services initialServices={services} initialProjectCount={realProjectCount} />
      <Contact/>
    </>
  );
}
