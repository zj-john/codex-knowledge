import { defineClientConfig, withBase } from "vuepress/client";

import SectionIntro from "./components/SectionIntro.vue";
import "./styles/interior.scss";

const navbarDropdownLinks: Record<string, string> = {
  快速上手导航: "/start/",
  进阶教程导航: "/advanced/",
  "Skill 专题导航": "/skills/",
  实战案例导航: "/recipes/",
};

const legacySectionPaths: Record<string, string> = {
  "/start": "/start/",
  "/start.html": "/start/",
  "/advanced": "/advanced/",
  "/advanced.html": "/advanced/",
  "/recipes": "/recipes/",
  "/recipes.html": "/recipes/",
  "/manual": "/manual/",
  "/manual.html": "/manual/",
};

const normalizeLegacySectionPath = (): void => {
  const base = withBase("/");
  const path = window.location.pathname;
  if (!path.startsWith(base)) return;

  const target = legacySectionPaths[`/${path.slice(base.length)}`];

  if (!target) return;

  window.history.replaceState(
    window.history.state,
    "",
    `${withBase(target)}${window.location.search}${window.location.hash}`,
  );
};

if (typeof window !== "undefined") {
  normalizeLegacySectionPath();
}

export default defineClientConfig({
  enhance: ({ app }) => {
    app.component("SectionIntro", SectionIntro);
    if (typeof window !== "undefined") {
      document.addEventListener("click", (event) => {
        if (event.detail === 0) return;

        const target = event.target as Element | null;
        if (target?.closest(".vp-dropdown")) return;

        const button = target?.closest<HTMLButtonElement>(".vp-dropdown-title");
        const link = button
          ? navbarDropdownLinks[button.getAttribute("aria-label") ?? ""]
          : null;

        if (link) window.location.assign(withBase(link));
      });
    }
  },
});
