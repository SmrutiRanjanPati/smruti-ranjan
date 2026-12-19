import { AppLink, Icon, Robot, Footer, CTA } from "../components/UI";

import SkillsMarquee from "../components/SkillsMarquee";
import { Certifications, Education } from "../components/Learning";

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="about-editorial" aria-labelledby="about-title">
        <div className="about-editorial-copy">
          <span className="handwritten">{"About Me"}</span>
          <h1 id="about-title">
            {"A curious designer"}
            <br />
            {"on a never-ending"}
            <br />
            <em>{"learning journey."}</em>
          </h1>
          <p>
            {
              "I’m Smruti, a UX/UI designer with 3+ years of experience turning complex enterprise products into clear, human-centred experiences. My foundation in front-end engineering helps me bring those ideas to life."
            }
          </p>
          <div className="about-editorial-actions">
            <AppLink className="btn btn-solid" href="#my-story">
              {"My journey "}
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
        </div>

        <div className="about-editorial-art">
          <figure className="about-polaroid">
            <img
              src="assets/hero-portrait.png"
              alt="Smruti Ranjan Pati"
              width="1086"
              height="1448"
              loading="lazy"
            />
            <figcaption>{"Always a work in progress."}</figcaption>
          </figure>
          <div className="about-sticky" aria-hidden="true">
            {"Dream."}
            <br />
            {"Design."}
            <br />
            {"Create. "}
            <Icon name="heart" />
          </div>
          <AppLink className="about-skills-peek" href="#skills">
            <span className="handwritten">{"My toolkit"}</span>
            <div>
              <span>
                <img
                  src="assets/figma.webp"
                  alt=""
                  width="36"
                  height="36"
                  loading="lazy"
                />
                {"Figma"}
              </span>
              <span>
                <img
                  src="assets/skills/react.svg"
                  alt=""
                  width="36"
                  height="36"
                  loading="lazy"
                />
                {"React"}
              </span>
              <span>
                <img
                  src="assets/skills/javascript.svg"
                  alt=""
                  width="36"
                  height="36"
                  loading="lazy"
                />
                {"JavaScript"}
              </span>
              <span>
                <img
                  src="assets/skills/design-systems.svg"
                  alt=""
                  width="36"
                  height="36"
                  loading="lazy"
                />
                {"Design systems"}
              </span>
            </div>
            <small>
              {"Explore all skills "}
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
            </small>
          </AppLink>
        </div>
      </section>

      <section
        className="about-journey"
        id="my-story"
        aria-labelledby="story-title"
      >
        <div>
          <span className="handwritten" id="story-title">
            {"My Story"}
          </span>
          <ol className="about-timeline">
            <li>
              <span>{"Nov 2025 — Present"}</span>
              <h3>{"Junior Consultant"}</h3>
              <p>{"Digitus Business Solution"}</p>
            </li>
            <li>
              <span>{"Sep 2023 — Nov 2025"}</span>
              <h3>{"Software Engineer"}</h3>
              <p>{"Ideagensys"}</p>
            </li>
            <li>
              <span>{"May 2023 — Sep 2023"}</span>
              <h3>{"Software Engineer"}</h3>
              <p>{"Trueadapt"}</p>
            </li>
          </ol>
          <AppLink className="text-link" href="career.html">
            {"Explore my experience "}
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
        <blockquote className="about-story-note">
          {"From a design enthusiast"}
          <br />
          {"to a problem solver —"}
          <br />
          {"constantly learning,"}
          <br />
          {"constantly building."}
          <span aria-hidden="true">
            <Icon name="smile" />
          </span>
        </blockquote>
      </section>

      <div className="stack">
        <section
          className="card about-skills-section skill-marquee-section"
          id="skills"
          aria-label="Skills and tools"
        >
          <span className="handwritten">{"Skills & tools"}</span>

          <span id="design" className="skills-anchor"></span>
          <span id="tools" className="skills-anchor"></span>
          <span id="frontend" className="skills-anchor"></span>
          <span id="process" className="skills-anchor"></span>

          <SkillsMarquee />
        </section>

        <section
          className="approach-editorial"
          id="about"
          aria-labelledby="approach-title"
        >
          <div className="approach-intro">
            <span className="handwritten">{"My approach"}</span>
            <h2 id="approach-title">
              {"Clarity in every"}
              <br />
              {"design decision."}
            </h2>
            <p>
              {
                "Over the last three years, I’ve turned complex dashboards and enterprise workflows into experiences people can understand at a glance."
              }
            </p>
            <span className="approach-signature" aria-hidden="true">
              {"Thoughtful details."}
              <br />
              {"Useful outcomes. "}
              <Icon name="sparkle" />
            </span>
          </div>

          <div className="approach-principles">
            <article>
              <span className="principle-number">{"01"}</span>
              <h3>{"Structure before polish"}</h3>
              <p>
                {
                  "Information hierarchy and data visualization help people find what matters and know what to do next."
                }
              </p>
              <span className="principle-label">{"Data visualization"}</span>
            </article>

            <article>
              <span className="principle-number">{"02"}</span>
              <h3>{"Make room for everyone"}</h3>
              <p>
                {
                  "Accessible interactions and readable interfaces are part of the design from the start."
                }
              </p>
              <span className="principle-label">{"Accessibility · WCAG"}</span>
            </article>

            <article>
              <span className="principle-number">{"03"}</span>
              <h3>{"Build for what comes next"}</h3>
              <p>
                {
                  "Reusable components and consistent patterns should still make sense a year after launch."
                }
              </p>
              <span className="principle-label">{"Design systems"}</span>
            </article>

            <article>
              <span className="principle-number">{"04"}</span>
              <h3>{"Keep it buildable"}</h3>
              <p>
                {
                  "My front-end experience connects design decisions to practical implementation and a smoother handoff."
                }
              </p>
              <span className="principle-label">{"Design to code"}</span>
            </article>
          </div>
        </section>

        <section
          className="achievement-showcase"
          id="achievements"
          aria-labelledby="achievement-heading"
        >
          <div className="achievement-top">
            <div className="achievement-intro">
              <span className="handwritten">{"Achievements"}</span>
              <h2 id="achievement-heading">{"Beyond Design"}</h2>
              <p>
                {"Awards, passions, and more"}
                <br />
                {"that keep me going."}
              </p>
            </div>

            <div className="achievement-cards-wrap">
              <span className="achievement-scribble" aria-hidden="true">
                {"A little bit of everything "}
                <Icon name="heart" />
              </span>
              <div className="achievement-cards">
                <AppLink className="achievement-tile" href="#award-details">
                  <span className="achievement-emoji" aria-hidden="true">
                    <Icon name="trophy" />
                  </span>
                  <h3>{"Best Project Award"}</h3>
                  <p>{"Digitus Business Solution"}</p>
                </AppLink>
                <AppLink className="achievement-tile" href="#award-details">
                  <span className="achievement-emoji" aria-hidden="true">
                    <Icon name="star" />
                  </span>
                  <h3>{"Star Team Award"}</h3>
                  <p>{"Digitus Business Solution"}</p>
                </AppLink>
                <AppLink className="achievement-tile" href="#award-details">
                  <span className="achievement-emoji" aria-hidden="true">
                    <Icon name="medal" />
                  </span>
                  <h3>{"Two-time Sport Award winner"}</h3>
                  <p>{"Digitus Business Solution"}</p>
                </AppLink>
                <AppLink className="achievement-tile" href="#award-details">
                  <span className="achievement-emoji" aria-hidden="true">
                    <Icon name="flag" />
                  </span>
                  <h3>{"1st place, Walkathon"}</h3>
                  <p>{"Digitus Business Solution"}</p>
                </AppLink>
              </div>
            </div>
          </div>

          <div
            className="achievement-racing achievement-robot-banner"
            aria-label="Racing-inspired artwork with a friendly robot"
          >
            <Robot
              src="assets/contact-robot.webp"
              alt="A friendly robot waving hello"
              width="150"
              height="205"
              loading="lazy"
              decoding="async"
            />
            <div className="racing-interest-copy">
              <span className="handwritten">
                {"Off the clock, on the grid."}
              </span>
              <h3>{"A fascination with Formula 1."}</h3>
              <p>
                {
                  "The precision, the split-second decisions, and the details that make the difference — there’s always something to admire."
                }
              </p>
            </div>
          </div>

          <div className="award-details" id="award-details">
            <div className="award-detail-grid">
              <article>
                <AppLink
                  href="assets/award-best-project.webp"
                  target="_blank"
                  rel="noopener"
                >
                  <img
                    src="assets/award-best-project.webp"
                    alt="Best Project Award award"
                    loading="lazy"
                    width="200"
                    height="150"
                  />
                </AppLink>
                <h3>{"Best Project Award"}</h3>
                <p>
                  {
                    "Recognized for delivering an outstanding project through effective execution, innovation, and quality."
                  }
                </p>
              </article>
              <article>
                <AppLink
                  href="assets/award-star-team.webp"
                  target="_blank"
                  rel="noopener"
                >
                  <img
                    src="assets/award-star-team.webp"
                    alt="Star Team Award award"
                    loading="lazy"
                    width="200"
                    height="150"
                  />
                </AppLink>
                <h3>{"Star Team Award"}</h3>
                <p>
                  {
                    "Recognized for outstanding teamwork and collaboration in achieving shared goals."
                  }
                </p>
              </article>
              <article>
                <AppLink
                  href="assets/award-spotlight.webp"
                  target="_blank"
                  rel="noopener"
                >
                  <img
                    src="assets/award-spotlight.webp"
                    alt="Two-time Sport Award winner award"
                    loading="lazy"
                    width="200"
                    height="150"
                  />
                </AppLink>
                <h3>{"Two-time Sport Award winner"}</h3>
                <p>
                  {
                    "Recognised twice for outstanding contribution to UI design across multiple projects."
                  }
                </p>
              </article>
              <article>
                <AppLink
                  href="assets/award-walkathon.webp"
                  target="_blank"
                  rel="noopener"
                >
                  <img
                    src="assets/award-walkathon.webp"
                    alt="1st place, Walkathon award"
                    loading="lazy"
                    width="200"
                    height="150"
                  />
                </AppLink>
                <h3>{"1st place, Walkathon"}</h3>
                <p>
                  {
                    "Finished first, showing the same discipline and goal-focus on the track as at the desk."
                  }
                </p>
              </article>
            </div>
          </div>
        </section>

        <Certifications />

        <Education />
      </div>

      <CTA />
      <Footer />
    </main>
  );
}
