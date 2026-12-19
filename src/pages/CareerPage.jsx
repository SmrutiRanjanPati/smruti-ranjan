import { AppLink, Icon, Footer, CTA } from "../components/UI";

export default function CareerPage() {
  return (
    <main id="career-content" className="career-page">
      <section className="career-editorial" aria-labelledby="career-title">
        <div className="career-intro">
          <span className="handwritten">{"A journey, still unfolding"}</span>
          <p className="career-eyebrow">
            {"ENGINEERING ROOTS · DESIGN MINDSET"}
          </p>
          <h1 id="career-title">
            {"Built on code."}
            <br />
            {"Guided by "}
            <em>{"people."}</em>
          </h1>
          <p>
            {
              "From building interfaces to shaping enterprise experiences, each role has brought a new perspective on what makes a product work."
            }
          </p>
          <div className="career-actions">
            <AppLink
              className="btn btn-solid"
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
            <AppLink className="btn btn-outline" href="contact.html">
              {"Let’s connect "}
              <svg
                className="action-icon action-icon--redirect"
                width="12"
                height="12"
                viewBox="0 0 512 512"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"></path>
              </svg>
            </AppLink>
          </div>
          <AppLink className="career-scroll-link" href="#Career">
            {"Follow my journey "}
            <span aria-hidden="true">
              <Icon name="arrow-down" />
            </span>
          </AppLink>
        </div>

        <div
          className="career-collage"
          aria-label="From engineering to UX and UI design"
        >
          <div className="career-paper career-paper-code">
            <span className="career-paper-index">{"01 / THE FOUNDATION"}</span>
            <span className="career-paper-symbol" aria-hidden="true">
              {"</>"}
            </span>
            <h2>
              {"Understand"}
              <br />
              {"how it works."}
            </h2>
            <p>{"Front-end engineering"}</p>
            <div className="career-code-lines" aria-hidden="true">
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>

          <div className="career-paper career-paper-design">
            <span className="career-paper-index">{"02 / THE PERSPECTIVE"}</span>
            <span className="career-paper-symbol" aria-hidden="true">
              <Icon name="sparkle" />
            </span>
            <h2>
              {"Care about"}
              <br />
              {"who it’s for."}
            </h2>
            <p>{"UX/UI & product thinking"}</p>
            <div className="career-wireframe" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          <span className="career-collage-note">
            {"Always learning."}
            <br />
            {"Always connecting the dots. "}
            <Icon name="heart" />
          </span>
        </div>
      </section>

      <div className="career-section-heading">
        <span className="handwritten">{"The chapters so far"}</span>
        <p>{"Experience that shapes the way I design."}</p>
      </div>

      <section
        className="career-experience"
        id="Career"
        aria-label="Professional experience"
      >
        <div className="exp-item">
          <img
            className="exp-logo"
            src="./assets/digitus.webp"
            alt="Digitus Business Solutions"
            width="50"
            height="50"
            loading="lazy"
            decoding="async"
          />

          <div className="exp-body">
            <div className="exp-head">
              <h3>{"Junior Consultant"}</h3>

              <span className="exp-date">{"Nov 2025 - Present"}</span>
            </div>

            <p className="exp-company">
              {
                "\n              Digitus Business Solution · Bengaluru, India\n            "
              }
            </p>

            <ul className="exp-points">
              <li>
                {
                  "\n                Led end-to-end design strategy for AI-driven dashboards, turning\n                complex data models into interactive prototypes.\n              "
                }
              </li>

              <li>
                {
                  "\n                Ran user research and usability testing that lifted task\n                completion speed by 25%.\n              "
                }
              </li>

              <li>
                {
                  "\n                Built and maintained a component-based Design System, cutting\n                front-end build time by 30%.\n              "
                }
              </li>

              <li>
                {
                  "\n                Acted as design SME, mentoring teams on WCAG accessibility and\n                user-centred practice.\n              "
                }
              </li>

              <li>
                {
                  "\n                Facilitated stakeholder workshops to align business goals with\n                user needs for enterprise clients.\n              "
                }
              </li>
            </ul>
          </div>
        </div>

        <div className="exp-item">
          <img
            className="exp-logo"
            src="./assets/ideagensys.webp"
            alt="Ideagensys"
            width="50"
            height="50"
            loading="lazy"
            decoding="async"
          />

          <div className="exp-body">
            <div className="exp-head">
              <h3>{"Software Engineer"}</h3>

              <span className="exp-date">{"Sep 2023 - Nov 2025"}</span>
            </div>

            <p className="exp-company">{"Ideagensys · Bengaluru, India"}</p>

            <ul className="exp-points">
              <li>
                {
                  "\n                Designed interactive data visualizations and complex dashboards\n                in Figma and Adobe XD.\n              "
                }
              </li>

              <li>
                {
                  "\n                Turned technical requirements into wireframes, journeys and\n                high-fidelity prototypes.\n              "
                }
              </li>

              <li>
                {
                  "\n                Partnered with engineers on pixel-accurate implementation across\n                mobile and web.\n              "
                }
              </li>

              <li>
                {
                  "\n                Optimized mobile responsiveness and cross-platform experiences\n                for client-facing web apps.\n              "
                }
              </li>

              <li>
                {
                  "\n                Contributed to design critiques and rapid prototyping in Agile\n                sprints.\n              "
                }
              </li>
            </ul>
          </div>
        </div>

        <div className="exp-item">
          <div className="exp-logo">{"TA"}</div>

          <div className="exp-body">
            <div className="exp-head">
              <h3>{"Software Engineer"}</h3>

              <span className="exp-date">{"May 2023 - Sep 2023"}</span>
            </div>

            <p className="exp-company">{"Trueadapt · Bengaluru, India"}</p>

            <ul className="exp-points">
              <li>
                {
                  "\n                Built visual assets, iconography and layout grids for responsive\n                web apps.\n              "
                }
              </li>

              <li>
                {
                  "\n                Ran A/B tests and heat-map analysis to fix landing page\n                conversion issues.\n              "
                }
              </li>

              <li>
                {
                  "\n                Integrated RESTful API data into visual mockups for stakeholder\n                presentations.\n              "
                }
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
