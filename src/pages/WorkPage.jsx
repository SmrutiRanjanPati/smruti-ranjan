import { AppLink, Icon, Robot, Footer } from "../components/UI";
import {
  ProjectProvider,
  ProjectGrid,
  ProjectFilters,
  ProjectStatus,
} from "../components/Projects";

export default function WorkPage() {
  return (
    <ProjectProvider home={false}>
      <main id="main-content" className="all-work-page">
        <section
          className="home-section selected-projects"
          aria-labelledby="work-heading"
        >
          <div className="work-sidebar">
            <div className="projects-intro">
              <span className="handwritten">{"Selected work"}</span>

              <h1 id="work-heading">
                {"Projects that"}
                <br />
                {"bring clarity"}
                <br />
                {"to complexity."}
              </h1>

              <p>
                {
                  "Enterprise experiences, design systems, and dashboards. Explore the thinking behind each project."
                }
              </p>

              <ProjectFilters />

              <AppLink
                className="btn btn-outline all-projects"
                href="Smruti_Ranjan_Pati_Resume.pdf"
                download={true}
              >
                {"Download resume "}
                <svg
                  className="action-icon action-icon--download"
                  width="12"
                  height="12"
                  viewBox="0 0 448 512"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M256 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 210.7-41.4-41.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 242.7 256 32zM64 320c-35.3 0-64 28.7-64 64l0 32c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-32c0-35.3-28.7-64-64-64l-46.9 0-56.6 56.6c-31.2 31.2-81.9 31.2-113.1 0L110.9 320 64 320zm304 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"></path>
                </svg>
              </AppLink>

              <span className="explore-note" aria-hidden="true">
                {"Click to"}
                <br />
                {"explore!"}
                <svg viewBox="0 0 130 75" fill="none">
                  <path
                    d="M8 5C12 63 71 76 117 47M101 45l18 1-6 17"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </span>
            </div>

            <div className="work-mascot">
              <span className="work-mascot-spark" aria-hidden="true">
                <Icon name="sparkle" />
              </span>
              <Robot
                className="work-sidebar-robot"
                src="assets/contact-robot.webp"
                alt=""
                width="210"
                height="280"
                decoding="async"
                loading="lazy"
              />
              <span className="work-mascot-note">
                {"Take a look around."}
                <br />
                {"Good ideas live here. "}
                <span aria-hidden="true">
                  <Icon name="external" />
                </span>
              </span>
            </div>
          </div>

          <div className="projects-display">
            <ProjectGrid />

            <ProjectStatus />
          </div>
        </section>

        <Footer />
      </main>
    </ProjectProvider>
  );
}
