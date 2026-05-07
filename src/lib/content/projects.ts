import { assets } from "@/lib/assets";

export type ProjectSlug = "evolve" | "forge";

/** `/projects` listing — headline from Framer template. */
export const projectsListing = {
  pre: "Portfolio",
  titleBefore: "Explore",
  titleAccent: "Selected",
  titleAfter: "Projects",
} as const;

export type ProjectSummary = {
  slug: ProjectSlug;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type CaseStudy = ProjectSummary & {
  clientLabel: string;
  description: string;
  year: string;
  timeline: string;
  services: string;
  ctaSecondary?: { label: string; href: string };
  heroImage: string;
  gallery: string[];
};

export const projectSummaries: ProjectSummary[] = [
  {
    slug: "evolve",
    title: "Wize Templates",
    subtitle: "Web Design, Framer Development 2025",
    href: "/projects/evolve",
    image: assets.evolve.cover,
    imageAlt: "Evolve template preview",
  },
  {
    slug: "forge",
    title: "Forge",
    subtitle: "Web Design, Framer Development 2025",
    href: "/projects/forge",
    image: assets.forge.cover,
    imageAlt: "Forge template preview",
  },
];

export const caseStudies: Record<ProjectSlug, CaseStudy> = {
  evolve: {
    ...projectSummaries[0],
    clientLabel: "Client Wize Templates",
    description:
      "Evolve is a template for SaaS businesses but it can easily be customized to fit a wide range of business types. It features unique AI-generated nature backgrounds that will give your site an unique, epic look.",
    year: "2025",
    timeline: "2 weeks",
    services: "Web Design, Framer Development",
    heroImage: assets.evolve.hero,
    gallery: [...assets.evolve.gallery],
  },
  forge: {
    ...projectSummaries[1],
    clientLabel: "Client Forge",
    description:
      "Forge is a Framer template for consultants, agencies, or any digital service-based business. It's built to effectively showcase your business, your services, your case studies, and your blog.",
    year: "2025",
    timeline: "2 weeks",
    services: "Web Design, Framer Development",
    ctaSecondary: { label: "Visit Website", href: "https://framer.com" },
    heroImage: assets.forge.hero,
    gallery: [...assets.forge.gallery],
  },
};
