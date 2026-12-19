import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  FolderOpen,
  BriefcaseBusiness,
  Ellipsis,
  Mail,
  UserRound,
  Search,
  PenTool,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Sparkles,
  Smile,
  Heart,
  Check,
  Trophy,
  Star,
  Medal,
  Flag,
  Sun,
  Moon,
  X,
  GraduationCap,
  Clock,
  ExternalLink,
} from "lucide-react";

function Github(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.64-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
function Linkedin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9v12h3V9h-3ZM9 9v12h3v-6.5c0-1.7.6-2.7 2.1-2.7 1.4 0 1.9 1 1.9 2.7V21h3v-7.3c0-3.1-1.5-4.9-4-4.9-1.4 0-2.4.6-3 1.5V9H9Z" />
    </svg>
  );
}
export const RESUME = "Smruti_Ranjan_Pati_Resume.pdf";
export const EMAIL = "mailto:smrutirtg@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/smruti-ranjan007";
export const GITHUB = "https://github.com/SmrutiRanjanPati";
const icons = {
  home: Home,
  house: Home,
  work: FolderOpen,
  "folder-open": FolderOpen,
  career: BriefcaseBusiness,
  briefcase: BriefcaseBusiness,
  more: Ellipsis,
  ellipsis: Ellipsis,
  mail: Mail,
  envelope: Mail,
  github: Github,
  linkedin: Linkedin,
  user: UserRound,
  search: Search,
  "magnifying-glass": Search,
  lab: PenTool,
  "pen-ruler": PenTool,
  "chevron-right": ChevronRight,
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  "arrow-down": ArrowDown,
  "arrow-up": ArrowUp,
  sparkle: Sparkles,
  smile: Smile,
  heart: Heart,
  check: Check,
  trophy: Trophy,
  star: Star,
  medal: Medal,
  flag: Flag,
  sun: Sun,
  moon: Moon,
  close: X,
  education: GraduationCap,
  clock: Clock,
};
export function Icon({
  name = "sparkle",
  size = 18,
  className = "",
  ...props
}) {
  if (name === "external" || name === "download")
    return (
      <svg
        className={`action-icon action-icon--${name === "external" ? "redirect" : "download"} ${className}`}
        width={size}
        height={size}
        viewBox={name === "external" ? "0 0 512 512" : "0 0 448 512"}
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        <path
          d={
            name === "external"
              ? "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32h82.7L201.3 265.4a32 32 0 0 0 45.3 45.3L448 109.3V192a32 32 0 0 0 64 0V32a32 32 0 0 0-32-32H320zM80 96a80 80 0 0 0-80 80v256a80 80 0 0 0 80 80h256a80 80 0 0 0 80-80v-80a32 32 0 0 0-64 0v80a16 16 0 0 1-16 16H80a16 16 0 0 1-16-16V176a16 16 0 0 1 16-16h80a32 32 0 0 0 0-64H80z"
              : "M256 32c0-17.7-14.3-32-32-32s-32 14.3-32 32v210.7l-41.4-41.4a32 32 0 0 0-45.3 45.3l96 96a32 32 0 0 0 45.3 0l96-96a32 32 0 0 0-45.3-45.3L256 242.7V32zM64 320a64 64 0 0 0-64 64v32a64 64 0 0 0 64 64h320a64 64 0 0 0 64-64v-32a64 64 0 0 0-64-64h-46.9l-56.6 56.6a80 80 0 0 1-113.1 0L110.9 320H64zm304 56a24 24 0 1 1 0 48 24 24 0 0 1 0-48z"
          }
        />
      </svg>
    );
  const Component = icons[name] || Sparkles;
  return (
    <Component
      size={size}
      className={`svg-icon ${className}`}
      aria-hidden="true"
      focusable="false"
      strokeWidth={1.9}
      {...props}
    />
  );
}
export function AppLink({ href = "", children, ...props }) {
  const external = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href);
  if (
    external ||
    props.download !== undefined ||
    /\.(?:pdf|webp|png|jpe?g|svg)(?:[?#]|$)/i.test(href)
  )
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  return (
    <Link
      to={href.startsWith("#") ? href : "/" + href.replace(/^\.?\//, "")}
      {...props}
    >
      {children}
    </Link>
  );
}
export function Robot({ className = "", ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const robot = ref.current,
      surface = robot.parentElement;
    const media = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let frame;
    const reset = () => {
      cancelAnimationFrame(frame);
      robot.style.setProperty("--robot-rx", "0deg");
      robot.style.setProperty("--robot-ry", "0deg");
      robot.style.setProperty("--robot-scale", "1");
    };
    const move = (e) => {
      if (!media.matches || e.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = surface.getBoundingClientRect();
        robot.style.setProperty(
          "--robot-rx",
          `${-Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)) * 7}deg`,
        );
        robot.style.setProperty(
          "--robot-ry",
          `${Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)) * 10}deg`,
        );
        robot.style.setProperty("--robot-scale", "1.025");
      });
    };
    surface.addEventListener("pointermove", move, { passive: true });
    surface.addEventListener("pointerleave", reset);
    surface.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    return () => {
      reset();
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerleave", reset);
      surface.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
    };
  }, []);
  return (
    <img ref={ref} className={`robot-interactive ${className}`} {...props} />
  );
}
export function Footer() {
  return (
    <footer className="site-footer" id="connect">
      <div className="footer-inner">
        <div>
          <span className="brand-mark">SR</span>
          <p className="footer-tag">
            Designing interfaces for problems that start as spreadsheets.
          </p>
        </div>
        <div className="footer-actions">
          <a className="btn btn-solid" href={EMAIL}>
            Email me
          </a>
          <a
            className="btn btn-outline"
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="btn btn-outline"
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <p className="footer-copy">
        © <span>{new Date().getFullYear()}</span> Smruti Ranjan Pati. Designed,
        developed, and continuously refined with attention to every detail.
      </p>
    </footer>
  );
}
export function CTA() {
  return (
    <section className="cta-band cta-robot-band reveal" aria-label="Next steps">
      <div className="cta-copy">
        <span className="handwritten">A good idea starts with hello.</span>
        <h2>
          Let’s make something
          <br />
          <em>worth using.</em>
        </h2>
        <p>
          Have a role or a product challenge in mind?
          <br />
          I’d love to hear what you’re working on.
        </p>
        <div className="cta-actions">
          <AppLink className="btn btn-solid btn-lg" href="contact.html">
            Let’s talk
            <Icon name="external" size={12} />
          </AppLink>
          <a className="btn btn-outline btn-lg" href={RESUME} download>
            <Icon name="download" size={12} />
            Download resume
          </a>
        </div>
      </div>
      <div className="cta-robot-art" aria-hidden="true">
        <span className="cta-robot-spark">
          <Icon name="sparkle" />
        </span>
        <Robot
          src="assets/contact-robot.webp"
          alt=""
          width="210"
          height="285"
          loading="lazy"
          decoding="async"
        />
        <span className="cta-robot-note">
          Your next design partner? <Icon name="heart" />
        </span>
      </div>
    </section>
  );
}
export function QuickDock({ page }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const update = () => setShow(scrollY > 520);
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, [page]);
  if (["home", "work", "contact", "notFound"].includes(page)) return null;
  return (
    <div
      className={`cta-dock ${show ? "show" : ""}`}
      aria-label="Quick actions"
    >
      <AppLink href="work.html">
        <Icon name="work" />
        View my work
      </AppLink>
      <a className="primary" href={RESUME} download>
        <Icon name="download" size={12} />
        Resume
      </a>
    </div>
  );
}
