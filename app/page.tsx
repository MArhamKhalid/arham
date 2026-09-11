import Image from "next/image";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Showcase from "./Components/Showcase";
import Contact from "./Components/Contact";

export default function Home() {
  return (
    <>
    <Hero/>
    <About/>
    <Skills/>
    <Showcase/>
    <Contact/>
    </>
  );
}
