/**
 * 构建时从 GitHub API 获取个人资料和公开仓库。
 * - GitHub Actions 中会使用 GITHUB_TOKEN，避免触发频率限制；
 * - 本地开发时把结果缓存在 node_modules/.cache 里 1 小时；
 * - 请求失败时退回到缓存，再不行就返回空数据，网站照常构建。
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { GITHUB_USERNAME } from '../data/site';

export interface Repo {
	name: string;
	description: string | null;
	url: string;
	homepage: string | null;
	stars: number;
	forks: number;
	language: string | null;
	topics: string[];
	pushedAt: string;
	isFork: boolean;
	isArchived: boolean;
}

export interface GitHubProfile {
	login: string;
	name: string | null;
	avatarUrl: string;
	htmlUrl: string;
	followers: number;
	publicRepos: number;
	createdAt: string;
}

export interface GitHubData {
	profile: GitHubProfile | null;
	repos: Repo[];
	fetchedAt: string | null;
}

interface RawUser {
	login: string;
	name: string | null;
	avatar_url: string;
	html_url: string;
	followers: number;
	public_repos: number;
	created_at: string;
}

interface RawRepo {
	name: string;
	description: string | null;
	html_url: string;
	homepage: string | null;
	stargazers_count: number;
	forks_count: number;
	language: string | null;
	topics?: string[];
	pushed_at: string;
	fork: boolean;
	archived: boolean;
	private: boolean;
}

const API = 'https://api.github.com';
const CACHE_FILE = path.join(process.cwd(), 'node_modules', '.cache', 'github-data.json');
const CACHE_TTL_MS = 60 * 60 * 1000;

let pending: Promise<GitHubData> | undefined;

/** 获取 GitHub 数据；同一次构建中只请求一次 */
export function getGitHubData(): Promise<GitHubData> {
	pending ??= load();
	return pending;
}

async function load(): Promise<GitHubData> {
	const cached = await readCache();
	const isFresh = cached?.fetchedAt ? Date.now() - Date.parse(cached.fetchedAt) < CACHE_TTL_MS : false;
	if (cached && isFresh && !process.env.CI) return cached;

	try {
		const data = await fetchFromGitHub();
		await writeCache(data);
		return data;
	} catch (error) {
		const reason = error instanceof Error ? error.message : String(error);
		console.warn(
			`[github] 无法获取 GitHub 数据（${reason}），${cached ? '改用本地缓存的数据' : '项目的 Star 等信息将暂不显示'}。`,
		);
		return cached ?? { profile: null, repos: [], fetchedAt: null };
	}
}

async function request<T>(pathname: string): Promise<T> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'personal-site-build',
	};
	const token = process.env.GITHUB_TOKEN;
	if (token) headers.Authorization = `Bearer ${token}`;

	const res = await fetch(`${API}${pathname}`, { headers, signal: AbortSignal.timeout(15_000) });
	if (!res.ok) throw new Error(`GitHub API ${res.status} ${res.statusText}`);
	return (await res.json()) as T;
}

async function fetchRepos(): Promise<RawRepo[]> {
	const all: RawRepo[] = [];
	for (let page = 1; page <= 10; page++) {
		const batch = await request<RawRepo[]>(
			`/users/${GITHUB_USERNAME}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
		);
		all.push(...batch);
		if (batch.length < 100) break;
	}
	return all;
}

async function fetchFromGitHub(): Promise<GitHubData> {
	const [user, rawRepos] = await Promise.all([request<RawUser>(`/users/${GITHUB_USERNAME}`), fetchRepos()]);
	return {
		profile: {
			login: user.login,
			name: user.name,
			avatarUrl: user.avatar_url,
			htmlUrl: user.html_url,
			followers: user.followers,
			publicRepos: user.public_repos,
			createdAt: user.created_at,
		},
		repos: rawRepos
			.filter((r) => !r.private)
			.map((r) => ({
				name: r.name,
				description: r.description,
				url: r.html_url,
				homepage: r.homepage || null,
				stars: r.stargazers_count,
				forks: r.forks_count,
				language: r.language,
				topics: r.topics ?? [],
				pushedAt: r.pushed_at,
				isFork: r.fork,
				isArchived: r.archived,
			})),
		fetchedAt: new Date().toISOString(),
	};
}

async function readCache(): Promise<GitHubData | null> {
	try {
		return JSON.parse(await fs.readFile(CACHE_FILE, 'utf8')) as GitHubData;
	} catch {
		return null;
	}
}

async function writeCache(data: GitHubData): Promise<void> {
	try {
		await fs.mkdir(path.dirname(CACHE_FILE), { recursive: true });
		await fs.writeFile(CACHE_FILE, JSON.stringify(data));
	} catch {
		// 缓存写入失败不影响构建
	}
}
