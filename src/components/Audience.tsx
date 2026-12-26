"use client";

import { useState } from "react";
import { audiences } from "@/data/content";
import Icon, { type IconName } from "./Icon";

const icons: IconName[] = ["cap", "users", "cpu", "briefcase", "route"];

/**
 * "Who DITI is for": an accordion on the left, a large navy panel on the right
 * that redraws for the open audience (number, icon and brand shapes move with it).
 */
export default function Audience() {
  const [active, setActive] = useState(0);
  const a = audiences[active];

  return (
    <section className="section section-soft" id="who">
      <div className="site-wrap who-split">
        <div className="who-copy">
          <p className="kicker" data-anim="fade-up">
            Who DITI is for
          </p>
          <h2 data-anim="fade-up" data-delay="100">
            Built for ambitious students <span className="u-line">and their families</span>
          </h2>

          <ul className="who-acc" data-anim="fade-up" data-delay="150">
            {audiences.map((item, i) => {
              const open = i === active;
              return (
                <li key={item.title} className={`who-item ${open ? "open" : ""}`}>
                  <button
                    type="button"
                    className="who-q"
                    id={`who-q-${i}`}
                    aria-expanded={open}
                    aria-controls={`who-a-${i}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="who-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="who-t">{item.title}</span>
                    <Icon name="chevron" className="who-chev" />
                  </button>
                  <div className="who-a" id={`who-a-${i}`} role="region" aria-labelledby={`who-q-${i}`}>
                    <div>
                      <p>{item.text}</p>
                      <a href="#apply" tabIndex={open ? 0 : -1}>
                        Talk to an advisor <Icon name="arrow" />
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="who-stage" data-anim="zoom" style={{ ["--w" as string]: active }} aria-hidden="true">
          <span className="ws-ring" />
          <span className="ws-sun" />
          <span className="ws-dots" />
          <span className="ws-big" key={`n-${active}`}>
            {String(active + 1).padStart(2, "0")}
          </span>
          <div className="ws-card" key={`c-${active}`}>
            <span className="ws-ico">
              <Icon name={icons[active]} />
            </span>
            <p className="ws-kicker">For {a.title.toLowerCase()}</p>
            <p className="ws-title">{a.title}</p>
            <p className="ws-text">{a.text}</p>
          </div>
          <div className="ws-steps">
            {audiences.map((x, i) => (
              <span key={x.title} className={i === active ? "on" : ""} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
