"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { faqs, menu, programmes, site, type MenuLink } from "@/data/content";
import Icon from "./Icon";
import Logo, { Wordmark } from "./Logo";
import MegaPanel from "./MegaPanel";
import Pixels from "./Pixels";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#top" aria-label="DITI home">
      <Logo />
      <span className="brand-text">
        <Wordmark />
        <span className="brand-sub">
          Dhaka Institute of
          <br />
          Technology &amp; Innovation
        </span>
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
  const [drawer, setDrawer] = useState(false);
  /* `moved`: the menu went straight from one item to another, so the new panel opens over the old one */
  const [{ id: openId, moved }, setMenu] = useState<{ id: string | null; moved: boolean }>({ id: null, moved: false });
  const setOpenId = useCallback((id: string | null) => setMenu((s) => (s.id === id ? s : { id, moved: !!s.id && !!id })), []);
  const [ink, setInk] = useState({ x: 0, w: 0 });
  const [search, setSearch] = useState(false);
  const lastY = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  /* The white tab sits under the open item and glides to the next one */
  useLayoutEffect(() => {
    if (!openId) return;
    const place = () => {
      const r = document.getElementById(`trigger-${openId}`)?.getBoundingClientRect();
      if (r) setInk({ x: r.left, w: r.width });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [openId]);

  /* The bar stays put while scrolling; an open panel closes. */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) > 6 && isDesktop()) setOpenId(null);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setOpenId]);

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
  }, [openId, setOpenId]);

  /* Hover intent on desktop: small delay so panels don't flicker while the cursor passes over. */
  const hoverOpen = (id: string) => {
    if (!isDesktop() || !window.matchMedia("(hover: hover)").matches) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenId(id), openId ? 70 : 90);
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
        className={`site-header ${openId ? "mega-on" : ""} ${moved ? "mega-moved" : ""}`}
        id="top"
      >
        <span className="nav-ink" aria-hidden="true" style={{ transform: `translateX(${ink.x}px)`, width: ink.w }}>
          <i />
        </span>
        <div className="header-inner">
          <div className="bar-logo">
            <Brand />
            <Pixels map="edge" cell={14} />
          </div>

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
                            document.querySelector<HTMLAnchorElement>(`#mega-${m.id} .mega-link`)?.focus()
                          );
                        }
                      }}
                    >
                      <span>{m.label}</span>
                      <Icon name="chevron" className="nav-chev" />
                    </button>

                    <MegaPanel item={m} open={open} go={go} />
                  </li>
                );
              })}
            </ul>

            <div className="nav-actions">
              <button type="button" className="nav-search" aria-label="Search the site" title="Search (⌘K)" onClick={() => { setOpenId(null); setSearch(true); }}>
                <Icon name="search" />
              </button>
              <a href="#apply" className="btn btn-gold nav-cta" onClick={() => go({})}>
                <Pixels map="edge" cell={14} flip />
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
