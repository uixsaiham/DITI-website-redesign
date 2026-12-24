import Icon from "./Icon";
import { FlightPath, Rotator } from "./HeroWidgets";
import HeroCanvas from "./HeroCanvas";

/**
 * APPROVED DESIGN (locked 24 Dec 2026): the hero background (aurora, grid, HeroCanvas)
 * and the left-side content (.hero-copy) are signed off by the client.
 * Do not change them without an explicit request. The right-side visual (FlightPath) is not locked.
 */
const titleWords: { text: string; grad?: boolean; br?: boolean }[] = [
  { text: "UK", grad: true },
  { text: "Bachelor's", grad: true },
  { text: "Degree", grad: true, br: true },
  { text: "in" },
  { text: "just" },
  { text: "3" },
  { text: "years." },
];

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-aurora" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <div className="hero-grid-bg" aria-hidden="true" />
      <HeroCanvas />

      <div className="site-wrap hero-layout">
        <div className="hero-copy">
          <p className="eyebrow" data-anim="fade-up">
            <span className="pulse-dot" /> Now recruiting for our launch intake
          </p>

          <h1 className="hero-title" data-split>
            {titleWords.map((w, i) => (
              <span key={i}>
                <span className="word">
                  <span className={w.grad ? "grad" : undefined} style={{ transitionDelay: `${120 + i * 80}ms` }}>
                    {w.text}
                  </span>
                </span>
                {w.br ? <br /> : " "}
              </span>
            ))}
          </h1>

          <p className="hero-rotator" data-anim="fade-up" data-delay="300">
            Specialise in <Rotator />
          </p>
          <p className="lead" data-anim="fade-up" data-delay="400">
            Start in Dhaka: study Year 1 and Year 2 in technology at DITI, then complete your final year with a UK
            university, in the UK or right here in Bangladesh.
          </p>

          <div className="hero-actions" data-anim="fade-up" data-delay="500">
            <a href="#apply" className="btn btn-gold btn-lg">
              <span>Book a free consultation</span>
              <Icon name="arrow" />
            </a>
            <a href="#pathway" className="btn btn-glass btn-lg">
              <span className="play">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span>How the 3-year pathway works</span>
            </a>
          </div>

          <ul className="hero-stats" data-anim="fade-up" data-delay="600">
            <li>
              <strong>
                £<span data-count="3000" data-format="comma">3,000</span>
              </strong>
              <span>per year in Dhaka</span>
            </li>
            <li>
              <strong>
                <span data-count="3">3</span> yrs
              </strong>
              <span>to a UK Bachelor&apos;s</span>
            </li>
            <li>
              <strong>
                <span data-count="8">8</span>
              </strong>
              <span>technology study areas</span>
            </li>
          </ul>
        </div>

        <div className="hero-visual" data-anim="zoom" data-delay="300">
          <div className="tilt" data-tilt data-tilt-max="6">
            <FlightPath />
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to content">
        <span />
      </a>
    </section>
  );
}
