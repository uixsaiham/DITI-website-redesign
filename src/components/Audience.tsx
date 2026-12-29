"use client";

import { useState } from "react";
import Image from "next/image";
import { audiences } from "@/data/content";
import Icon, { type IconName } from "./Icon";

const icons: IconName[] = ["cap", "users", "cpu", "briefcase", "route"];

/**
 * "Who DITI is for": an accordion on the left, a photo on the right for the
 * open audience. Nothing covers the photo: its title and buttons sit in a bar below.
 */
export default function Audience() {
  const [active, setActive] = useState(0);
  const a = audiences[active];

  return (
    <section className="section section-soft" id="who">
      <div className="site-wrap who-split">
        <div className="who-copy">
          <h2 data-anim="fade-up" data-delay="100">
            Built for ambitious students <br className="h-br" /><span className="u-line">and their families</span>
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

        <div className="who-stage" data-anim="zoom" aria-hidden="true">
          <div className="ws-view">
            {audiences.map((x, i) => (
              <div key={x.title} className={`ws-photo ${i === active ? "on" : ""}`}>
                <Image src={x.image} alt="" fill sizes="(max-width: 1000px) 150vw, 900px" style={{ objectPosition: x.at }} />
              </div>
            ))}
          </div>
          <div className="ws-bar">
            <p className="ws-title">{a.title}</p>
            <div className="ws-thumbs">
              {audiences.map((x, i) => (
                <button
                  key={x.title}
                  type="button"
                  tabIndex={-1}
                  className={`ws-thumb ${i === active ? "on" : ""}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                >
                  <Icon name={icons[i]} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
