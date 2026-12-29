"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { programmes, qualifications, site } from "@/data/content";
import Icon from "./Icon";

type Field = "name" | "phone" | "email" | "qualification" | "programme" | "consent";

const required: Field[] = ["name", "phone", "email", "qualification", "programme", "consent"];
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
/** Which answers are complete */
const answered = (form: HTMLFormElement) => {
  const data = new FormData(form);
  return required.filter((k) => {
    const v = String(data.get(k) ?? "").trim();
    return k === "email" ? isEmail(v) : !!v;
  });
};

const routeOptions = [
  { value: "A", label: "BD + UK" },
  { value: "B", label: "Full BD" },
  { value: "C", label: "Flexible" },
  { value: "unsure", label: "Not sure" },
];

const steps = [[0, 2], [1, 2], [1, 1], [2, 2], [2, 1], [2, 0]];

function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [selects, setSelects] = useState({ qualification: "", programme: "" });
  const [done, setDone] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const ok = answered(form);
    const next: Partial<Record<Field, boolean>> = {};
    required.forEach((k) => {
      if (!ok.includes(k)) next[k] = true;
    });
    setErrors(next);

    if (Object.keys(next).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }

    setStatus("sending");
    // TODO: send the form to your CRM / email service, e.g.
    // await fetch("/api/enquiry", { method: "POST", body: new FormData(form) });
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  };

  const reset = () => {
    formRef.current?.reset();
    setSelects({ qualification: "", programme: "" });
    setErrors({});
    setDone(0);
    setStatus("idle");
  };

  const clear = (k: Field) => errors[k] && setErrors((e) => ({ ...e, [k]: false }));
  const err = (k: Field) => (errors[k] ? "has-error" : "");

  return (
    <form ref={formRef} className={`enquiry ${status === "sent" ? "is-sent" : ""}`} noValidate onSubmit={onSubmit} onChange={(e) => setDone(answered(e.currentTarget).length)}>
      <div className="form-head">
        <div>
          <h3>Book a free consultation</h3>
          <p>Takes less than a minute.</p>
        </div>
        {/* The logo's staircase: one square fills for each answer */}
        <svg className="form-steps" viewBox="0 0 3 3" aria-hidden="true">
          {steps.map(([x, y], i) => (
            <rect key={i} className={i < done ? "on" : ""} x={x + 0.04} y={y + 0.04} width={0.92} height={0.92} />
          ))}
        </svg>
      </div>

      <div className={`fl ${err("name")}`}>
        <label htmlFor="f-name">Full name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" aria-invalid={!!errors.name} onInput={() => clear("name")} />
      </div>

      <div className="fl-row">
        <div className={`fl ${err("phone")}`}>
          <label htmlFor="f-phone">Phone / WhatsApp</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} onInput={() => clear("phone")} />
        </div>
        <div className={`fl ${err("email")}`}>
          <label htmlFor="f-email">Email</label>
          <input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} onInput={() => clear("email")} />
        </div>
      </div>

      <div className="fl-row">
        {(
          [
            { key: "qualification", label: "Current qualification", options: qualifications },
            { key: "programme", label: "Programme of interest", options: [...programmes.map((p) => p.title), "Not sure yet"] },
          ] as const
        ).map((s) => (
          <div key={s.key} className={`fl fl-select ${err(s.key)}`}>
            <label htmlFor={`f-${s.key}`}>{s.label}</label>
            <select
              id={`f-${s.key}`}
              name={s.key}
              value={selects[s.key]}
              aria-invalid={!!errors[s.key]}
              onChange={(e) => {
                setSelects((v) => ({ ...v, [s.key]: e.target.value }));
                clear(s.key);
              }}
            >
              <option value="" disabled>
                Choose one
              </option>
              {s.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="route-pick" role="radiogroup" aria-label="Preferred route">
        <span className="rp-label">Preferred route</span>
        <div className="rp-options">
        {routeOptions.map((r, i) => (
          <label key={r.value}>
            <input type="radio" name="route" value={r.value} defaultChecked={i === 0} />
            <span>{r.label}</span>
          </label>
        ))}
        </div>
      </div>

      <label className={`consent ${err("consent")}`}>
        <input type="checkbox" name="consent" onChange={() => clear("consent")} />
        <span>I agree to DITI contacting me about my enquiry, in line with the Data Protection &amp; Privacy Policy.</span>
      </label>

      <button type="submit" className={`btn btn-gold btn-lg ${status === "sending" ? "is-loading" : ""}`}>
        <span>{status === "sending" ? "Sending" : "Send enquiry"}</span>
        <Icon name="send" />
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {Object.values(errors).some(Boolean) ? "Please complete the highlighted fields." : ""}
      </p>

      <div className="form-success" aria-hidden={status !== "sent"}>
        <svg viewBox="0 0 52 52" className="check">
          <circle cx="26" cy="26" r="24" />
          <path d="M15 27l7 7 15-15" />
        </svg>
        <h3>Thank you!</h3>
        <p>An admissions advisor will contact you shortly.</p>
        <button type="button" className="btn btn-navy" onClick={reset} tabIndex={status === "sent" ? 0 : -1}>
          Send another enquiry
        </button>
      </div>
    </form>
  );
}

/* Stepped edge where the photo meets the crimson: column heights in squares */
const EDGE = [4, 3, 3, 2, 2, 1, 1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0];

export default function Apply() {
  const { campus, phone, email } = site.contact;

  return (
    <section className="apply" id="apply">
      <div className="apply-side">
        <div className="apply-photo">
          <Image src="/images/students-study-table.jpg" alt="South Asian students laughing together around a study table" fill sizes="(max-width: 1000px) 100vw, 50vw" />
          <svg viewBox="0 0 40 4" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
            {EDGE.map((h, x) => (
              <rect key={x} x={x - 0.02} y={4 - h} width={1.04} height={h + 0.1} />
            ))}
          </svg>
        </div>
        <div className="apply-copy">
          <h2>
            Your UK degree <br className="h-br" />
            <em>starts in Dhaka.</em>
          </h2>
          <p>
            Tell us a little about yourself and an admissions advisor will contact you to talk through programmes, routes,
            fees and scholarships.
          </p>
          <address>
            <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
            <a href={`mailto:${email}`}>{email}</a>
            <span>{campus}</span>
          </address>
        </div>
      </div>
      <div className="apply-form">
        <EnquiryForm />
      </div>
    </section>
  );
}
