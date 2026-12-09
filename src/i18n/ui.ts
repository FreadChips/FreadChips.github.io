/**
 * 界面上的固定文字（导航、按钮、标题等）。
 * 个人介绍、项目说明等内容请到 src/data/site.ts 修改。
 */
import type { Lang } from './utils';

const zh = {
	'site.description': 'AI Agent 开发者 FreadChips 的个人网站：项目、文章与笔记。',
	'nav.projects': '项目',
	'nav.blog': '博客',
	'nav.about': '关于',
	'nav.main': '主导航',
	'nav.menu': '打开菜单',
	'nav.theme': '切换深色 / 浅色模式',
	'nav.switchLang': 'Switch to English',
	'nav.skip': '跳到正文',

	'home.ctaProjects': '浏览项目',
	'home.ctaGithub': '在 GitHub 上关注',
	'home.focusTitle': '我在做什么。',
	'home.focusSub': '大模型应用、AI Agent，以及让日常更顺手的工具。',
	'home.projectsTitle': '精选项目。',
	'home.projectsSub': '从 Agent 系统到每天都在用的小工具。',
	'home.viewAllProjects': '查看全部项目',
	'home.aboutTitle': '关于我。',
	'home.aboutMore': '更多关于我',
	'home.postsTitle': '最新文章。',
	'home.allPosts': '全部文章',
	'home.endTitle': '一起交流？',
	'home.endSub': '对我的项目感兴趣，或者有想法想聊聊，欢迎在 GitHub 上找到我。',
	'home.endCta': '前往 GitHub',

	'projects.title': '项目',
	'projects.headline': '每个项目，都从一个真实问题开始。',
	'projects.sub': '这里是我做过的 AI Agent、研究工具和小应用，每一个都附有源码和详细的说明文档。',
	'projects.indexLabel': '项目列表',
	'projects.moreTitle': '更多项目',
	'projects.moreSub': '其他公开仓库，自动从 GitHub 同步。',
	'projects.viewOnGithub': '在 GitHub 上查看全部仓库',
	'projects.noDescription': '暂无简介',

	'project.learnMore': '了解更多',
	'project.demo': '在线体验',
	'project.source': 'GitHub',
	'project.updated': '更新于',

	'blog.title': '博客',
	'blog.headline': '边做，边记录。',
	'blog.sub': '关于 AI、Agent 与做东西的笔记。',
	'blog.empty': '还没有文章，敬请期待。',
	'blog.minutes': '{n} 分钟阅读',
	'blog.back': '所有文章',
	'blog.prev': '上一篇',
	'blog.next': '下一篇',
	'blog.updated': '更新于',
	'blog.fallback': '这篇文章暂时只有英文版本。',
	'blog.otherLang': 'EN',
	'blog.rss': 'RSS 订阅',

	'about.title': '关于我',
	'about.focusTitle': '我在做什么',
	'about.skillsTitle': '技能栈',
	'about.contactTitle': '找到我',
	'about.contactSub': '欢迎交流项目、研究或任何有趣的想法。',

	'footer.builtWith': '使用 Astro 构建，托管于 GitHub Pages。',
	'footer.language': '语言',

	'404.title': '页面不存在',
	'404.sub': '你要找的页面可能已被移动或删除。',
	'404.home': '返回首页',
};

export type UIKey = keyof typeof zh;

const en: Record<UIKey, string> = {
	'site.description': 'Personal site of FreadChips, an AI agent developer: projects, writing and notes.',
	'nav.projects': 'Projects',
	'nav.blog': 'Blog',
	'nav.about': 'About',
	'nav.main': 'Main navigation',
	'nav.menu': 'Open menu',
	'nav.theme': 'Toggle dark / light mode',
	'nav.switchLang': '切换到中文',
	'nav.skip': 'Skip to content',

	'home.ctaProjects': 'Explore projects',
	'home.ctaGithub': 'Follow on GitHub',
	'home.focusTitle': 'What I do.',
	'home.focusSub': 'LLM applications, AI agents, and tools that make everyday work smoother.',
	'home.projectsTitle': 'Featured projects.',
	'home.projectsSub': 'From agent systems to tools I use every day.',
	'home.viewAllProjects': 'See all projects',
	'home.aboutTitle': 'About me.',
	'home.aboutMore': 'More about me',
	'home.postsTitle': 'Latest writing.',
	'home.allPosts': 'All posts',
	'home.endTitle': "Let's talk.",
	'home.endSub': 'Interested in my work or have an idea to share? Find me on GitHub.',
	'home.endCta': 'Go to GitHub',

	'projects.title': 'Projects',
	'projects.headline': 'Every project starts with a real problem.',
	'projects.sub': "AI agents, research tools and small apps I've built — each with source code and detailed documentation.",
	'projects.indexLabel': 'Project list',
	'projects.moreTitle': 'More projects',
	'projects.moreSub': 'Other public repositories, synced from GitHub automatically.',
	'projects.viewOnGithub': 'See all repositories on GitHub',
	'projects.noDescription': 'No description yet',

	'project.learnMore': 'Learn more',
	'project.demo': 'Try it',
	'project.source': 'GitHub',
	'project.updated': 'Updated',

	'blog.title': 'Blog',
	'blog.headline': 'Notes from the workbench.',
	'blog.sub': 'Notes on AI, agents and building things.',
	'blog.empty': 'No posts yet — stay tuned.',
	'blog.minutes': '{n} min read',
	'blog.back': 'All posts',
	'blog.prev': 'Previous',
	'blog.next': 'Next',
	'blog.updated': 'Updated',
	'blog.fallback': 'This post is currently only available in Chinese.',
	'blog.otherLang': '中文',
	'blog.rss': 'RSS feed',

	'about.title': 'About',
	'about.focusTitle': 'What I do',
	'about.skillsTitle': 'Skills',
	'about.contactTitle': 'Find me',
	'about.contactSub': 'Happy to chat about projects, research, or any interesting idea.',

	'footer.builtWith': 'Built with Astro, hosted on GitHub Pages.',
	'footer.language': 'Language',

	'404.title': 'Page not found',
	'404.sub': 'The page you are looking for may have been moved or deleted.',
	'404.home': 'Back to home',
};

const ui: Record<Lang, Record<UIKey, string>> = { zh, en };

export function useTranslations(lang: Lang) {
	return (key: UIKey, vars?: Record<string, string | number>) => {
		let text = ui[lang][key] ?? ui.zh[key];
		if (vars) for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, String(v));
		return text;
	};
}
