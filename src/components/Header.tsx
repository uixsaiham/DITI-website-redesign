"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { faqs, menu, programmes, site, type MenuLink } from "@/data/content";
import Icon from "./Icon";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#top" aria-label="DITI home">
      <Image src="/logo-mark.svg" alt="" width={42} height={42} priority />
      <span className="brand-text">
        <span className="brand-name">
          DIT<span className="gold">I</span>
        </span>
        <span className="brand-sub">Dhaka Institute of Technology &amp; Innovation</span>
      </span>
    </a>
  );
}

/** Tell the Programmes grid to preselect a category (see Programmes.tsx). */
function applyFilter(link: Pick<MenuLink, "filter">) {
  if (link.filter) window.dispatchEvent(new CustomEvent("diti:programme-filter", { detail: link.filter }));
}

const isDesktop = () => window.matchMedia("(min-width: 1001px)").matches;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [search, setSearch] = useState(false);
  const lastY = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  /* Scroll state: solid background, hide on scroll down, close any open panel. */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 600 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      if (Math.abs(y - lastY.current) > 6 && isDesktop()) setOpenId(null);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Mobile drawer + global keys (Esc closes, ⌘K or "/" opens search). */
  useEffect(() => {
    document.body.classList.toggle("nav-open", drawer);
  }, [drawer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea, select, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpenId(null);
        setSearch(true);
      } else if (e.key === "Escape") {
        if (openId && isDesktop()) {
          headerRef.current?.querySelector<HTMLButtonElement>(`#trigger-${openId}`)?.focus();
        }
        setOpenId(null);
        setDrawer(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (isDesktop() && !headerRef.current?.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [openId]);

  /* Hover intent on desktop: small delay so panels don't flicker while the cursor passes over. */
  const hoverOpen = (id: string) => {
    if (!isDesktop() || !window.matchMedia("(hover: hover)").matches) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenId(id), openId ? 0 : 90);
  };
  const hoverClose = () => {
    if (!isDesktop()) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenId(null), 220);
  };
  const keep = () => window.clearTimeout(timer.current);

  const go = (link: Pick<MenuLink, "filter">) => {
    applyFilter(link);
    setOpenId(null);
    setDrawer(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header ${scrolled ? "scrolled" : ""} ${hidden && !drawer && !openId ? "hide" : ""} ${openId ? "mega-on" : ""}`}
        id="top"
      >
        <div className="site-wrap header-inner">
          <Brand />

          <nav className="main-nav" id="main-nav" aria-label="Main">
            <button type="button" className="drawer-search" onClick={() => { setDrawer(false); setSearch(true); }}>
              <Icon name="search" />
              <span>Search programmes, fees, FAQs…</span>
            </button>

            <ul className="nav-list" onMouseLeave={hoverClose} onMouseEnter={keep}>
              {menu.map((m) => {
                const open = openId === m.id;
                return (
                  <li key={m.id} className={`nav-item ${open ? "is-open" : ""}`}>
                    <button
                      type="button"
                      id={`trigger-${m.id}`}
                      className="nav-trigger"
                      aria-expanded={open}
                      aria-controls={`mega-${m.id}`}
                      data-sections={m.sections.join(" ")}
                      onMouseEnter={() => hoverOpen(m.id)}
                      onClick={() => setOpenId(open ? null : m.id)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          setOpenId(m.id);
                          requestAnimationFrame(() =>
                            document.querySelector<HTMLAnchorElement>(`#mega-${m.id} a`)?.focus()
                          );
                        }
                      }}
                    >
                      <span>{m.label}</span>
                      <Icon name="chevron" className="nav-chev" />
                    </button>

                    <div className="mega" id={`mega-${m.id}`} role="region" aria-labelledby={`trigger-${m.id}`}>
                      <div className="mega-inner">
                        <div className="mega-sheet site-wrap">
                          <aside className="mega-rail">
                            <span className="mega-eyebrow">{m.intro.eyebrow}</span>
                            <p className="mega-title">{m.intro.title}</p>
                            <p className="mega-text">{m.intro.text}</p>
                            <p className="mega-rail-label">Quick links</p>
                            <ul className="mega-quick">
                              {m.quick.map((l) => (
                                <li key={l.label}>
                                  <a href={l.href} onClick={() => go(l)} tabIndex={open ? 0 : -1}>
                                    <span>{l.label}</span>
                                    <Icon name="arrow" />
                                  </a>
                                </li>
                              ))}
                            </ul>
                            <a href={m.intro.href} className="mega-more" onClick={() => go({})} tabIndex={open ? 0 : -1}>
                              {m.intro.cta} <Icon name="arrow" />
                            </a>
                          </aside>

                          <div className="mega-cols">
                            {m.columns.map((col, ci) => (
                              <div className="mega-col" key={ci}>
                                {col.map((g) => (
                                  <div className="mega-group" key={g.title}>
                                    <p className="mega-group-title">{g.title}</p>
                                    <ul>
                                      {g.links.map((l) => (
                                        <li key={l.label}>
                                          <a href={l.href} className="mega-link" onClick={() => go(l)} tabIndex={open ? 0 : -1}>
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
                          <div className="site-wrap mega-strip-inner">
                            <a href={m.feature.href} className="mega-feature" onClick={() => go({})} tabIndex={open ? 0 : -1}>
                              <span className="mf-kicker">{m.feature.kicker}</span>
                              <span className="mf-stat">{m.feature.stat}</span>
                              <span className="mf-text">{m.feature.text}</span>
                              <span className="mf-cta">
                                {m.feature.cta} <Icon name="arrow" />
                              </span>
                            </a>
                            <div className="mega-contact">
                              <a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`} tabIndex={open ? 0 : -1}>
                                <Icon name="phone" /> {site.contact.phone}
                              </a>
                              <a href={`mailto:${site.contact.email}`} tabIndex={open ? 0 : -1}>
                                <Icon name="mail" /> {site.contact.email}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="nav-actions">
              <button type="button" className="nav-search" aria-label="Search the site" onClick={() => { setOpenId(null); setSearch(true); }}>
                <Icon name="search" />
                <kbd>⌘K</kbd>
              </button>
              <a href="#apply" className="btn btn-gold nav-cta" onClick={() => go({})}>
                <span>Apply now</span>
                <Icon name="arrow" />
              </a>
            </div>

            <div className="drawer-contact">
              <a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}>
                <Icon name="phone" /> {site.contact.phone}
              </a>
              <a href={`mailto:${site.contact.email}`}>
                <Icon name="mail" /> {site.contact.email}
              </a>
            </div>
          </nav>

          <button
            className="nav-toggle"
            aria-controls="main-nav"
            aria-expanded={drawer}
            aria-label={drawer ? "Close menu" : "Open menu"}
            onClick={() => {
              setOpenId(null);
              setDrawer((o) => !o);
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mega-backdrop ${openId ? "on" : ""}`} aria-hidden="true" />
      {search && <SearchPalette onClose={() => setSearch(false)} />}
    </>
  );
}

/* ---------- Search palette (⌘K) ---------- */

type Hit = { label: string; desc: string; href: string; kind: string; filter?: MenuLink["filter"] };

function SearchPalette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const index = useMemo<Hit[]>(() => {
    const seen = new Set<string>(programmes.map((p) => p.title));
    const pages: Hit[] = menu.flatMap((m) =>
      [...m.quick, ...m.columns.flat().flatMap((g) => g.links)]
        .filter((l) => !seen.has(l.label) && !!seen.add(l.label))
        .map((l) => ({ label: l.label, desc: l.desc ?? m.label, href: l.href, kind: m.label, filter: l.filter }))
    );
    const progs: Hit[] = programmes.map((p) => ({ label: p.title, desc: p.award, href: "#programmes", kind: "Programme", filter: p.cat }));
    const qs: Hit[] = faqs.map((f) => ({ label: f.q, desc: "Frequently asked question", href: "#faq", kind: "FAQ" }));
    return [...progs, ...pages, ...qs];
  }, []);

  const hits = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return index.filter((h) => h.kind === "Programme").slice(0, 4).concat(index.filter((h) => h.kind !== "Programme" && h.kind !== "FAQ").slice(0, 4));
    return index.filter((h) => terms.every((t) => `${h.label} ${h.desc} ${h.kind}`.toLowerCase().includes(t))).slice(0, 10);
  }, [q, index]);

  useEffect(() => {
    inputRef.current?.focus();
    document.body.classList.add("search-open");
    return () => document.body.classList.remove("search-open");
  }, []);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const choose = useCallback(
    (h: Hit) => {
      applyFilter(h);
      onClose();
      document.querySelector(h.href)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", h.href);
    },
    [onClose]
  );

  return (
    <div className="search-layer" role="dialog" aria-modal="true" aria-label="Search the site" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search-box">
        <div className="search-field">
          <Icon name="search" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search programmes, fees, campus, FAQs…"
            aria-label="Search"
            aria-controls="search-results"
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              else if (e.key === "Enter" && hits[active]) { e.preventDefault(); choose(hits[active]); }
              else if (e.key === "Escape") { e.stopPropagation(); onClose(); }
            }}
          />
          <button type="button" className="search-close" aria-label="Close search" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <p className="search-label">{q ? `${hits.length} result${hits.length === 1 ? "" : "s"}` : "Suggested"}</p>
        {hits.length ? (
          <ul className="search-results" id="search-results" ref={listRef} role="listbox">
            {hits.map((h, i) => (
              <li key={`${h.kind}-${h.label}`} role="option" aria-selected={i === active}>
                <button
                  type="button"
                  data-i={i}
                  className={`search-hit ${i === active ? "on" : ""}`}
                  onMouseMove={() => setActive(i)}
                  onClick={() => choose(h)}
                >
                  <span className="sh-kind">{h.kind}</span>
                  <span className="sh-text">
                    <strong>{h.label}</strong>
                    <small>{h.desc}</small>
                  </span>
                  <Icon name="arrow" className="sh-go" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="search-empty">
            No matches for “{q}”. Try “cyber”, “fees” or “top-up”, or <a href="#apply" onClick={onClose}>ask an advisor</a>.
          </p>
        )}
        <div className="search-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> to move</span>
          <span><kbd>↵</kbd> to open</span>
          <span><kbd>esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}
