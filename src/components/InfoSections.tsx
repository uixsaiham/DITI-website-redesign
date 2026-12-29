import Image from "next/image";
import { admissionSteps, events } from "@/data/content";
import Icon from "./Icon";
import SectionHead from "./SectionHead";

/** Five bars climbing like the ones in the logo, filled up to this step. */
function Climb({ step }: { step: number }) {
  return (
    <svg className="stack-climb" viewBox="0 0 8.7 5" aria-hidden="true" data-anim="bars">
      {[1, 2, 3, 4, 5].map((n) => {
        const bar = { x: (n - 1) * 1.8, y: 5 - n, width: 1.5, height: n };
        return (
          <g key={n}>
            <rect {...bar} />
            {n <= step && <rect {...bar} data-done style={{ transitionDelay: `${n * 90}ms` }} />}
          </g>
        );
      })}
    </svg>
  );
}

export function Admissions() {
  return (
    <section className="section" id="admissions">
      <div className="site-wrap">
        <SectionHead
          title={
            <>
              Your journey starts <span className="u-line">in 5 steps</span>
            </>
          }
        />
        <ol className="stack">
          {admissionSteps.map((s, i) => (
            <li key={s.title} className="stack-card" style={{ ["--i" as string]: i }}>
              <span className="stack-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Climb step={i + 1} />
            </li>
          ))}
        </ol>
      </div>

      <div className="events">
        <div className="site-wrap events-head" data-anim="fade-up">
          <div>
            <h3>Ways to meet us</h3>
            <p>Dates will be announced soon. Register and we&apos;ll let you know.</p>
          </div>
          <a href="#apply" className="btn btn-navy">
            Register your interest <Icon name="arrow" />
          </a>
        </div>
        {/* A checkerboard of photos and colour: the logo's squares at full size */}
        <div className="ev-board">
          {events.map((e, i) => (
            <article key={e.title} className={`event ev-${i + 1}`}>
              <div className="ev-photo">
                <Image src={e.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                <span className="ev-bite" aria-hidden="true" />
              </div>
              <div className="ev-copy">
                <h4>{e.title}</h4>
                <p>{e.text}</p>
                <a href="#apply" className="ev-link">
                  Get notified <Icon name="arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
