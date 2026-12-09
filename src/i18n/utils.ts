/**
 * 多语言工具：中文在根路径（/），英文在 /en/ 下。
 */
export const languages = { zh: '中文', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'zh';
export const langs = Object.keys(languages) as Lang[];

/** 一个需要双语的值：{ zh: '中文', en: 'English' } */
export type Localized<T = string> = Record<Lang, T>;

/** <html lang> 与 hreflang 使用的语言标签 */
export const htmlLang: Record<Lang, string> = { zh: 'zh-CN', en: 'en' };

export function otherLang(lang: Lang): Lang {
	return lang === 'zh' ? 'en' : 'zh';
}

function isLocalized<T>(value: unknown): value is Localized<T> {
	return typeof value === 'object' && value !== null && !Array.isArray(value) && 'zh' in value && 'en' in value;
}

/** 取出当前语言的值；传入普通值时原样返回 */
export function pick<T>(value: T | Localized<T>, lang: Lang): T {
	return isLocalized<T>(value) ? value[lang] : value;
}

/** 从 URL 判断当前语言 */
export function getLangFromPath(pathname: string): Lang {
	return /^\/en(\/|$)/.test(pathname) ? 'en' : 'zh';
}

/** 去掉路径中的语言前缀：/en/blog/ → /blog/ */
export function stripLang(pathname: string): string {
	const stripped = pathname.replace(/^\/en(?=\/|$)/, '');
	return stripped === '' ? '/' : stripped;
}

/** 把站内路径转换成指定语言的路径：('/blog/', 'en') → '/en/blog/' */
export function localizePath(path: string, lang: Lang): string {
	const clean = stripLang(path.startsWith('/') ? path : `/${path}`);
	return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** 按语言格式化日期 */
export function formatDate(date: Date, lang: Lang, style: 'long' | 'short' = 'long'): string {
	return new Intl.DateTimeFormat(htmlLang[lang], {
		year: 'numeric',
		month: style === 'long' ? 'long' : 'short',
		day: 'numeric',
		timeZone: 'Asia/Shanghai',
	}).format(date);
}
