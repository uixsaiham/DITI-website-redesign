import Image from "next/image";
import { experience } from "@/data/content";
import Pixels from "./Pixels";

/** Drawn width of each photo on large screens: a tall column crops a wide picture, so it needs a bigger file */
const photoWidths = [400, 430, 700, 440];

/** "Launchpad": four photo columns that climb like the bars in the DITI logo, with the heading in the space above. */
export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="site-wrap">
        <div className="climb">
          <div className="climb-head">
            <h2 data-anim="fade-up">
              More than lectures: <br className="h-br" />a <span className="u-line">launchpad</span> for digital careers
            </h2>
            <p data-anim="fade-up" data-delay="100">
              At DITI, employability is part of the course. You&apos;ll build a portfolio, meet employers and practise the skills
              the industry is hiring for.
            </p>
          </div>
          {experience.map((s, i) => (
            <article key={s.title} className={`rung rung-${i + 1}`} data-anim="rise" data-delay={String(i * 130)}>
              {/* The rise clips this inner layer: a clipped [data-anim] element never counts as on screen */}
              <div className="rung-in">
                <div className="rung-photo">
                  <Image src={s.image} alt={s.alt} fill sizes={`(max-width: 640px) 110vw, (max-width: 1000px) 60vw, ${photoWidths[i]}px`} style={{ objectPosition: s.focus }} />
                  {i > 0 && <Pixels map="scatter" cell={10 + i * 3} flip />}
                </div>
                <div className="rung-copy">
                  <h3>{s.title}</h3>
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="why-note">Illustrative photography</p>
      </div>
    </section>
  );
}
