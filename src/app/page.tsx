import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Partners from "@/components/sections/Partners";
import ServicesFlywheel from "@/components/sections/ServicesFlywheel";
import TechPillars from "@/components/sections/TechPillars";
import Benefits from "@/components/sections/Benefits";
import GlobalProof from "@/components/sections/GlobalProof";
import Specs from "@/components/sections/Specs";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Partners />
        <ServicesFlywheel />
        <TechPillars />
        <Benefits />
        <GlobalProof />
        <Specs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
