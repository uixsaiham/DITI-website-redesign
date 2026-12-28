import Image from "next/image";
import { admissionSteps, amenities, events, facilities, quality } from "@/data/content";
import Icon from "./Icon";
import Pixels from "./Pixels";
import SectionHead from "./SectionHead";

export function Campus() {
  return (
    <section className="section" id="campus">
      <div className="site-wrap split">
        <div className="campus-photos" data-anim="zoom">
          <figure className="cp cp-main">
            <Image src="/images/campus-studio.jpg" alt="Bright open-plan study space with computers" fill sizes="(max-width: 1000px) 100vw, 380px" />
            <Pixels map="scatter" flip />
          </figure>
          <figure className="cp cp-a">
            <Image src="/images/campus-lab.jpg" alt="Student working in a technology lab" fill sizes="(max-width: 1000px) 50vw, 200px" />
          </figure>
          <figure className="cp cp-b">
            <Image src="/images/campus-library.jpg" alt="Student walking through a library" fill sizes="(max-width: 1000px) 50vw, 200px" />
          </figure>
          <div className="cp-areas">
            <Icon name="pin" />
            <span>
              <strong>Planned areas</strong>
              Banani · Gulshan-1 edge · Mohakhali
            </span>
          </div>
          <span className="cp-note">Illustrative images: final campus to be announced</span>
        </div>

        <div className="split-copy">
          <h2 data-anim="fade-up" data-delay="100">
            A professional international <br className="h-br" />study centre in Dhaka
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
