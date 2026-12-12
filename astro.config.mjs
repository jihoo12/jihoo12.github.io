// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
export default defineConfig({
	site: 'https://jihoo12.github.io',
	integrations: [mdx(), sitemap()],
	// Nixchan's world moved to a site of its own, https://jihoo12.github.io/nixchan/ (the jihoo12/nixchan
	// repository, which GitHub Pages serves at /nixchan/). The old addresses lead there.
	redirects: {
		'/island': '/nixchan/island/',
		'/home': '/nixchan/home/',
		'/monochrome': '/nixchan/monochrome/',
		'/experimental': '/nixchan/experimental/',
		'/gallery': '/nixchan/gallery/',
		'/skills': '/nixchan/play/snowmagic/',
		'/play/cloudhop': '/nixchan/play/cloudhop/',
		'/cloudhop': '/nixchan/play/cloudhop/',
		'/ko/nixchan': '/nixchan/ko/',
		// The Debian story lives in Threads, with both languages in the same note.
		'/blog/from-nixos-to-debian': '/threads/#note-from-nixos-to-debian',
		'/ko/blog/from-nixos-to-debian': '/ko/threads/#note-from-nixos-to-debian',
		// Posts and comics taken down in the 2026-11-30 cleanup. Their old links lead to the list they were in.
		'/blog/nixos-to-linux-mint-and-graft': '/blog/',
		'/blog/after-mint-trying-debian': '/blog/',
		'/blog/ending-jihoo-starting-asl': '/blog/',
		'/ko/blog/nixos-to-linux-mint-and-graft': '/ko/blog/',
		'/ko/blog/after-mint-trying-debian': '/ko/blog/',
		'/ko/blog/ending-jihoo-starting-asl': '/ko/blog/',
		// Jihoo2 is now a section of the ownership post, which has no Korean version.
		'/blog/introducing-jihoo2': '/blog/jihoo-ownership-without-lifetimes/',
		'/ko/blog/introducing-jihoo2': '/blog/jihoo-ownership-without-lifetimes/',
		'/comics/moa-inbox': '/comics/',
		'/ko/comics/moa-inbox': '/ko/comics/',
		'/comics/nixchan-graft-hoodie': '/comics/',
		'/ko/comics/nixchan-graft-hoodie': '/ko/comics/',
		'/comics/yoi-first-post': '/comics/',
		'/ko/comics/yoi-first-post': '/ko/comics/',
		'/comics/yoi-helps': '/comics/',
		'/ko/comics/yoi-helps': '/ko/comics/',
		'/comics/nixchan-washi-mochi': '/comics/',
		'/ko/comics/nixchan-washi-mochi': '/ko/comics/',
		'/comics/nixchan-proof-bridge': '/comics/',
		'/ko/comics/nixchan-proof-bridge': '/ko/comics/',
		'/comics/nixchan-letter-new-address': '/comics/',
		'/ko/comics/nixchan-letter-new-address': '/ko/comics/',
	},
});
