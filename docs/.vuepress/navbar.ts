import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { navbar } from "vuepress-theme-hope";

import {
  advancedGroups,
  skillGroups,
  recipeItemsSource,
  startGroups,
  type NavbarDocItem,
  type LessonGroup,
} from "./navbar-source.js";

const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const markdownTitle = (file: string): string => {
  const content = readFileSync(resolve(docsRoot, file), "utf8");
  const match = content.match(/^#\s+(.+)$/m);

  if (!match) {
    throw new Error(`Missing H1 title in docs/${file}`);
  }

  return match[1].trim();
};

const pageLink = (file: string): string =>
  `/${file}`.replace(/00-index\.md$/, "");

const docItems = (items: NavbarDocItem[]) =>
  items.map((item) => ({
    text: markdownTitle(item.file),
    icon: item.icon,
    link: pageLink(item.file),
  }));

const lessonItems = (section: string, groups: LessonGroup[]) => [
  ...docItems([{ file: `${section}/00-index.md`, icon: "map" }]),
  ...groups.map(({ text, icon, children }) => ({
    text,
    icon,
    children: docItems(children),
  })),
];
const recipeItems = docItems(recipeItemsSource);

export default navbar([
  { text: "学习路线", icon: "map", link: "/" },
  {
    text: "快速上手",
    icon: "rocket",
    link: "/start/",
    ariaLabel: "快速上手导航",
    children: lessonItems("start", startGroups),
  },
  {
    text: "进阶教程",
    icon: "book",
    link: "/advanced/",
    ariaLabel: "进阶教程导航",
    children: lessonItems("advanced", advancedGroups),
  },
  {
    text: "Skill 专题",
    icon: "plugin",
    link: "/skills/",
    ariaLabel: "Skill 专题导航",
    children: lessonItems("skills", skillGroups),
  },
  {
    text: "实战案例",
    icon: "lightbulb",
    link: "/recipes/",
    ariaLabel: "实战案例导航",
    children: recipeItems,
  },
]);
