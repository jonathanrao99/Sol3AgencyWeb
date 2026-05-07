import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/projects/CaseStudyView";
import {
  type ProjectSlug,
  caseStudies,
} from "@/lib/content/projects";
import { getSiteUrl } from "@/lib/site";

const site = getSiteUrl();
const SITE_TITLE = "DesignLab - Framer template for design agencies";
const SITE_DESCRIPTION =
  "Designlab is a modern Framer website template for design agencies — featuring a fast launch process, high-converting design, integrated booking, and a sleek portfolio to showcase your work.";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug as ProjectSlug];
  if (!study) return { title: SITE_TITLE };
  return {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    alternates: { canonical: `${site}/projects/${slug}` },
    openGraph: {
      url: `${site}/projects/${slug}`,
      images: [{ url: study.heroImage }],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies[slug as ProjectSlug];
  if (!study) notFound();
  return <CaseStudyView study={study} />;
}
