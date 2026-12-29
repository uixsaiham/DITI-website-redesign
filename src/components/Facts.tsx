import type { ReactNode } from "react";
import Image from "next/image";
import { fees, programmes } from "@/data/content";
import Icon from "./Icon";
import Pixels from "./Pixels";
import SectionHead from "./SectionHead";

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

/** "Why choose DITI?": oversized statements that alternate left and right, each with a pixel-edged photo. */
export default function Facts() {
  return (
    <section className="section section-soft facts" id="why">
      <div className="site-wrap">
        <SectionHead title={<>Why choose <span className="u-line">DITI?</span></>} />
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
