import Image from "next/image";
import { quality } from "@/data/content";
import { StepEdge } from "./Steps";

/* One photo and one stepped edge per group, in the same order as `quality` */
const looks = [
  { src: "/images/boardroom.jpg", alt: "A board meeting around a long table", at: "50% 85%", edge: "4332211100110001001100011000110010001100" },
  { src: "/images/students-reading.jpg", alt: "Two students with backpacks reading together", at: "72% 40%", edge: "0011000110001001100011001000110011122334" },
  { src: "/images/policy-document.jpg", alt: "A printed policy in a ring folder with a pen", at: "50% 45%", edge: "1001100011000110112233433221100110001001" },
];

/** Three joined panels: a photo stepping down into flat colour, then the group with all five points. */
export default function Quality() {
  return (
    <section className="section-dark quality" id="quality">
      <div className="site-wrap q-head">
        <h2 data-anim="fade-up">
          A UK-style quality <br className="h-br" />
          framework <span className="u-line">from day one</span>
        </h2>
        <p data-anim="fade-up" data-delay="100">
          Strong academic governance protects your studies, supports partner university confidence and keeps students at the
          centre of every decision.
        </p>
      </div>
      <div className="q-panels">
        {quality.map((q, i) => (
          <article key={q.title} className="q-panel">
            <div className="q-photo">
              <Image src={looks[i].src} alt={looks[i].alt} fill sizes="(max-width: 1000px) 100vw, 34vw" style={{ objectPosition: looks[i].at }} />
              <StepEdge heights={looks[i].edge} />
            </div>
            <div className="q-text">
              <h3>{q.title}</h3>
              <ul>
                {q.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <p className="site-wrap q-note">
        Aligned with UK higher education quality expectations, partner university regulations and the requirements of relevant
        Bangladesh authorities.
      </p>
    </section>
  );
}
