import ProjectSlideshow from "../components/ProjectSlideshow";
import { useSearchParams } from "react-router-dom";
import data from "../data/site";
import { AppLink, Icon, Footer } from "../components/UI";

export default function CaseStudyPage() {
  const [params] = useSearchParams();
  const studies = data.studies.filter((s) => s.published),
    i = studies.findIndex((s) => s.id === params.get("id")),
    study = studies[i];
  if (!study)
    return (
      <main id="caseStudy">
        <section className="card tpl-hero">
          <span className="page-eyebrow">Case study</span>
          <h1>That case study isn’t here.</h1>
          <p className="lead">
            The link may be old. Here is everything that is published:
          </p>
          <div className="tpl-tags">
            {studies.map((s) => (
              <AppLink className="chip" href={s.href} key={s.id}>
                {s.title}
              </AppLink>
            ))}
          </div>
        </section>
        <Footer />
      </main>
    );
  const sections = study.sections?.length
    ? study.sections
    : ["Overview", "The problem", "Process", "Solution", "Outcome"].map(
        (title) => ({ title }),
      );
  const problem = study.sections?.find((s) => /the problem/i.test(s.title)),
    approach = study.sections?.find((s) =>
      /my contribution|process/i.test(s.title),
    );
  const problemText = Array.isArray(problem?.body)
    ? problem.body[0]
    : problem?.body;
  const approachPoints = approach?.points?.slice(0, 3) || [];
  const meta = [
    ["Role", study.role],
    ["Client / team", study.client],
    ["Timeline", study.timeline],
    ["Tools", study.tools],
  ].filter(([, v]) => v);
  const prev = studies[(i - 1 + studies.length) % studies.length],
    next = studies[(i + 1) % studies.length];
  return (
    <main id="caseStudy">
      <div id="tplRoot">
        <section className="project-hero" aria-labelledby="project-title">
          <AppLink className="project-back" href="work.html">
            <Icon name="arrow-left" size={12} />
            Back to projects
          </AppLink>
          <span className="hero-sketch" aria-hidden="true">
            <Icon name="sparkle" />
          </span>
          <div className="project-hero-copy">
            <span className="project-hero-eyebrow">
              {study.category} /
              {study.status === "soon" ? "IN PROGRESS" : "CASE STUDY"}
            </span>
            <h1 id="project-title">{study.title}</h1>
            <p className="project-hero-summary">{study.summary}</p>
            <div className="project-hero-tags">
              <span>{study.category}</span>
              {study.role && <span>{study.role}</span>}
              {study.client?.includes("Concept") && (
                <span>Concept project</span>
              )}
            </div>
          </div>
          <ProjectSlideshow key={study.id} study={study} />
        </section>
        {(problemText || approachPoints.length > 0) && (
          <section className="project-brief" aria-label="Project introduction">
            {problemText && (
              <div>
                <h2>
                  The problem
                  <span aria-hidden="true">
                    <Icon name="sparkle" />
                  </span>
                </h2>
                <p>{problemText}</p>
              </div>
            )}
            {approachPoints.length > 0 && (
              <div>
                <h2>My approach</h2>
                <ul>
                  {approachPoints.map((point) => (
                    <li key={point}>
                      <span aria-hidden="true">
                        <Icon name="check" size={12} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}
        <div className="tpl-layout">
          <div className="tpl-content">
            {study.highlights?.length > 0 && (
              <section className="card tpl-section reveal">
                <h2>
                  <span>
                    <Icon name="sparkle" size={12} />
                  </span>
                  Highlights
                </h2>
                <ul className="tpl-points">
                  {study.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </section>
            )}
            {sections.map((section, n) => (
              <section
                className={`card tpl-section reveal ${!study.sections?.length ? "tpl-placeholder" : ""}`}
                id={"s" + (n + 1)}
                key={section.title}
              >
                <h2>
                  <span>{String(n + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                {study.sections?.length ? (
                  <>
                    {(Array.isArray(section.body)
                      ? section.body
                      : [section.body]
                    )
                      .filter(Boolean)
                      .map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    {section.points?.length > 0 && (
                      <ul className="tpl-points">
                        {section.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <p className="soon">
                    <Icon name="clock" size={14} />
                    Details for this section are coming soon.
                  </p>
                )}
              </section>
            ))}
          </div>
          <aside className="card tpl-aside reveal" aria-label="Project details">
            <h3>At a glance</h3>
            <dl>
              <div>
                <dt>Category</dt>
                <dd>{study.category}</dd>
              </div>
              {meta.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              {!meta.length && (
                <div>
                  <dt>Details</dt>
                  <dd>Coming soon</dd>
                </div>
              )}
            </dl>
            <AppLink className="btn btn-solid btn-lg" href="contact.html">
              <Icon name="mail" size={12} />
              Discuss a project
            </AppLink>
          </aside>
        </div>
        <nav className="tpl-pager" aria-label="More case studies">
          <AppLink href={prev.href}>
            <small>
              <Icon name="arrow-left" size={12} />
              Previous
            </small>
            <strong>{prev.title}</strong>
          </AppLink>
          <AppLink href={next.href} className="next">
            <small>
              Next
              <Icon name="arrow-right" size={12} />
            </small>
            <strong>{next.title}</strong>
          </AppLink>
        </nav>
      </div>
      <Footer />
    </main>
  );
}
