import { useState } from "react";
import data from "../data/site";
import { Icon } from "./UI";
const date = (value) =>
  new Date(value + "-01T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
export function Certifications() {
  const [issuer, setIssuer] = useState("All"),
    [expanded, setExpanded] = useState(false);
  const certs = [...data.certifications].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const filtered = certs.filter((c) => issuer === "All" || c.issuer === issuer);
  return (
    <section className="learning-section" id="certifications">
      <span className="handwritten">Always learning</span>
      <div className="section-head">
        <h2 className="card-title">
          A little more craft,
          <br />a little more perspective.
        </h2>
        <span className="cert-count" aria-live="polite">
          {certs.length} certifications
        </span>
      </div>
      <div
        className="chip-row cert-filters"
        id="certFilters"
        role="tablist"
        aria-label="Filter certifications"
        onKeyDown={(e) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
            return;
          const tabs = [...e.currentTarget.querySelectorAll("button")],
            i = tabs.indexOf(e.target);
          const next =
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? tabs.length - 1
                : (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) %
                  tabs.length;
          e.preventDefault();
          tabs[next].click();
          tabs[next].focus();
        }}
      >
        {["All", ...new Set(certs.map((c) => c.issuer))].map((group) => (
          <button
            key={group}
            type="button"
            role="tab"
            aria-selected={group === issuer}
            className={`chip ${group === issuer ? "active" : ""}`}
            onClick={() => {
              setIssuer(group);
              setExpanded(false);
            }}
          >
            {group}
            <span className="chip-n">
              {group === "All"
                ? certs.length
                : certs.filter((c) => c.issuer === group).length}
            </span>
          </button>
        ))}
      </div>
      <div className="cert-grid" id="certGrid">
        {filtered.slice(0, expanded ? undefined : 6).map((cert) => (
          <article className="cert-card" key={cert.title}>
            {cert.logo ? (
              <img
                className="exp-logo"
                src={cert.logo}
                alt=""
                width="50"
                height="50"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="exp-logo">
                <Icon name="medal" />
              </div>
            )}
            <div className="cert-body">
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
              <span className="exp-date">Issued {date(cert.date)}</span>
              {cert.url && (
                <a
                  className="cert-link"
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View credential
                  <Icon name="external" size={12} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      {filtered.length > 6 && (
        <button
          className="btn btn-outline"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Show fewer" : `Show all ${filtered.length}`}
        </button>
      )}
    </section>
  );
}
export function Education() {
  return (
    <section className="learning-section education-editorial" id="education">
      <div className="education-heading">
        <span className="handwritten">Where it started</span>
        <h2 className="card-title">The foundations.</h2>
      </div>
      <div className="edu-grid" id="eduList">
        {data.education.map((item) => (
          <article className="edu-card" key={item.degree}>
            <div className="exp-logo" aria-hidden="true">
              <Icon name="education" />
            </div>
            <div className="cert-body">
              <h3>{item.degree}</h3>
              <p>{item.school}</p>
              <span className="exp-date">{item.years}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
