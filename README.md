# FreadChips 的个人网站

中英双语的个人主页，展示 GitHub 上的项目、博客文章和个人介绍。
使用 [Astro](https://astro.build) 构建为纯静态网站，通过 GitHub Actions 自动部署到 GitHub Pages。

**网址：** <https://freadchips.github.io>（中文） · <https://freadchips.github.io/en/>（English）

## 特点

- 🌏 **中英双语**：中文在根路径，英文在 `/en/`，右上角一键切换；首次访问时按浏览器语言自动选择
- 🌗 **深色 / 浅色模式**：默认跟随系统，也可以手动切换并记住选择
- 🔄 **项目数据自动同步**：每次构建时从 GitHub API 获取语言、更新时间；新建的仓库会自动出现在“项目”页
- ✍️ **Markdown 写博客**：支持代码高亮、表格、RSS 订阅
- ⚡ **纯静态、无服务器**：页面体积小、加载快，免费托管

## 本地运行

需要 Node.js 22 或更高版本。

```bash
npm install      # 安装依赖（只需一次）
npm run dev      # 启动本地预览：http://localhost:4321
```

其他命令：

| 命令              | 作用                                 |
| ----------------- | ------------------------------------ |
| `npm run build`   | 构建正式版网站到 `dist/`             |
| `npm run preview` | 预览构建好的正式版                   |
| `npm run check`   | 检查代码中的类型错误                 |

## 修改内容

| 想改什么                           | 改哪里                              |
| ---------------------------------- | ----------------------------------- |
| 个人介绍、首页标题、技能、联系方式 | `src/data/site.ts`                  |
| 精选项目（顺序、介绍、标签、演示链接） | `src/data/site.ts` 的 `featuredProjects` |
| 不想显示的仓库、是否显示 Fork      | `src/data/site.ts` 的 `projectSettings` |
| 按钮、导航等界面文字               | `src/i18n/ui.ts`                    |
| 博客文章                           | `src/content/blog/zh/`、`src/content/blog/en/` |
| 网站图标                           | `public/favicon.svg`                |

### 写一篇文章

在 `src/content/blog/zh/` 下新建 `my-post.md`：

```markdown
---
title: 文章标题
description: 一句话简介
pubDate: 2026-12-09
tags: [标签一, 标签二]
---

正文……
```

英文版放到 `src/content/blog/en/my-post.md`（**文件名相同**），切换语言时会自动对应。
只写一种语言也可以，另一种语言的页面会显示原文并附上提示。加上 `draft: true` 可以先存为草稿（不会发布）。

### 给项目换上真实截图

把图片放进 `public/projects/`，然后在 `featuredProjects` 里对应的项目加上：

```ts
image: '/projects/my-screenshot.png',
```

没有设置 `image` 时，会显示网站自带的插画（`art` 字段可选 `clips`、`search`、`research`、`agent`、`sequence`、`bilingual`、`document`、`coverage`、`generic`）。

首页只展示前 `settings.homeProjectCount` 个精选项目（默认 5 个），其余的在“项目”页。

## 部署到 GitHub Pages

1. 在 GitHub 上新建一个**公开**仓库，名字必须是 **`FreadChips.github.io`**，不要勾选添加 README。
2. 把代码推送到这个仓库的 `main` 分支：

   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/FreadChips/FreadChips.github.io.git
   git push -u origin main
   ```

3. 打开仓库的 **Settings → Pages**，把 **Source** 改成 **GitHub Actions**。
4. 打开仓库的 **Actions** 页面，等 “Deploy to GitHub Pages” 运行完成（约 1 分钟），就能访问 <https://freadchips.github.io> 了。
   如果第一次运行在第 3 步之前就失败了，在 Actions 页面点 **Re-run all jobs** 即可。

之后每次 `git push`，网站都会自动更新。另外，工作流每天会自动重新构建一次，同步 GitHub 上的最新数据；也可以在 Actions 页面手动点 **Run workflow**。

> 提示：GitHub 会在仓库 60 天没有任何提交后暂停定时任务，届时在 Actions 页面重新启用即可。
> 已有的项目站点（例如 `freadchips.github.io/Resume-Helper/`）不受影响，会继续正常访问。

## 目录结构

```
├── .github/workflows/deploy.yml   自动部署
├── public/                        原样复制到网站根目录的文件（图标、图片）
└── src/
    ├── data/site.ts               ✏️ 网站内容配置
    ├── i18n/                      界面文字与多语言工具
    ├── content/blog/              博客文章（zh / en）
    ├── components/                组件（导航、项目卡片、插画……）
    ├── views/                     页面内容（中英文共用）
    ├── pages/                     路由：根目录为中文，en/ 为英文
    ├── lib/                       GitHub 数据、项目、博客的处理逻辑
    ├── layouts/                   页面框架
    └── styles/global.css          全局样式与设计变量
```

## 致谢

- 字体：[Inter](https://rsms.me/inter/)（SIL Open Font License 1.1）
- 框架：[Astro](https://astro.build)
