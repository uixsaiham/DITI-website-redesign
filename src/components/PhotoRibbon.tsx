import Image from "next/image";

/* These photos appear nowhere else on the page */
const rowA = [
  { src: "/images/snap-student-life.jpg", label: "Student life" },
  { src: "/images/snap-cyber.jpg", label: "Cyber security" },
  { src: "/images/snap-coding-pair.jpg", label: "Tech workshops" },
  { src: "/images/snap-dhaka.jpg", label: "Dhaka" },
  { src: "/images/snap-games.jpg", label: "Games & interactive" },
  { src: "/images/snap-study-space.jpg", label: "Study spaces" },
  { src: "/images/snap-international.jpg", label: "International community" },
];
const rowB = [
  { src: "/images/snap-graduate.jpg", label: "Graduation" },
  { src: "/images/snap-software.jpg", label: "Software engineering" },
  { src: "/images/snap-uk-street.jpg", label: "UK top-up year" },
  { src: "/images/snap-speaker.jpg", label: "Industry talks" },
  { src: "/images/snap-robot.jpg", label: "AI & data" },
  { src: "/images/snap-library.jpg", label: "Library" },
  { src: "/images/snap-family.jpg", label: "Families" },
];

function Row({ items, reverse = false }: { items: typeof rowA; reverse?: boolean }) {
  return (
    <div className={`ribbon-row ${reverse ? "rev" : ""}`}>
      <div className="ribbon-track">
        {[...items, ...items].map((it, i) => (
          <figure key={i} className={`ribbon-item w${i % 3}`} aria-hidden={i >= items.length || undefined}>
            <Image src={it.src} alt="" fill sizes="360px" />
            <figcaption>{it.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** Two rows of photos drifting in opposite directions; hover pauses and highlights. */
export default function PhotoRibbon() {
  return (
    <section className="ribbon" aria-labelledby="ribbon-title">
      <div className="site-wrap ribbon-head">
        <h2 id="ribbon-title" data-anim="fade-up" data-delay="100">
          A glimpse of <span className="u-line">life at DITI</span>
        </h2>
      </div>
      <Row items={rowA} />
      <Row items={rowB} reverse />
      <p className="site-wrap ribbon-note">Illustrative photography</p>
    </section>
  );
}
