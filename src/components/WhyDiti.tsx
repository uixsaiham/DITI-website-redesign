import { fees, subjects } from "@/data/content";
import Icon from "./Icon";
import SectionHead from "./SectionHead";

export function Marquee() {
  const words = ["Learn", "Innovate", "Transform"];
  return (
    <section className="marquee-wrap" aria-label="Subjects we teach">
      <div className="marquee">
        <div className="marquee-track">
          {[...subjects, ...subjects].map((s, i) => (
            <span key={i} aria-hidden={i >= subjects.length || undefined}>
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="marquee marquee-rev" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 6 }).flatMap((_, r) => words.map((w) => <span key={`${r}-${w}`}>{w}</span>))}
        </div>
      </div>
    </section>
  );
}

const pct = (n: number) => `${((n / fees.topUp) * 100).toFixed(1)}%`;

export default function WhyDiti() {
  return (
    <section className="section" id="about">
      <div className="site-wrap">
        <SectionHead
          kicker="Why DITI"
          title={
            <>
              UK-quality education, <span className="u-line">without three full years</span> of UK costs
            </>
          }
          text="Many families want a UK degree but can't afford three years of fees and living costs abroad. DITI brings the first two years to Dhaka, with a clear route to a UK university award."
        />

        <div className="bento">
          <article className="bento-card b-afford spotlight" data-anim="fade-up">
            <div className="b-icon">
              <Icon name="dollar" />
            </div>
            <h3>Affordable by design</h3>
            <p>Two years in Dhaka at £3,000 per year, then your final year with a UK university.</p>
            <div className="cost-bars" aria-label="Tuition breakdown">
              {[
                { label: "Year 1", v: fees.year1 },
                { label: "Year 2", v: fees.year2 },
                { label: "Top-up", v: fees.topUp, gold: true },
              ].map((b) => (
                <div key={b.label} className={`cb ${b.gold ? "cb-gold" : ""}`}>
                  <span className="cb-label">{b.label}</span>
                  <span className="cb-bar">
                    <i style={{ ["--w" as string]: pct(b.v) }} />
                  </span>
                  <b>£{b.v.toLocaleString("en-GB")}</b>
                </div>
              ))}
            </div>
            <p className="b-total">
              Total tuition{" "}
              <strong>
                £<span data-count={fees.total} data-format="comma">{fees.total.toLocaleString("en-GB")}</span>
              </strong>
            </p>
          </article>

          <article className="bento-card b-tech spotlight" data-anim="fade-up" data-delay="100">
            <div className="b-icon">
              <Icon name="terminal" />
            </div>
            <h3>Technology-focused</h3>
            <p>Not a general business college. A specialist centre for computing, AI, cyber security, data and digital careers.</p>
            <div className="orbit" aria-hidden="true">
              <span className="orbit-core">DITI</span>
              <span className="orbit-ring r1">
                <i>AI</i>
                <i>Data</i>
              </span>
              <span className="orbit-ring r2">
                <i>Cyber</i>
                <i>Code</i>
                <i>Cloud</i>
              </span>
            </div>
          </article>

          <article className="bento-card b-uk spotlight" data-anim="fade-up" data-delay="150">
            <div className="b-icon">
              <Icon name="cap" />
            </div>
            <h3>UK-aligned quality</h3>
            <p>A UK-style quality framework from day one, built around partner university and Bangladesh requirements.</p>
          </article>

          <article className="bento-card b-career spotlight" data-anim="fade-up" data-delay="200">
            <div className="b-icon">
              <Icon name="briefcase" />
            </div>
            <h3>Career-ready</h3>
            <p>Employer links, internships, live technology projects and career events.</p>
          </article>

        </div>
      </div>
    </section>
  );
}
