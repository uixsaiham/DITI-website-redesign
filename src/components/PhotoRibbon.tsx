import Image from "next/image";

const rowA = [
  { src: "/images/life-together.jpg", label: "Study together" },
  { src: "/images/prog-cyber-servers.jpg", label: "Cyber security" },
  { src: "/images/event-workshop.jpg", label: "Tech workshops" },
  { src: "/images/dhaka-skyline.jpg", label: "Dhaka" },
  { src: "/images/prog-games.jpg", label: "Games & interactive" },
  { src: "/images/campus-studio.jpg", label: "Study spaces" },
  { src: "/images/who-intl.jpg", label: "International community" },
];
const rowB = [
  { src: "/images/life-graduate.jpg", label: "Graduation" },
  { src: "/images/prog-software.jpg", label: "Software engineering" },
  { src: "/images/uk-london.jpg", label: "UK top-up year" },
  { src: "/images/life-industry.jpg", label: "Industry talks" },
  { src: "/images/prog-ai-lab.jpg", label: "AI & data" },
  { src: "/images/campus-library.jpg", label: "Library" },
  { src: "/images/event-parents.jpg", label: "Parent evenings" },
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
