// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Inter 可变字体的基本拉丁字符子集（与 @fontsource-variable/inter 的 latin 子集一致）；
// 中文由系统字体显示，少见的扩展拉丁字母会回退到系统字体
const INTER_LATIN = [
	'U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC',
	'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193',
	'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD',
];

// https://astro.build/config
export default defineConfig({
	// 网站地址：仓库名为 <用户名>.github.io 时，GitHub Pages 会把网站部署到这里
	site: 'https://freadchips.github.io',
	trailingSlash: 'always',

	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'zh',
				locales: { zh: 'zh-CN', en: 'en' },
			},
			filter: (page) => !page.endsWith('/404/'),
		}),
	],

	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Inter',
			cssVariable: '--font-inter',
			fallbacks: ['PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/inter-latin-wght-normal.woff2'],
						weight: '100 900',
						style: 'normal',
						display: 'swap',
						unicodeRange: /** @type {[string, ...string[]]} */ (INTER_LATIN),
					},
				],
			},
		},
	],

	markdown: {
		shikiConfig: {
			// 代码高亮同时生成浅色/深色两套配色，随网站主题切换
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false,
		},
	},
});
