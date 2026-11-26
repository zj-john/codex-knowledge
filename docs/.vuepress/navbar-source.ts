export type NavbarDocItem = {
  file: string;
  icon: string;
};

export type LessonGroup = {
  text: string;
  icon: string;
  children: NavbarDocItem[];
};

export const startGroups: LessonGroup[] = [
  {
    text: "准备环境，完成第一个任务",
    icon: "rocket",
    children: [
      { file: "start/01-what-is-codex.md", icon: "layout" },
      { file: "start/02-app-installation.md", icon: "download" },
      { file: "start/05-app-overview.md", icon: "desktop" },
      { file: "start/18-workspace-basics.md", icon: "file" },
      { file: "start/06-first-task.md", icon: "code" },
    ],
  },
  {
    text: "设计、执行和验收",
    icon: "list",
    children: [
      { file: "start/07-task-design.md", icon: "edit" },
      { file: "start/16-plan-and-goal.md", icon: "map" },
      { file: "start/17-steer-running-task.md", icon: "edit" },
      { file: "start/08-task-execution.md", icon: "list" },
    ],
  },
  {
    text: "其他工作入口",
    icon: "terminal",
    children: [
      { file: "start/09-mobile-control.md", icon: "mobile" },
      { file: "start/10-cli-installation.md", icon: "download" },
      { file: "start/11-cli-first-run.md", icon: "edit" },
      { file: "start/12-cli-options.md", icon: "terminal" },
      { file: "start/13-ide-vscode.md", icon: "code" },
      { file: "start/14-cloud.md", icon: "cloud" },
    ],
  },
  {
    text: "按需查阅",
    icon: "gear",
    children: [
      { file: "start/03-account-plan.md", icon: "star" },
      { file: "start/15-platforms.md", icon: "desktop" },
      { file: "start/04-third-party-api.md", icon: "link" },
    ],
  },
];

export const advancedGroups: LessonGroup[] = [
  {
    text: "管理对话和上下文",
    icon: "message",
    children: [
      { file: "advanced/14-side-chat.md", icon: "message" },
      { file: "advanced/15-reference-chats.md", icon: "link" },
      { file: "advanced/08-thread-management.md", icon: "branch" },
      { file: "advanced/12-memories.md", icon: "note" },
      { file: "advanced/01-cost-context.md", icon: "coins" },
    ],
  },
  {
    text: "建立项目规则和权限",
    icon: "safe",
    children: [
      { file: "advanced/02-agents-md.md", icon: "file" },
      { file: "advanced/04-permissions-security.md", icon: "safe" },
      { file: "advanced/07-sandbox-approvals.md", icon: "lock" },
      { file: "advanced/09-config-toml.md", icon: "config" },
    ],
  },
  {
    text: "接入工具与自动化",
    icon: "tool",
    children: [
      { file: "advanced/03-skills-plugins-mcp.md", icon: "plugin" },
      { file: "advanced/17-browser-use.md", icon: "chrome" },
      { file: "advanced/16-computer-use.md", icon: "desktop" },
      { file: "advanced/05-automation.md", icon: "time" },
      { file: "advanced/06-hooks.md", icon: "tool" },
    ],
  },
  {
    text: "团队协作和排障",
    icon: "people",
    children: [
      { file: "advanced/10-team-playbook.md", icon: "people" },
      { file: "advanced/11-troubleshooting.md", icon: "debug" },
      { file: "advanced/13-computer-history.md", icon: "time" },
    ],
  },
];

export const skillGroups: LessonGroup[] = [
  {
    text: "查找、使用与编写",
    icon: "plugin",
    children: [
      { file: "skills/01-find-and-use.md", icon: "map" },
      { file: "skills/02-create-and-share.md", icon: "edit" },
    ],
  },
  {
    text: "按领域选 Skill",
    icon: "lightbulb",
    children: [
      { file: "skills/03-office.md", icon: "file" },
      { file: "skills/04-development.md", icon: "code" },
      { file: "skills/05-video.md", icon: "video" },
    ],
  },
];

export const recipeItemsSource: NavbarDocItem[] = [
  { file: "recipes/00-index.md", icon: "layout" },
  { file: "recipes/01-ppt-skill-walkthrough.md", icon: "slides" },
  { file: "recipes/02-drawio-mcp.md", icon: "diagram" },
  { file: "recipes/03-playwright-mcp.md", icon: "chrome" },
  { file: "recipes/04-hyperframes-animation.md", icon: "video" },
  { file: "recipes/05-obsidian-codex.md", icon: "edit" },
  { file: "recipes/06-feishu-cli-codex.md", icon: "message" },
  { file: "recipes/07-llm-wiki-codex.md", icon: "note" },
  { file: "recipes/08-figma-mcp-codex.md", icon: "palette" },
  { file: "recipes/09-notion-mcp-codex.md", icon: "note" },
  { file: "recipes/10-dkfile-deploy-codex.md", icon: "launch" },
  { file: "recipes/11-remote-bug-fix.md", icon: "server" },
  { file: "recipes/12-chrome-browser-plugin.md", icon: "chrome" },
  { file: "recipes/13-github-actions-ci-fix.md", icon: "actions" },
  { file: "recipes/14-clinical-literature-review.md", icon: "table" },
  { file: "recipes/15-hatch-pet-photo.md", icon: "image" },
  { file: "recipes/16-android-remote-control.md", icon: "mobile" },
  { file: "recipes/17-desktop-pet.md", icon: "cat" },
  { file: "recipes/18-codex-profiles.md", icon: "terminal" },
];
