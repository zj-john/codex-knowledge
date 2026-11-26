import { viteBundler } from "@vuepress/bundler-vite";
import { build } from "esbuild";
import { defineUserConfig } from "vuepress";

import { getPageDescription, siteDescription } from "./seo.js";
import theme from "./theme.js";

export default defineUserConfig({
  base: process.env.CODEX_GUIDE_BASE || "/",
  dest: "docs/.vuepress/dist",
  lang: "zh-CN",
  title: "鲲言codex知识库",
  description: siteDescription,

  head: [
    ["meta", { name: "robots", content: "noindex, nofollow" }],
  ],

  plugins: [
    {
      name: "codex-knowledge-page-descriptions",
      extendsPage: (page) => {
        page.frontmatter.description ??= getPageDescription(page.path);
      },
    },
    {
      name: "bundle-slimsearch-worker",
      onGenerated: async (app) => {
        const workerPath = app.dir.dest("slimsearch.worker.js");
        // SlimSearch launches the production worker as a classic script.
        await build({
          entryPoints: [workerPath],
          outfile: workerPath,
          allowOverwrite: true,
          bundle: true,
          platform: "browser",
          format: "iife",
          minify: true,
        });
      },
    },
  ],

  bundler: viteBundler(),

  theme,

  pagePatterns: ["**/*.md", "!.vuepress", "!node_modules"],

  shouldPrefetch: false,
  shouldPreload: false,
});
