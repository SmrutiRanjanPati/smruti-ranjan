
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const aliases = [
  "work",
  "about",
  "career",
  "contact",
  "design-lab",
  "case-study",
  "skills",
  "customer-care-portal",
];

export default defineConfig({
  // GitHub repository deployment path
  base: "/smruti-ranjan/",

  plugins: [
    react(),

    {
      name: "portfolio-pages",

      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (
            aliases.some(
              (page) => req.url?.split("?")[0] === `/${page}.html`,
            ) ||
            req.url?.split("?")[0] === "/404.html"
          ) {
            req.url = "/index.html";
          }

          next();
        });
      },

      closeBundle() {
        const output = resolve("dist");

        cpSync("assets", resolve(output, "assets"), {
          recursive: true,
        });

        cpSync(
          "Smruti_Ranjan_Pati_Resume.pdf",
          resolve(output, "Smruti_Ranjan_Pati_Resume.pdf"),
        );

        const html = readFileSync(
          resolve(output, "index.html"),
          "utf8",
        );

        aliases.forEach((page) =>
          writeFileSync(resolve(output, page + ".html"), html),
        );

        const fallback = html.replace(
          "<head>",
          '<head><script>const segment=location.pathname.split("/").filter(Boolean)[0];const base=document.createElement("base");base.href=location.hostname.endsWith(".github.io")&&segment?"/"+segment+"/":"/";document.head.appendChild(base);</script>',
        );

        writeFileSync(resolve(output, "404.html"), fallback);
        writeFileSync(resolve(output, ".nojekyll"), "");
      },
    },
  ],

  publicDir: false,

  build: {
    target: "es2020",
  },
});
