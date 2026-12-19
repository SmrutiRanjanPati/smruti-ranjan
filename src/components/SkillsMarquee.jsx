import { useEffect, useRef, useState } from "react";
import { loadMotionEngine } from "../lib/motion";
import data from "../data/site";
export default function SkillsMarquee() {
  const viewport = useRef(),
    track = useRef(),
    controls = useRef({});
  const [copies, setCopies] = useState(3);
  useEffect(() => {
    const outer = viewport.current,
      inner = track.current;
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    let width = 0,
      position = 0,
      last = 0,
      hover = false,
      focus = false,
      drag = false,
      pointer = null,
      lastX = 0,
      keyboard = false,
      engine = null,
      loadingEngine = false,
      disposed = false;
    const paint = () => {
      if (!width) return;
      position = ((position % width) + width) % width;
      inner.style.transform = `translate3d(${-width - position}px,0,0)`;
    };
    const tick = (time) => {
      position += Math.min((time - (last || time)) * 1000, 50) * 0.035;
      last = time;
      paint();
    };
    const restart = () => {
      engine?.ticker.remove(tick);
      last = 0;
      if (!engine && !loadingEngine && !reduced.matches && !document.hidden) {
        loadingEngine = true;
        loadMotionEngine().then((loaded) => {
          if (disposed) return;
          engine = loaded;
          restart();
        });
      }
      if (!document.hidden && !reduced.matches && !hover && !focus && !drag)
        engine?.ticker.add(tick);
    };
    const measure = () => {
      width = inner.firstElementChild.getBoundingClientRect().width;
      if (width) {
        setCopies((n) => Math.max(n, Math.ceil(outer.clientWidth / width) + 3));
        paint();
      }
    };
    controls.current = {
      enter: () => {
        hover = true;
        restart();
      },
      leave: () => {
        hover = false;
        restart();
      },
      focus: () => {
        focus = keyboard;
        restart();
      },
      blur: () => {
        focus = false;
        keyboard = false;
        restart();
      },
      down: (e) => {
        if (e.button !== 0 || pointer !== null) return;
        keyboard = false;
        focus = false;
        pointer = e.pointerId;
        drag = true;
        lastX = e.clientX;
        outer.setPointerCapture(e.pointerId);
        outer.classList.add("is-dragging");
        restart();
      },
      move: (e) => {
        if (!drag || e.pointerId !== pointer) return;
        position += lastX - e.clientX;
        lastX = e.clientX;
        paint();
      },
      release: () => {
        if (!drag) return;
        drag = false;
        pointer = null;
        hover = false;
        focus = false;
        keyboard = false;
        outer.classList.remove("is-dragging");
        restart();
      },
      key: (e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          position += e.key === "ArrowRight" ? 160 : -160;
          paint();
        }
      },
    };
    const key = (e) => {
      if (e.key === "Tab") keyboard = true;
    };
    document.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", restart);
    reduced.addEventListener("change", restart);
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    measure();
    restart();
    return () => {
      disposed = true;
      engine?.ticker.remove(tick);
      observer.disconnect();
      document.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", restart);
      reduced.removeEventListener("change", restart);
      controls.current = {};
    };
  }, []);
  return (
    <div
      className="skill-marquee"
      ref={viewport}
      tabIndex={0}
      role="region"
      aria-label="Selected skills. Drag or use left and right arrow keys to browse."
      onMouseEnter={() => controls.current.enter?.()}
      onMouseLeave={() => controls.current.leave?.()}
      onFocus={() => controls.current.focus?.()}
      onBlur={() => controls.current.blur?.()}
      onPointerDown={(e) => controls.current.down?.(e)}
      onPointerMove={(e) => controls.current.move?.(e)}
      onPointerUp={() => controls.current.release?.()}
      onPointerCancel={() => controls.current.release?.()}
      onLostPointerCapture={() => controls.current.release?.()}
      onDragStart={(e) => e.preventDefault()}
      onKeyDown={(e) => controls.current.key?.(e)}
    >
      <div className="skill-marquee-track" id="skillMarqueeTrack" ref={track}>
        {Array.from({ length: copies }, (_, copy) => (
          <ul
            className="skill-marquee-group"
            key={copy}
            aria-hidden={copy !== 1 ? true : undefined}
          >
            {data.featuredSkills.map((item) => (
              <li className="skill-logo-item" key={item.name}>
                <div>
                  <img
                    src={item.logo}
                    alt=""
                    width="52"
                    height="52"
                    draggable={false}
                  />
                </div>
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
