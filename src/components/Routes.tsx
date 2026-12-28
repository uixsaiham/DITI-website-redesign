"use client";

import Image from "next/image";
import { routes } from "@/data/content";
import Icon from "./Icon";

/* carry the choice into the enquiry form */
const pickInForm = (id: string) => {
  const input = document.querySelector<HTMLInputElement>(`input[name="route"][value="${id.toUpperCase()}"]`);
  if (input) input.checked = true;
};

/* Stepped edge between photo and colour: column heights in squares, one pattern per route */
const EDGES: Record<string, string> = {
  a: "4332211100011000100110011000110001001100",
  b: "1100110001000112233443322110001000110011",
  c: "1001100112234432211001100100011001000110",
};

function Edge({ id }: { id: string }) {
  return (
    <svg className="rt-edge" viewBox="0 0 40 4" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      {[...EDGES[id]].map((h, x) => (
        <rect key={x} x={x - 0.02} y={4 - Number(h)} width={1.04} height={Number(h) + 1.2} />
      ))}
    </svg>
  );
}

/** Three routes, three photos, one plain sentence each. */
export default function Routes() {
  return (
    <div className="rt">
      <h3 className="rt-title site-wrap">Choose the route that suits you</h3>
      <div className="rt-panels">
        {routes.map((r) => (
          <article key={r.id} className={`rt-panel rt-${r.id}`}>
            <div className="rt-photo">
              <Image src={r.image} alt="" fill sizes="(max-width: 860px) 100vw, 34vw" />
              <Edge id={r.id} />
            </div>
            <div className="rt-copy">
              <span className="rt-label">{r.label}</span>
              <h4>{r.headline}</h4>
              <p>Best for {r.best}</p>
              <div className="rt-foot">
                <p>
                  <b>{r.figure}</b> {r.note}
                </p>
                <a href="#apply" className="rt-ask" onClick={() => pickInForm(r.id)}>
                  Ask about {r.label} <Icon name="arrow" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="rt-small site-wrap">The UK top-up is subject to partner university approval.</p>
    </div>
  );
}
