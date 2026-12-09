/**
 * 把 site.ts 里的精选项目配置与 GitHub 实时数据合并，供页面使用。
 */
import type { IconName } from '../components/icons';
import {
	featuredProjects,
	GITHUB_USERNAME,
	projectCategories,
	projectSettings,
	type Accent,
	type ArtVariant,
	type FeaturedProject,
	type ProjectCategory,
} from '../data/site';
import { pick, type Lang } from '../i18n/utils';
import { getGitHubData, type Repo } from './github';

export interface ProjectView {
	/** 页面锚点，例如 /projects/#teleagent */
	id: string;
	repo: string;
	category: ProjectCategory;
	name: string;
	eyebrow: string;
	tagline: string;
	description: string;
	tags: string[];
	url: string;
	demo?: string;
	image?: string;
	art: ArtVariant;
	accent: Accent;
	icon: IconName;
	language: string | null;
	pushedAt: string | null;
}

/** 每种主题色：渐变两端 a/b，文字色 ink（浅色模式）/ inkDark（深色模式） */
export const accentColors: Record<Accent, { a: string; b: string; ink: string; inkDark: string }> = {
	indigo: { a: '#5e5ce6', b: '#bf5af2', ink: '#5856d6', inkDark: '#a5a3ff' },
	teal: { a: '#0a84ff', b: '#2ec4d6', ink: '#0a7c9c', inkDark: '#5ad4e6' },
	orange: { a: '#ff9f0a', b: '#ff453a', ink: '#c2410c', inkDark: '#ffb340' },
	blue: { a: '#0071e3', b: '#40c8ff', ink: '#0066cc', inkDark: '#2997ff' },
	green: { a: '#30d158', b: '#0ab4c8', ink: '#1d8a3c', inkDark: '#4cd964' },
	pink: { a: '#ff375f', b: '#bf5af2', ink: '#d1185a', inkDark: '#ff6b8a' },
};

export function accentStyle(accent: Accent): string {
	const c = accentColors[accent];
	return `--a:${c.a};--b:${c.b};--ink:${c.ink};--ink-dark:${c.inkDark}`;
}

/** GitHub 语言配色（与 GitHub 上显示的一致） */
const languageColors: Record<string, string> = {
	Python: '#3572A5',
	JavaScript: '#f1e05a',
	TypeScript: '#3178c6',
	HTML: '#e34c26',
	CSS: '#663399',
	'Jupyter Notebook': '#DA5B0B',
	MATLAB: '#e16737',
	'C++': '#f34b7d',
	C: '#555555',
	Java: '#b07219',
	Go: '#00ADD8',
	Rust: '#dea584',
	Shell: '#89e051',
	TeX: '#3D6117',
	Vue: '#41b883',
	Swift: '#F05138',
	Kotlin: '#A97BFF',
};

export function languageColor(language: string | null): string {
	return (language && languageColors[language]) || '#8e8e93';
}

function toView(p: FeaturedProject, repo: Repo | undefined, lang: Lang): ProjectView {
	return {
		id: p.repo.toLowerCase(),
		repo: p.repo,
		category: p.category,
		name: p.name ? pick(p.name, lang) : p.repo,
		eyebrow: pick(p.eyebrow, lang),
		tagline: pick(p.tagline, lang),
		description: pick(p.description, lang),
		tags: p.tags,
		url: repo?.url ?? `https://github.com/${GITHUB_USERNAME}/${p.repo}`,
		demo: p.demo ?? repo?.homepage ?? undefined,
		image: p.image,
		art: p.art ?? 'generic',
		accent: p.accent ?? 'blue',
		icon: p.icon ?? 'spark',
		language: repo?.language ?? null,
		pushedAt: repo?.pushedAt ?? null,
	};
}

/** 精选项目（按 site.ts 中的顺序） */
export async function getFeaturedProjects(lang: Lang): Promise<ProjectView[]> {
	const { repos } = await getGitHubData();
	const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
	return featuredProjects.map((p) => toView(p, byName.get(p.repo.toLowerCase()), lang));
}

/** 项目页的分组：按 projectCategories 的顺序，组内保持 featuredProjects 的顺序 */
export async function getProjectGroups(lang: Lang) {
	const projects = await getFeaturedProjects(lang);
	return projectCategories
		.map((category) => ({
			id: category.id,
			title: category.title[lang],
			sub: category.sub[lang],
			projects: projects.filter((p) => p.category === category.id),
		}))
		.filter((group) => group.projects.length > 0);
}

const lower = (names: string[]) => new Set(names.map((n) => n.toLowerCase()));

/** 精选之外的其他公开仓库：新建的仓库会自动出现在这里 */
export async function getOtherRepos(): Promise<Repo[]> {
	const { repos } = await getGitHubData();
	const featured = lower(featuredProjects.map((p) => p.repo));
	const excluded = lower(projectSettings.exclude);
	return repos
		.filter((r) => !featured.has(r.name.toLowerCase()) && !excluded.has(r.name.toLowerCase()))
		.filter((r) => (projectSettings.showForks || !r.isFork) && !r.isArchived)
		.sort((a, b) => b.stars - a.stars || Date.parse(b.pushedAt) - Date.parse(a.pushedAt));
}
