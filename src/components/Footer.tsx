import { site } from "@/data/content";
import { Brand } from "./Header";
import { CookieSettingsButton } from "./CookieConsent";

const columns = [
  {
    title: "Study",
    links: [
      { href: "#pathway", label: "2+1 pathway" },
      { href: "#programmes", label: "Programmes" },
      { href: "#fees", label: "Fees & payment" },
      { href: "#fees", label: "Scholarships" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "#about", label: "Why DITI" },
      { href: "#campus", label: "Campus" },
      { href: "#quality", label: "Quality & governance" },
      { href: "#faq", label: "FAQ" },
    ],
  },
  {
    title: "Apply",
    links: [
      { href: "#admissions", label: "How to apply" },
      { href: "#admissions", label: "Events" },
      { href: "#apply", label: "Book a consultation" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-big" aria-hidden="true">
        {site.tagline}
      </div>
      <div className="site-wrap footer-grid">
        <div className="footer-brand">
          <Brand light />
          <p>Bangladesh&apos;s UK-linked technology and innovation study centre.</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="site-wrap footer-bottom">
        <p>
          © {new Date().getFullYear()} DITI – {site.fullName}. All rights reserved.
        </p>
        <p>UK top-up degree awards are subject to partner university approval.</p>
        <CookieSettingsButton />
      </div>
    </footer>
  );
}
