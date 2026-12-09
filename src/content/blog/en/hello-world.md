---
title: 'Hello, world: how this site is built'
description: A bilingual personal site built with Astro and GitHub Pages, with project data synced from GitHub automatically.
pubDate: 2026-12-09
tags: [Website, Astro, GitHub Pages]
---

I have long wanted a place to properly organize the projects scattered across my GitHub — and to write down what I learn while building them. So here it is.

## Why build my own

A GitHub profile lists repositories, but it rarely explains **what problem each project solves**. I wanted a page that describes a project in a sentence or two, paired with the right visuals, so that a first-time visitor can understand it at a glance.

## The stack

| Part         | Choice         | Why                                           |
| ------------ | -------------- | --------------------------------------------- |
| Framework    | Astro          | Ships plain static pages — fast and content-first |
| Hosting      | GitHub Pages   | Free, and lives right next to the code        |
| Deployment   | GitHub Actions | Builds and publishes on every push            |
| Project data | GitHub API     | Languages and update dates stay in sync       |

The whole site is static files — no server, no database. The project list is fetched from the GitHub API **at build time**, and GitHub Actions rebuilds the site once a day, so new repositories show up on the Projects page on their own.

## Writing is easy

Every Markdown file in `src/content/blog/en/` becomes a post. Start it with a title and a date:

```markdown
---
title: Post title
description: A one-line summary
pubDate: 2026-12-09
tags: [tag]
---

The post starts here…
```

The Chinese version lives in `src/content/blog/zh/` under the same file name, and the language switcher links the two automatically.

> Good tools let you focus on the content itself.

## What's next

- Write up the ideas behind each project
- Keep notes on wireless communication and AI

Thanks for stopping by.
