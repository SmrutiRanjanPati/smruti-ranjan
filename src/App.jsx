import { useLayoutEffect, useState } from "react";
import { BrowserRouter, Navigate, useLocation } from "react-router-dom";
import {
  Header,
  MobileNavigation,
  SearchPalette,
} from "./components/Navigation";
import { QuickDock } from "./components/UI";
import usePageEffects from "./hooks/usePageEffects";
import useAnalytics from "./hooks/useAnalytics";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import AboutPage from "./pages/AboutPage";
import CareerPage from "./pages/CareerPage";
import ContactPage from "./pages/ContactPage";
import LabPage from "./pages/LabPage";
import NotFoundPage from "./pages/NotFoundPage";
import CaseStudyPage from "./pages/CaseStudyPage";
const pages = {
  "/": { key: "home", Component: HomePage },
  "/index.html": { key: "home", Component: HomePage },
  "/work.html": { key: "work", Component: WorkPage },
  "/about.html": { key: "about", Component: AboutPage },
  "/career.html": { key: "career", Component: CareerPage },
  "/contact.html": { key: "contact", Component: ContactPage },
  "/design-lab.html": { key: "lab", Component: LabPage },
  "/case-study.html": { key: "caseStudy", Component: CaseStudyPage },
};
function Portfolio() {
  const location = useLocation(),
    [searchOpen, setSearchOpen] = useState(false);
  const { key: page, Component } = pages[location.pathname] || {
    key: "notFound",
    Component: NotFoundPage,
  };
  usePageEffects(page);
  useAnalytics();
  useLayoutEffect(() => {
    setSearchOpen(false);
  }, [location.key]);
  useLayoutEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  if (location.pathname === "/skills.html")
    return <Navigate replace to="/about.html#skills" />;
  if (location.pathname === "/customer-care-portal.html")
    return <Navigate replace to="/case-study.html?id=customer-care-portal" />;
  return (
    <>
      {page !== "notFound" && (
        <>
          <a
            className="skip-link"
            href={
              page === "caseStudy"
                ? "#caseStudy"
                : page === "career"
                  ? "#career-content"
                  : page === "contact"
                    ? "#contact-content"
                    : "#main-content"
            }
          >
            Skip to content
          </a>
          <Header
            page={page === "caseStudy" ? "work" : page}
            onSearch={() => setSearchOpen(true)}
          />
        </>
      )}
      <Component key={location.pathname + location.search} />
      {page !== "notFound" && (
        <>
          <MobileNavigation page={page === "caseStudy" ? "work" : page} />
          <SearchPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
          />
          <QuickDock page={page} />
        </>
      )}
    </>
  );
}
export default function App() {
  const base = new URL(".", document.baseURI).pathname.replace(/\/$/, "");
  return (
    <BrowserRouter basename={base || "/"}>
      <Portfolio />
    </BrowserRouter>
  );
}
