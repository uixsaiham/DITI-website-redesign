"use client";

import { useState } from "react";
import { fees, instalments } from "@/data/content";
import Icon from "./Icon";
import SectionHead from "./SectionHead";

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
const annual = instalments.reduce((s, x) => s + x.amount, 0);

function PaymentPlanner() {
  const [paid, setPaid] = useState(-1); // index of last paid instalment
  const total = instalments.slice(0, paid + 1).reduce((s, x) => s + x.amount, 0);

  return (
    <div className="fee-card pay-planner">
      <div className="pp-head">
        <h3>Interactive payment plan</h3>
        <p>Tap each instalment to see how the annual {gbp(annual)} fee is paid.</p>
      </div>
      <div className="pp-steps" role="group" aria-label="Instalments">
        {instalments.map((s, i) => (
          <button
            key={i}
            className={`pp-step ${i <= paid ? "is-paid" : ""} ${i === paid ? "is-current" : ""}`}
            aria-pressed={i <= paid}
            onClick={() => setPaid(i === paid ? i - 1 : i)}
          >
            <span className="pp-n">{i + 1}</span>
            <b>{gbp(s.amount)}</b>
            <small>{s.label}</small>
          </button>
        ))}
      </div>
      <div className="pp-meter">
        <div className="pp-bar">
          <span style={{ width: `${(total / annual) * 100}%` }} />
          <i className="pp-mark" style={{ left: `${(fees.enrolmentMinimum / annual) * 100}%` }} title="Minimum before full enrolment" />
        </div>
        <div className="pp-readout">
          <span>
            <strong className="pp-paid">{gbp(total)}</strong> of {gbp(annual)} paid
          </span>
          <span className="pp-min">Enrolment minimum: {gbp(fees.enrolmentMinimum)}</span>
        </div>
      </div>
      <p key={paid} className="pp-msg flash" aria-live="polite">
        {paid < 0 ? "Select the first instalment to begin." : instalments[paid].msg}
      </p>
    </div>
  );
}

export default function Fees() {
  return (
    <section className="section section-soft" id="fees">
      <div className="site-wrap">
        <SectionHead
          kicker="Fees & payment"
          title={
            <>
              Clear fees. <span className="u-line">Staged payments.</span>
            </>
          }
          text="Transparent fee information from the start, with an instalment plan so families can spread the cost across the year."
        />

        <div className="fee-layout">
          <div className="fee-card" data-anim="fade-up">
            <h3>Tuition at a glance</h3>
            <ul className="fee-rows">
              <li>
                <span>
                  <b>Year 1</b> at DITI Dhaka
                </span>
                <strong>{gbp(fees.year1)}</strong>
              </li>
              <li>
                <span>
                  <b>Year 2</b> at DITI Dhaka
                </span>
                <strong>{gbp(fees.year2)}</strong>
              </li>
              <li>
                <span>
                  <b>Final-year</b> UK university top-up
                </span>
                <strong>{gbp(fees.topUp)}</strong>
              </li>
            </ul>
            <div className="fee-total">
              <span>Total tuition for your UK degree route</span>
              <strong>
                £<span data-count={fees.total} data-format="comma">{fees.total.toLocaleString("en-GB")}</span>
              </strong>
            </div>
            <p className="fine">The top-up fee is set by the partner university and may change. UK living costs (Route A) are not included.</p>
          </div>

          <div data-anim="fade-up" data-delay="100">
            <PaymentPlanner />
          </div>
        </div>

        <div className="scholar" data-anim="fade-up">
          <div className="scholar-icon">
            <Icon name="medal" />
          </div>
          <div className="scholar-copy">
            <h3>Scholarships &amp; early-bird offers</h3>
            <p>Take part in our scholarship competitions and early-bird registration campaigns to reduce your first-year fee.</p>
          </div>
          <a href="#apply" className="btn btn-navy">
            <span>Ask about scholarships</span>
          </a>
        </div>
      </div>
    </section>
  );
}
