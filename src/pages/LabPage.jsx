import { useState } from "react";
import { AppLink, Icon, Footer } from "../components/UI";

export default function LabPage() {
  const [filter, setFilter] = useState("all");
  return (
    <main id="main-content" className="lab-page">
      <section className="lab-intro">
        <span className="handwritten">{"A space for the things I love"}</span>
        <h1>
          {"Less brief."}
          <br />
          <em>{"More curiosity."}</em>
        </h1>
        <p>
          {
            "Visual explorations, personal interests, and ideas beyond product design. A little space to experiment."
          }
        </p>
        <div
          className="lab-filters"
          role="group"
          aria-label="Filter creative collections"
        >
          <button
            type="button"
            className={filter === "all" ? "active" : ""}
            data-filter="all"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            {"All explorations"}
          </button>
          <button
            type="button"
            data-filter="racing"
            aria-pressed={filter === "racing"}
            onClick={() => setFilter("racing")}
            className={filter === "racing" ? "active" : ""}
          >
            {"Formula 1"}
          </button>
          <button
            type="button"
            data-filter="cinema"
            aria-pressed={filter === "cinema"}
            onClick={() => setFilter("cinema")}
            className={filter === "cinema" ? "active" : ""}
          >
            {"Cinematic worlds"}
          </button>
        </div>
      </section>
      <div className="lab-collections">
        <section
          id="formula-one"
          className="lab-collection"
          data-collection="racing"
          hidden={filter !== "all" && filter !== "racing"}
        >
          <div className="creative-banner racing-banner poster-cover">
            <span className="banner-category">
              {"FORMULA 1 / PERSONAL INTEREST"}
            </span>
            <strong>
              {"Every second."}
              <br />
              {"Every detail."}
            </strong>
            <span className="racing-lines" aria-hidden="true"></span>
            <span className="banner-bottom">
              {"Speed. Precision. Obsession. "}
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
          </div>
          <div className="collection-copy">
            <span className="handwritten">{"The art of going faster"}</span>
            <h2>{"Formula 1"}</h2>
            <p>
              {
                "A collection for racing-inspired posters and banners, exploring the rhythm, typography, and visual energy of motorsport."
              }
            </p>
            <span className="collection-status">
              {"Collection in progress · posters coming soon"}
            </span>
          </div>
        </section>
        <section
          id="doomsday"
          className="lab-collection"
          data-collection="cinema"
          hidden={filter !== "all" && filter !== "cinema"}
        >
          <div className="creative-banner space-banner poster-cover">
            <span className="banner-category">
              {"DOOMSDAY / PERSONAL INTEREST"}
            </span>
            <strong>
              {"Not the end."}
              <br />
              {"A new beginning."}
            </strong>
            <span className="planet" aria-hidden="true"></span>
            <span className="banner-bottom">
              {"Worlds beyond the everyday "}
              <span aria-hidden="true">
                <Icon name="sparkle" />
              </span>
            </span>
          </div>
          <div className="collection-copy">
            <span className="handwritten">
              {"A little cinematic imagination"}
            </span>
            <h2>{"Doomsday"}</h2>
            <p>
              {
                "A collection for cinematic posters, atmospheric banners, and experiments in scale, contrast, and storytelling."
              }
            </p>
            <span className="collection-status">
              {"Collection in progress · posters coming soon"}
            </span>
          </div>
        </section>
      </div>
      <p className="lab-footnote">
        {
          "Personal creative explorations. Independent of my professional case studies."
        }
      </p>
      <AppLink className="text-link" href="work.html">
        {"Back to product design "}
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
      <Footer />
    </main>
  );
}
