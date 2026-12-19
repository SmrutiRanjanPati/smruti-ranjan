import { AppLink, Icon, Footer } from "../components/UI";
import {
  ProjectProvider,
  ProjectGrid,
  ProjectStatus,
} from "../components/Projects";
import SkillsMarquee from "../components/SkillsMarquee";

export default function HomePage() {
  return (
    <ProjectProvider home={true}>
      <main id="main-content" className="portfolio-home">
        <section className="intro-section" aria-labelledby="intro-title">
          <div className="intro-copy">
            <span className="handwritten">
              {"Hello, I’m Smruti "}
              <span aria-hidden="true">
                <Icon name="sparkle" />
              </span>
            </span>

            <p className="intro-kicker">
              {"UX/UI DESIGNER · BENGALURU, INDIA"}
            </p>

            <h1 id="intro-title">
              {"Complex products."}
              <br />
              {"Clear experiences."}
              <br />
              <em>{"A human touch."}</em>
            </h1>

            <p className="intro-description">
              {
                "I design enterprise workflows that help people find information, make decisions, and get work done."
              }
            </p>
            <p className="hero-specialties">
              {"Enterprise UX "}
              <span>{"·"}</span>
              {" Dashboards "}
              <span>{"·"}</span>
              {" Design systems"}
            </p>

            <div className="intro-actions">
              <AppLink className="btn btn-solid" href="#selected-work">
                {"Explore my work\n\n            "}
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
              <AppLink
                className="btn btn-outline"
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
            </div>

            <p className="intro-caption">
              {"3+ years of experience "}
              <span>{"·"}</span>
              {" Design thinking. Engineering fluency."}
            </p>
            <p className="hero-availability">
              <span aria-hidden="true"></span>
              {"Open to UX/UI and Product Designer roles"}
            </p>
          </div>

          <div className="portrait-composition">
            <span className="portrait-orbit" aria-hidden="true"></span>

            <div className="portrait-frame">
              <img
                src="assets/hero-portrait-extended.webp"
                alt="Smruti Ranjan Pati wearing sunglasses and a black shirt"
                width="1086"
                height="1448"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <span className="portrait-label">
              {"A little curiosity."}
              <br />
              {"A lot of intention. "}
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
            </span>

            <div className="paper-note">
              {"Good design"}
              <br />
              {"makes complex"}
              <br />
              <strong>{"feel simple."}</strong>
              <span aria-hidden="true">
                <Icon name="smile" />
              </span>
            </div>

            <span className="portrait-spark" aria-hidden="true">
              <Icon name="sparkle" />
            </span>
          </div>
        </section>

        <section
          className="home-section selected-projects"
          id="selected-work"
          aria-labelledby="work-heading"
        >
          <div className="projects-intro">
            <span className="handwritten">{"Selected work"}</span>

            <h2 id="work-heading">
              {"Selected projects."}
              <br />
              {"Different challenges."}
            </h2>

            <p>
              {
                "Explore my approach to product workflows, interfaces, and interaction design."
              }
            </p>

            <AppLink className="btn btn-outline all-projects" href="work.html">
              {"View all projects "}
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

          <div className="projects-display">
            <ProjectGrid />

            <ProjectStatus />
          </div>
        </section>

        <section
          className="home-recognition"
          aria-label="Professional recognition"
        >
          <div className="recognition-intro">
            <span className="handwritten">{"Recognised along the way"}</span>
            <AppLink className="text-link" href="about.html#achievements">
              {"The stories behind the awards"}
            </AppLink>
          </div>
          <div className="recognition-items">
            <AppLink href="about.html#award-details">
              <span aria-hidden="true">
                <Icon name="trophy" />
              </span>
              <div>
                <strong>{"Best Project Award"}</strong>
                <small>{"Digitus · 2026"}</small>
              </div>
            </AppLink>
            <AppLink href="about.html#award-details">
              <span aria-hidden="true">
                <Icon name="star" />
              </span>
              <div>
                <strong>{"Star Team Award"}</strong>
                <small>{"Digitus · 2026"}</small>
              </div>
            </AppLink>
            <AppLink href="about.html#award-details">
              <span aria-hidden="true">
                <Icon name="medal" />
              </span>
              <div>
                <strong>{"Spotlight recognition"}</strong>
                <small>{"Digitus · 2025"}</small>
              </div>
            </AppLink>
          </div>
        </section>

        <section
          className="home-section designer-summary"
          aria-labelledby="about-heading"
        >
          <div>
            <span className="handwritten">
              {"The designer behind the pixels"}
            </span>

            <h2 id="about-heading">
              {"Curious by nature."}
              <br />
              {"Intentional by design."}
            </h2>

            <p>
              {
                "My front-end engineering background helps me connect user journeys, reusable components, and practical implementation. I enjoy working closely with teams from early ideas through handoff."
              }
            </p>
            <AppLink className="text-link" href="about.html">
              {"A little more about me "}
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

          <div className="experience-paper">
            <span className="paper-eyebrow">{"CURRENTLY"}</span>

            <h3>{"Junior Consultant"}</h3>

            <p>{"Digitus Business Solution"}</p>
            <span className="experience-date">{"Nov 2025 - Present"}</span>

            <div className="experience-rule"></div>

            <p className="experience-detail">
              {
                "Working on AI-driven dashboards, reusable components, and accessible enterprise interfaces."
              }
            </p>
            <AppLink className="text-link" href="career.html">
              {"My experience "}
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
            <span className="paper-stamp" aria-hidden="true">
              <Icon name="sparkle" />
            </span>
          </div>
        </section>

        <section
          className="home-skill-strip"
          id="skills"
          aria-label="Selected skills and tools"
        >
          <SkillsMarquee />
        </section>

        <section
          className="home-lab-preview"
          aria-labelledby="creative-heading"
        >
          <div className="home-lab-art" aria-hidden="true">
            <span>
              <Icon name="sparkle" />
            </span>
            <strong>
              {"PLAY."}
              <br />
              {"MAKE."}
              <br />
              {"REPEAT."}
            </strong>
            <small>{"F1 / DOOMSDAY / VISUAL EXPERIMENTS"}</small>
          </div>
          <div>
            <span className="handwritten">{"Beyond the brief"}</span>
            <h2 id="creative-heading">{"A little room to play."}</h2>
            <p>
              {
                "F1-inspired posters, cinematic worlds, and visual experiments. A small look at what keeps my curiosity moving."
              }
            </p>
            <AppLink className="text-link" href="design-lab.html">
              {"Explore the Design Lab "}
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
        </section>

        <section className="contact-paper" aria-labelledby="contact-heading">
          <span className="handwritten">
            {"Let’s make something\n        meaningful"}
          </span>

          <h2 id="contact-heading">
            {"Good work starts"}
            <br />
            {"with a conversation."}
          </h2>

          <p>
            {
              "Have a UX/UI or Product Designer role in mind? I’d love to hear about your team."
            }
          </p>

          <div className="intro-actions">
            <AppLink
              className="btn btn-solid"
              href="mailto:smrutirtg@gmail.com"
            >
              {"Let’s talk "}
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
            <AppLink
              className="btn btn-outline"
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
          </div>
        </section>

        <Footer />
      </main>
    </ProjectProvider>
  );
}
