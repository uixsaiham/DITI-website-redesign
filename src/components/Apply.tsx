"use client";

import { useRef, useState, type FormEvent } from "react";
import { programmes, qualifications, site } from "@/data/content";
import Icon from "./Icon";

type Field = "name" | "phone" | "email" | "qualification" | "programme" | "consent";

const routeOptions = [
  { value: "A", label: "BD + UK" },
  { value: "B", label: "Full BD" },
  { value: "C", label: "Flexible" },
  { value: "unsure", label: "Not sure" },
];

function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [selects, setSelects] = useState({ qualification: "", programme: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Partial<Record<Field, boolean>> = {};
    (["name", "phone", "qualification", "programme"] as Field[]).forEach((k) => {
      if (!String(data.get(k) ?? "").trim()) next[k] = true;
    });
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = true;
    if (!data.get("consent")) next.consent = true;
    setErrors(next);

    if (Object.keys(next).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }

    setStatus("sending");
    // TODO: send `data` to your CRM / email service, e.g.
    // await fetch("/api/enquiry", { method: "POST", body: data });
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  };

  const reset = () => {
    formRef.current?.reset();
    setSelects({ qualification: "", programme: "" });
    setErrors({});
    setStatus("idle");
  };

  const clear = (k: Field) => errors[k] && setErrors((e) => ({ ...e, [k]: false }));
  const err = (k: Field) => (errors[k] ? "has-error" : "");

  return (
    <form ref={formRef} className={`enquiry ${status === "sent" ? "is-sent" : ""}`} noValidate onSubmit={onSubmit}>
      <div className="form-head">
        <h3>Book a free consultation</h3>
        <p>Takes less than a minute.</p>
      </div>

      <div className={`fl ${err("name")}`}>
        <input id="f-name" name="name" type="text" autoComplete="name" placeholder=" " onInput={() => clear("name")} />
        <label htmlFor="f-name">Full name</label>
      </div>

      <div className="fl-row">
        <div className={`fl ${err("phone")}`}>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder=" " onInput={() => clear("phone")} />
          <label htmlFor="f-phone">Phone / WhatsApp</label>
        </div>
        <div className={`fl ${err("email")}`}>
          <input id="f-email" name="email" type="email" autoComplete="email" placeholder=" " onInput={() => clear("email")} />
          <label htmlFor="f-email">Email</label>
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
            <select
              id={`f-${s.key}`}
              name={s.key}
              value={selects[s.key]}
              className={selects[s.key] ? "has-value" : ""}
              onChange={(e) => {
                setSelects((v) => ({ ...v, [s.key]: e.target.value }));
                clear(s.key);
              }}
            >
              <option value="" disabled hidden />
              {s.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <label htmlFor={`f-${s.key}`}>{s.label}</label>
          </div>
        ))}
      </div>

      <div className="route-pick" role="radiogroup" aria-label="Preferred route">
        <span className="rp-label">Preferred route</span>
        {routeOptions.map((r, i) => (
          <label key={r.value}>
            <input type="radio" name="route" value={r.value} defaultChecked={i === 0} />
            <span>{r.label}</span>
          </label>
        ))}
      </div>

      <label className={`consent ${err("consent")}`}>
        <input type="checkbox" name="consent" onChange={() => clear("consent")} />
        <span>I agree to DITI contacting me about my enquiry, in line with the Data Protection &amp; Privacy Policy.</span>
      </label>

      <button type="submit" className={`btn btn-gold btn-lg btn-block ${status === "sending" ? "is-loading" : ""}`}>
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

export default function Apply() {
  const contacts = [
    { icon: "pin" as const, label: "Campus", value: site.contact.campus },
    { icon: "phone" as const, label: "Phone / WhatsApp", value: site.contact.phone },
    { icon: "mail" as const, label: "Email", value: site.contact.email },
  ];

  return (
    <section className="section section-dark cta-section" id="apply">
      <div className="dark-glow g3" aria-hidden="true" />
      <div className="site-wrap contact-grid">
        <div className="contact-copy">
          <p className="kicker" data-anim="fade-up">
            Get started
          </p>
          <h2 data-anim="fade-up" data-delay="100">
            Your UK degree <span className="grad">starts in Dhaka.</span>
          </h2>
          <p data-anim="fade-up" data-delay="150">
            Tell us a little about yourself and an admissions advisor will contact you to talk through programmes, routes,
            fees and scholarships.
          </p>
          <ul className="contact-list">
            {contacts.map((c, i) => (
              <li key={c.label} data-anim="fade-up" data-delay={String(i * 80)}>
                <span className="cl-icon">
                  <Icon name={c.icon} />
                </span>
                <div>
                  <small>{c.label}</small>
                  {c.value}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div data-anim="fade-up" data-delay="100">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
