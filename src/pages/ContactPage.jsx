import { AppLink, Icon, Robot, Footer } from "../components/UI";

export default function ContactPage() {
  return (
    <main id="contact-content" className="connect-page">
      <section className="connect-scene" aria-labelledby="connect-title">
        <div className="connect-intro">
          <h1 className="handwritten" id="connect-title">
            {"Let’s Connect"}
          </h1>

          <p className="connect-lead">
            {"Have a project,"}
            <br />
            {"idea, or just want to say hi?"}
          </p>

          <div className="connect-illustration robot-only">
            <Robot
              src="assets/contact-robot.webp"
              alt="A friendly robot waving hello"
              width="1024"
              height="1536"
              decoding="async"
              loading="lazy"
            />

            <span className="connect-spark spark-one" aria-hidden="true">
              <Icon name="sparkle" />
            </span>
            <span className="connect-spark spark-two" aria-hidden="true">
              <Icon name="sparkle" />
            </span>
          </div>
        </div>

        <section
          className="recruiter-connect"
          aria-labelledby="recruiter-title"
        >
          <span className="recruiter-eyebrow">
            {"GOOD WORK STARTS WITH A CONVERSATION"}
          </span>

          <h2 id="recruiter-title">
            {"Let’s build something"}
            <br />
            <em>{"meaningful."}</em>
          </h2>

          <p>
            {
              "Looking for a UX/UI designer who brings clarity to complex products?"
            }
          </p>

          <p className="recruiter-support">
            {
              "I’d love to hear about your team and the challenges you’re solving."
            }
          </p>

          <div className="recruiter-actions">
            <AppLink
              className="btn btn-solid"
              href="mailto:smrutirtg@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20design%20opportunity"
            >
              {"Email me "}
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
              href="https://www.linkedin.com/in/smruti-ranjan007"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Visit LinkedIn "}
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

          <AppLink
            className="recruiter-github"
            href="https://github.com/SmrutiRanjanPati"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="github" />
            {" Curious about the code? Explore my GitHub "}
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
        </section>
      </section>

      <Footer />
    </main>
  );
}
