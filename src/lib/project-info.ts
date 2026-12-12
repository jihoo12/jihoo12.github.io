import type { Lang } from '../i18n';

// Only offer a related post if it is available in this build.
const articles: Record<string, string> = {
  'jihoo-language/jihoo2': 'jihoo-ownership-without-lifetimes',
  'jihoo-language/jihoo': 'why-three-chips-can-cross-a-triangle-in-jihoo',
  'jihoo12/nixchan': 'nixchan-island-one-question-no-physics-engine',
  'jihoo12/horn': 'horn-a-small-checker-for-big-proofs',
  'jihoo12/asl': 'introducing-asl',
  'gloaming-dusk/shady': 'shady-0-5-1-and-shady-shell-0-3-0',
  'gloaming-dusk/shady-shell': 'shady-0-5-1-and-shady-shell-0-3-0',
};

export function projectInfo(repo: string, lang: Lang, posts: { id: string; href: string }[]) {
  const name = new URL(repo).pathname.slice(1).toLowerCase();
  const article = posts.find(post => post.id === articles[name]);
  const ko = lang === 'ko';
  // The two language repositories currently share a GitHub tagline.
  const summaries: Record<string, string> = {
    'jihoo-language/jihoo2': ko ? '수명 표기 없이 소유권과 빌림을 검사하는 시스템 언어예요.' : 'A systems language with ownership and scoped borrows, without lifetime annotations.',
    'jihoo-language/jihoo': ko ? '배열의 길이와 인덱스 범위를 타입으로 증명하는 프로그래밍 언어예요.' : 'A language for carrying proofs of array lengths and index bounds in types.',
    'jihoo12/nixchan': ko ? '닉스쨩과 함께 섬과 하늘을 탐험하는 작은 three.js 세계예요.' : 'A little three.js world to explore with Nixchan, from the beach to the sky.',
  };
  return {
    summary: summaries[name],
    related: article && article.href + (name === 'jihoo-language/jihoo2' ? '#update-jihoo2' : ''),
  };
}
