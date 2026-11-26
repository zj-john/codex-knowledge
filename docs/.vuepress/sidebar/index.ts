import { sidebar } from "vuepress-theme-hope";

import {
  advancedGroups,
  recipeItemsSource,
  skillGroups,
  startGroups,
  type LessonGroup,
  type NavbarDocItem,
} from "../navbar-source.js";

const relativeFiles = (section: string, items: NavbarDocItem[]) =>
  items.map(({ file }) => file.slice(section.length + 1));

const lessonSidebar = (section: string, groups: LessonGroup[]) => [
  `/${section}/`,
  ...groups.map(({ text, icon, children }) => ({
    text,
    icon,
    collapsible: true,
    expanded: true,
    prefix: `/${section}/`,
    children: relativeFiles(section, children),
  })),
];

export default sidebar({
  "/start/": lessonSidebar("start", startGroups),
  "/advanced/": lessonSidebar("advanced", advancedGroups),
  "/skills/": lessonSidebar("skills", skillGroups),

  "/recipes/": [
    {
      text: "实战案例",
      icon: "lightbulb",
      collapsible: true,
      expanded: true,
      prefix: "/recipes/",
      children: relativeFiles("recipes", recipeItemsSource),
    },
  ],

  "/manual/": [
    {
      text: "参考手册",
      icon: "gear",
      collapsible: true,
      expanded: true,
      prefix: "/manual/",
      children: ["00-index.md", "01-codex-updates.md", "02-credits.md"],
    },
  ],

  "/": [
    {
      text: "鲲言codex知识库",
      icon: "home",
      collapsible: true,
      expanded: true,
      children: [
        "/start/",
        "/advanced/",
        "/skills/",
        "/recipes/",
        "/manual/",
      ],
    },
  ],
});
