import Icon from "./Icon";
import { FlightPath, Rotator } from "./HeroWidgets";
import HeroCanvas from "./HeroCanvas";

/**
 * Hero (SOAS / Stanford-led redesign, 26 Dec 2026).
 * The dark animated backdrop (aurora, grid, HeroCanvas) stands in for full-bleed photography;
 * the message sits in a gold editorial block, with the Dhaka → UK flight path on the right.
 */
const titleWords: { text: string; em?: boolean; br?: boolean }[] = [
  { text: "UK" },
  { text: "Bachelor's" },
  { text: "Degree", br: true },
  { text: "in" },
  { text: "just" },
  { text: "3", em: true },
  { text: "years.", em: true },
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
        <div className="hero-block">
          <span className="hb-ring" aria-hidden="true" />
          <p className="eyebrow" data-anim="fade-up">
            <span className="pulse-dot" /> Now recruiting for our launch intake
          </p>

          <h1 className="hero-title" data-split>
            {titleWords.map((w, i) => (
              <span key={i}>
                <span className="word">
                  <span className={w.em ? "hero-em" : undefined} style={{ transitionDelay: `${120 + i * 80}ms` }}>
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
            <a href="#apply" className="btn btn-navy btn-lg">
              <span>Book a free consultation</span>
              <Icon name="arrow" />
            </a>
            <a href="#pathway" className="hero-link">
              <span className="play">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span>How the 3-year pathway works</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" data-anim="zoom" data-delay="300">
          <div className="tilt" data-tilt data-tilt-max="6">
            <FlightPath />
          </div>
        </div>
      </div>
    </section>
  );
}
