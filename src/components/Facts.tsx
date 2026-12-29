import type { ReactNode } from "react";
import Image from "next/image";
import { fees, programmes } from "@/data/content";
import Icon from "./Icon";
import Pixels from "./Pixels";

type Fact = {
  text: ReactNode;
  note: string;
  link: { href: string; label: string };
  image: string;
  /** Which part of the photo stays in view */
  focus: string;
  map: "stairs" | "scatter";
  cell: number;
};

const facts: Fact[] = [
  {
    text: <>A UK Bachelor&apos;s degree <em>in 3 years</em></>,
    note: "Two years at DITI, then a UK university top-up year, subject to partner approval",
    link: { href: "#pathway", label: "See the pathway" },
    image: "/images/graduate-portrait.jpg",
    focus: "50% 30%",
    map: "stairs",
    cell: 26,
  },
  {
    text: <><em>£{fees.year1.toLocaleString("en-GB")} a year</em> for two years in Dhaka</>,
    note: "Tuition for Year 1 and Year 2, each paid in 4 instalments",
    link: { href: "#fees", label: "View fees" },
    image: "/images/dhaka-river.jpg",
    focus: "50% 60%",
    map: "scatter",
    cell: 24,
  },
  {
    text: <>From AI to games: <em>{programmes.length} technology programmes</em></>,
    note: "Computing, cyber security, software, data, business and a foundation year",
    link: { href: "#programmes", label: "Explore programmes" },
    image: "/images/developer-monitors.jpg",
    focus: "35% 40%",
    map: "stairs",
    cell: 20,
  },
];

/** The name answers the question. Letters are the ones in the logo lettering, 12 squares tall. */
const letters = [
  {
    ink: "M0 0h9v1h2v2h1v6h-1v2H9v1H0zM3 3v6h2V7h2V5h2V3z",
    accent: "M7 2.8h2.2v2.4H7z",
    word: "Dhaka",
    text: "Your first two years close to home, without UK living costs.",
  },
  { ink: "M0 0h3.2v12H0z", word: "Institute", text: "A UK-style quality framework and strong academic support from day one." },
  { ink: "M0 0h10.4v3.2H6.8V12H3.6V3.2H0z", word: "Technology", text: "Specialist courses in computing, AI, cyber security, software and data." },
  {
    ink: "M0 4.2h3.2V12H0z",
    accent: "M0 0h3.2v3.2H0z",
    word: "Innovation",
    text: "Live projects, internships and employer links that build your career.",
  },
];

/** "Why choose DITI?": the four letters of the name, then oversized statements that alternate left and right, each with a pixel-edged photo. */
export default function Facts() {
  return (
    <section className="section section-soft facts" id="why">
      <div className="site-wrap">
        <div className="why-head">
          <h2 data-anim="fade-up">
            Why choose <span className="u-line">DITI?</span>
          </h2>
          <p data-anim="fade-up" data-delay="100">
            The answer is in our name: a technology institute in Dhaka, with a clear route to a UK university degree.
          </p>
        </div>
        <ul className="why-name">
          {letters.map((l, i) => (
            <li key={l.word} data-anim="letter" data-delay={i * 120}>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d={l.ink} />
                {l.accent && <path className="why-accent" d={l.accent} />}
              </svg>
              <div>
                <h3>{l.word}</h3>
                <p>{l.text}</p>
              </div>
            </li>
          ))}
        </ul>
        {facts.map((f, i) => (
          <article className="fact" key={f.image}>
            <div className="fact-copy" data-anim="fade-up">
              <h3>{f.text}</h3>
              <p>{f.note}</p>
              <a href={f.link.href}>
                {f.link.label} <Icon name="arrow" />
              </a>
            </div>
            <div className="fact-photo" data-anim="fade-up" data-delay="120">
              <Image src={f.image} alt="" fill sizes="(max-width: 860px) 100vw, 460px" style={{ objectPosition: f.focus }} />
              {/* The broken edge always faces the statement */}
              <Pixels map={f.map} cell={f.cell} flip={i % 2 === 0} />
            </div>
          </article>
        ))}
        <p className="why-note">Illustrative photography</p>
      </div>
    </section>
  );
}
