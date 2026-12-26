import { admissionSteps, amenities, events, facilities, quality } from "@/data/content";
import Icon, { type IconName } from "./Icon";
import SectionHead from "./SectionHead";

export function Campus() {
  const pins = [
    { cls: "p1", label: "Banani" },
    { cls: "p2", label: "Gulshan-1 edge" },
    { cls: "p3", label: "Mohakhali" },
  ];
  return (
    <section className="section" id="campus">
      <div className="site-wrap split">
        <div className="campus-map" data-anim="zoom" aria-hidden="true">
          <svg viewBox="0 0 480 400" className="map-svg">
            <defs>
              <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.3" fill="#C9D6EE" />
              </pattern>
            </defs>
            <rect width="480" height="400" rx="28" fill="#F5F7FB" />
            <rect width="480" height="400" rx="28" fill="url(#dots)" />
            <path className="road" d="M-10 300 C 120 260, 200 330, 490 220" />
            <path className="road" d="M150 -10 C 170 120, 120 250, 190 410" />
            <path className="road" d="M330 -10 C 300 120, 360 250, 320 410" />
            <path className="road thin" d="M-10 120 C 140 150, 300 80, 490 130" />
            <path className="lake" d="M220 160 c30 -20 70 -10 80 15 s-20 50 -50 45 s-50 -40 -30 -60z" />
          </svg>
          {pins.map((p) => (
            <div key={p.cls} className={`pin ${p.cls}`}>
              <span className="pin-dot" />
              <span className="pin-label">{p.label}</span>
            </div>
          ))}
          <span className="map-note">Illustrative: final address to be announced</span>
        </div>

        <div className="split-copy">
          <p className="kicker" data-anim="fade-up">
            Our campus
          </p>
          <h2 data-anim="fade-up" data-delay="100">
            A professional international study centre in Dhaka
          </h2>
          <p data-anim="fade-up" data-delay="150">
            Our flagship campus is planned for the Banani, Mohakhali or Gulshan-1 area: easy to reach, trusted by parents,
            with a strong international presence.
          </p>
          <div className="facility-grid">
            {facilities.map((f, i) => (
              <div key={f.label} className="facility" data-anim="fade-up" data-delay={String(i * 60)}>
                <strong>
                  <span data-count={f.value} data-format="comma">
                    {f.value.toLocaleString("en-GB")}
                  </span>
                </strong>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
          <ul className="amenities" data-anim="fade-up">
            {amenities.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Quality() {
  return (
    <section className="section section-dark" id="quality">
      <div className="dark-glow g2" aria-hidden="true" />
      <div className="site-wrap">
        <SectionHead
          light
          kicker="Quality & governance"
          title={
            <>
              A UK-style quality framework <span className="grad">from day one</span>
            </>
          }
          text="Strong academic governance protects your studies, supports partner university confidence and keeps students at the centre of every decision."
        />
        <div className="q-grid">
          {quality.map((q, i) => (
            <article key={q.title} className="q-card spotlight" data-anim="fade-up" data-delay={String(i * 100)}>
              <div className="q-icon">
                <Icon name={q.icon} />
              </div>
              <h3>{q.title}</h3>
              <ul>
                {q.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="q-note" data-anim="fade-up">
          Aligned with UK higher education quality expectations, partner university regulations and the requirements of
          relevant Bangladesh authorities.
        </p>
      </div>
    </section>
  );
}

const eventIcons: IconName[] = ["users", "terminal", "monitor", "building"];

export function Admissions() {
  return (
    <section className="section" id="admissions">
      <div className="site-wrap">
        <SectionHead
          kicker="Admissions"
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
              <div className="stack-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <span className="stack-icon">
                <Icon name={s.icon} />
              </span>
            </li>
          ))}
        </ol>

        <div className="events">
          <div className="events-head" data-anim="fade-up">
            <div>
              <p className="kicker">What&apos;s on</p>
              <h3>Ways to meet us</h3>
            </div>
            <a href="#apply" className="btn btn-navy">
              Register your interest <Icon name="arrow" />
            </a>
          </div>
          <div className="event-grid">
            {events.map((e, i) => (
              <article key={e.title} className={`event tone-${i % 4}`} data-anim="fade-up" data-delay={String(i * 80)}>
                <div className="ev-art" aria-hidden="true">
                  <span className="ev-shape" />
                  <span className="ev-icon">
                    <Icon name={eventIcons[i % eventIcons.length]} />
                  </span>
                </div>
                <div className="ev-body">
                  <div className="ev-meta">
                    <span className="ev-type">{e.type}</span>
                    <span className="ev-when">Dates announced soon</span>
                  </div>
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
      </div>
    </section>
  );
}
