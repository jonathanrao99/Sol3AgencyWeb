/**
 * Static assets copied from `saveweb2zip-com-designlab-template-framer-website`
 * → `public/designlab/` (exact bytes from the Framer CDN mirror in that export).
 */
export const assets = {
  logo: "/designlab/logo.svg",
  favicon: "/designlab/favicon.png",
  ogImage: "/designlab/og.png",
  heroBg: "/designlab/hero-bg.jpg",
  footerWave: "/designlab/footer-wave.png",
  footerMark: "/designlab/footer-mark.png",
  heroVideoPoster: "/designlab/hero-video-poster.jpg",
  evolve: {
    cover: "/designlab/evolve-cover.jpg",
    hero: "/designlab/evolve-hero.jpg",
    gallery: [
      "/designlab/evolve-gallery-1.jpg",
      "/designlab/evolve-gallery-2.jpg",
      /* Mobile ZIP omitted `a8rLr5OmZo3MkUueFWr8U9VLFD8.jpg`; using `iSM9HFo…` from same export. */
      "/designlab/evolve-gallery-3.jpg",
    ],
  },
  forge: {
    cover: "/designlab/forge-cover.jpg",
    hero: "/designlab/forge-hero.jpg",
    gallery: [
      "/designlab/forge-gallery-1.jpg",
      "/designlab/forge-gallery-2.jpg",
      "/designlab/forge-gallery-3.jpg",
    ],
  },
} as const;
