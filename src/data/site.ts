/**
 * ✏️ 网站内容配置
 * ------------------------------------------------------------------
 * 修改这一个文件，就能更新网站上的个人信息、项目介绍和技能。
 * 需要双语的字段都写成 { zh: '中文', en: 'English' }。
 * 界面上的固定文字（按钮、导航等）在 src/i18n/ui.ts。
 */
import type { IconName } from '../components/icons';
import type { Localized } from '../i18n/utils';

/** 你的 GitHub 用户名：用来拉取公开仓库和头像 */
export const GITHUB_USERNAME = 'FreadChips';

// ------------------------------------------------------------------
// 个人信息
// ------------------------------------------------------------------
export const profile = {
	name: 'FreadChips',
	/** 头像：默认用 GitHub 头像；也可以把图片放进 public/ 后写成 '/avatar.jpg' */
	avatar: `https://github.com/${GITHUB_USERNAME}.png?size=320`,
	role: { zh: 'AI Agent 开发者', en: 'AI agent developer' } as Localized,
};

// ------------------------------------------------------------------
// 首页大标题
// ------------------------------------------------------------------
export const hero = {
	eyebrow: { zh: '你好，我是 FreadChips', en: "Hi, I'm FreadChips" } as Localized,
	/** 标题分两行，highlight 那一行显示为渐变色 */
	title: {
		zh: { lead: '专注科学，', highlight: '升华自我' },
		en: { lead: 'Focused on science,', highlight: 'growing beyond myself' },
	} as Localized<{ lead: string; highlight: string }>,
	intro: {
		zh: '我专注于大模型应用与 AI Agent——让模型听懂需求、调用合适的工具、检查自己的结果，可靠地完成真实的工作。也喜欢做一些让日常更顺手的小工具。',
		en: 'I build LLM applications and AI agents — systems that understand what you need, use the right tools, check their own work, and reliably finish real tasks. I also enjoy making small tools that smooth out everyday work.',
	} as Localized,
};

// ------------------------------------------------------------------
// “我在做什么”：首页和关于页的三张卡片
// ------------------------------------------------------------------
export interface FocusArea {
	icon: IconName;
	accent: Accent;
	title: Localized;
	text: Localized;
}

export const focusAreas: FocusArea[] = [
	{
		icon: 'agent',
		accent: 'indigo',
		title: { zh: 'AI Agent', en: 'AI agents' },
		text: {
			zh: '需求澄清、任务规划、工具调用、自我审查——用 ReAct、LangGraph 与 MCP 搭建能可靠完成工作的 Agent。',
			en: 'Clarifying intent, planning, tool use and self-review — agents built with ReAct, LangGraph and MCP that finish real work reliably.',
		},
	},
	{
		icon: 'spark',
		accent: 'pink',
		title: { zh: '大模型应用', en: 'LLM applications' },
		text: {
			zh: 'RAG 检索、多模态理解、引用核对与评测驱动迭代，把大模型落到数据处理、投研和内容场景里。',
			en: 'RAG, multimodal understanding, citation checking and evaluation-driven iteration — putting LLMs to work on data, research and content.',
		},
	},
	{
		icon: 'tool',
		accent: 'orange',
		title: { zh: '实用工具', en: 'Handy tools' },
		text: {
			zh: '双语精读本、简历助手……把重复的事情做成顺手的工具，并开源出来。',
			en: 'A bilingual reading kit, a résumé builder — turning repetitive chores into tools worth sharing.',
		},
	},
];

// ------------------------------------------------------------------
// 关于我
// ------------------------------------------------------------------
export const about: Localized<string[]> = {
	zh: [
		'你好！我是 FreadChips，专注于大模型应用与 AI Agent 开发。我关心的问题是：怎样让 Agent 听懂含糊的需求，在动手之前先澄清、先预演，调用合适的工具，并且能自己检查结果——最终把一件真实的工作可靠地完成。',
		'我做过的项目包括：给视频训练数据做质检和定向供数的 ClipForge、帮广告主搜索达人素材的 NativeScout、每条结论都核对出处的 AI 价值投资助手，以及让 coding agent 逐句精读书籍和论文的双语精读本。我也很重视评测：每个 Agent 都配有可复现的测试，并如实写明局限。',
		'我的专业背景是无线通信，也做过用 Transformer 预测信道、用 Agent 辅助通信研究的项目。这个网站用来展示我的项目、记录学习笔记，欢迎在 GitHub 上交流。',
	],
	en: [
		"Hi! I'm FreadChips, and I build LLM applications and AI agents. The question I care about: how do you get an agent to understand a vague request, clarify and dry-run before acting, pick the right tools, and check its own results — so that a real piece of work gets done reliably?",
		'My projects include ClipForge, which quality-checks and curates video training data; NativeScout, which searches creator content for advertisers; an AI value-investing assistant that checks every claim against its source; and bilingual-reader, an agent skill for reading books and papers sentence by sentence. I take evaluation seriously, too: every agent ships with reproducible tests and honestly stated limitations.',
		'My background is in wireless communication, where I also worked on Transformer-based channel prediction and an agent for telecom research. This site is where I showcase projects and keep notes — come say hi on GitHub.',
	],
};

// ------------------------------------------------------------------
// 技能栈：每一项可以是普通文字，也可以写成双语 { zh, en }
// ------------------------------------------------------------------
export const skills: { title: Localized; items: (string | Localized)[] }[] = [
	{
		title: { zh: 'AI Agent', en: 'AI agents' },
		items: [
			'ReAct',
			'LangGraph',
			'MCP',
			{ zh: '工具调用', en: 'Tool calling' },
			{ zh: 'Agent 评测', en: 'Agent evaluation' },
			'Claude API',
			'Agent Skills',
		],
	},
	{
		title: { zh: '大模型与多模态', en: 'LLMs & multimodal' },
		items: ['RAG', 'BM25 + RRF', 'ChromaDB', 'SigLIP', 'RapidOCR', 'PyTorch', 'Transformer'],
	},
	{
		title: { zh: '编程与工程', en: 'Engineering' },
		items: ['Python', 'JavaScript', 'FastAPI', 'Streamlit', 'SQLite', 'pytest', 'Git'],
	},
	{
		title: { zh: '领域背景', en: 'Domain background' },
		items: [
			{ zh: '无线通信', en: 'Wireless communication' },
			'NVIDIA Sionna',
			{ zh: '信道预测', en: 'Channel prediction' },
			{ zh: '财报分析', en: 'Financial filings' },
		],
	},
];

// ------------------------------------------------------------------
// 联系方式（显示在关于页和页脚）
// ------------------------------------------------------------------
export const socials: { label: string; href: string; icon: IconName }[] = [
	{ label: 'GitHub', href: `https://github.com/${GITHUB_USERNAME}`, icon: 'github' },
	// 想公开邮箱的话，取消下一行的注释并改成你的地址：
	// { label: 'Email', href: 'mailto:you@example.com', icon: 'mail' },
];

// ------------------------------------------------------------------
// 精选项目：按这里的顺序展示。语言、更新时间会自动从 GitHub 获取。
// ------------------------------------------------------------------
export type Accent = 'indigo' | 'teal' | 'orange' | 'blue' | 'green' | 'pink';
export type ProjectCategory = 'agent' | 'apps' | 'tools';

/** 项目页按这几类分组展示（按这里的顺序） */
export const projectCategories: { id: ProjectCategory; title: Localized; sub: Localized }[] = [
	{
		id: 'agent',
		title: { zh: 'AI Agent', en: 'AI agents' },
		sub: {
			zh: '听懂需求、调用工具、检查自己的结果，把一件真实的工作做完。',
			en: 'Understanding requests, using tools, checking their own work — and finishing real tasks.',
		},
	},
	{
		id: 'apps',
		title: { zh: 'AI 应用与研究', en: 'AI applications & research' },
		sub: {
			zh: '把模型用到投研和科研里，让每个结果都能追溯、可以核对。',
			en: 'Models put to work on investing and research — with results you can trace and verify.',
		},
	},
	{
		id: 'tools',
		title: { zh: '实用工具', en: 'Handy tools' },
		sub: {
			zh: '把重复的事情做成顺手的工具，并开源出来。',
			en: 'Repetitive chores, turned into tools worth sharing.',
		},
	},
];

export type ArtVariant =
	| 'clips'
	| 'search'
	| 'research'
	| 'agent'
	| 'sequence'
	| 'bilingual'
	| 'document'
	| 'coverage'
	| 'generic';

export interface FeaturedProject {
	/** GitHub 仓库名 */
	repo: string;
	/** 在项目页属于哪一组：agent / apps / tools */
	category: ProjectCategory;
	/** 显示名称，默认使用仓库名 */
	name?: string | Localized;
	/** 名称上方的小字分类 */
	eyebrow: Localized;
	/** 一句话介绍 */
	tagline: Localized;
	/** 详细介绍（显示在项目页） */
	description: Localized;
	tags: string[];
	/** 在线体验地址 */
	demo?: string;
	/** 自定义封面图：放在 public/ 目录下，例如 '/projects/my-app.png' */
	image?: string;
	/** 没有封面图时使用的插画，可选值见上面的 ArtVariant */
	art?: ArtVariant;
	/** 主题色 */
	accent?: Accent;
	/** art 为 generic 时显示的图标 */
	icon?: IconName;
}

export const featuredProjects: FeaturedProject[] = [
	{
		repo: 'ClipForge',
		category: 'agent',
		eyebrow: { zh: 'AI Agent · 多模态数据', en: 'AI agent · Multimodal data' },
		tagline: {
			zh: '听懂需求、会主动澄清的视频数据 Agent。',
			en: 'A video-data agent that listens, clarifies and delivers.',
		},
		description: {
			zh: '一句“要 20 段切菜或搅拌的、4–12 秒、720p 以上”，ClipForge 就从素材库里圈出合格的片段，交付切片、清单和每段没被选上的原因。需求变了只补算缺的部分；Agent 会主动澄清、先预演再出包，写操作都要两步确认。',
			en: 'Ask for "20 clips of chopping or stirring, 4–12 s, 720p or better" and ClipForge carves matching shots out of the library — delivering clips, a manifest and the reason every other clip was left out. When the request changes it only computes what is missing; its agent clarifies, dry-runs, and asks before any write.',
		},
		tags: ['Agent', 'MCP', 'SigLIP', 'RapidOCR', 'PySceneDetect'],
		art: 'clips',
		accent: 'pink',
	},
	{
		repo: 'NativeScout',
		category: 'agent',
		eyebrow: { zh: 'AI Agent · 广告搜索', en: 'AI agent · Ad search' },
		tagline: {
			zh: '一句需求，找到能直接投放的达人素材。',
			en: 'One brief in, ready-to-run creator content out.',
		},
		description: {
			zh: '广告主说“找美国达人的护肤精华开箱视频，产品露出要明显”，Agent 先理解意图、规划子查询，再用 ReAct 并行检索、做多模态品牌安全深检，最后由评审环节把关，不合格就打回重来。7 个变体的消融评测，用数据决定每个设计留不留。',
			en: 'An advertiser asks for "US creators unboxing a skincare serum, product clearly visible". The agent parses the intent, plans sub-queries, retrieves in parallel with ReAct and runs multimodal brand-safety checks, while a critic sends weak results back for another pass. Ablations across 7 harness variants decide which design choices stay.',
		},
		tags: ['ReAct', 'RAG', 'Claude API', 'FastAPI'],
		art: 'search',
		accent: 'indigo',
	},
	{
		repo: 'ai-value-investing',
		category: 'apps',
		name: { zh: 'AI 价值投资助手', en: 'AI Value Investing Assistant' },
		eyebrow: { zh: 'AI 研究助手 · 美股投研', en: 'AI research assistant · Equities' },
		tagline: {
			zh: '每天读 SEC 财报，每条结论都带出处。',
			en: 'Reads SEC filings daily — every claim comes with a source.',
		},
		description: {
			zh: '自动跟进 SEC 财报和公告，用估值模型筛出值得研究的公司，再让大模型写研究报告、回答关于财报的问题。AI 的每条判断都附原文并逐字核对，提取的数字必须能在原文里找到；只做研究和模拟，从不真实下单。',
			en: 'Tracks SEC filings and announcements, screens for companies worth a closer look, and has an LLM write research notes and answer questions about filings. Every AI claim carries a quote checked word-for-word against the source, and extracted numbers must appear in it. Research and simulation only — it never places a real order.',
		},
		tags: ['LLM', 'DeepSeek', 'SEC EDGAR', 'SQLite'],
		art: 'research',
		accent: 'green',
	},
	{
		repo: 'teleAgent',
		category: 'agent',
		eyebrow: { zh: 'AI Agent · 科研助手', en: 'AI agent · Research assistant' },
		tagline: {
			zh: '会自己做仿真的 5G/6G 研究助手。',
			en: 'A 5G/6G research assistant that runs its own simulations.',
		},
		description: {
			zh: '基于 LangGraph 的 ReAct Agent：在一次对话里完成理论检索（RAG）、信道仿真、对比实验与可视化分析，形成完整的研究闭环。',
			en: 'A LangGraph ReAct agent that handles literature retrieval (RAG), channel simulation, comparative experiments and plots — a full research loop in a single conversation.',
		},
		tags: ['LangGraph', 'RAG', 'ChromaDB', 'Sionna', 'Streamlit'],
		art: 'agent',
		accent: 'teal',
	},
	{
		repo: 'bilingual-reader',
		category: 'tools',
		eyebrow: { zh: 'Agent Skill · 阅读', en: 'Agent skill · Reading' },
		tagline: {
			zh: '把英文书、论文和财报，变成逐句对照的双语精读本。',
			en: 'Turn English books, papers and filings into bilingual study editions.',
		},
		description: {
			zh: '由 Claude Code、Codex 等 coding agent 逐章翻译与注释，原文始终由程序从文件中提取；最终产出离线可用的浏览器阅读器和手机 EPUB。',
			en: 'Your coding agent (Claude Code, Codex…) translates and annotates chapter by chapter while the original text is always extracted by code. Out comes an offline browser reader and an EPUB for your phone.',
		},
		tags: ['Python', 'Agent Skill', 'EPUB'],
		art: 'bilingual',
		accent: 'orange',
	},
	{
		repo: 'Resume-Helper',
		category: 'tools',
		name: { zh: '简历助手', en: 'Resume Helper' },
		eyebrow: { zh: 'Web 应用 · 效率工具', en: 'Web app · Productivity' },
		tagline: {
			zh: '轻松写简历，一键导出 PDF。',
			en: 'Write a polished résumé. Export to PDF in one click.',
		},
		description: {
			zh: '纯前端的中文简历工具：9 套模板、真实 A4 分页的所见即所得预览、智能一页、多份简历管理。零依赖，数据只保存在你自己的浏览器里。',
			en: 'A pure front-end résumé builder: 9 templates, a true A4-paginated WYSIWYG preview, smart one-page fitting and multiple résumés. Zero dependencies — your data never leaves your browser.',
		},
		tags: ['JavaScript', 'HTML / CSS', 'PDF'],
		demo: 'https://freadchips.github.io/Resume-Helper/',
		art: 'document',
		accent: 'blue',
	},
	{
		repo: 'ChannelGPT',
		category: 'apps',
		name: 'Channel-GPT',
		eyebrow: { zh: '深度学习 · 时序预测', en: 'Deep learning · Sequence prediction' },
		tagline: {
			zh: '像预测下一个词一样，预测下一帧信道。',
			en: 'Predicting the next channel, like the next token.',
		},
		description: {
			zh: '把 GPT 的因果自注意力用到无线信道上：每个 OFDM 符号的 CSI 就是一个 token，模型据此预测下一时刻的信道矩阵。',
			en: "GPT-style causal self-attention for wireless channels: each OFDM symbol's CSI becomes a token, and the model predicts the channel matrix at the next time step.",
		},
		tags: ['PyTorch', 'Transformer', 'Sionna'],
		art: 'sequence',
		accent: 'indigo',
	},
];

export const projectSettings = {
	/** 不在“更多项目”里显示的仓库 */
	exclude: ['MyWebsite', `${GITHUB_USERNAME}.github.io`],
	/** 是否显示 Fork 来的仓库 */
	showForks: false,
};

// ------------------------------------------------------------------
// 其他设置
// ------------------------------------------------------------------
export const settings = {
	/** 第一次打开首页时，如果浏览器语言不是中文，自动跳到英文版 */
	autoDetectLanguage: true,
	/** 首页展示前几个精选项目（其余的在项目页） */
	homeProjectCount: 5,
	/** 首页展示几篇最新文章 */
	homePostCount: 3,
};
