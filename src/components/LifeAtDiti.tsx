import Image from "next/image";
import Icon from "./Icon";
import SectionHead from "./SectionHead";

const stories = [
  {
    img: "/images/life-together.jpg",
    alt: "Three students laughing together around a laptop",
    tag: "Community",
    title: "Learn together",
    text: "Group projects, shared study spaces and a community built around technology.",
    href: "#experience",
  },
  {
    img: "/images/life-industry.jpg",
    alt: "A speaker giving a talk to a group in a modern workspace",
    tag: "Careers",
    title: "Meet the industry",
    text: "Employer talks, career events and live projects with technology companies.",
    href: "#experience",
  },
  {
    img: "/images/life-graduate.jpg",
    alt: "Graduates throwing their caps in the air",
    tag: "Progression",
    title: "Graduate with a UK award",
    text: "Top up to a UK Bachelor's in your final year, subject to partner approval.",
    href: "#pathway",
  },
  {
    img: "/images/life-support.jpg",
    alt: "Students working together in a library",
    tag: "Support",
    title: "Support at every step",
    text: "Academic guidance from your first class to graduation day.",
    href: "#admissions",
  },
];

/** Photo story mosaic (Stanford / Ravensbourne pattern). */
export default function LifeAtDiti() {
  return (
    <section className="section section-dark" id="life">
      <div className="dark-glow" aria-hidden="true" />
      <div className="site-wrap">
        <SectionHead
          light
          title={
            <>
              Where ambition meets <span className="u-line">opportunity</span>
            </>
          }
          text="Study, build and grow with people who share your drive, in Dhaka and beyond."
        />
        <div className="life-grid">
          {stories.map((s, i) => (
            <a key={s.title} href={s.href} className={`life-card lc-${i}`} data-anim="fade-up" data-delay={String(i * 80)}>
              <Image
                className="life-photo"
                src={s.img}
                alt={s.alt}
                fill
                sizes={i === 0 ? "(max-width: 1000px) 100vw, 600px" : "(max-width: 1000px) 100vw, 400px"}
              />
              <span className="life-shade" aria-hidden="true" />
              <span className="life-body">
                <span className="life-tag">{s.tag}</span>
                <strong className="life-title">{s.title}</strong>
                <span className="life-text">{s.text}</span>
                <span className="life-more">
                  Find out more <Icon name="arrow" />
                </span>
              </span>
            </a>
          ))}
        </div>
        <p className="life-note">Illustrative photography</p>
      </div>
    </section>
  );
}
