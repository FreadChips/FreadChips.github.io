import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 博客文章：
 *   src/content/blog/zh/<文件名>.md  → 中文文章
 *   src/content/blog/en/<文件名>.md  → 英文文章
 * 中英文用同一个文件名，就会被当作同一篇文章的两个版本，语言切换时互相跳转。
 * 只写了一种语言也没关系，另一种语言的页面会显示原文并加上提示。
 */
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		/** 草稿：本地开发时可见，正式构建时不发布 */
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };
