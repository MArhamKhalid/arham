import Image from "next/image";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills2 from "./Components/Skills2";
// import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Showcase from "./Components/Showcase";
import Services from "./Components/Services";
import Contact from "./Components/Contact";

export default function Home() {
  return (
    <>
    <Hero/>
    <About/>
    <Skills2/>
    <Experience/>
    {/* <Skills/> */}
    <Showcase/>
    <Services/>
    <Contact/>
    </>
  );
}
