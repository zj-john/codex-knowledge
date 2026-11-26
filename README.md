# 鲲言codex知识库

团队使用 Codex 的学习与参考资料，涵盖桌面 App、CLI、IDE、Cloud、权限配置和实际工作流。

- [学习路线](docs/index.md)
- [快速上手](docs/start/00-index.md)
- [进阶教程](docs/advanced/00-index.md)
- [实战案例](docs/recipes/00-index.md)
- [参考手册](docs/manual/00-index.md)

## 本地运行

需要 Node.js 22.12 及以上且低于 25，以及 pnpm 10.33.0。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

开发服务默认只监听本机。以终端输出的地址为准。运行 `pnpm build` 会将静态文件生成到 `docs/.vuepress/dist/`。

## GitHub Pages 构建

如果站点地址为 `https://<用户名>.github.io/<仓库名>/`，构建时指定仓库子路径。若发布到账号根域名，沿用默认的 `/`。

```sh
CODEX_GUIDE_BASE=/仓库名/ corepack pnpm@10.33.0 build
```

在仓库的 Settings → Pages 中将 Source 设为 GitHub Actions。发布工作流会读取 Pages 的站点子路径，构建并上传 `docs/.vuepress/dist/`。首次启用后，可以在 Actions 页面手动运行发布工作流。用 GitHub Free 发布 Pages 时，选择公开仓库。GitHub Pro、Team 等支持从私有仓库发布，但网站仍默认公开。需要按身份限制网站访问时，GitHub 的私有 Pages 适用于满足条件的 Enterprise Cloud 组织。发布前请先确认内容可以公开。 [发布源和计划说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [站点可见性](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site)

文档源文件位于 `docs/`。教程修改后，运行构建并核对页面、站内链接和搜索结果。

本项目基于 canghe 的 CodexGuide，原始版权及授权条款见 [LICENSE](LICENSE)。
