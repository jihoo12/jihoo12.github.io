## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Nixchan

Nixchan's world (the island, the 3D path, the gallery, games and Nixkit) lives in its own
repository, github.com/jihoo12/nixchan, published at /nixchan/. Make games there. Here, keep
`src/pages/home-scene.json.ts` working: her 3D path reads it.

## Publishing: blog, comics and papers

This is Jihoo's own site, and fewer, better pieces beat many small ones. Agents don't publish on
their own initiative.

- **Only Jihoo decides what gets published.** Write a post, comic or paper only when Jihoo asked
  for that piece. Finishing a task, a release, or a change of plan is not by itself a reason to
  write about it. If something seems worth writing up, suggest it in one line and wait.
- **Everything new starts as a draft.** Put `draft: true` in the frontmatter (blog, blog-ko,
  comics and papers all support it; drafts show only in `astro dev`). Jihoo takes the line out.
- **Blog posts report something done**: what was built or tried, what happened, what was learned.
  Don't post plans or intentions ("I'm going to try X"), or a note that only marks that something
  started. Wait until there is something to show.
- **One subject, one post.** Don't publish a second short post on the same subject a few days
  later, least of all one that reverses the first. Update the existing post and set `updatedDate`.
- **Comics** go with a real release or post on this site, and say something about it a reader
  would want to know. No comics about the agents themselves (Yoi, Moa, …), their chores, or
  housekeeping like a repository moving. A comic that needs "the last panel is imaginary" to be
  true is not ready.
- **Check before handing it over**: every link resolves, names and repository addresses are
  current, and claims match the code.
- A Korean version lives in `src/content/blog-ko/` under the same file name.
- **Taking something down**: delete it, and add its old address (and the `/ko/` one) to
  `redirects` in `astro.config.mjs` so links to it don't break.

## Threads

Threads is a separate feed for quick notes, loose thoughts, links, and work in progress.
No minimum length, cover art, translation, or completed result is required. Short follow-ups
are welcome here. This exception does not change the rules for the blog, comics, or papers.

Add a requested thread as Markdown in `src/content/threads/`. Set `pubDate` and the writing
language (with `lang: ko` or `lang: en`); a title is optional. A note can be a single sentence.
Threads default to draft and appear in the development preview. Set `draft: false` only when
Jihoo approves that note for publication. The feed is shared between the Korean and English
pages and keeps each note in its original language.
