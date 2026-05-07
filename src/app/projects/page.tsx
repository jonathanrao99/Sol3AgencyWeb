import type { Metadata } from "next";
import { ProjectsListing } from "@/components/projects/ProjectsListing";
import { getSiteUrl } from "@/lib/site";

const site = getSiteUrl();
const SITE_TITLE = "DesignLab - Framer template for design agencies";
const SITE_DESCRIPTION =
  "Designlab is a modern Framer website template for design agencies — featuring a fast launch process, high-converting design, integrated booking, and a sleek portfolio to showcase your work.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: `${site}/projects` },
  openGraph: { url: `${site}/projects` },
};

export default function ProjectsPage() {
  return <ProjectsListing />;
}
