import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ProjectPreview } from "./Projects";
import { Icon } from "./UI";

export default function ProjectSlideshow({ study }) {
  const screens = study.screens || [],
    total = screens.length || 1,
    loop = total > 1;
  const slider = useRef(null),
    indexRef = useRef(0),
    settleTimer = useRef(),
    normalizeRef = useRef(() => {});
  const [index, setIndex] = useState(0),
    [hover, setHover] = useState(false),
    [focused, setFocused] = useState(false),
    [interacting, setInteracting] = useState(false),
    [visible, setVisible] = useState(!document.hidden),
    [reduced, setReduced] = useState(
      () => matchMedia("(prefers-reduced-motion:reduce)").matches,
    );
  function normalize() {
    const track = slider.current;
    if (!track?.clientWidth || !loop) return;
    const physical = Math.round(track.scrollLeft / track.clientWidth);
    if (physical === 0 || physical === total + 1)
      track.scrollTo({
        left: (physical === 0 ? total : 1) * track.clientWidth,
        behavior: "instant",
      });
  }
  normalizeRef.current = normalize;
  function go(step) {
    const track = slider.current;
    if (!track || !loop) return;
    normalize();
    const physical = Math.round(track.scrollLeft / track.clientWidth);
    track.scrollTo({
      left: (physical + step) * track.clientWidth,
      behavior: reduced ? "instant" : "smooth",
    });
  }
  useLayoutEffect(() => {
    const track = slider.current;
    const position = () =>
      track.scrollTo({
        left: (indexRef.current + (loop ? 1 : 0)) * track.clientWidth,
        behavior: "instant",
      });
    position();
    let width = track.clientWidth;
    const observer = new ResizeObserver(() => {
      if (track.clientWidth !== width) {
        width = track.clientWidth;
        position();
      }
    });
    observer.observe(track);
    const settled = () => normalizeRef.current();
    track.addEventListener("scrollend", settled);
    return () => {
      clearTimeout(settleTimer.current);
      observer.disconnect();
      track.removeEventListener("scrollend", settled);
    };
  }, [loop]);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion:reduce)"),
      change = () => setReduced(preference.matches),
      visibility = () => setVisible(!document.hidden),
      release = () => setInteracting(false);
    preference.addEventListener("change", change);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      preference.removeEventListener("change", change);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);
  useEffect(() => {
    if (!loop || hover || focused || interacting || !visible || reduced) return;
    const timer = setTimeout(() => go(1), 5000);
    return () => clearTimeout(timer);
  }, [index, loop, hover, focused, interacting, visible, reduced]);
  function onScroll() {
    const track = slider.current;
    if (!track.clientWidth) return;
    const physical = Math.round(track.scrollLeft / track.clientWidth),
      real = (((physical - (loop ? 1 : 0)) % total) + total) % total;
    indexRef.current = real;
    setIndex(real);
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      if (!interacting) normalizeRef.current();
    }, 160);
  }
  const pauseProps = {
    onPointerEnter: (e) => {
      if (e.pointerType !== "touch") setHover(true);
    },
    onPointerLeave: (e) => {
      if (e.pointerType === "touch") return;
      setHover(false);
      if (
        e.currentTarget.contains(document.activeElement) &&
        !document.activeElement.matches(":focus-visible")
      ) {
        document.activeElement.blur();
        setFocused(false);
      }
    },
    onFocus: (e) => setFocused(e.target.matches(":focus-visible")),
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
    },
  };
  const items = loop
    ? [
        { screen: screens.at(-1), clone: true, key: "loop-before" },
        ...screens.map((screen, i) => ({
          screen,
          clone: false,
          key: "screen-" + i,
        })),
        { screen: screens[0], clone: true, key: "loop-after" },
      ]
    : screens.map((screen, i) => ({
        screen,
        clone: false,
        key: "screen-" + i,
      }));
  return (
    <>
      <div className="project-hero-art" {...pauseProps}>
        <div className="project-screen-frame">
          <div className="hero-slideshow">
            <div
              className="hero-slide-track"
              ref={slider}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label={`${study.title} design screens`}
              onPointerDown={() => {
                setInteracting(true);
                setFocused(false);
              }}
              onKeyDown={(e) => {
                if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
                  e.preventDefault();
                  go(e.key === "ArrowRight" ? 1 : -1);
                }
              }}
              onScroll={onScroll}
            >
              {screens.length ? (
                items.map(({ screen, clone, key }, i) => (
                  <figure
                    className="hero-slide"
                    key={key}
                    aria-hidden={clone ? true : undefined}
                  >
                    <img
                      src={screen.src}
                      alt={
                        clone
                          ? ""
                          : screen.alt ||
                            `${study.title} design screen ${i + (loop ? 0 : 1)}`
                      }
                      loading={clone || i === (loop ? 1 : 0) ? "eager" : "lazy"}
                      fetchPriority={
                        !clone && i === (loop ? 1 : 0) ? "high" : "auto"
                      }
                      decoding="async"
                      draggable={false}
                    />
                    <figcaption>{screen.caption}</figcaption>
                  </figure>
                ))
              ) : (
                <figure className="hero-slide hero-slide-concept">
                  <ProjectPreview study={study} />
                  <figcaption>
                    Illustrative interface concept ·{" "}
                    {study.tools || "UX/UI exploration"}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>
        <span className="hero-art-note" aria-hidden="true">
          Clarity, by design. <Icon name="sparkle" />
        </span>
      </div>
      {loop && (
        <div className="hero-slide-controls" {...pauseProps}>
          <button
            type="button"
            aria-label="Previous design screen"
            onClick={() => go(-1)}
          >
            <Icon name="arrow-left" />
          </button>
          <span className="hero-slide-status" role="status">
            {index + 1} / {total}
          </span>
          <button
            type="button"
            aria-label="Next design screen"
            onClick={() => go(1)}
          >
            <Icon name="arrow-right" />
          </button>
        </div>
      )}
    </>
  );
}
