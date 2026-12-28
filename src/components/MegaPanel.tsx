"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { programmes, site, type MenuItem, type MenuLink } from "@/data/content";
import Icon from "./Icon";
import Pixels from "./Pixels";

/** Photo each panel opens with */
const panelPhoto: Record<string, string> = {
  study: "/images/life-together.jpg",
  programmes: "/images/prog-computing.jpg",
  fees: "/images/who-families.jpg",
  campus: "/images/campus-studio.jpg",
  admissions: "/images/faq-welcome.jpg",
};

/** Photo for a link: its own label first, then the page section it goes to */
const linkPhoto: Record<string, string> = {
  "Year 1 at DITI (Level 4)": "/images/dhaka-skyline.jpg",
  "Year 1 at DITI": "/images/dhaka-skyline.jpg",
  "Year 2 at DITI (Level 5)": "/images/dhaka-river.jpg",
  "Year 2 at DITI": "/images/dhaka-river.jpg",
  "UK top-up year": "/images/uk-westminster.jpg",
  "UK top-up degrees": "/images/life-graduate.jpg",
  "Technology-first teaching": "/images/like-data.jpg",
  "School leavers": "/images/who-school.jpg",
  "Industry-ready skills": "/images/life-industry.jpg",
  "Careers in tech": "/images/life-industry.jpg",
  "Student support": "/images/life-support.jpg",
  "Support for students": "/images/life-support.jpg",
  "Computer labs": "/images/campus-lab.jpg",
  "Classrooms & library": "/images/campus-library.jpg",
  "Parent evenings": "/images/event-parents.jpg",
  "Free tech workshops": "/images/event-workshop.jpg",
  "UK progression webinars": "/images/event-webinar.jpg",
  "Entry requirements": "/images/who-school.jpg",
  "Launch intake": "/images/life-together.jpg",
  "4-instalment plan": "/images/like-growth.jpg",
  Location: "/images/dhaka-skyline.jpg",
  "#pathway": "/images/life-graduate.jpg",
  "#routes": "/images/uk-london.jpg",
  "#about": "/images/life-together.jpg",
  "#who": "/images/who-families.jpg",
  "#quality": "/images/why-library.jpg",
  "#experience": "/images/event-workshop.jpg",
  "#campus": "/images/campus-studio.jpg",
  "#fees": "/images/who-families.jpg",
  "#admissions": "/images/event-visits.jpg",
  "#apply": "/images/faq-welcome.jpg",
  "#faq": "/images/faq-welcome.jpg",
};

type Photo = { id: number; src: string; ready: boolean };

function preview(l: MenuLink) {
  const prog = programmes.find((p) => p.title === l.label);
  return {
    title: l.label,
    text: prog?.text ?? l.desc ?? "",
    photo: prog?.image ?? linkPhoto[l.label] ?? linkPhoto[l.href],
  };
}

/**
 * One menu panel: a live photo stage on the left that previews whichever link is
 * pointed at (or focused), link columns on the right, and a quick-link strip.
 */
export default function MegaPanel({ item: m, open, go }: { item: MenuItem; open: boolean; go: (l: Pick<MenuLink, "filter">) => void }) {
  const [link, setLink] = useState<MenuLink | null>(null);
  // Photo layers, oldest first: each new photo wipes in over the ones below, which are then dropped
  const [photos, setPhotos] = useState<Photo[]>([{ id: 0, src: panelPhoto[m.id], ready: true }]);
  const nextId = useRef(1);

  const show = (l: MenuLink | null) => {
    setLink(l);
    const next = l ? preview(l).photo : panelPhoto[m.id];
    const id = nextId.current++;
    setPhotos((p) => (p[p.length - 1].src === next ? p : [...p, { id, src: next, ready: false }]));
  };
  /** The photo has loaded: start its wipe (or simply show it when motion is reduced) */
  const reveal = (id: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) settle(id);
    else setPhotos((p) => p.map((x) => (x.id === id ? { ...x, ready: true } : x)));
  };
  /** The photo now covers the stage: drop everything beneath it */
  const settle = (id: number) =>
    setPhotos((p) => {
      const i = p.findIndex((x) => x.id === id);
      return i < 0 ? p : [{ ...p[i], ready: true }, ...p.slice(i + 1)];
    });

  useEffect(() => {
    if (open) return;
    // Reset only once the closing panel is out of sight
    const t = window.setTimeout(() => {
      setLink(null);
      setPhotos([{ id: 0, src: panelPhoto[m.id], ready: true }]);
    }, 500);
    return () => window.clearTimeout(t);
  }, [open, m.id]);

  const now = link ? preview(link) : m.intro;
  const tab = open ? 0 : -1;
  const hover = (l: MenuLink) => ({ onMouseEnter: () => show(l), onFocus: () => show(l) });

  return (
    <div className="mega" id={`mega-${m.id}`} role="region" aria-labelledby={`trigger-${m.id}`}>
      <div className="mega-inner">
        <div className="mega-sheet">
          <div className="mega-stage">
            {photos.map((p, i) => (
              <div
                key={p.id}
                className="ms-photo"
                data-state={i === 0 ? undefined : p.ready ? "wipe" : "wait"}
                onAnimationEnd={(e) => e.target === e.currentTarget && settle(p.id)}
              >
                {i > 0 && <i />}
                <Image src={p.src} alt="" fill loading={i > 0 ? "eager" : "lazy"} sizes="(max-width: 1000px) 100vw, 40vw" onLoad={() => i > 0 && reveal(p.id)} />
              </div>
            ))}
            <Pixels map="scatter" cell={20} />
            <div className="ms-body">
              <div className="ms-caption" key={now.title}>
                <p className="ms-title">{now.title}</p>
                {now.text && <p className="ms-text">{now.text}</p>}
              </div>
              <ol className="ms-track">
                {m.track.map((t) => (
                  <li key={t.value + t.label} style={{ flexGrow: t.size ?? 1 }}>
                    <a href={t.href} onClick={() => go(t)} tabIndex={tab}>
                      <b>{t.value}</b>
                      <span>{t.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mega-cols">
            {m.columns.map((col, ci) => (
              <div className="mega-col" key={ci}>
                {col.map((g) => (
                  <div className="mega-group" key={g.title}>
                    <p className="mega-group-title">{g.title}</p>
                    <ul>
                      {g.links.map((l) => (
                        <li key={l.label}>
                          <a href={l.href} className="mega-link" onClick={() => go(l)} tabIndex={tab} data-on={link === l || undefined} {...hover(l)}>
                            <span className="mega-link-label">
                              {l.label}
                              {l.badge && <span className="mega-badge">{l.badge}</span>}
                            </span>
                            {l.desc && <small>{l.desc}</small>}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mega-strip">
          <ul className="mega-quick" aria-label="Quick links">
            {m.quick.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={() => go(l)} tabIndex={tab}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mega-contact">
            <a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`} tabIndex={tab}>
              <Icon name="phone" /> {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} tabIndex={tab}>
              <Icon name="mail" /> {site.contact.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
