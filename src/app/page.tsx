import Effects from "@/components/Effects";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyDiti from "@/components/WhyDiti";
import Discover from "@/components/Discover";
import Facts from "@/components/Facts";
import Pathway from "@/components/Pathway";
import Statement from "@/components/Statement";
import UkBand from "@/components/UkBand";
import LifeAtDiti from "@/components/LifeAtDiti";
import Programmes from "@/components/Programmes";
import Fees from "@/components/Fees";
import Experience from "@/components/Experience";
import Campus from "@/components/Campus";
import { Admissions } from "@/components/InfoSections";
import Quality from "@/components/Quality";
import Audience from "@/components/Audience";
import Faq from "@/components/Faq";
import PhotoRibbon from "@/components/PhotoRibbon";
import Apply from "@/components/Apply";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Discover />
        <Facts />
        <WhyDiti />
        <Statement />
        <UkBand />
        <Pathway />
        <Programmes />
        <Fees />
        <Experience />
        <Audience />
        <LifeAtDiti />
        <Campus />
        <Quality />
        <Admissions />
        <Faq />
        <PhotoRibbon />
        <Apply />
      </main>
      <Footer />
      <Effects />
      <CookieConsent />
    </>
  );
}
