import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import FooterHeight from "@/components/FooterHeight";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Story from "@/components/sections/Story";
import Retreats from "@/components/sections/Retreats";
import Join from "@/components/sections/Join";
import Corporate from "@/components/sections/Corporate";
import Community from "@/components/sections/Community";
import Charity from "@/components/sections/Charity";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <Story />
        <Retreats />
        <Join />
        <Corporate />
        <Community />
        <Charity />
        <Contact />
      </main>
      <Footer />
      <Motion />
      <FooterHeight />
    </>
  );
}
