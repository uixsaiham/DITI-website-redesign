import Effects from "@/components/Effects";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyDiti, { Marquee } from "@/components/WhyDiti";
import Pathway from "@/components/Pathway";
import Statement from "@/components/Statement";
import Programmes from "@/components/Programmes";
import Fees from "@/components/Fees";
import Experience from "@/components/Experience";
import { Admissions, Audience, Campus, Quality } from "@/components/InfoSections";
import Faq from "@/components/Faq";
import Apply from "@/components/Apply";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <WhyDiti />
        <Statement />
        <Pathway />
        <Programmes />
        <Fees />
        <Experience />
        <Audience />
        <Campus />
        <Quality />
        <Admissions />
        <Faq />
        <Apply />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
