import { useEffect } from "react";
import { useLocation } from "react-router-dom";
const MEASUREMENT_ID = "G-1DMZH038V6";
// Preserve existing analytics, and count virtual page views after SPA navigation.
export default function useAnalytics() {
  const location = useLocation();
  useEffect(() => {
    if (
      !import.meta.env.PROD ||
      navigator.webdriver ||
      ["localhost", "127.0.0.1"].includes(window.location.hostname)
    )
      return;
    if (typeof window.gtag !== "function") {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", MEASUREMENT_ID, { send_page_view: false });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }
    window.gtag("event", "page_view", {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname + window.location.search,
    });
  }, [location.key]);
}
