import Icon from "./Icon";
import { Rotator } from "./HeroWidgets";
import HeroStory from "./HeroStory";
import { fees, programmes } from "@/data/content";

const titleWords: { text: string; em?: boolean; br?: boolean }[] = [
  { text: "UK" },
  { text: "Bachelor's" },
  { text: "Degree", br: true },
  { text: "in" },
  { text: "just" },
  { text: "3", em: true },
  { text: "years.", em: true },
];

const stats = [
  { value: fees.year1, prefix: "£", format: "comma", label: "per year in Dhaka" },
  { value: 3, suffix: " yrs", label: "to a UK Bachelor's" },
  { value: programmes.length, label: "tech programmes" },
];

/** Hero copy; the interactive photo story around it lives in HeroStory. */
export default function Hero() {
  return (
    <HeroStory>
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
        Study Year 1 and Year 2 in technology at DITI in Dhaka, then complete your final year with a UK university, in
        the UK or right here in Bangladesh.
      </p>

      <div className="hero-actions" data-anim="fade-up" data-delay="500">
        <a href="#apply" className="btn btn-gold btn-lg">
          <span>Book a free consultation</span>
          <Icon name="arrow" />
        </a>
        <a href="#pathway" className="btn btn-glass btn-lg">
          <span>How the pathway works</span>
        </a>
      </div>

      <ul className="hero-stats" data-anim="fade-up" data-delay="600">
        {stats.map((s) => (
          <li key={s.label}>
            <b>
              {s.prefix}
              <span data-count={s.value} data-format={s.format}>
                {s.format ? s.value.toLocaleString("en-GB") : s.value}
              </span>
              {s.suffix}
            </b>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </HeroStory>
  );
}
