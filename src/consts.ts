export const SITE_TITLE = 'Jihoo';
export const SITE_DESCRIPTION = 'A little corner of the internet for things I make, learn, and love.';

export const GITHUB_USER = 'jihoo12';

// Accounts whose repos count as my projects (contributions to other people's repos are left out).
export const PROJECT_OWNERS = [GITHUB_USER, 'jihoo-language', 'gloaming-dusk', 'graft-os'];

// What each account's family of projects is called on the projects page. An account missing here
// is shown under its GitHub name.
export const FAMILIES: Record<string, { en: { name: string; blurb: string }; ko: { name: string; blurb: string } }> = {
	'jihoo-language': {
		en: { name: 'Languages', blurb: 'Programming languages of my own: Jihoo and its successor, and ASL.' },
		ko: { name: '언어', blurb: '직접 만드는 프로그래밍 언어들이에요. Jihoo와 그 후속작, 그리고 ASL.' },
	},
	'gloaming-dusk': {
		en: { name: 'Shady', blurb: 'Shady, a small 3D Wayland compositor, and the shells, desktops and tools built on it.' },
		ko: { name: 'Shady', blurb: '작은 3D Wayland 컴포지터 Shady와, 그 위에 올린 셸, 데스크톱, 도구들이에요.' },
	},
	'graft-os': {
		en: { name: 'graft', blurb: 'graft, a functional package manager, and GraftOS, the distribution it describes.' },
		ko: { name: 'graft', blurb: '함수형 패키지 매니저 graft와, 그걸로 기술하는 배포판 GraftOS예요.' },
	},
	[GITHUB_USER]: {
		en: { name: 'On my own', blurb: 'Everything else, from a game engine to small tools.' },
		ko: { name: '혼자 만드는 것들', blurb: '그 밖의 것들이에요. 게임 엔진부터 작은 도구까지.' },
	},
};

// GitHub doesn't know where a repo is published, so packages are listed here by lowercase `owner/name`.
export const PACKAGES: Record<string, { registry: 'npm' | 'pypi'; name: string }> = {
	'jihoo12/heliograph': { registry: 'npm', name: '@jihoo12/heliograph' },
	'jihoo12/rustanalyser': { registry: 'pypi', name: 'rust-analyzer-db' },
};

export const PROFILES = {
	github: `https://github.com/${GITHUB_USER}`,
	npm: 'https://www.npmjs.com/~jihoo12',
	pypi: 'https://pypi.org/user/jihoo/',
};

export const REGISTRIES = {
	npm: {
		label: 'npm',
		url: (name: string) => `https://www.npmjs.com/package/${name}`,
		install: (name: string) => `npm i ${name}`,
	},
	pypi: {
		label: 'PyPI',
		url: (name: string) => `https://pypi.org/project/${name}/`,
		install: (name: string) => `pip install ${name}`,
	},
};
