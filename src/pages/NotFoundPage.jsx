import { AppLink } from "../components/UI";

export default function NotFoundPage() {
  return (
    <main className="space-card" aria-labelledby="lost-heading">
      <div className="space-scene" aria-hidden="true"></div>

      <div className="star-layer" aria-hidden="true"></div>

      <div className="lost-copy">
        <p className="coordinates">{"SIGNAL LOST · CURIOSITY INTACT"}</p>

        <h1 id="lost-heading" aria-label="404 — Page not found">
          <span className="glitch" data-text="404" aria-hidden="true">
            {"404"}
          </span>
        </h1>

        <p className="lost-message">
          {"A little lost in space."}
          <br />
          {
            "The page you’re looking for isn’t here. Let’s find a new direction."
          }
        </p>

        <div className="recovery-actions">
          <AppLink className="home-button" href="index.html">
            {"Go back home "}
            <svg
              width="12"
              height="12"
              viewBox="0 0 512 512"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32h82.7L201.3 265.4a32 32 0 0 0 45.3 45.3L448 109.3V192a32 32 0 0 0 64 0V32a32 32 0 0 0-32-32H320zM80 96a80 80 0 0 0-80 80v256a80 80 0 0 0 80 80h256a80 80 0 0 0 80-80v-80a32 32 0 0 0-64 0v80a16 16 0 0 1-16 16H80a16 16 0 0 1-16-16V176a16 16 0 0 1 16-16h80a32 32 0 0 0 0-64H80z"></path>
            </svg>
          </AppLink>
          <AppLink
            className="home-button resume-button"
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
          <AppLink
            className="home-button linkedin-button"
            href="https://www.linkedin.com/in/smruti-ranjan007"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"Visit LinkedIn "}
            <svg
              width="12"
              height="12"
              viewBox="0 0 512 512"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32h82.7L201.3 265.4a32 32 0 0 0 45.3 45.3L448 109.3V192a32 32 0 0 0 64 0V32a32 32 0 0 0-32-32H320zM80 96a80 80 0 0 0-80 80v256a80 80 0 0 0 80 80h256a80 80 0 0 0 80-80v-80a32 32 0 0 0-64 0v80a16 16 0 0 1-16 16H80a16 16 0 0 1-16-16V176a16 16 0 0 1 16-16h80a32 32 0 0 0 0-64H80z"></path>
            </svg>
          </AppLink>
        </div>

        <AppLink className="work-recovery" href="work.html">
          {"Explore my projects"}
        </AppLink>

        <p className="space-note">
          {"It’s not the end… just a new beginning."}
        </p>
      </div>

      <p className="space-footer">
        {"A SMALL DETOUR. A WHOLE UNIVERSE AHEAD."}
      </p>
    </main>
  );
}
