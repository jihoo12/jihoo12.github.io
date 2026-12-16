import type { Lang } from '../i18n';

interface Project {
	title: string;
	language: string;
	icon: 'book' | 'cube';
	category: Record<Lang, string>;
	description: Record<Lang, string>;
	tags: string[];
	repo: string;
	homepage: string;
	article: string;
}

// Display order on the Projects page, the home shelf and Nixchan's 3D path.
export const projects: Project[] = [
	{
		title: 'jihoop',
		language: 'jihoop',
		icon: 'book',
		category: { en: 'Programming language', ko: '프로그래밍 언어' },
		description: {
			en: 'A small language for Linux and WebAssembly. I wrote the compiler in jihoop, and you can run it in your browser.',
			ko: '리눅스와 WebAssembly에서 쓰는 작은 언어예요. 컴파일러도 jihoop으로 만들었고, 브라우저에서 바로 실행해 볼 수 있어요.',
		},
		tags: ['Linux', 'WebAssembly'],
		repo: 'https://github.com/jihoop-lang/jihoop',
		homepage: 'https://jihoop-lang.github.io/jihoop/',
		article: 'introducing-jihoop',
	},
	{
		title: 'Shady',
		language: 'C',
		icon: 'cube',
		category: { en: 'Wayland compositor', ko: 'Wayland 컴포지터' },
		description: {
			en: 'A 3D desktop where you can pick up an ordinary app window, throw it across the room or fold it into a cube.',
			ko: '평소 쓰는 앱의 창을 3D 공간에 띄울 수 있어요. 창을 집어 던지거나 주사위 모양으로 접을 수도 있어요.',
		},
		tags: ['C', 'wlroots', 'Lua'],
		repo: 'https://github.com/gloaming-dusk/shady',
		homepage: 'https://gloaming-dusk.github.io/',
		article: 'shady-0-5-1-and-shady-shell-0-3-0',
	},
];

// Both pages supply only the journal entries visible in this build.
export function localizedProjects(lang: Lang, posts: { id: string; href: string }[]) {
	return projects.map((project) => ({
		...project,
		category: project.category[lang],
		description: project.description[lang],
		related: posts.find((post) => post.id === project.article)?.href,
	}));
}

export type LocalizedProject = ReturnType<typeof localizedProjects>[number];
