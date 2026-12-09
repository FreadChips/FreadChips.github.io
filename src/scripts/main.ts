/**
 * 页面交互：深浅色切换、语言偏好、导航栏状态、移动端菜单、滚动出现动画。
 */
const root = document.documentElement;

// ---------- 深浅色模式 ----------
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function storedTheme(): string | null {
	try {
		return localStorage.getItem('theme');
	} catch {
		return null;
	}
}

document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
	button.addEventListener('click', () => {
		const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
		root.dataset.theme = next;
		try {
			localStorage.setItem('theme', next);
		} catch {
			/* 隐私模式下可能无法保存，忽略 */
		}
	});
});

// 没有手动选择过时，跟随系统切换
darkQuery.addEventListener('change', (event) => {
	if (!storedTheme()) root.dataset.theme = event.matches ? 'dark' : 'light';
});

// ---------- 记住手动选择的语言 ----------
document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((link) => {
	link.addEventListener('click', () => {
		try {
			localStorage.setItem('lang', link.dataset.langSwitch ?? '');
		} catch {
			/* 忽略 */
		}
	});
});

// ---------- 导航栏 ----------
const nav = document.querySelector<HTMLElement>('[data-nav]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');

const onScroll = () => nav?.toggleAttribute('data-scrolled', window.scrollY > 4);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function setMenu(open: boolean) {
	if (!nav || !menu || !menuButton) return;
	nav.toggleAttribute('data-menu-open', open);
	menuButton.setAttribute('aria-expanded', String(open));
	menu.inert = !open;
	document.body.style.overflow = open ? 'hidden' : '';
}

menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') setMenu(false);
});
window.matchMedia('(min-width: 735px)').addEventListener('change', (event) => {
	if (event.matches) setMenu(false);
});

// ---------- 滚动出现动画 ----------
root.classList.add('reveal-ready');
const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window) {
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		},
		{ rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
	);
	revealItems.forEach((el) => observer.observe(el));
} else {
	revealItems.forEach((el) => el.classList.add('is-visible'));
}
