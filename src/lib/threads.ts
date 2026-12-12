import { getCollection } from 'astro:content';
import type { Lang } from '../i18n';

// Only originals contribute entries. A translation can neither publish a draft nor
// change the position or fragment of a note in the shared feed.
export async function localizedThreads(lang: Lang) {
  const [notes, translations] = await Promise.all([
    getCollection('threads', ({ data }) => import.meta.env.DEV || !data.draft),
    getCollection('threadTranslations'),
  ]);
  const byId = new Map(translations.map(note => [note.id, note]));
  return notes
    .sort((a, b) => +b.data.pubDate - +a.data.pubDate || a.id.localeCompare(b.id))
    .map(original => {
      const translation = byId.get(original.id);
      const entry = translation?.data.lang === lang ? translation : original;
      return {
        entry,
        id: 'note-' + original.id,
        pubDate: original.data.pubDate,
        draft: original.data.draft,
        bilingual: Boolean(translation && translation.data.lang !== original.data.lang),
      };
    });
}
