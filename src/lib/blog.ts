import rss from '@astrojs/rss';
import { getCollection, type CollectionEntry } from 'astro:content';
import { profile } from '../data/site';
import { useTranslations } from '../i18n/ui';
import { htmlLang, langs, localizePath, otherLang, type Lang } from '../i18n/utils';

export type Post = CollectionEntry<'blog'>;

export interface PostEntry {
	/** 文章在网址中的名字，例如 hello-world */
	slug: string;
	post: Post;
	/** 正文实际使用的语言 */
	contentLang: Lang;
	/** 当前语言没有这篇文章，显示的是另一种语言的版本 */
	isFallback: boolean;
	minutes: number;
}

function parseId(id: string): { lang: Lang; slug: string } {
	const [first, ...rest] = id.split('/');
	if (rest.length > 0 && (langs as string[]).includes(first)) return { lang: first as Lang, slug: rest.join('/') };
	return { lang: 'zh', slug: id };
}

/** 估算阅读时间：中文约 400 字/分钟，英文约 220 词/分钟 */
export function readingMinutes(text: string): number {
	const han = /[㐀-鿿豈-﫿]/g;
	const cjk = text.match(han)?.length ?? 0;
	const words = text.replace(han, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(cjk / 400 + words / 220));
}

/** 某种界面语言下的全部文章（新的在前），缺少译文的文章用另一种语言的版本补上 */
export async function getPostsForLang(lang: Lang): Promise<PostEntry[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);

	const groups = new Map<string, Partial<Record<Lang, Post>>>();
	for (const post of posts) {
		const { lang: postLang, slug } = parseId(post.id);
		const group = groups.get(slug) ?? {};
		group[postLang] = post;
		groups.set(slug, group);
	}

	const entries: PostEntry[] = [];
	for (const [slug, group] of groups) {
		const native = group[lang];
		const post = native ?? group[otherLang(lang)];
		if (!post) continue;
		entries.push({
			slug,
			post,
			contentLang: native ? lang : otherLang(lang),
			isFallback: !native,
			minutes: readingMinutes(post.body ?? ''),
		});
	}
	return entries.sort((a, b) => b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf());
}

/** 文章页的静态路径：每篇文章带上前后两篇，用于底部翻页 */
export async function getPostPaths(lang: Lang) {
	const entries = await getPostsForLang(lang);
	return entries.map((entry, i) => ({
		params: { slug: entry.slug },
		props: {
			entry,
			newer: entries[i - 1] as PostEntry | undefined,
			older: entries[i + 1] as PostEntry | undefined,
		},
	}));
}

/** 生成某种语言的 RSS（只包含该语言写的文章） */
export async function buildFeed(site: URL, lang: Lang) {
	const t = useTranslations(lang);
	const entries = (await getPostsForLang(lang)).filter((e) => !e.isFallback);
	return rss({
		title: `${profile.name} · ${t('blog.title')}`,
		description: t('blog.sub'),
		site,
		items: entries.map(({ post, slug }) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags,
			link: localizePath(`/blog/${slug}/`, lang),
		})),
		customData: `<language>${htmlLang[lang]}</language>`,
	});
}
