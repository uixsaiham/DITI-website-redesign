"use client";

import { useState } from "react";
import Image from "next/image";
import Pixels from "./Pixels";
import { faqs } from "@/data/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section section-soft" id="faq">
      <div className="site-wrap faq-layout">
        <div className="faq-intro">
          <h2 data-anim="fade-up" data-delay="100">
            Questions families ask us
          </h2>
          <p data-anim="fade-up" data-delay="150">
            Can&apos;t find your answer? Our admissions team is happy to help.
          </p>
          <a href="#apply" className="btn btn-navy" data-anim="fade-up" data-delay="200">
            <span>Talk to admissions</span>
          </a>
          <figure className="faq-photo" data-anim="fade-up" data-delay="250">
            <span className="faq-frame">
              <Image src="/images/faq-tablet.jpg" alt="A smiling woman looking something up on a tablet" fill sizes="(max-width: 1000px) 100vw, 440px" />
            </span>
            <Pixels map="scatter" cell={13} />
            <figcaption>
              <span className="faq-live" aria-hidden="true" />
              Free one-to-one consultations
            </figcaption>
          </figure>
        </div>

        <div className="faq" data-anim="fade-up">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <h3 className="faq-q">
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {f.q}
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
