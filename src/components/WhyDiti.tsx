import Image from "next/image";
import Pixels from "./Pixels";
import SectionHead from "./SectionHead";
import { JourneyStage, SubjectStrips } from "./WhyVisuals";

export default function WhyDiti() {
  return (
    <section className="section" id="about">
      <div className="site-wrap">
        <SectionHead
          title={
            <>
              UK-quality education, <br className="h-br" /><span className="u-line">without three full years</span> of UK costs
            </>
          }
          text="Many families want a UK degree but can't afford three years of fees and living costs abroad. DITI brings the first two years to Dhaka, with a clear route to a UK university award."
        />

        <JourneyStage />

        <div className="why-grid">
          <SubjectStrips />

          <article className="why-card why-quality" data-anim="fade-up" data-delay="100">
            <div className="why-photo">
              <Image src="/images/why-library.jpg" alt="Library aisle lined with bookshelves" fill sizes="(max-width: 640px) 100vw, 420px" />
              <Pixels map="stairs" />
            </div>
            <h3>UK-aligned quality</h3>
            <p>A UK-style quality framework from day one, built around partner university and Bangladesh requirements.</p>
          </article>

          <article className="why-card why-career" data-anim="fade-up" data-delay="200">
            <div className="why-pixels">
              <Image src="/images/life-industry.jpg" alt="A speaker talking to a group in a modern workspace" fill sizes="(max-width: 640px) 100vw, 420px" />
            </div>
            <h3>Career-ready</h3>
            <p>Employer links, internships, live technology projects and career events.</p>
          </article>
        </div>
        <p className="why-note">UK top-up subject to partner university approval. Illustrative photography.</p>
      </div>
    </section>
  );
}
