import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { loadMotionEngine } from "../lib/motion";
import data from "../data/site";
import metadata from "../data/metadata.json";
export default function usePageEffects(page) {
  const location = useLocation(),
    type = useNavigationType(),
    positions = useRef(new Map());
  useLayoutEffect(() => {
    const is404 = page === "notFound";
    document.body.dataset.page = page === "caseStudy" ? "work" : page;
    document.body.classList.toggle("not-found-page", is404);
    document.documentElement.classList.toggle("not-found-page", is404);
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    document.body.dataset.motion = reduced.matches ? "off" : "on";
    const preference = () => {
      document.body.dataset.motion = reduced.matches ? "off" : "on";
      if (!reduced.matches) startMotion();
    };
    reduced.addEventListener("change", preference);
    const study =
      page === "caseStudy"
        ? data.studies.find(
            (s) => s.id === new URLSearchParams(location.search).get("id"),
          )
        : null;
    const meta = study
      ? {
          title: `${study.title} - Case study - Smruti Ranjan`,
          description: study.summary,
        }
      : metadata[page] || {
          title: "Case study not found - Smruti Ranjan",
          description: "Explore UX/UI projects by Smruti Ranjan.",
        };
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description);
    document
      .querySelector('meta[name="robots"]')
      ?.setAttribute("content", is404 ? "noindex, follow" : "index, follow");
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute(
        "href",
        new URL(
          window.location.pathname + window.location.search,
          window.location.origin,
        ).href,
      );
    const schema = document.getElementById("route-schema");
    if (schema)
      schema.textContent = JSON.stringify(
        study
          ? {
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: study.title,
              description: study.summary,
              author: { "@type": "Person", name: "Smruti Ranjan Pati" },
            }
          : {
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Smruti Ranjan Pati",
              jobTitle: "UX/UI Designer",
              url: window.location.href,
            },
      );
    const root = document.querySelector("#root > main");
    const initialY =
      type === "POP" ? positions.current.get(location.key) || 0 : 0;
    const scroll = () => positions.current.set(location.key, scrollY);
    const restore = () => {
      const anchor =
        location.hash &&
        document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (anchor)
        anchor.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo({ top: initialY, left: 0, behavior: "instant" });
    };
    restore();
    const restoreFrame = requestAnimationFrame(restore);
    addEventListener("scroll", scroll, { passive: true });
    let engine = null,
      ctx = null,
      disposed = false,
      loadingMotion = false;
    const animate = (target, from, to) => {
      if (!engine || !ctx || reduced.matches || document.hidden) return;
      ctx.add(() => engine.fromTo(target, from, to));
    };
    function startMotion() {
      if (ctx || loadingMotion || reduced.matches) return;
      loadingMotion = true;
      loadMotionEngine().then((loaded) => {
        if (disposed || !loaded) return;
        engine = loaded;
        ctx = engine.context(() => {});
        if (root && !location.hash && type !== "POP")
          animate(
            root,
            { opacity: 0.8 },
            {
              opacity: 1,
              duration: 0.38,
              ease: "power2.out",
              clearProps: "opacity",
            },
          );
      });
    }
    startMotion();
    // Retain desktop glass spotlights without document-wide mutation observers.
    const surfaces = [
      ...document.querySelectorAll(
        ".card, .work-tile, .glance-card, .skill-card, .explore-card, .contact-card, .ach-item, .cta-band",
      ),
    ];
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    let spotlightFrame;
    const spotlight = (event) => {
      if (!fine.matches || reduced.matches || event.pointerType === "touch")
        return;
      const el = event.currentTarget,
        x = event.clientX,
        y = event.clientY;
      cancelAnimationFrame(spotlightFrame);
      spotlightFrame = requestAnimationFrame(() => {
        const bounds = el.getBoundingClientRect();
        el.style.setProperty("--mx", Math.round(x - bounds.left) + "px");
        el.style.setProperty("--my", Math.round(y - bounds.top) + "px");
      });
    };
    surfaces.forEach((el) => {
      el.classList.add("fx");
      el.addEventListener("pointermove", spotlight, { passive: true });
    });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          entry.target.classList.add("in");
          animate(
            entry.target,
            { opacity: 0.45, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.48,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
          );
        }),
      { threshold: 0, rootMargin: "0px 0px -20px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight || reduced.matches)
        el.classList.add("in");
      else observer.observe(el);
    });
    const reset = () => ctx?.getTweens().forEach((t) => t.progress(1));
    const visibility = () => {
      if (document.hidden) reset();
    };
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", reset);
    return () => {
      disposed = true;
      cancelAnimationFrame(spotlightFrame);
      surfaces.forEach((el) =>
        el.removeEventListener("pointermove", spotlight),
      );
      cancelAnimationFrame(restoreFrame);
      observer.disconnect();
      ctx?.revert();
      removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", preference);
      reduced.removeEventListener("change", reset);
    };
  }, [location.key, page]);
}
