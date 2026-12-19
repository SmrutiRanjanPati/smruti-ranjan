import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AppLink, Icon, RESUME } from "./UI";
import data from "../data/site";
import useDraggableTabs from "../hooks/useDraggableTabs";
export const PAGES = [
  { key: "home", href: "index.html", label: "Home", icon: "home" },
  { key: "work", href: "work.html", label: "Work", icon: "work" },
  { key: "about", href: "about.html", label: "About & Skills", icon: "user" },
  { key: "career", href: "career.html", label: "Career", icon: "career" },
  { key: "lab", href: "design-lab.html", label: "Design Lab", icon: "lab" },
  { key: "contact", href: "contact.html", label: "Contact", icon: "mail" },
];
const morePages = PAGES.filter((p) =>
  ["lab", "about", "contact"].includes(p.key),
);
export function Header({ page, onSearch }) {
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("sr-theme") === "light";
    } catch {
      return false;
    }
  });
  const [scrolled, setScrolled] = useState(false);
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute("data-theme", light);
    if (light) document.documentElement.setAttribute("data-theme", "light");
    try {
      localStorage.setItem("sr-theme", light ? "light" : "dark");
    } catch {}
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", light ? "#E8EDFB" : "#05060B");
  }, [light]);
  useEffect(() => {
    const update = () => setScrolled(scrollY > 20);
    addEventListener("scroll", update, { passive: true });
    update();
    const storage = (e) => {
      if (e.key === "sr-theme") setLight(e.newValue === "light");
    };
    addEventListener("storage", storage);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("storage", storage);
    };
  }, []);
  return (
    <header id="topnav" className={`topnav ${scrolled ? "scrolled" : ""}`}>
      <div className="topnav-inner">
        <AppLink
          href="index.html"
          className="brand"
          aria-label="Smruti Ranjan, home"
        >
          <span className="brand-mark">SR</span>
          <span className="brand-name">Smruti Ranjan</span>
        </AppLink>
        <nav className="nav-links" id="navLinks" aria-label="Primary">
          {PAGES.map((p) => (
            <AppLink
              key={p.key}
              href={p.href}
              className={page === p.key ? "active" : ""}
              aria-current={page === p.key ? "page" : undefined}
            >
              {p.label}
            </AppLink>
          ))}
        </nav>
        <div className="nav-cta">
          <button
            className="nav-search"
            id="paletteBtn"
            type="button"
            aria-label="Search the site"
            onClick={onSearch}
          >
            <Icon name="search" />
            <span className="nav-search-label">Search</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button
            className="theme-toggle"
            id="themeToggle"
            type="button"
            aria-label="Toggle dark / light mode"
            onClick={() => setLight((v) => !v)}
          >
            <Icon name="sun" className="icon-sun" />
            <Icon name="moon" className="icon-moon" />
          </button>
          <a className="btn btn-solid" href={RESUME} download>
            Resume
            <Icon name="download" size={12} />
          </a>
        </div>
      </div>
    </header>
  );
}
export function MobileNavigation({ page }) {
  const navigate = useNavigate(),
    location = useLocation();
  const rail = useRef(null),
    pill = useRef(null),
    moreRef = useRef();
  const [open, setOpen] = useState(false);
  const tabs = PAGES.filter((p) => ["home", "work", "career"].includes(p.key));
  const { dragging, preview } = useDraggableTabs({
    rail,
    pill,
    activeKey: page,
    routeKey: location.key,
    tabs,
    onSelect: (tab) => navigate("/" + tab.href),
  });
  useLayoutEffect(() => {
    setOpen(false);
  }, [location.key]);
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        moreRef.current?.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);
  return (
    <>
      <div
        id="moreScrim"
        className={`more-scrim ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        id="moreSheet"
        className={`more-sheet ${open ? "show" : ""}`}
        role="menu"
        aria-label="More pages"
        aria-hidden={!open}
        inert={!open}
      >
        {morePages.map((p) => (
          <AppLink
            key={p.key}
            href={p.href}
            role="menuitem"
            className={`more-item ${page === p.key ? "active" : ""}`}
            onClick={() => setOpen(false)}
          >
            <span className="mi-ico">
              <Icon name={p.icon} />
            </span>
            <span>
              {p.label}
              <small>
                {p.key === "lab"
                  ? "Posters, themes & personal interests"
                  : p.key === "about"
                    ? "Approach, awards, education"
                    : "Email, LinkedIn, GitHub"}
              </small>
            </span>
            <Icon name="chevron-right" className="mi-go" />
          </AppLink>
        ))}
      </div>
      <nav
        className={`tabbar drag-tabs ${dragging ? "is-scrubbing" : ""} ${open ? "more-open" : ""}`}
        aria-label="Mobile"
      >
        <div className="tab-pill" ref={rail}>
          <span ref={pill} className="tab-indicator" aria-hidden="true" />
          {tabs.map((p) => (
            <AppLink
              key={p.key}
              href={p.href}
              draggable={false}
              className={`tab-item ${page === p.key ? "active" : ""} ${preview === p.key ? "drag-preview" : ""}`}
              aria-current={page === p.key ? "page" : undefined}
              onClick={(e) => {
                if (page === p.key) e.preventDefault();
              }}
            >
              <Icon name={p.icon} />
              <span>{p.label}</span>
            </AppLink>
          ))}
        </div>
        <button
          ref={moreRef}
          type="button"
          className={`tab-item tab-more ${morePages.some((p) => p.key === page) ? "active" : ""} ${open ? "open" : ""}`}
          aria-label="More pages"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls="moreSheet"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name="more" />
        </button>
      </nav>
    </>
  );
}
export function SearchPalette({ open, onClose }) {
  const navigate = useNavigate(),
    input = useRef(),
    dialog = useRef(),
    lastFocus = useRef();
  const [query, setQuery] = useState(""),
    [selected, setSelected] = useState(0);
  const items = [
    ...PAGES.map((p) => ({ label: p.label, hint: "Page", href: p.href })),
    ...data.studies
      .filter((s) => s.published)
      .map((s) => ({ label: s.title, hint: "Case study", href: s.href })),
    ...data.skills.map((s) => ({
      label: s.name,
      hint: "Skill",
      href: "about.html#skills",
    })),
  ].filter((i) =>
    (i.label + " " + i.hint).toLowerCase().includes(query.toLowerCase()),
  );
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    setQuery("");
    setSelected(0);
    input.current?.focus();
    return () => lastFocus.current?.focus();
  }, [open]);
  function go(item) {
    if (item) {
      onClose();
      navigate("/" + item.href);
    }
  }
  if (!open) return null;
  return (
    <div
      className="palette"
      id="palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="palette-box"
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setSelected(
              (i) =>
                (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) %
                Math.max(1, items.length),
            );
          }
          if (e.key === "Enter") {
            e.preventDefault();
            go(items[selected]);
          }
          if (e.key === "Tab") {
            e.preventDefault();
            input.current?.focus();
          }
        }}
      >
        <input
          ref={input}
          className="palette-input"
          id="paletteInput"
          type="text"
          placeholder="Search pages, case studies, skills…"
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={true}
          aria-controls="paletteList"
          aria-activedescendant={
            items[selected] ? "search-item-" + selected : undefined
          }
        />
        <ul
          className="palette-list"
          id="paletteList"
          role="listbox"
          aria-label="Search results"
        >
          {items.map((item, i) => (
            <li
              key={item.href + item.label}
              id={"search-item-" + i}
              role="option"
              aria-selected={i === selected}
              className={i === selected ? "active" : ""}
              onMouseEnter={() => setSelected(i)}
              onClick={() => go(item)}
            >
              <span>{item.label}</span>
              <small>{item.hint}</small>
            </li>
          ))}
          {!items.length && <li>No results found.</li>}
        </ul>
        <div className="palette-foot">
          <span>
            <Icon name="arrow-up" size={12} />
            <Icon name="arrow-down" size={12} /> to move
          </span>
          <span>Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
