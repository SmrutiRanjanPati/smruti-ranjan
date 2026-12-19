import { createContext, useContext, useState } from "react";
import data from "../data/site";
import { AppLink, Icon } from "./UI";
const Context = createContext();
export function ProjectProvider({ home = false, children }) {
  const [category, setCategory] = useState("All");
  const published = data.studies.filter((s) => s.published);
  const studies = home
    ? published.filter((s) => s.impact).slice(0, 4)
    : published;
  return (
    <Context.Provider value={{ category, setCategory, studies, home }}>
      {children}
    </Context.Provider>
  );
}
export function ProjectFilters() {
  const { studies, category, setCategory, home } = useContext(Context);
  if (home) return null;
  return (
    <div className="project-filters" role="group" aria-label="Filter projects">
      {["All", ...new Set(studies.map((s) => s.category))].map((group) => (
        <button
          type="button"
          key={group}
          className={category === group ? "active" : ""}
          aria-pressed={category === group}
          onClick={() => setCategory(group)}
        >
          {group === "Enterprise UX" ? "Enterprise" : group}
        </button>
      ))}
    </div>
  );
}
export function ProjectStatus() {
  const { category, studies } = useContext(Context);
  return (
    <p className="sr-only" role="status">
      {
        studies.filter((s) => category === "All" || s.category === category)
          .length
      }{" "}
      projects shown
    </p>
  );
}
export function ProjectPreview({ study }) {
  const system = study.visual === "components";
  return (
    <div className={`mini-interface mini-${study.id}`} aria-hidden="true">
      <div className="mini-topbar">
        <b>
          <Icon name="sparkle" size={8} />
          {system ? "Forma" : "Workspace"}
        </b>
        <span>Overview · Activity</span>
        <i>SR</i>
      </div>
      <div className="mini-shell">
        <div className="mini-nav">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <div className="mini-main">
          <div className="mini-heading">
            {system
              ? "Built for consistency."
              : study.id === "customer-care-portal"
                ? "A clearer path to resolution."
                : "Project preview coming soon."}
            <small>
              {system
                ? "Components / Foundations / Patterns"
                : "Overview / Team workspace"}
            </small>
          </div>
          <div className="mini-stats">
            {(system
              ? ["Color", "Typography", "Spacing"]
              : ["Overview", "In progress", "Resolved"]
            ).map((label) => (
              <span key={label}>
                <small>{label}</small>
                <b>—</b>
                <i />
              </span>
            ))}
          </div>
          <div className="mini-bottom">
            {system ? (
              <div className="mini-components">
                <i>Primary action</i>
                <i>Secondary</i>
                <span>
                  <Icon name="check" size={8} />
                  Designed to work together
                </span>
              </div>
            ) : (
              <>
                <div className="mini-chart">
                  {Array.from({ length: 8 }, (_, i) => (
                    <i key={i} />
                  ))}
                </div>
                <div className="mini-list">
                  {Array.from({ length: 4 }, (_, i) => (
                    <span key={i} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export function ProjectCard({ study }) {
  return (
    <AppLink
      className="selected-project-card"
      href={study.href}
      aria-label={`${study.title}: ${study.status === "soon" ? "details coming soon" : "read case study"}`}
    >
      <ProjectPreview study={study} />
      {study.impact && (
        <span className="impact-project-tag">Selected project</span>
      )}
      <div className="selected-card-copy">
        <h3>{study.title}</h3>
        <p>{study.category}</p>
        <div className="selected-card-bottom">
          <div className="project-card-pills">
            <span className="project-type">
              {study.category === "Design Systems"
                ? "Design system"
                : "Web app"}
            </span>
            <span className="pill-divider" aria-hidden="true">
              ·
            </span>
            <span className="project-type">
              {study.status === "soon" ? "In progress" : "UX design"}
            </span>
          </div>
          <Icon name="external" size={12} />
        </div>
      </div>
    </AppLink>
  );
}
export function ProjectGrid() {
  const { studies, category } = useContext(Context);
  return (
    <div className="selected-project-grid" id="selectedProjectGrid">
      {studies
        .filter((s) => category === "All" || s.category === category)
        .map((study) => (
          <ProjectCard key={study.id} study={study} />
        ))}
    </div>
  );
}
