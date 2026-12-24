"use client";

import { useState } from "react";
import { faqs } from "@/data/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section section-soft" id="faq">
      <div className="site-wrap faq-layout">
        <div className="faq-intro">
          <p className="kicker" data-anim="fade-up">
            FAQ
          </p>
          <h2 data-anim="fade-up" data-delay="100">
            Questions families ask us
          </h2>
          <p data-anim="fade-up" data-delay="150">
            Can&apos;t find your answer? Our admissions team is happy to help.
          </p>
          <a href="#apply" className="btn btn-navy" data-anim="fade-up" data-delay="200">
            <span>Talk to admissions</span>
          </a>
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
