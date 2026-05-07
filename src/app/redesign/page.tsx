import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { RedesignForm } from "@/components/RedesignForm";
import { Reveal } from "@/components/Reveal";
import { getSiteUrl } from "@/lib/site";

const site = getSiteUrl();
const SITE_TITLE = "DesignLab - Framer template for design agencies";
const SITE_DESCRIPTION =
  "Designlab is a modern Framer website template for design agencies — featuring a fast launch process, high-converting design, integrated booking, and a sleek portfolio to showcase your work.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: `${site}/redesign` },
  openGraph: { url: `${site}/redesign` },
};

export default function RedesignPage() {
  return (
    <Container className="py-12 tablet:py-16">
      <Reveal>
        <h1 className="text-center font-heading text-4xl font-medium tracking-tight text-ink tablet:text-5xl desktop:text-[60px]">
          Get Your Free Redesign
        </h1>
      </Reveal>
      <div className="mt-10">
        <RedesignForm />
      </div>
    </Container>
  );
}
